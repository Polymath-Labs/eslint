# Polymath Labs React ESLint

The standard ESLint configuration for any React project. It extends `@polymath_labs/eslint-config-typescript` and applies the React rules to `.jsx` and `.tsx` files.

## Requirements

- ESLint 10.4 or later, with flat config (`eslint.config.js`)
- Node.js 22.13 or later
- TypeScript 4.8.4 up to 6.0.x (the range typescript-eslint supports)

## Installation

```bash
npm install -D eslint @polymath_labs/eslint-config-react @polymath_labs/eslint-config-typescript @polymath_labs/eslint-config-node typescript
```

## Usage

Create `eslint.config.js` in the project root:

```javascript
import { defineConfig } from 'eslint/config';
import PolymathLabsReactConfig from '@polymath_labs/eslint-config-react';

export default defineConfig([
    PolymathLabsReactConfig,
]);
```
