# `src/data/mechanics/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 6 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./achievements`
- re-exports `./afflictions`
- re-exports `./crimes`
- re-exports `./feats`
- re-exports `./martialArts`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/mechanics/achievements.ts`](./achievements.md)
- [`src/data/mechanics/afflictions.ts`](./afflictions.md)
- [`src/data/mechanics/crimes.ts`](./crimes.md)
- [`src/data/mechanics/feats.ts`](./feats.md)
- [`src/data/mechanics/martialArts.ts`](./martialArts.md)

## Used by

- [`src/logic/MechanicsEngine.ts`](../../logic/MechanicsEngine.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
