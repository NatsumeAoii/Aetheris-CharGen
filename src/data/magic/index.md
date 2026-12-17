# `src/data/magic/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — magic data (spell catalogue and magical hazards) merged into skills by `MagicEngine`. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 3 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./hazards`
- re-exports `./spells`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/magic/hazards.ts`](./hazards.md)
- [`src/data/magic/spells.ts`](./spells.md)

## Used by

- [`src/logic/MagicEngine.ts`](../../logic/MagicEngine.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
