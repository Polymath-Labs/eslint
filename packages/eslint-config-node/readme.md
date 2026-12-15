# Polymath Labs Node ESLint

The standard ESLint configuration for any Node project. As far as ESLint is concerned, React development also happens on Node, so this configuration suits any `.js` project.

> Tip: look for the other `@polymath_labs/eslint-config-*` libraries for more specialized use cases.

## Requirements

- ESLint 10.4 or later, with flat config (`eslint.config.js`)
- Node.js 22.13 or later

## Installation

```bash
npm install -D eslint @polymath_labs/eslint-config-node
```

## Usage

Create `eslint.config.js` in the project root:

```javascript
import { defineConfig } from 'eslint/config';
import PolymathLabsNodeConfig from '@polymath_labs/eslint-config-node';

export default defineConfig([
    PolymathLabsNodeConfig,
]);
```
