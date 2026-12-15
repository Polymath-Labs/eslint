'use strict';

const { getComponentStaticAssignment, getDefinitionNode, isFunctionNode } = require('../utils/react');

// Carries forward `react-x/no-default-props` (removed upstream in eslint-plugin-react-x 3.0).
// React 19 ignores `defaultProps` on function components.
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: "disallow 'defaultProps' on function components in favor of default parameters",
            recommended: false,
        },
        messages: {
            default: '[Deprecated] Use ES6 default parameters instead.',
        },
        schema: [],
    },
    create(context) {
        if (!context.sourceCode.text.includes('defaultProps')) {
            return {};
        }
        return {
            AssignmentExpression(node) {
                const assignment = getComponentStaticAssignment(node, 'defaultProps');
                if (!assignment) {
                    return;
                }
                if (isFunctionNode(getDefinitionNode(context, assignment.object.name, node))) {
                    context.report({ messageId: 'default', node: assignment.property });
                }
            },
        };
    },
};
