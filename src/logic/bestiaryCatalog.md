# `src/logic/bestiaryCatalog.ts`

> Companion doc for [`bestiaryCatalog.ts`](./bestiaryCatalog.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Deterministic catalogue builders for UI selectors (the Stable panel's mount/pet options and mount-gear lists). Unlike BestiaryEngine's seeded generation, these enumerate data entries directly with variant index 0 by default, so option lists are stable.

Kind: **Engine (generation logic)** · 158 lines · 5 KiB.

## Key contents

- Exports: `BestiaryProfile` (type), `createMountEntry` (function), `createPetEntry` (function), `getAvailableMountEntries` (function), `getAvailablePetEntries` (function), `getMountGearEntries` (function).


## How the logic works

- `createMountEntry`/`createPetEntry` convert one definition + variant (default: first variant) into a display entry, mirroring BestiaryEngine's metadata (stats/bonus with variant-over-group fallbacks) but without randomness or given names.
- `getAvailableMountEntries`/`getAvailablePetEntries` filter by tier and availability exactly like the engine, except the tier ceiling is the *maximum* of the bracket's tiers (`maxTierForLevel`) rather than a drawn tier — the catalogue shows everything the engine could ever roll at that level.
- Every variant of every available definition becomes an option (flatMap over variant indexes); `getMountGearEntries` returns all variants of the mount bag tiers up to the level's tier cap for one mount.
- Dread beasts are intentionally absent: they are a generated display section, not a selectable companion, so the Stable panel shows the generated dread directly without catalogue options.
- Availability semantics match BestiaryEngine (`ALL_*` pass; SPECIFIC_* exact match), duplicating the helper locally instead of sharing it.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/bestiary/index.ts`](../data/bestiary/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)

## Used by

- [`src/components/Inventory/InventoryPanel.tsx`](../components/Inventory/InventoryPanel.md)
- [`src/components/Inventory/InventoryStablePanel.tsx`](../components/Inventory/InventoryStablePanel.md)
- [`test/logic/BestiaryEngine.test.ts`](../../test/logic/BestiaryEngine.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
