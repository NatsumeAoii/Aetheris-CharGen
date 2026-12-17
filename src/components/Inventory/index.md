# `src/components/Inventory/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels). State changes flow through the character store into `logic/inventory/*` engines.

Kind: **Barrel file** · 3 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./InventoryPanel`
- re-exports `./InventorySlot`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Inventory/InventoryPanel.tsx`](./InventoryPanel.md)
- [`src/components/Inventory/InventorySlot.tsx`](./InventorySlot.md)

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
