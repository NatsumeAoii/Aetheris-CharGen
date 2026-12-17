# `src/components/Inventory/InventorySlot.tsx`

> Companion doc for [`InventorySlot.tsx`](./InventorySlot.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **React component (inventory UI)** · 428 lines · 17 KiB.

## Key contents

- Exports: `InventorySlot` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/icons.ts`](../../data/inventory/icons.md)
- [`src/data/inventory/slots.ts`](../../data/inventory/slots.md)
- [`src/lib/rarityUtils.ts`](../../lib/rarityUtils.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../../logic/inventory/InventoryMoveEngine.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/components/Inventory/itemTooltipRows.ts`](./itemTooltipRows.md)
- [`src/components/Inventory/tooltipPosition.ts`](./tooltipPosition.md)
- External packages: `react`, `react-dom`.

## Used by

- [`src/components/Inventory/InventoryVaultPanel.tsx`](./InventoryVaultPanel.md)
- [`src/components/Inventory/index.ts`](./index.md)
- [`test/components/Inventory/InventorySlot.test.ts`](../../../test/components/Inventory/InventorySlot.test.md)

## Tests

- Mirror test: [`test/components/Inventory/InventorySlot.test.ts`](../../../test/components/Inventory/InventorySlot.test.md)

## Editing guidance

- Presentational only: render the `Character` passed in / read from the store and emit move/craft requests — placement rules live in `logic/inventory/InventoryMoveEngine.ts`.
- Reuse the shared controls in `src/components/ui/` (search, secondary tabs, disclosures) and `lib/generatedEntryUtils.ts` instead of panel-local variants.
- Slot rendering keys off `data/inventory/slots.ts`; keep tooltip behaviour in `itemTooltipRows.ts`/`tooltipPosition.ts` testable and covered by `test/components/Inventory/`.

## Related

- Folder barrel [`src/components/Inventory/index.ts`](./index.md)
- Mirror test [`test/components/Inventory/InventorySlot.test.ts`](../../../test/components/Inventory/InventorySlot.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
