# `src/data/inventory/currency.ts`

> Companion doc for [`currency.ts`](./currency.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, currency, artifacts, recipes, icons, slots). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 81 lines · 3 KiB.

From the file itself: “Aetheris denomination hierarchy (smallest → largest): Shard → Copper → Silver → Gold → Crown All item prices in data files are expressed as a `basePrice: number` denominated in Gold. The engine converts to shards internally for wealth calculations and precise currency splitting.”

## Key contents

- Exports: `WealthTier` (type), `CurrencyPurse` (interface), `CurrencyTable` (interface), `CURRENCY` (const), `getWealthTier` (const).
- First/main export declaration: `export const CURRENCY … = {` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/inventory/index.ts`](./index.md)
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
