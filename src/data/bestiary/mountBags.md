# `src/data/bestiary/mountBags.ts`

> Companion doc for [`mountBags.ts`](./mountBags.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 1,162 lines · 97 KiB.

From the file itself: “A single bag variant available for a specific mount group. Bags without a price are obtainable only through quests, drops, or events.”

## Key contents

- Exports: `MountBagRarity` (type), `MountBagVariant` (interface), `MountBagTier` (interface), `MountBagDef` (interface), `MOUNT_BAGS` (const).
- First/main export declaration: `export const MOUNT_BAGS … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/bestiary/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/logic/BestiaryEngine.ts`](../../logic/BestiaryEngine.md)
  - [`src/logic/bestiaryCatalog.ts`](../../logic/bestiaryCatalog.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
  - [`test/logic/BestiaryEngine.test.ts`](../../../test/logic/BestiaryEngine.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/bestiary/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
