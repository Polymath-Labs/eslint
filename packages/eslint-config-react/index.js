import reactDom from 'eslint-plugin-react-dom';
import reactHooks from 'eslint-plugin-react-hooks';
import reactJsx from 'eslint-plugin-react-jsx';
import reactX from 'eslint-plugin-react-x';
import polymathLabsTsConfig from '@polymath_labs/eslint-config-typescript';
import polymathReactPlugin from '@polymath_labs/eslint-plugin-react';
import stylistic from '@stylistic/eslint-plugin';

const reactFiles = ['**/*.{jsx,tsx}'];

// eslint-plugin-react-x 5 ships its own ports of the React team's hook rules (react-x/rules-of-hooks,
// react-x/exhaustive-deps, ...). We lint hooks with the React team's eslint-plugin-react-hooks, so the
// react-x copies are turned off to avoid every hook problem being reported twice. The list comes from
// react-x's own conflict map, so it follows upstream.
const reactXHookDuplicates = Object.fromEntries(
    Object.keys(reactX.configs['disable-conflict-eslint-plugin-react-hooks'].rules)
        .map((rule) => [rule.replace(/^react-hooks\//, 'react-x/'), 'off']),
);

export default [
    ...polymathLabsTsConfig,
    {
        ...reactX.configs.recommended,
        name: 'polymath_labs/react/setup',
        files: reactFiles,
        languageOptions: {
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
    },
    {
        ...reactJsx.configs.recommended,
        name: 'polymath_labs/react/jsx',
        files: reactFiles,
    },
    {
        ...reactHooks.configs.flat.recommended,
        name: 'polymath_labs/react/hooks',
        files: reactFiles,
    },
    {
        name: 'polymath_labs/react/rules',
        files: reactFiles,

        plugins: {
            '@polymath_labs/react': polymathReactPlugin,
            '@stylistic': stylistic,
            'react-dom': reactDom,
        },

        rules: {
            ...reactXHookDuplicates,

            // It would be best to disable only for tsx/jsx, but for now, turn it off completely
            // ... this is because function components become large by default
            'sonarjs/cognitive-complexity': 'off',
            'sonarjs/no-nested-conditional': 'off',
            'sonarjs/no-nested-functions': 'off',

            // Fixes the pre-requisite for the useless bracket rule
            "@stylistic/jsx-wrap-multilines": ["error", {
                "arrow": "ignore",
                "assignment": "ignore",
                "condition": "ignore",
                "declaration": "ignore",
                "logical": "ignore",
                "prop": "ignore",
                "return": "ignore"
            }],

            // Escalate from warn to error (moved from react-x to react-jsx in @eslint-react 4)
            'react-jsx/no-useless-fragment': 'error',

            // Renamed from react-x/jsx-key-before-spread, which was a warning; react-jsx recommends it as an error
            'react-jsx/no-key-after-spread': 'warn',

            // react-x/prefer-use-state-lazy-initialization was merged into react-x/use-state, which by default also
            // enforces destructuring and setter naming; only the lazy initialization check is ours
            'react-x/use-state': ['warn', { enforceAssignment: false, enforceSetterName: false }],

            // Rules that @eslint-react 5 added to its recommended sets; not part of our rules
            'react-jsx/no-children-prop': 'off',
            'react-jsx/no-children-prop-with-children': 'off',
            'react-jsx/no-leaked-dollar': 'off',
            'react-jsx/no-leaked-semicolon': 'off',
            'react-jsx/no-namespace': 'off',
            'react-x/no-unused-class-component-members': 'off',

            // Rules from the original eslint-plugin-react recommended set, restored through react-dom
            'react-dom/no-dangerously-set-innerhtml-with-children': 'error',
            'react-dom/no-find-dom-node': 'error',
            'react-dom/no-render-return-value': 'error',
            'react-dom/no-unknown-property': 'error',
            'react-dom/no-unsafe-target-blank': 'error',

            // Rules that @eslint-react removed upstream, carried in our own plugin
            '@polymath_labs/react/jsx-no-duplicate-props': 'warn',
            '@polymath_labs/react/no-default-props': 'error',
            '@polymath_labs/react/no-prop-types': 'error',
            '@polymath_labs/react/no-redundant-should-component-update': 'error',
            '@polymath_labs/react/no-string-refs': 'error',

            // Custom rules
            '@polymath_labs/react/no-inline-styles': 'error',
        },

    }
];
