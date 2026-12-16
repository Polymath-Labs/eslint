const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
});

ruleTester.run("no-redundant-should-component-update", require("../../src/rules/no-redundant-should-component-update"), {
    valid: [
        { code: 'class App extends React.Component { shouldComponentUpdate() { return false; } }' },
        { code: 'class App extends React.PureComponent { render() { return null; } }' },
    ],
    invalid: [
        {
            code: 'class App extends React.PureComponent { shouldComponentUpdate() { return false; } }',
            errors: [{ messageId: "default", data: { componentName: "App" } }],
        },
        {
            code: 'const App = class extends PureComponent { shouldComponentUpdate = () => false; };',
            errors: [{ messageId: "default" }],
        },
    ],
});
