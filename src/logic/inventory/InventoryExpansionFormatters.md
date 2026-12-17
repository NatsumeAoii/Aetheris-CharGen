# `src/logic/inventory/InventoryExpansionFormatters.ts`

> Companion doc for [`InventoryExpansionFormatters.ts`](./InventoryExpansionFormatters.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Normalizers that turn expansion data records into display-ready `GeneratedPoolEntry`s: each picks one seeded variant, builds a prefixed slug id, and stamps category/type/metadata the UI and crafting/item-conversion layers consume.

Kind: **Engine (inventory logic)** · 127 lines · 4 KiB.

From the file itself: “Converts a curio data record into a display-ready generated entry.”

## Key contents

- Exports: `Curio` (type), `Cuisine` (type), `Enchantment` (type), `Instrument` (type), `Merchandise` (type), `Recipe` (type), `normalizeCurio` (function), `normalizeCuisine` (function), `normalizeEnchantment` (function), `normalizeInstrument` (function), `normalizeMerchandise` (function), `normalizeRecipe` (function).


## How the logic works

- Cuisine/enchantment/instrument/merchandise share the pattern: display name = variant name (else base name), id = `<kind>_<defId>_<variantSlug>`, description = variant text falling back to base effect/description, metadata keeps group + pricing fields (`price` prefers the rolled variant's price).
- Enchantments additionally surface rarity, target category, effect, and stat bonus metadata; curios have no variants (plain name/desc records) and get a fixed `Curio` category.
- `normalizeRecipe` is the odd one out: id is the bare recipe id (crafting resolution keys off it), and materials + station are flattened into `mechanicalEffect` plus metadata (station, materials, difficulty, time, output quantity, failure chance).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/index.ts`](../../data/inventory/index.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](../ExpansionUtils.md)

## Used by

- [`src/logic/inventory/InventoryExpansionEngine.ts`](./InventoryExpansionEngine.md)
- [`src/logic/inventory/InventoryExpansionScoring.ts`](./InventoryExpansionScoring.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
