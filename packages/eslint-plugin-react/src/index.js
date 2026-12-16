'use strict';

module.exports = {
    rules: {
        'jsx-no-duplicate-props': require('./rules/jsx-no-duplicate-props'),
        'no-default-props': require('./rules/no-default-props'),
        'no-inline-styles': require('./rules/no-inline-styles'),
        'no-prop-types': require('./rules/no-prop-types'),
        'no-redundant-should-component-update': require('./rules/no-redundant-should-component-update'),
        'no-string-refs': require('./rules/no-string-refs'),
    },
};
