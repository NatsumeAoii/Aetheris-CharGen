# `src/data/bestiary/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 7 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./mounts`
- re-exports `./mountBags`
- re-exports `./pets`
- re-exports `./summons`
- re-exports `./companionNames`
- re-exports `./dreadBeasts`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/bestiary/mounts.ts`](./mounts.md)
- [`src/data/bestiary/mountBags.ts`](./mountBags.md)
- [`src/data/bestiary/pets.ts`](./pets.md)
- [`src/data/bestiary/summons.ts`](./summons.md)
- [`src/data/bestiary/companionNames.ts`](./companionNames.md)
- [`src/data/bestiary/dreadBeasts.ts`](./dreadBeasts.md)

## Used by

- [`src/logic/BestiaryEngine.ts`](../../logic/BestiaryEngine.md)
- [`src/logic/bestiaryCatalog.ts`](../../logic/bestiaryCatalog.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
- [`test/logic/BestiaryEngine.test.ts`](../../../test/logic/BestiaryEngine.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
