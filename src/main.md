# `src/main.tsx`

> Companion doc for [`main.tsx`](./main.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

App bootstrap and the only frontend entry: loads the three style layers (`theme.css`, `customization.css`, `cathedral.css`) plus `index.css`, calls `resetCharacterRouteOnReload()`, creates a hash-history TanStack Router (`createHashHistory`) from the generated `routeTree.gen.ts`, registers the router type, and renders `<RouterProvider>` in StrictMode. Hash history is why production URLs look like `#/character/<seed>`.

Kind: **Project file** · 29 lines · 1 KiB.

From the file itself: “Register the router instance for type safety”

## Key contents

- See the source file.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/styles/theme.css`](./styles/theme.md)
- [`src/styles/customization.css`](./styles/customization.md)
- [`src/styles/cathedral.css`](./styles/cathedral.md)
- [`src/index.css`](./index.md)
- [`src/routeTree.gen.ts`](./routeTree.gen.md)
- [`src/routes/-resetCharacterRouteOnReload.ts`](./routes/-resetCharacterRouteOnReload.md)
- External packages: `@tanstack/react-router`, `react`, `react-dom/client`.

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Follow the conventions of neighbouring files in the same folder.

## Related

- Master index [FILE_GUIDE.md](../FILE_GUIDE.md)
