# `tsconfig.json`

> Companion doc for [`tsconfig.json`](./tsconfig.json) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Solution-style root tsconfig: no files of its own, references `tsconfig.app.json` (src) and `tsconfig.node.json` (Vite config). `npm run build` type-checks via `tsc -b`.

Kind: **Project file** · 8 lines · 0 KiB.

## Key contents

- Keys found: `files`, `references`, `path`.

## Depends on

- No resolved internal imports.

## Used by

- Tooling entry point (read by npm/Vite/ESLint/CI directly, not imported from code).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](./FILE_GUIDE.md)
