# `package.json`

> Companion doc for [`package.json`](./package.json) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

npm manifest (`fantasy-character-generator`, private, ESM, Node >=22). Scripts: `dev`/`build` (`tsc -b && vite build`)/`lint`/`preview`/`test`/`test:watch`/`test:coverage`. Runtime deps: React 19, TanStack Router, Zustand, react-hook-form + Valibot, cmdk, vaul, sonner, recharts, react-icons, html-to-image; dev: Vite 7, TypeScript 5.9, Vitest 2, Tailwind v4, ESLint 9, Testing Library, jsdom.

Kind: **Project file** · 60 lines · 2 KiB.

## Key contents

- Keys found: `name`, `private`, `version`, `description`, `type`, `license`, `engines`, `node`, `scripts`, `dev`, `build`, `lint`, `preview`, `test`, `dependencies`, `cmdk`, `html-to-image`, `react`, `react-dom`, `react-hook-form`, `react-icons`, `recharts`, `sonner`, `valibot` (+15 more).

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
