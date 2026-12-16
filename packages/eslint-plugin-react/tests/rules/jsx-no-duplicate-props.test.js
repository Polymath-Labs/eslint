const { RuleTester } = require("eslint");

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: 2022,
        sourceType: "module",
        parserOptions: { ecmaFeatures: { jsx: true } },
    },
});

ruleTester.run("jsx-no-duplicate-props", require("../../src/rules/jsx-no-duplicate-props"), {
    valid: [
        { code: '<div id="a" className="b" />' },
        { code: '<div id="a" {...props} />' },
        { code: '<div {...a} {...b} />' },
        { code: '<svg xlink:href="a" href="b" />' },
    ],
    invalid: [
        { code: '<div id="a" id="b" />', errors: [{ messageId: "default" }] },
        { code: '<Foo onClick={a} {...props} onClick={b} />', errors: [{ messageId: "default" }] },
        { code: '<div a a a />', errors: [{ messageId: "default" }, { messageId: "default" }] },
    ],
});
