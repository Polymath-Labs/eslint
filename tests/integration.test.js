import { describe, it } from 'node:test';
import assert from 'node:assert';
import { ESLint } from 'eslint';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readFile } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

async function lintFile(configPath, filePath) {
    const eslint = new ESLint({
        overrideConfigFile: resolve(root, configPath),
    });
    const results = await eslint.lintFiles([resolve(root, filePath)]);
    return results[0];
}

function getRuleIds(result) {
    return result.messages.map(m => m.ruleId);
}

describe('Node config integration', () => {

    it('should lint the node example and report expected rules', async () => {
        const result = await lintFile('examples/node/eslint.config.js', 'examples/node/src/index.js');
        const ruleIds = getRuleIds(result);

        // These rules should fire on the example code
        assert.ok(ruleIds.includes('no-unused-vars'), 'Expected no-unused-vars to fire');
        assert.ok(ruleIds.includes('unicorn/prefer-node-protocol'), 'Expected unicorn/prefer-node-protocol to fire');
        assert.ok(ruleIds.includes('padding-line-between-statements'), 'Expected padding-line-between-statements to fire');
        assert.ok(ruleIds.includes('@stylistic/lines-between-class-members'), 'Expected @stylistic/lines-between-class-members to fire');

        // No fatal (config) errors
        const fatalErrors = result.messages.filter(m => m.fatal);
        assert.strictEqual(fatalErrors.length, 0, `Fatal errors: ${JSON.stringify(fatalErrors)}`);
    });

    it('should enforce the promise rules', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/node/eslint.config.js'),
        });
        const results = await eslint.lintText(
            `export function load(fetcher) {\n    return fetcher().then((value) => value);\n}\n`,
            { filePath: resolve(root, 'examples/node/src/promise-check.js') }
        );
        const ruleIds = results[0].messages.map(m => m.ruleId);
        assert.ok(ruleIds.includes('promise/prefer-await-to-then'), 'Expected promise/prefer-await-to-then to fire');
    });

    it('should check for empty test files only in test files', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/node/eslint.config.js'),
        });
        const code = `export const answer = 42;\n`;
        const [source] = await eslint.lintText(code, { filePath: resolve(root, 'examples/node/src/answer.js') });
        const [testFile] = await eslint.lintText(code, { filePath: resolve(root, 'examples/node/src/answer.test.js') });
        assert.ok(!source.messages.some(m => m.ruleId === 'sonarjs/no-empty-test-file'), 'Source files are not test files');
        assert.ok(testFile.messages.some(m => m.ruleId === 'sonarjs/no-empty-test-file'), 'Expected sonarjs/no-empty-test-file on a test file');
    });

});

describe('TypeScript config integration', () => {

    it('should lint the typescript example and report expected rules', async () => {
        const result = await lintFile('examples/typescript/eslint.config.js', 'examples/typescript/src/test.ts');
        const ruleIds = getRuleIds(result);

        assert.ok(ruleIds.includes('@typescript-eslint/explicit-function-return-type'), 'Expected explicit-function-return-type to fire');
        assert.ok(ruleIds.includes('@typescript-eslint/no-magic-numbers'), 'Expected no-magic-numbers to fire');
        assert.ok(ruleIds.includes('@typescript-eslint/no-unused-vars'), 'Expected no-unused-vars to fire');
        assert.ok(ruleIds.includes('@stylistic/no-extra-parens'), 'Expected @stylistic/no-extra-parens to fire');

        const fatalErrors = result.messages.filter(m => m.fatal);
        assert.strictEqual(fatalErrors.length, 0, `Fatal errors: ${JSON.stringify(fatalErrors)}`);
    });

});

describe('React config integration', () => {

    it('should lint the react example and report expected rules', async () => {
        const result = await lintFile('examples/react/eslint.config.js', 'examples/react/src/index.jsx');
        const ruleIds = getRuleIds(result);

        assert.ok(ruleIds.includes('@polymath_labs/react/no-inline-styles'), 'Expected no-inline-styles to fire');
        assert.ok(ruleIds.includes('@stylistic/no-extra-parens'), 'Expected @stylistic/no-extra-parens to fire');
        assert.ok(ruleIds.includes('@stylistic/no-multiple-empty-lines'), 'Expected @stylistic/no-multiple-empty-lines to fire');

        const fatalErrors = result.messages.filter(m => m.fatal);
        assert.strictEqual(fatalErrors.length, 0, `Fatal errors: ${JSON.stringify(fatalErrors)}`);
    });

    it('should flag inline styles as errors', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/react/eslint.config.js'),
        });
        const results = await eslint.lintText(
            `export const App = () => <div style={{ color: 'red' }}>hello</div>;\n`,
            { filePath: 'test.jsx' }
        );
        const ruleIds = results[0].messages.map(m => m.ruleId);
        assert.ok(ruleIds.includes('@polymath_labs/react/no-inline-styles'), 'Expected inline styles to be flagged');
    });

    it('should not flag className as inline styles', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/react/eslint.config.js'),
        });
        const results = await eslint.lintText(
            `export const App = () => <div className="test">hello</div>;\n`,
            { filePath: 'test.jsx' }
        );
        const ruleIds = results[0].messages.map(m => m.ruleId);
        assert.ok(!ruleIds.includes('@polymath_labs/react/no-inline-styles'), 'className should not trigger no-inline-styles');
    });

    it('should enforce the React rules carried over from eslint-plugin-react-x 2', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/react/eslint.config.js'),
        });
        const code = [
            'import { PureComponent } from \'react\';',
            '',
            'export function Card({ name }) {',
            '    return <><a href="https://example.com" id="a" id="b" ref="link" target="_blank">{name}</a></>;',
            '}',
            'Card.defaultProps = { name: \'x\' };',
            'Card.propTypes = {};',
            'export class Pure extends PureComponent {',
            '    shouldComponentUpdate() {',
            '        return true;',
            '    }',
            '}',
            '',
        ].join('\n');
        const results = await eslint.lintText(code, { filePath: resolve(root, 'examples/react/src/carried.jsx') });
        const ruleIds = results[0].messages.map(m => m.ruleId);
        for (const ruleId of [
            '@polymath_labs/react/jsx-no-duplicate-props',
            '@polymath_labs/react/no-default-props',
            '@polymath_labs/react/no-prop-types',
            '@polymath_labs/react/no-redundant-should-component-update',
            '@polymath_labs/react/no-string-refs',
            'react-dom/no-unsafe-target-blank',
            'react-jsx/no-useless-fragment',
        ]) {
            assert.ok(ruleIds.includes(ruleId), `Expected ${ruleId} to fire, got ${JSON.stringify(ruleIds)}`);
        }
    });

    it('should count JSX usage as a use of the imported component', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/react/eslint.config.js'),
        });
        const results = await eslint.lintText(
            `import { Widget } from './widget';\n\nexport const App = () => <Widget />;\n`,
            { filePath: resolve(root, 'examples/react/src/uses.jsx') }
        );
        const ruleIds = results[0].messages.map(m => m.ruleId);
        assert.ok(!ruleIds.includes('no-unused-vars'), 'JSX usage should count as a use');
    });

    it('should report each hook problem once, from react-hooks', async () => {
        const eslint = new ESLint({
            overrideConfigFile: resolve(root, 'examples/react/eslint.config.js'),
        });
        const results = await eslint.lintText(
            `import { useState } from 'react';\n\nexport function App({ flag }) {\n    if (flag) {\n        useState(0);\n    }\n    return null;\n}\n`,
            { filePath: resolve(root, 'examples/react/src/hooks.jsx') }
        );
        const ruleIds = results[0].messages.map(m => m.ruleId);
        assert.ok(ruleIds.includes('react-hooks/rules-of-hooks'), 'Expected react-hooks/rules-of-hooks to fire');
        assert.ok(!ruleIds.includes('react-x/rules-of-hooks'), 'react-x duplicate should be off');
    });

});
