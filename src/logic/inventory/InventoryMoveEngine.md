# `src/logic/inventory/InventoryMoveEngine.ts`

> Companion doc for [`InventoryMoveEngine.ts`](./InventoryMoveEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Validates and applies equipment/backpack moves atomically: slot compatibility (including two-handed conflicts), satchel capacity under the *projected* equipment, and weight capacity. Rejections return the untouched character with a typed reason and, for satchel overflow, structured details for the feedback UI.

Kind: **Engine (inventory logic)** · 301 lines · 10 KiB.

## Key contents

- Exports: `InventoryMoveSource` (type), `InventoryMoveTarget` (type), `InventoryMoveRequest` (type), `InventoryMoveRejectReason` (type), `InventoryMoveRejectDetails` (type), `InventoryMoveResult` (type), `getValidEquipmentSlots` (function), `canEquipItemToSlot` (function), `moveInventoryItem` (function), `getInventoryCapacity` (re-exported from `./inventorySatchelState`).


## How the logic works

- Slot resolution is by definition id (maps built once at module load): armor slot (HANDS also accepts HANDS_2), accessory slot (RING accepts RING_2; WAIST-slot accessories accept BELT or WAIST), container slot, weapon slots (2H-tagged weapons MAIN_HAND only, others MAIN/OFF_HAND), and quick slots (throwable ids or consumable types AMMO/BOMB/POISON/TRAP → THROWABLE; torch, potion, and food id sets). `getValidEquipmentSlots` unions all resolvers — an item can legitimately fit several systems.
- `canEquipItemToSlot` additionally enforces two-handed exclusivity in both directions (no off-hand beside a 2H main; no 2H main while off-hand occupied).
- Malformed requests and missing items reject as `missing-item` after runtime shape checks (`isInventoryMove*` guards incl. `isItemSlot`); moving to the same equipment slot rejects as `same-location` before any mutation.
- Capacity checks are projected, not current: moving a container to the backpack (or swapping out a displaced container) computes capacity from the post-move equipment, so losing storage is accounted before the displaced item needs a backpack slot; overflow rejects as `satchel-full` with `buildSatchelCapacityRejectDetails` (including removed-storage names).
- Weight is checked last against `calculateMaxWeight` with flattened stats (base + combat-minus-dps + resource — matching the generator). Success returns a new character with copied equipment/backpack and recalculated weight; the input character is never mutated.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/index.ts`](../../data/inventory/index.md)
- [`src/data/inventory/slots.ts`](../../data/inventory/slots.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/inventory/CapacityUtils.ts`](./CapacityUtils.md)
- [`src/logic/inventory/inventorySatchelState.ts`](./inventorySatchelState.md)

## Used by

- [`src/components/Inventory/InventoryPanel.tsx`](../../components/Inventory/InventoryPanel.md)
- [`src/components/Inventory/InventorySlot.tsx`](../../components/Inventory/InventorySlot.md)
- [`src/components/Inventory/InventoryVaultPanel.tsx`](../../components/Inventory/InventoryVaultPanel.md)
- [`src/logic/analysis/equipmentOptimizer.ts`](../analysis/equipmentOptimizer.md)
- [`src/logic/inventory/index.ts`](./index.md)
- [`src/logic/inventory/inventoryMoveFeedback.ts`](./inventoryMoveFeedback.md)
- [`src/store/characterStore.ts`](../../store/characterStore.md)
- [`src/hooks/useCharacterPage.ts`](../../hooks/useCharacterPage.md)
- [`test/logic/CharacterGenerator.test.ts`](../../../test/logic/CharacterGenerator.test.md)
- [`test/logic/InventoryEngine.guardrails.test.ts`](../../../test/logic/InventoryEngine.guardrails.test.md)
- [`test/logic/InventoryMoveEngine.test.ts`](../../../test/logic/InventoryMoveEngine.test.md)

## Tests

- Mirror test: [`test/logic/InventoryMoveEngine.test.ts`](../../../test/logic/InventoryMoveEngine.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/InventoryMoveEngine.test.ts`](../../../test/logic/InventoryMoveEngine.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
