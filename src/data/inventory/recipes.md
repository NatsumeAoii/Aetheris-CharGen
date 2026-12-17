# `src/data/inventory/recipes.ts`

> Companion doc for [`recipes.ts`](./recipes.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Crafting recipe catalogue (ingredients, tools/stations, yields) normalised as data; consumed by `logic/inventory/inventoryCrafting.ts` and the crafting panel UI.

Kind: **Static data module** · 2,208 lines · 75 KiB.

From the file itself: “A crafting blueprint that defines the required materials, skill level, and output item for a specific crafting action. Recipes are learned from trainers, looted from dungeons, or discovered through experimentation.”

## Key contents

- Exports: `RecipeCategory` (type), `CraftingStation` (type), `Recipe` (interface), `RECIPES` (const).
- First/main export declaration: `export const RECIPES … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/components/Inventory/InventoryCraftingPanel.tsx`](../../components/Inventory/InventoryCraftingPanel.md)
- [`src/data/inventory/index.ts`](./index.md)
- [`test/components/Inventory/InventoryCraftingPanel.test.ts`](../../../test/components/Inventory/InventoryCraftingPanel.test.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/logic/inventory/InventoryEngine.ts`](../../logic/inventory/InventoryEngine.md)
  - [`src/logic/inventory/InventoryExpansionEngine.ts`](../../logic/inventory/InventoryExpansionEngine.md)
  - [`src/logic/inventory/InventoryExpansionFormatters.ts`](../../logic/inventory/InventoryExpansionFormatters.md)
  - [`src/logic/inventory/InventoryMoveEngine.ts`](../../logic/inventory/InventoryMoveEngine.md)
  - [`src/logic/inventory/inventoryCrafting.ts`](../../logic/inventory/inventoryCrafting.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)
  - [`test/data/inventory/recipes.test.ts`](../../../test/data/inventory/recipes.test.md)
  - [`test/logic/InventoryEngine.metadata.test.ts`](../../../test/logic/InventoryEngine.metadata.test.md)

## Tests

- Mirror test: [`test/data/inventory/recipes.test.ts`](../../../test/data/inventory/recipes.test.md)

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/inventory/index.ts`](./index.md)
- Mirror test [`test/data/inventory/recipes.test.ts`](../../../test/data/inventory/recipes.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
