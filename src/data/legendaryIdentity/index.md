# `src/data/legendaryIdentity/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Barrel module re-exporting this folder's public API.

Kind: **Barrel file** · 10 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./tags`
- re-exports `./combinationRules`
- re-exports `./registry`
- re-exports `./origins`
- re-exports `./ancestry`
- re-exports `./identity`
- re-exports `./relics`
- re-exports `./public`
- re-exports `./future`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/legendaryIdentity/tags.ts`](./tags.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](./combinationRules.md)
- [`src/data/legendaryIdentity/registry.ts`](./registry.md)
- [`src/data/legendaryIdentity/origins/index.ts`](./origins/index.md)
- [`src/data/legendaryIdentity/ancestry/index.ts`](./ancestry/index.md)
- [`src/data/legendaryIdentity/identity/index.ts`](./identity/index.md)
- [`src/data/legendaryIdentity/relics/index.ts`](./relics/index.md)
- [`src/data/legendaryIdentity/public/index.ts`](./public/index.md)
- [`src/data/legendaryIdentity/future/index.ts`](./future/index.md)

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
