# `src/types/potionStats.ts`

> Companion doc for [`potionStats.ts`](./potionStats.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Potion stat-block types attached to consumable/potion items (`ItemMetadata.potionStats`); keeps potion effect numbers typed instead of loose metadata strings.

Kind: **Type definitions** · 72 lines · 3 KiB.

From the file itself: “Flat HP/MP/Stamina restoration potions.”

## Key contents

- Exports: `RestoreStats` (interface), `AntidoteStats` (interface), `OilStats` (interface), `ResistanceStats` (interface), `BuffStats` (interface), `PotionStats` (type).

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/inventory/types.ts`](../data/inventory/types.md)
- [`src/logic/inventory/inventoryItemMetadata.ts`](../logic/inventory/inventoryItemMetadata.md)
- [`src/types/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Treat changes as breaking API changes: search all implementers/consumers (`Character`, `Item`, pools) and run `npm run build` to type-check the blast radius.
- Prefer extending unions/optional fields over renaming existing keys — saved seeds/history snapshots and item metadata already in the wild use these names.

## Related

- Folder barrel [`src/types/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
