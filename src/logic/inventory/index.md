# `src/logic/inventory/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Barrel for the inventory logic folder: re-exports the public surface other layers may import — InventoryEngine, InventoryExpansionEngine, the move engine (functions + request/result types), move feedback, context-item injection, crafting (state builder + craft + result type), and CapacityUtils' `calculateMaxWeight`. Internal helpers (`inventoryItemMetadata`, `inventorySatchelState` internals, expansion formatters/scoring) are deliberately not re-exported and are imported by path within the folder.

Kind: **Barrel file** · 9 lines · 1 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./InventoryEngine`
- re-exports `./InventoryExpansionEngine`
- re-exports `./InventoryMoveEngine`
- re-exports `./InventoryMoveEngine`
- re-exports `./inventoryMoveFeedback`
- re-exports `./inventoryContextItems`
- re-exports `./inventoryCrafting`
- re-exports `./CapacityUtils`


## How the logic works

- Consumers outside `src/logic/inventory/` should import from this barrel (or the specific leaf module) rather than reaching into internal helpers.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/inventory/InventoryEngine.ts`](./InventoryEngine.md)
- [`src/logic/inventory/InventoryExpansionEngine.ts`](./InventoryExpansionEngine.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](./InventoryMoveEngine.md)
- [`src/logic/inventory/inventoryMoveFeedback.ts`](./inventoryMoveFeedback.md)
- [`src/logic/inventory/inventoryContextItems.ts`](./inventoryContextItems.md)
- [`src/logic/inventory/inventoryCrafting.ts`](./inventoryCrafting.md)
- [`src/logic/inventory/CapacityUtils.ts`](./CapacityUtils.md)

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
