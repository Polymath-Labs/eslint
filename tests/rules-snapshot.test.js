// Locks the resolved rule set (every active rule, its severity and its options) of each config, per file type.
// A dependency upgrade that adds, removes or reconfigures a rule fails this test. Review the change, then
// accept it with `npm run test:rules:update`.
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const snapshotFile = resolve(root, 'tests/rules.snapshot.json');
const update = process.env.UPDATE_RULES_SNAPSHOT === '1';

const targets = {
    node: ['src/file.js', 'src/file.test.js'],
    typescript: ['src/file.ts', 'src/file.js', 'src/file.test.ts'],
    react: ['src/file.tsx', 'src/file.jsx', 'src/file.ts', 'src/file.js', 'src/file.test.tsx'],
};

const severities = { off: 0, warn: 1, error: 2 };

async function resolveRules(example, file) {
    const cwd = resolve(root, 'examples', example);
    const eslint = new ESLint({ cwd, overrideConfigFile: resolve(cwd, 'eslint.config.js') });
    const config = await eslint.calculateConfigForFile(resolve(cwd, file));
    const rules = {};
    for (const id of Object.keys(config.rules).sort()) {
        const [severity, ...options] = [config.rules[id]].flat();
        const level = severities[severity] ?? severity;
        if (level !== 0) {
            rules[id] = options.length > 0 ? [level, ...options] : level;
        }
    }
    return rules;
}

const actual = {};
for (const [example, files] of Object.entries(targets)) {
    for (const file of files) {
        actual[`${example}:${file}`] = await resolveRules(example, file);
    }
}

if (update) {
    writeFileSync(snapshotFile, `${JSON.stringify(actual, null, 2)}\n`);
}

const expected = JSON.parse(readFileSync(snapshotFile, 'utf8'));

describe('Resolved rules', () => {
    for (const key of Object.keys(actual)) {
        it(`are unchanged for ${key}`, () => {
            const before = expected[key] ?? {};
            const after = actual[key];
            const changes = [];
            for (const id of new Set([...Object.keys(before), ...Object.keys(after)])) {
                if (JSON.stringify(before[id]) !== JSON.stringify(after[id])) {
                    changes.push(`${id}: ${JSON.stringify(before[id] ?? 'off')} -> ${JSON.stringify(after[id] ?? 'off')}`);
                }
            }
            assert.deepStrictEqual(changes, [], `Rules changed (run \`npm run test:rules:update\` to accept):\n${changes.join('\n')}`);
        });
    }
});
