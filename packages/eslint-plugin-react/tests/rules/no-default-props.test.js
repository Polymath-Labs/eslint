const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
});

ruleTester.run("no-default-props", require("../../src/rules/no-default-props"), {
    valid: [
        { code: 'function App({ name = "x" }) { return <div>{name}</div>; }' },
        { code: 'class App extends React.Component {}\nApp.defaultProps = { name: "x" };' },
        { code: 'const settings = {};\nsettings.defaultProps = {};' },
        { code: 'App.defaultProps = {};' },
        // Matches eslint-plugin-react-x 2: wrapped components are not followed
        { code: 'const App = memo(function App() { return <div />; });\nApp.defaultProps = {};' },
    ],
    invalid: [
        { code: 'function App() { return <div />; }\nApp.defaultProps = { name: "x" };', errors: [{ messageId: "default" }] },
        { code: 'const App = () => <div />;\nApp.defaultProps = {};', errors: [{ messageId: "default" }] },
    ],
});
