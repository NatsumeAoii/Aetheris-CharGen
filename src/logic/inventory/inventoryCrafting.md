# `src/logic/inventory/inventoryCrafting.ts`

> Companion doc for [`inventoryCrafting.ts`](./inventoryCrafting.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Backpack crafting against the character's known recipes: builds per-recipe material state and applies one crafting attempt atomically (materials consumed on a failed roll, never on a rejection).

Kind: **Engine (inventory logic)** · 193 lines · 7 KiB.

From the file itself: “Applies one crafting attempt atomically. Materials are always consumed once an attempt starts; an unsuccessful roll simply produces no output.”

## Key contents

- Exports: `InventoryCraftingMaterialState` (interface), `InventoryCraftingRecipeState` (interface), `InventoryCraftResult` (type), `craftInventoryRecipe` (function), `resolveInventoryRecipes` (function), `buildInventoryCraftingState` (function).


## How the logic works

- A recipe is known only if a generated context entry carries its id (`resolveInventoryRecipes` maps entries through `RECIPES` by id, de-duplicated) — crafting UI and logic share that gate.
- Material matching is by normalized name (lowercase, non-alphanumerics collapsed) over the *backpack only* — equipped items never count as materials. `buildInventoryCraftingState` reports required/available/missing per material.
- Attempt flow: unknown recipe → `unknown-recipe`; uncraftable → `missing-materials`; otherwise roll (default `Math.random()` — the one deliberate non-seeded draw in the logic layer, because crafting is an interactive action; callers/tests inject `roll`). Success is `roll >= failureChance / 100`.
- A failed roll still consumes the materials and yields no output (`crafted` with `succeeded: false`). Satchel capacity is checked against the post-material backpack plus output count; weight against the existing `weight.max` (equipment unchanged by crafting). Any rejection returns no inventory, so the caller keeps the original — materials are *not* consumed on reject despite being removed internally during the attempt.
- Outputs are synthetic items: `defId` = recipe id, weight fixed at 1, value 1, icon `GiAnvilImpact`, rarity COMMON, ids `crafted_<recipe>_<seq>` made unique against the current backpack.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/index.ts`](../../data/inventory/index.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/inventory/inventorySatchelState.ts`](./inventorySatchelState.md)

## Used by

- [`src/components/Inventory/InventoryCraftingPanel.tsx`](../../components/Inventory/InventoryCraftingPanel.md)
- [`src/components/Inventory/InventoryPanel.tsx`](../../components/Inventory/InventoryPanel.md)
- [`src/logic/inventory/index.ts`](./index.md)
- [`src/store/characterStore.ts`](../../store/characterStore.md)
- [`src/hooks/useCharacterPage.ts`](../../hooks/useCharacterPage.md)
- [`test/logic/inventoryCrafting.test.ts`](../../../test/logic/inventoryCrafting.test.md)

## Tests

- Mirror test: [`test/logic/inventoryCrafting.test.ts`](../../../test/logic/inventoryCrafting.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/inventoryCrafting.test.ts`](../../../test/logic/inventoryCrafting.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
