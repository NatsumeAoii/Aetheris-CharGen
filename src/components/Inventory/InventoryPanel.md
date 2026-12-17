# `src/components/Inventory/InventoryPanel.tsx`

> Companion doc for [`InventoryPanel.tsx`](./InventoryPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **React component (inventory UI)** · 111 lines · 4 KiB.

## Key contents

- Exports: `InventoryPanel` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../../logic/inventory/InventoryMoveEngine.md)
- [`src/logic/inventory/inventoryCrafting.ts`](../../logic/inventory/inventoryCrafting.md)
- [`src/logic/bestiaryCatalog.ts`](../../logic/bestiaryCatalog.md)
- [`src/hooks/usePersistedTab.ts`](../../hooks/usePersistedTab.md)
- [`src/components/ui/SecondaryTabs.tsx`](../ui/SecondaryTabs.md)
- [`src/components/Inventory/InventoryVaultPanel.tsx`](./InventoryVaultPanel.md)
- [`src/components/Inventory/InventoryCraftingPanel.tsx`](./InventoryCraftingPanel.md)
- [`src/components/Inventory/InventoryStablePanel.tsx`](./InventoryStablePanel.md)
- External packages: `react`.

## Used by

- [`src/components/Inventory/index.ts`](./index.md)
- [`src/routes/character.$id.tsx`](../../routes/character.$id.md)
- [`test/components/Inventory/InventoryPanel.test.ts`](../../../test/components/Inventory/InventoryPanel.test.md)

## Tests

- Mirror test: [`test/components/Inventory/InventoryPanel.test.ts`](../../../test/components/Inventory/InventoryPanel.test.md)

## Editing guidance

- Presentational only: render the `Character` passed in / read from the store and emit move/craft requests — placement rules live in `logic/inventory/InventoryMoveEngine.ts`.
- Reuse the shared controls in `src/components/ui/` (search, secondary tabs, disclosures) and `lib/generatedEntryUtils.ts` instead of panel-local variants.
- Slot rendering keys off `data/inventory/slots.ts`; keep tooltip behaviour in `itemTooltipRows.ts`/`tooltipPosition.ts` testable and covered by `test/components/Inventory/`.

## Related

- Folder barrel [`src/components/Inventory/index.ts`](./index.md)
- Mirror test [`test/components/Inventory/InventoryPanel.test.ts`](../../../test/components/Inventory/InventoryPanel.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
