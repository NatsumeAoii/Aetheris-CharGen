# `src/components/Inventory/tooltipPosition.ts`

> Companion doc for [`tooltipPosition.ts`](./tooltipPosition.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **React component (inventory UI)** · 73 lines · 2 KiB.

## Key contents

- Exports: `TooltipAnchorRect` (interface), `TooltipSize` (interface), `TooltipViewport` (interface), `TooltipPosition` (interface), `calculateTooltipPosition` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/components/Inventory/InventorySlot.tsx`](./InventorySlot.md)
- [`test/components/Inventory/tooltipPosition.test.ts`](../../../test/components/Inventory/tooltipPosition.test.md)

## Tests

- Mirror test: [`test/components/Inventory/tooltipPosition.test.ts`](../../../test/components/Inventory/tooltipPosition.test.md)

## Editing guidance

- Presentational only: render the `Character` passed in / read from the store and emit move/craft requests — placement rules live in `logic/inventory/InventoryMoveEngine.ts`.
- Reuse the shared controls in `src/components/ui/` (search, secondary tabs, disclosures) and `lib/generatedEntryUtils.ts` instead of panel-local variants.
- Slot rendering keys off `data/inventory/slots.ts`; keep tooltip behaviour in `itemTooltipRows.ts`/`tooltipPosition.ts` testable and covered by `test/components/Inventory/`.

## Related

- Folder barrel [`src/components/Inventory/index.ts`](./index.md)
- Mirror test [`test/components/Inventory/tooltipPosition.test.ts`](../../../test/components/Inventory/tooltipPosition.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
