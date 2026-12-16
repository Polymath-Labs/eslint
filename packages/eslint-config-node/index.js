import eslint from '@eslint/js';
import sonarjs from 'eslint-plugin-sonarjs';
import perfectionist from 'eslint-plugin-perfectionist';
import promisePlugin from 'eslint-plugin-promise';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import stylistic from '@stylistic/eslint-plugin';
export const Rules = {
    // Base
    'array-callback-return': 'warn',
    'consistent-return': 'error',
    'eqeqeq': 'error',
    'for-direction': 'error',
    'getter-return': 'error',
    'id-length': ['error', {
        'exceptions': ['_', 'id', 'ul', 'OK', 'ok', 'fs', 'in'],
        'min': 3,
    }],
    'no-alert': 'error',
    'no-await-in-loop': 'off',
    'no-caller': 'error',
    'no-case-declarations': 'error',
    'no-compare-neg-zero': 'error',
    'no-console': 'error',
    'no-const-assign': 'error',
    'no-debugger': 'error',
    'no-duplicate-imports': 'error',
    'no-else-return': 'error',
    'no-eq-null': 'error',
    'no-eval': 'error',
    'no-extend-native': 'warn',
    'no-extra-boolean-cast': 'off',
    'no-extra-label': 'warn',
    'no-fallthrough': 'off',
    'no-implicit-coercion': 'warn',
    'no-loop-func': 'warn',
    'no-magic-numbers': 'off',
    'no-new-func': 'error',
    'no-new-wrappers': 'warn',
    'no-regex-spaces': 'off',
    'no-sequences': 'off',
    'no-shadow-restricted-names': 'error',
    'no-shadow': 'off',
    'no-template-curly-in-string': 'warn',
    'no-throw-literal': 'error',
    'no-undef': 'error',
    'no-unused-vars': 'error',
    'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'import', next: '*' },
        { blankLine: 'never', prev: 'import', next: 'import' }
    ],
    'prefer-arrow-callback': 'warn',
    'prefer-promise-reject-errors': 'error',
    'prefer-template': 'error',
    'radix': 'error',
    'require-await': 'error',
    'sort-keys': 'off',
    'valid-typeof': 'error',

    // Perfectionist
    'perfectionist/sort-classes': ['error', {
        useExperimentalDependencyDetection: false,
        groups: [
            'index-signature',
            // Static fields
            ['static-property', 'static-accessor-property'],
            ['protected-static-property', 'protected-static-accessor-property'],
            ['private-static-property', 'private-static-accessor-property'],
            'static-block',
            // Instance fields, by visibility
            ['property', 'accessor-property'],
            ['protected-property', 'protected-accessor-property'],
            ['private-property', 'private-accessor-property'],
            'constructor',
            // Static accessors
            ['static-get-method', 'static-set-method'],
            ['protected-static-get-method', 'protected-static-set-method'],
            ['private-static-get-method', 'private-static-set-method'],
            // Instance accessors, by visibility
            ['get-method', 'set-method'],
            ['protected-get-method', 'protected-set-method'],
            ['private-get-method', 'private-set-method'],
            // Static methods
            ['static-method', 'static-function-property'],
            ['protected-static-method', 'protected-static-function-property'],
            ['private-static-method', 'private-static-function-property'],
            // Instance methods, by visibility
            ['method', 'function-property'],
            ['protected-method', 'protected-function-property'],
            ['private-method', 'private-function-property'],
            'unknown',
        ],
    }],
    'perfectionist/sort-imports': ['error', { newlinesBetween: 0 }],

    // Promise
    'promise/always-return': 'error',
    'promise/catch-or-return': 'error',
    'promise/no-nesting': 'warn',
    'promise/prefer-await-to-callbacks': 'error',
    'promise/prefer-await-to-then': 'error',

    // Stylistic (includes rules migrated from deprecated ESLint core formatting rules)
    '@stylistic/array-bracket-spacing': 'error',
    '@stylistic/comma-dangle': ['error', 'only-multiline'],
    '@stylistic/eol-last': 'off',
    '@stylistic/function-call-spacing': 'error',
    '@stylistic/key-spacing': 'error',
    '@stylistic/lines-between-class-members': ['error', 'always', { 'exceptAfterSingleLine': true }],
    '@stylistic/no-extra-parens': ['error', 'all', { 'conditionalAssign': false }],
    '@stylistic/no-floating-decimal': 'error',
    '@stylistic/no-mixed-spaces-and-tabs': 'error',
    '@stylistic/no-multiple-empty-lines': ['error', { 'max': 1, 'maxBOF': 0, 'maxEOF': 0 }],
    '@stylistic/no-trailing-spaces': ['error', { 'ignoreComments': true }],
    '@stylistic/object-curly-spacing': ['error', 'always'],
    '@stylistic/quotes': ['error', 'single', { 'allowTemplateLiterals': 'always' }],
    '@stylistic/semi': ['error', 'always'],
    '@stylistic/space-in-parens': 'error',
    '@stylistic/spaced-comment': 'error',

    // Sonar
    // eslint-plugin-sonarjs 4.2 dropped these from its recommended set; kept at their previous severity
    'sonarjs/confidential-information-logging': 'error',
    'sonarjs/frame-ancestors': 'error',
    'sonarjs/hidden-files': 'error',
    'sonarjs/no-commented-code': 'error',
    'sonarjs/no-intrusive-permissions': 'error',
    'sonarjs/no-ip-forward': 'error',
    'sonarjs/no-mixed-content': 'error',
    'sonarjs/no-unsafe-unzip': 'error',
    'sonarjs/os-command': 'error',
    // eslint-plugin-sonarjs 4.2 raised the default threshold from 4 to 5; kept at 4
    'sonarjs/no-nested-functions': ['error', { threshold: 4 }],
    // eslint-plugin-sonarjs 4.2 changed the default format to also allow a leading `$`; kept at the previous format
    'sonarjs/class-name': ['error', { format: '^[A-Z][a-zA-Z0-9]*$' }],
    // eslint-plugin-sonarjs 4.1 and 4.2 added these new rules to its recommended set; not part of our rules.
    // (sonarjs/super-linear-regex is also new, but it is kept: 4.2 moved part of sonarjs/slow-regex's detection into it)
    ...Object.fromEntries([
        'assertions-in-test-cases',
        'async-test-assertions',
        'avoid-mutating-nested-properties-of-shallow-clones',
        'dompurify-unsafe-config',
        'explicit-test-skip',
        'hooks-before-test-cases',
        'links-identical-texts-different-targets',
        'memoize-cache-key',
        'no-debounce-throttle-in-render',
        'no-debug-commands-in-ui-tests',
        'no-default-utility-imports',
        'no-duplicate-parameterized-test-case',
        'no-duplicate-test-title',
        'no-empty-parameterized-test-dataset',
        'no-empty-test-title',
        'no-fixed-wait-in-tests',
        'no-floating-point-equality',
        'no-forced-browser-interaction',
        'no-incompatible-assertion-types',
        'no-interpolation-in-inline-snapshots',
        'no-mutate-reactive-state-in-updated-hook',
        'no-trivial-assertions',
        'no-vue-class-component',
        'no-vue-mixins',
        'parameterized-tests',
        'prefer-cypress-should',
        'prefer-native-axios-alternative',
        'prefer-native-jquery-alternative',
        'prefer-native-lodash-alternative',
        'prefer-specific-assertions',
        'synchronous-exception-assertions',
        'synchronous-suite-callback',
        'testing-library-prefer-query-by-disappearance',
        'testing-library-query-assertion',
        'vitest-mock-at-module-scope',
    ].map((rule) => [`sonarjs/${rule}`, 'off'])),
    'sonarjs/deprecation': 'off',
    'sonarjs/fixme-tag': 'off',
    'sonarjs/no-async-constructor': 'off',
    'sonarjs/no-nested-template-literals': 'off',
    'sonarjs/no-small-switch': 'off',
    'sonarjs/prefer-regexp-exec': 'off',
    'sonarjs/redundant-type-aliases': 'off',
    'sonarjs/todo-tag': 'off',

    // Unicorn
    'unicorn/filename-case': ['error', { 'case': 'kebabCase' }],
    'unicorn/no-unnecessary-await': 'error',
    'unicorn/number-literal-case': 'error',
    'unicorn/prefer-node-protocol': 'error',
    'unicorn/prefer-string-raw': 'error',
    'unicorn/prefer-structured-clone': 'error',
};

export default [
    perfectionist.configs['recommended-alphabetical'],
    eslint.configs.recommended,
    sonarjs.configs.recommended,
    promisePlugin.configs['flat/recommended'],
    {
        name: 'polymath_labs/node/rules',

        plugins: {
            '@stylistic': stylistic,
            unicorn: eslintPluginUnicorn,
        },

        rules: Rules,
    },
    {
        // eslint-plugin-sonarjs 4.2 dropped this rule from its recommended set and no longer limits it to test
        // files itself, so it is kept here and scoped to test files, as it behaved before
        name: 'polymath_labs/node/test-files',
        files: ['**/*.{test,spec}.{js,jsx,mjs,cjs,ts,tsx,mts,cts}', '**/__tests__/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
        rules: {
            'sonarjs/no-empty-test-file': 'error',
        },
    },
];
