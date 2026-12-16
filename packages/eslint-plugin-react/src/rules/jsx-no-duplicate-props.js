'use strict';

// Carries forward `react-x/jsx-no-duplicate-props` (removed upstream in eslint-plugin-react-x 3.0).
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'disallow duplicate props in JSX elements',
            recommended: false,
        },
        messages: {
            default: 'This JSX property is assigned multiple times.',
        },
        schema: [],
    },
    create(context) {
        return {
            JSXOpeningElement(node) {
                const seen = new Set();
                for (const attribute of node.attributes) {
                    if (attribute.type !== 'JSXAttribute' || attribute.name.type !== 'JSXIdentifier') {
                        continue;
                    }
                    const { name } = attribute.name;
                    if (seen.has(name)) {
                        context.report({ messageId: 'default', node: attribute });
                    } else {
                        seen.add(name);
                    }
                }
            },
        };
    },
};
