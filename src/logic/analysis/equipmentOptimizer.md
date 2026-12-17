# `src/logic/analysis/equipmentOptimizer.ts`

> Companion doc for [`equipmentOptimizer.ts`](./equipmentOptimizer.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Pure loadout analysis (no state mutation, no RNG): scores equipped items, compares every backpack item against its valid equipment slots, and returns up to five upgrade suggestions with reasons and projected score gain.

Kind: **Engine (analysis)** · 164 lines · 6 KiB.

From the file itself: “Equipment Optimizer — Suggests optimal equipment arrangements. Analyzes the character's current loadout and backpack to suggest better equipment configurations. Does NOT mutate state — returns suggestions that the UI can present to the user.”

## Key contents

- Exports: `EquipmentSuggestion` (interface), `OptimizationResult` (interface), `optimizeEquipment` (function), `getItemScore` (function), `getLoadoutScore` (function).


## How the logic works

- `scoreItem`: rarity table (COMMON 1 … ARTIFACT 50) + `log2(value) × 2` + mechanic-tier adjustment (−3…+6) + baseDamage/baseDefense × 0.5 + extraSlots × 4 + positive capacity × 0.3, rounded to one decimal.
- `findUpgrades` considers each backpack item × `getValidEquipmentSlots(item)`, keeps slots passing `canEquipItemToSlot` against current equipment, and only suggests improvements greater than 2 points (empty slots score 0).
- Suggestions are sorted by improvement, de-duplicated by item and by slot, then re-validated against a *projected* equipment map built from already-accepted suggestions — this prevents incompatible aggregate sets (e.g. an off-hand suggestion alongside a proposed two-handed weapon).
- `projectedScore` is current score + summed improvements (replaced items' scores are already netted inside each improvement delta), rather than a rescored loadout.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](../inventory/InventoryMoveEngine.md)

## Used by

- [`src/store/index.ts`](../../store/index.md)
- [`test/logic/equipmentOptimizer.test.ts`](../../../test/logic/equipmentOptimizer.test.md)

## Tests

- Mirror test: [`test/logic/equipmentOptimizer.test.ts`](../../../test/logic/equipmentOptimizer.test.md)

## Editing guidance

- Keep functions pure and deterministic (seeded randomness only via `lib/randomUtils` if any).
- Mirror behaviour changes with tests under `test/logic/` (see `equipmentOptimizer.test.ts`).

## Related

- Mirror test [`test/logic/equipmentOptimizer.test.ts`](../../../test/logic/equipmentOptimizer.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
