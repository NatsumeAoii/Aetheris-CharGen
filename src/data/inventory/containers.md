# `src/data/inventory/containers.ts`

> Companion doc for [`containers.ts`](./containers.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, currency, artifacts, recipes, icons, slots). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 383 lines · 27 KiB.

From the file itself: “A storage vessel such as a backpack, pouch, or chest that determines how many items the character can carry. Container capacity directly limits inventory size.”

## Key contents

- Exports: `ContainerDef` (interface), `CONTAINERS` (const).
- First/main export declaration: `export const CONTAINERS … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/data/inventory/types.ts`](./types.md)

## Used by

- [`src/data/inventory/index.ts`](./index.md)
- [`test/data/inventory/containers.test.ts`](../../../test/data/inventory/containers.test.md)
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

- Mirror test: [`test/data/inventory/containers.test.ts`](../../../test/data/inventory/containers.test.md)

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/inventory/index.ts`](./index.md)
- Mirror test [`test/data/inventory/containers.test.ts`](../../../test/data/inventory/containers.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
