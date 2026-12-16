const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
});

ruleTester.run("no-prop-types", require("../../src/rules/no-prop-types"), {
    valid: [
        { code: 'function App() { return <div />; }' },
        { code: 'const config = {};\nconfig.propTypes = {};' },
        { code: 'class Store { static propTypes = {}; }' },
    ],
    invalid: [
        { code: 'function App() { return <div />; }\nApp.propTypes = {};', errors: [{ messageId: "default" }] },
        { code: 'const App = () => <div />;\nApp.propTypes = {};', errors: [{ messageId: "default" }] },
        { code: 'class App extends React.Component {}\nApp.propTypes = {};', errors: [{ messageId: "default" }] },
        { code: 'class App extends Component { static propTypes = {}; }', errors: [{ messageId: "default" }] },
    ],
});
