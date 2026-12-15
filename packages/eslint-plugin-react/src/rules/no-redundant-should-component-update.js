'use strict';

const { getReactBaseClassName } = require('../utils/react');

// Carries forward `react-x/no-redundant-should-component-update` (removed upstream in eslint-plugin-react-x 5.0).
function isShouldComponentUpdate(member) {
    return (member.type === 'MethodDefinition' || member.type === 'PropertyDefinition')
        && !member.computed
        && member.key.type === 'Identifier'
        && member.key.name === 'shouldComponentUpdate';
}

module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: "disallow 'shouldComponentUpdate' when extending 'React.PureComponent'",
            recommended: false,
        },
        messages: {
            default: "'{{componentName}}' does not need 'shouldComponentUpdate' when extending 'React.PureComponent'.",
        },
        schema: [],
    },
    create(context) {
        if (!context.sourceCode.text.includes('shouldComponentUpdate')) {
            return {};
        }
        function check(node) {
            if (getReactBaseClassName(node) !== 'PureComponent') {
                return;
            }
            const componentName = node.id ? node.id.name : 'PureComponent';
            for (const member of node.body.body) {
                if (isShouldComponentUpdate(member)) {
                    context.report({ data: { componentName }, messageId: 'default', node: member });
                }
            }
        }
        return {
            ClassDeclaration: check,
            ClassExpression: check,
        };
    },
};
