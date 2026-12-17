# `src/types/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Central shared contracts for the whole app: `Stats`/`Affinities`, `RaceData`/`RoleData`, ranked skills/titles, `Item`/`ItemMetadata`/`Inventory` (slots, currency, weight), `CategorizedCharactersStats`/DPS, `ItemType`/`ItemRarity`/`ItemSlot` unions, and the full `Character` shape — plus re-exports of `./legendaryIdentity`. Almost every engine, data file and panel depends on these types; change them carefully.

Kind: **Type definitions** · 246 lines · 7 KiB.

From the file itself: “Hobby, loves, hates, favourite food/drink, and catchphrase (see data/identity/flavourSheet).”

## Key contents

- Exports: `Stats` (type), `Affinities` (type), `EntityData` (interface), `RaceData` (type), `RoleData` (type), `RankedItem` (interface), `Dps` (interface), `CategorizedCharactersStats` (interface), `ItemType` (type), `ItemRarity` (type), `ItemSlot` (type), `ItemStatEffect` (interface), `ItemEffect` (type), `ItemMechanicTier` (type), `ItemMetadata` (interface), `Item` (interface), `Inventory` (interface), `GeneratedVariant` (interface), `GeneratedPoolEntry` (interface), `GeneratedIdentity` (interface), `GeneratedWorldContext` (interface), `GeneratedMagic` (interface), `GeneratedMechanics` (interface), `GeneratedBestiary` (interface), `GeneratedInventoryContext` (interface), `CharacterExpansions` (interface), `CharacterCore` (type), `Character` (type) — and 1 more.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/potionStats.ts`](./potionStats.md)
- [`src/types/legendaryIdentity.ts`](./legendaryIdentity.md)

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../components/panels/IdentityPanel.md)
- [`src/components/Inventory/InventoryCraftingPanel.tsx`](../components/Inventory/InventoryCraftingPanel.md)
- [`src/components/Inventory/InventoryPanel.tsx`](../components/Inventory/InventoryPanel.md)
- [`src/components/Inventory/InventorySlot.tsx`](../components/Inventory/InventorySlot.md)
- [`src/components/Inventory/InventoryStablePanel.tsx`](../components/Inventory/InventoryStablePanel.md)
- [`src/components/Inventory/InventoryVaultPanel.tsx`](../components/Inventory/InventoryVaultPanel.md)
- [`src/components/Inventory/itemTooltipRows.ts`](../components/Inventory/itemTooltipRows.md)
- [`src/components/Inventory/stackInventoryItems.ts`](../components/Inventory/stackInventoryItems.md)
- [`src/components/Layout/CharacterShell.tsx`](../components/Layout/CharacterShell.md)
- [`src/components/Layout/IdentityRail.tsx`](../components/Layout/IdentityRail.md)
- [`src/components/Layout/ProfileLayout.tsx`](../components/Layout/ProfileLayout.md)
- [`src/components/panels/LegendaryIdentityPanel.tsx`](../components/panels/LegendaryIdentityPanel.md)
- [`src/components/panels/LorePanel.tsx`](../components/panels/LorePanel.md)
- [`src/components/panels/MechanicsPanel.tsx`](../components/panels/MechanicsPanel.md)
- [`src/components/panels/OverviewPanel.tsx`](../components/panels/OverviewPanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
- …and 59 more (search imports of this path; see FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Treat changes as breaking API changes: search all implementers/consumers (`Character`, `Item`, pools) and run `npm run build` to type-check the blast radius.
- Prefer extending unions/optional fields over renaming existing keys — saved seeds/history snapshots and item metadata already in the wild use these names.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
