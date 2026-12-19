# Chronia

## Purpose of This Project

Chronia provides functions for easily manipulating dates and times in Node.js/JavaScript.
This library has the following features:

- Manipulates the standard Date object
- Provides only side-effect-free functions
- Written in TypeScript for type safety, with additional validation for safe use when called from JavaScript
- Implements only frequently used features, aiming for a lightweight library independent of other libraries

## Command List

- `pnpm install`: Installs dependencies
- `pnpm build`: Builds and generates output in `dist/`
- `pnpm test`: Run unit tests
- `pnpm test:coverage`: Run unit tests with coverage reporting
- `pnpm test:mutation`: Run mutation testing with Stryker (report in `reports/mutation/`)
- `pnpm typecheck`: Type-check `src/` and `tests/` with `tsc --noEmit`
- `pnpm lint`: Run code and documentation linting
- `pnpm lint:fix`: Run code and documentation linting and apply automatic fixes

## General Guidelines

- Code and documentation output in English
- **Package Manager**: This project exclusively uses `pnpm`. Always use `pnpm` commands, not `npm`.
