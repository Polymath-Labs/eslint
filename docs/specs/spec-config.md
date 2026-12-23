---
specs_root: docs/specs
spec_layout: 3

skills:
  build:
    configs: polymath-dev:eslint           # the published eslint-config-* packages
    plugin: polymath-dev:common            # rules in packages/eslint-plugin-react, plain JavaScript
  dev_test: "`npm test` from the repo root — plugin rule tests, config loading, integration and the rules snapshot"
  functional_test: "tests/integration.test.js and tests/rules-snapshot.test.js, both part of `npm test`, lint real code with the configs"
  scenario_automation: n/a
  ui_verification: n/a — no UI
  design: n/a — no UI
  tech_design: defaults, plus RULES_BACKLOG.md for how each rule was carried forward
  ops_deploy: "the Publish workflow (.github/workflows/publish.yml), approved through the `npm` environment"
  code_review:
    checklists: [polymath-dev:eslint, polymath-dev:npm-update, polymath-dev:ops]

nfr_domains: [security, reliability, usability, operations]

release:
  branching: trunk-based — short-lived branches merged to `master` by pull request
  tag_format: v<major>.<minor>.<patch>
  default_audience: engineers
---

# Polymath Labs ESLint Configurations — Spec Configuration

## Purpose

This repo publishes the Polymath Labs ESLint packages to npm: the node, typescript and react
configs and the react plugin. Other projects install them, so a change here changes what passes
lint elsewhere.

## Skills & Tooling

- **Build** — `polymath-dev:eslint` describes how projects use these configs, so the two must
  agree. The packages are plain JavaScript that ESLint loads directly; there is no build step.
- **Dev testing** — `npm test`. The rules snapshot (`tests/rules.snapshot.json`) records every
  resolved rule. When a rule is meant to change, run `npm run test:rules:update` and review the
  snapshot diff as part of the change.
- **Functional validation** — the integration and rules snapshot tests, part of `npm test`. Do not
  rely on `npm run test:examples`: the `examples/` projects are not npm workspaces, so it lints
  nothing and still ends without an error.
- **Code review** — `polymath-dev:review-code` with the `eslint`, `npm-update` and `ops`
  checklists.

## Release Process

Short-lived branch, pull request, merge to `master`. CI runs the tests on Node 22.13 and 24.
Publishing a GitHub release, or running the Publish workflow by hand, publishes every package
whose version is not on npm yet. Pre-release versions go to the `next` tag. A published version
cannot be cleanly taken back, so the `npm` environment approval is the last check.

Packages are versioned independently in their own `package.json`.

## Project Decisions

- **Scenario automation** — `n/a`. The packages have no user interface and no deployed service.
- **NFR domains** — `performance` and `compliance` are left out: the packages run at lint time
  and hold no data.
- **Spec tree** — only this file exists so far. `polymath-product:spec-setup` creates the rest
  of `docs/specs/` when the first spec is written.
