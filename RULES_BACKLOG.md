# Rules Backlog

Rules that the ESLint 10 migration could not carry over as they were, because of upstream plugin changes. Revisit them when upstream changes.

## Restored in 3.0.0

- **eslint-plugin-promise:** 7.3 supports ESLint 10. `promisePlugin.configs['flat/recommended']` and the five rules we set (`always-return`, `catch-or-return`, `no-nesting`, `prefer-await-to-callbacks`, `prefer-await-to-then`) are back in the Node config.
- **eslint-plugin-react-hooks:** the pinned canary is replaced by the stable `^7.1.1`, which supports ESLint 10.
- **Rules lost when eslint-plugin-react was replaced:** `jsx-no-target-blank`, `no-unknown-property`, `no-danger-with-children`, `no-find-dom-node` and `no-render-return-value` are enforced again through `eslint-plugin-react-dom` (`no-unsafe-target-blank`, `no-unknown-property`, `no-dangerously-set-innerhtml-with-children`, `no-find-dom-node`, `no-render-return-value`).

## eslint-plugin-react-x 2 → 5

The `@eslint-react` project restructured its plugins between 2.x and 5.x. Where each rule we enforced went:

| Rule in 2.x | Now |
|---|---|
| `react-x/no-useless-fragment` | `react-jsx/no-useless-fragment` (still escalated to `error`) |
| `react-x/jsx-key-before-spread` | `react-jsx/no-key-after-spread` |
| `react-x/jsx-no-comment-textnodes` | `react-jsx/no-comment-textnodes` |
| `react-x/no-useless-forward-ref` | merged into `react-x/no-forward-ref` |
| `react-x/prefer-use-state-lazy-initialization` | merged into `react-x/use-state` |
| `react-x/jsx-uses-react`, `react-x/jsx-uses-vars` | ESLint 10 tracks JSX references natively |
| `react-x/jsx-no-duplicate-props` | removed upstream; now `@polymath_labs/react/jsx-no-duplicate-props` |
| `react-x/no-default-props` | removed upstream; now `@polymath_labs/react/no-default-props` |
| `react-x/no-prop-types` | removed upstream; now `@polymath_labs/react/no-prop-types` |
| `react-x/no-string-refs` | removed upstream; now `@polymath_labs/react/no-string-refs` |
| `react-x/no-redundant-should-component-update` | removed upstream; now `@polymath_labs/react/no-redundant-should-component-update` |

react-x 5 also ships its own copies of the React team's hook rules. We keep `eslint-plugin-react-hooks` and turn the react-x copies off, so each hook problem is reported once.

## eslint-plugin-sonarjs 4.2

4.2 removed ten rules from its recommended set (eight of them are now deprecated upstream). The Node config keeps all ten at `error`, and keeps `sonarjs/no-nested-functions` at the old threshold of 4 (the new default is 5). `sonarjs/no-empty-test-file` no longer limits itself to test files, so it is scoped to `*.test.*`, `*.spec.*` and `__tests__/` files.

## Still open

### Rules from eslint-plugin-react with no ESLint 10 equivalent

`eslint-plugin-react` still has no release that supports ESLint 10 (7.37.5 caps at ESLint 9). These rules have no equivalent in `@eslint-react`:

| Rule | Impact | Notes |
|------|--------|-------|
| `react/no-unescaped-entities` | Low | Catches bare `>`, `"`, `}` in JSX text. Usually surfaced by JSX parser errors. |
| `react/no-is-mounted` | Low | Class component API, long deprecated. |
| `react/require-render-return` | Low | Class component `render()` must return. TypeScript catches this in `.tsx`. |

### @stylistic/jsx-wrap-multilines

`react/jsx-wrap-multilines` supported `"never"` (disallow wrapping parens). `@stylistic/jsx-wrap-multilines` (6.1) still offers only `"ignore"`, `"parens"` and `"parens-new-line"`, so the config uses `"ignore"`. `@stylistic/no-extra-parens` catches most unnecessary parentheses around JSX.

### @stylistic/array-bracket-spacing and @stylistic/object-curly-spacing

`@stylistic/eslint-plugin` 6 deprecates both in favor of `@stylistic/list-style` and prints a deprecation notice when they run. They still work and are kept as they are. Moving to `list-style` is a rule change to decide separately.

### TypeScript 7

`typescript-eslint` 8.76 supports TypeScript `>=4.8.4 <6.1.0`, so the TypeScript config declares that range as its `typescript` peer. Widen it when `typescript-eslint` supports TypeScript 7.
