# `vite.config.ts`

> Companion doc for [`vite.config.ts`](./vite.config.ts) · Index of all per-file docs: [FILE_GUIDE.md](./FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Vite config: React plugin + TanStackRouterVite (`autoCodeSplitting:false` because an apostrophe in the workspace path breaks its generated import, route tree written to `src/routeTree.gen.ts`, route files `buildCharacterDestination` and `.test` ignored), injects `VITE_APP_VERSION` from `package.json`, `base:'./'` for static/GitHub Pages hosting, and `manualChunks` splitting react-icons subsets, recharts and each `src/data/*` domain (e.g. `data-character-skills`, `data-inventory-weapons`). `server.allowedHosts` is intentionally empty — add tunnel hosts locally, do not commit personal ones.

Kind: **Project file** · 71 lines · 4 KiB.

From the file itself: “https://vite.dev/config/”

## Key contents

- Exports: a default export.

## Depends on

- No resolved internal imports.
- External packages: `@tanstack/router-plugin/vite`, `@vitejs/plugin-react`, `node:fs`, `vite`.

## Used by

- Tooling entry point (read by npm/Vite/ESLint/CI directly, not imported from code).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](./FILE_GUIDE.md)
