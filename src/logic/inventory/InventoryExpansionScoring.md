# `src/logic/inventory/InventoryExpansionScoring.ts`

> Companion doc for [`InventoryExpansionScoring.ts`](./InventoryExpansionScoring.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Weight functions for expansion pools: role-flavour matching (via ExpansionUtils rule weights), price plausibility by level, rarity headroom, owned-gear matching, and recipe difficulty/failure risk. All deterministic given character + level (no RNG here — PoolEngine draws).

Kind: **Engine (inventory logic)** · 103 lines · 4 KiB.

From the file itself: “Resolves the highest enchantment rarity allowed for a character level.”

## Key contents

- Exports: `RARITY_RANK` (const), `RarityName` (type), `resolveMaxRarity` (function), `resolveMinDifficulty` (function), `cuisineWeight` (function), `enchantmentWeight` (function), `instrumentWeight` (function), `merchandiseWeight` (function), `recipeWeight` (function).


## How the logic works

- `resolveMaxRarity`/`resolveMinDifficulty` use `resolveChoice` over the config bracket's choice lists, so the effective cap itself is a seeded random draw within the bracket (e.g. Common or Uncommon at low level).
- `priceWeight(price, level)`: affordable ceiling is `max(5, level × 2)` — at/under it weight 1.6, up to 4× it weight 1, above that 0.45; non-finite prices weigh 1. Cuisine scoring uses the *first* variant's price (or base price), not the rolled variant.
- Enchantment weight = rarity headroom (`max(0.35, maxRank − rank + 1)`) × role-target rule weight × 1.4 when the character already owns equipment of the enchantment's target type (exact `item.type === target.toUpperCase()` match).
- Recipe weight = role-category weight × `max(0.5, 1 + |difficultyModifier| / max(8, level/16))` × `max(0.35, 1 − failureChance/100)` — note the difficulty term *rewards* deviation magnitude either direction, damped at high level.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../config/index.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](../ExpansionUtils.md)
- [`src/logic/inventory/InventoryExpansionFormatters.ts`](./InventoryExpansionFormatters.md)

## Used by

- [`src/logic/inventory/InventoryExpansionEngine.ts`](./InventoryExpansionEngine.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
