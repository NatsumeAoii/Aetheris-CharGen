# `src/components/Inventory/InventoryVaultPanel.tsx`

> Companion doc for [`InventoryVaultPanel.tsx`](./InventoryVaultPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **React component (inventory UI)** · 309 lines · 16 KiB.

## Key contents

- Exports: `InventoryVaultPanel` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/slots.ts`](../../data/inventory/slots.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../../logic/inventory/InventoryMoveEngine.md)
- [`src/logic/inventory/inventorySatchelState.ts`](../../logic/inventory/inventorySatchelState.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/components/Inventory/CurrencyDisplay.tsx`](./CurrencyDisplay.md)
- [`src/components/Inventory/InventorySlot.tsx`](./InventorySlot.md)
- [`src/components/Inventory/stackInventoryItems.ts`](./stackInventoryItems.md)
- External packages: `react`.

## Used by

- [`src/components/Inventory/InventoryPanel.tsx`](./InventoryPanel.md)
- [`test/components/Inventory/InventoryVaultPanel.test.ts`](../../../test/components/Inventory/InventoryVaultPanel.test.md)

## Tests

- Mirror test: [`test/components/Inventory/InventoryVaultPanel.test.ts`](../../../test/components/Inventory/InventoryVaultPanel.test.md)

## Editing guidance

- Presentational only: render the `Character` passed in / read from the store and emit move/craft requests — placement rules live in `logic/inventory/InventoryMoveEngine.ts`.
- Reuse the shared controls in `src/components/ui/` (search, secondary tabs, disclosures) and `lib/generatedEntryUtils.ts` instead of panel-local variants.
- Slot rendering keys off `data/inventory/slots.ts`; keep tooltip behaviour in `itemTooltipRows.ts`/`tooltipPosition.ts` testable and covered by `test/components/Inventory/`.

## Related

- Folder barrel [`src/components/Inventory/index.ts`](./index.md)
- Mirror test [`test/components/Inventory/InventoryVaultPanel.test.ts`](../../../test/components/Inventory/InventoryVaultPanel.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
