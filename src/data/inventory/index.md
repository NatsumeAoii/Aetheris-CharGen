# `src/data/inventory/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, currency, artifacts, recipes, icons, slots). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 16 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./types`
- re-exports `./materials`
- re-exports `./weapons`
- re-exports `./armors`
- re-exports `./accessories`
- re-exports `./consumables`
- re-exports `./currency`
- re-exports `./artifacts`
- re-exports `./containers`
- re-exports `./quickslots`
- re-exports `./enchantments`
- re-exports `./cuisine`
- re-exports `./instruments`
- re-exports `./merchandise`
- re-exports `./recipes`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/types.ts`](./types.md)
- [`src/data/inventory/materials.ts`](./materials.md)
- [`src/data/inventory/weapons.ts`](./weapons.md)
- [`src/data/inventory/armors.ts`](./armors.md)
- [`src/data/inventory/accessories.ts`](./accessories.md)
- [`src/data/inventory/consumables.ts`](./consumables.md)
- [`src/data/inventory/currency.ts`](./currency.md)
- [`src/data/inventory/artifacts.ts`](./artifacts.md)
- [`src/data/inventory/containers.ts`](./containers.md)
- [`src/data/inventory/quickslots.ts`](./quickslots.md)
- [`src/data/inventory/enchantments.ts`](./enchantments.md)
- [`src/data/inventory/cuisine.ts`](./cuisine.md)
- [`src/data/inventory/instruments.ts`](./instruments.md)
- [`src/data/inventory/merchandise.ts`](./merchandise.md)
- [`src/data/inventory/recipes.ts`](./recipes.md)

## Used by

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

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
