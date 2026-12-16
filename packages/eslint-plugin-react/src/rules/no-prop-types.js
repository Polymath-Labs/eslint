'use strict';

const {
    getComponentStaticAssignment,
    getDefinitionNode,
    isClassComponent,
    isFunctionNode,
} = require('../utils/react');

// Carries forward `react-x/no-prop-types` (removed upstream in eslint-plugin-react-x 3.0).
// React 19 no longer checks `propTypes`.
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: "disallow 'propTypes' in favor of TypeScript or another type-checking solution",
            recommended: false,
        },
        messages: {
            default: '[Deprecated] Use TypeScript or another type-checking solution instead.',
        },
        schema: [],
    },
    create(context) {
        if (!context.sourceCode.text.includes('propTypes')) {
            return {};
        }
        return {
            AssignmentExpression(node) {
                const assignment = getComponentStaticAssignment(node, 'propTypes');
                if (!assignment) {
                    return;
                }
                const definition = getDefinitionNode(context, assignment.object.name, node);
                if (isFunctionNode(definition) || isClassComponent(definition)) {
                    context.report({ messageId: 'default', node: assignment.property });
                }
            },
            PropertyDefinition(node) {
                if (!node.static || node.computed || node.key.type !== 'Identifier' || node.key.name !== 'propTypes') {
                    return;
                }
                if (isClassComponent(node.parent.parent)) {
                    context.report({ messageId: 'default', node });
                }
            },
        };
    },
};
