'use strict';

// Carries forward `react-x/no-string-refs` (removed upstream in eslint-plugin-react-x 3.0).
// React 19 removed string refs.
function isStringRef(value) {
    if (!value) {
        return false;
    }
    if (value.type === 'Literal') {
        return typeof value.value === 'string';
    }
    if (value.type === 'JSXExpressionContainer') {
        const { expression } = value;
        return (expression.type === 'Literal' && typeof expression.value === 'string')
            || expression.type === 'TemplateLiteral';
    }
    return false;
}

module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'disallow string refs in favor of callback refs or ref objects',
            recommended: false,
        },
        messages: {
            default: '[Deprecated] Use callback refs instead.',
        },
        schema: [],
    },
    create(context) {
        return {
            JSXAttribute(node) {
                if (node.name.type === 'JSXIdentifier' && node.name.name === 'ref' && isStringRef(node.value)) {
                    context.report({ messageId: 'default', node });
                }
            },
        };
    },
};
