# `eslint.config.js`

> Companion doc for [`eslint.config.js`](./eslint.config.js) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

ESLint 9 flat config for `**/*.{ts,tsx}`: JS + typescript-eslint recommended, react-hooks and react-refresh/Vite rules, browser globals; `no-unused-vars` is an error except `_`-prefixed names. Ignores `dist` and `.kilo/**`.

Kind: **Project file** · 30 lines · 1 KiB.

From the file itself: “']), { files: ['*”

## Key contents

- Exports: a default export.

## Depends on

- No resolved internal imports.
- External packages: `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint/config`, `globals`, `typescript-eslint`.

## Used by

- Tooling entry point (read by npm/Vite/ESLint/CI directly, not imported from code).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](./FILE_GUIDE.md)
