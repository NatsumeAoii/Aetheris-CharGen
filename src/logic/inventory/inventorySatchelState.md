# `src/logic/inventory/inventorySatchelState.ts`

> Companion doc for [`inventorySatchelState.ts`](./inventorySatchelState.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Satchel capacity arithmetic shared by the move engine, crafting, and context-item injection: capacity is a flat 16 slots plus the `extraSlots` of equipped items only.

Kind: **Engine (inventory logic)** · 77 lines · 2 KiB.

## Key contents

- Exports: `RemovedStorageItem` (interface), `SatchelCapacityState` (interface), `SatchelCapacityRejectDetails` (interface), `getInventoryCapacity` (function), `getEquipmentWithoutSlot` (function), `getSatchelCapacityState` (function), `buildSatchelCapacityRejectDetails` (function).


## How the logic works

- `getInventoryCapacity(equipment)` sums `extraSlots` over equipment values (backpack items never contribute).
- `getSatchelCapacityState(backpackCount, equipment, addedItems)` derives used/free/overflow slots for a hypothetical addition under a given equipment set — callers pass *projected* equipment to account for storage being added or removed.
- `buildSatchelCapacityRejectDetails` packages the overflow state plus which storage items are being removed, for the feedback message builder.
- `getEquipmentWithoutSlot` returns the same reference when the slot is already empty (cheap no-op) or a copy with the slot nulled.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/components/Inventory/InventoryVaultPanel.tsx`](../../components/Inventory/InventoryVaultPanel.md)
- [`src/logic/inventory/InventoryEngine.ts`](./InventoryEngine.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](./InventoryMoveEngine.md)
- [`src/logic/inventory/inventoryContextItems.ts`](./inventoryContextItems.md)
- [`src/logic/inventory/inventoryCrafting.ts`](./inventoryCrafting.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
