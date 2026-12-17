# `src/components/Inventory/InventoryStablePanel.tsx`

> Companion doc for [`InventoryStablePanel.tsx`](./InventoryStablePanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **React component (inventory UI)** · 339 lines · 14 KiB.

## Key contents

- Exports: `InventoryStablePanel` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/bestiaryCatalog.ts`](../../logic/bestiaryCatalog.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/lib/generatedEntryUtils.ts`](../../lib/generatedEntryUtils.md)
- [`src/components/ui/CategoryDisclosure.tsx`](../ui/CategoryDisclosure.md)
- External packages: `react`.

## Used by

- [`src/components/Inventory/InventoryPanel.tsx`](./InventoryPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Presentational only: render the `Character` passed in / read from the store and emit move/craft requests — placement rules live in `logic/inventory/InventoryMoveEngine.ts`.
- Reuse the shared controls in `src/components/ui/` (search, secondary tabs, disclosures) and `lib/generatedEntryUtils.ts` instead of panel-local variants.
- Slot rendering keys off `data/inventory/slots.ts`; keep tooltip behaviour in `itemTooltipRows.ts`/`tooltipPosition.ts` testable and covered by `test/components/Inventory/`.

## Related

- Folder barrel [`src/components/Inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
