# `src/data/inventory/slots.ts`

> Companion doc for [`slots.ts`](./slots.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Canonical equipment-slot list: ordered `INVENTORY_EQUIPMENT_SLOTS` (satisfies `ItemSlot[]`), the slot set + `isItemSlot` guard, human slot labels, and ghost-icon names per empty slot. Movement/equip validation everywhere keys off this file.

Kind: **Static data module** · 80 lines · 2 KiB.

## Key contents

- Exports: `INVENTORY_EQUIPMENT_SLOTS` (const), `INVENTORY_EQUIPMENT_SLOT_SET` (const), `EQUIPMENT_SLOT_LABELS` (const), `SLOT_GHOST_ICONS` (const), `isItemSlot` (function).
- First/main export declaration: `export const INVENTORY_EQUIPMENT_SLOTS … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/data/inventory/icons.ts`](./icons.md)

## Used by

- [`src/components/Inventory/InventorySlot.tsx`](../../components/Inventory/InventorySlot.md)
- [`src/components/Inventory/InventoryVaultPanel.tsx`](../../components/Inventory/InventoryVaultPanel.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../../logic/inventory/InventoryMoveEngine.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
