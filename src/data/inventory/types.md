# `src/data/inventory/types.ts`

> Companion doc for [`types.ts`](./types.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Data-layer types for inventory definitions (material/condition/grammar/vendor shapes consumed by `data/inventory/*` catalogues and engines).

Kind: **Static data module** · 24 lines · 1 KiB.

From the file itself: “A named sub-variant of an item, providing alternate stats, cosmetics, or pricing. Used across all item categories that support variants.”

## Key contents

- Exports: `VariantDef` (interface).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/potionStats.ts`](../../types/potionStats.md)

## Used by

- [`src/components/Inventory/itemTooltipRows.ts`](../../components/Inventory/itemTooltipRows.md)
- [`src/components/panels/identityPanelPools.ts`](../../components/panels/identityPanelPools.md)
- [`src/data/bestiary/dreadBeasts.ts`](../bestiary/dreadBeasts.md)
- [`src/data/bestiary/mounts.ts`](../bestiary/mounts.md)
- [`src/data/bestiary/pets.ts`](../bestiary/pets.md)
- [`src/data/bestiary/summons.ts`](../bestiary/summons.md)
- [`src/data/identity/bonds.ts`](../identity/bonds.md)
- [`src/data/identity/phobiasManias.ts`](../identity/phobiasManias.md)
- [`src/data/identity/quirks.ts`](../identity/quirks.md)
- [`src/data/identity/secrets.ts`](../identity/secrets.md)
- [`src/data/inventory/accessories.ts`](./accessories.md)
- [`src/data/inventory/armors.ts`](./armors.md)
- [`src/data/inventory/consumables.ts`](./consumables.md)
- [`src/data/inventory/containers.ts`](./containers.md)
- [`src/data/inventory/cuisine.ts`](./cuisine.md)
- [`src/data/inventory/enchantments.ts`](./enchantments.md)
- …and 5 more (search imports of this path; see FILE_GUIDE.md).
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

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
