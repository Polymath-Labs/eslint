'use strict';

const COMPONENT_BASES = new Set(['Component', 'PureComponent']);

/**
 * Name of the React base class a class extends (`Component` or `PureComponent`), or null.
 * Matches `extends Component` and `extends React.Component` (any namespace).
 */
function getReactBaseClassName(classNode) {
    const superClass = classNode && classNode.superClass;
    if (!superClass) {
        return null;
    }
    if (superClass.type === 'Identifier' && COMPONENT_BASES.has(superClass.name)) {
        return superClass.name;
    }
    if (superClass.type === 'MemberExpression'
        && !superClass.computed
        && superClass.property.type === 'Identifier'
        && COMPONENT_BASES.has(superClass.property.name)) {
        return superClass.property.name;
    }
    return null;
}

function isClassComponent(node) {
    return Boolean(node)
        && (node.type === 'ClassDeclaration' || node.type === 'ClassExpression')
        && getReactBaseClassName(node) !== null;
}

function isFunctionNode(node) {
    return Boolean(node)
        && (node.type === 'FunctionDeclaration'
            || node.type === 'FunctionExpression'
            || node.type === 'ArrowFunctionExpression');
}

/** A component name: starts with an uppercase letter. */
function isComponentName(name) {
    return typeof name === 'string' && /^[A-Z]/.test(name);
}

function findVariable(scope, name) {
    for (let current = scope; current; current = current.upper) {
        const variable = current.set.get(name);
        if (variable) {
            return variable;
        }
    }
    return null;
}

/**
 * The node that defines `name` where it is used: a function or class declaration,
 * or the initializer of `const Name = ...` (unwrapping `memo(...)`/`forwardRef(...)`-style calls).
 */
function getDefinitionNode(context, name, fromNode) {
    const variable = findVariable(context.sourceCode.getScope(fromNode), name);
    const def = variable && variable.defs[0];
    if (!def) {
        return null;
    }
    if (def.type === 'FunctionName' || def.type === 'ClassName') {
        return def.node;
    }
    if (def.type === 'Variable' && def.node.init) {
        let init = def.node.init;
        while (init.type === 'CallExpression' && init.arguments.length > 0) {
            init = init.arguments[0];
        }
        return init;
    }
    return null;
}

/** `Name.<property> = ...` where Name is component-named: returns { object, property } or null. */
function getComponentStaticAssignment(node, propertyName) {
    if (node.operator !== '=' || node.left.type !== 'MemberExpression' || node.left.computed) {
        return null;
    }
    const { object, property } = node.left;
    if (object.type !== 'Identifier' || !isComponentName(object.name)) {
        return null;
    }
    if (property.type !== 'Identifier' || property.name !== propertyName) {
        return null;
    }
    return { object, property };
}

module.exports = {
    getComponentStaticAssignment,
    getDefinitionNode,
    getReactBaseClassName,
    isClassComponent,
    isFunctionNode,
};
