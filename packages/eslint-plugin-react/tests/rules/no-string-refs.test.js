const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
});

ruleTester.run("no-string-refs", require("../../src/rules/no-string-refs"), {
    valid: [
        { code: '<div ref={inputRef} />' },
        { code: '<div ref={(node) => { this.node = node; }} />' },
        { code: '<div className="ref" />' },
    ],
    invalid: [
        { code: '<div ref="input" />', errors: [{ messageId: "default" }] },
        { code: '<div ref={"input"} />', errors: [{ messageId: "default" }] },
        { code: '<div ref={`input${id}`} />', errors: [{ messageId: "default" }] },
    ],
});
