# Polymath Labs TypeScript ESLint

The standard ESLint configuration for any TypeScript project. It extends `@polymath_labs/eslint-config-node` and applies the TypeScript rules to `.ts`, `.tsx`, `.cts` and `.mts` files.

## Requirements

- ESLint 10.4 or later, with flat config (`eslint.config.js`)
- Node.js 22.13 or later
- TypeScript 4.8.4 up to 6.0.x (the range typescript-eslint supports)
- A `tsconfig.json` that covers the linted files (the config uses typed linting through `projectService`)

## Installation

```bash
npm install -D eslint @polymath_labs/eslint-config-typescript @polymath_labs/eslint-config-node typescript
```

## Usage

Create `eslint.config.js` in the project root:

```javascript
import { defineConfig } from 'eslint/config';
import PolymathLabsTsConfig from '@polymath_labs/eslint-config-typescript';

export default defineConfig([
    PolymathLabsTsConfig,
]);
```
