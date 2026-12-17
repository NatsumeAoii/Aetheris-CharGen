# `src/logic/inventory/inventoryContextItems.ts`

> Companion doc for [`inventoryContextItems.ts`](./inventoryContextItems.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Converts generated inventory-context entries (curios, cuisine, enchantments, instruments, merchandise) into real backpack items and merges them into the satchel ahead of generic consumable filler, respecting capacity.

Kind: **Engine (inventory logic)** · 187 lines · 6 KiB.

From the file itself: “Maps numeric tier values (1-8) to their rarity label.”

## Key contents

- Exports: `buildInventoryContextSatchelItems` (function), `addInventoryContextItemsToSatchel` (function).


## How the logic works

- Recipes are excluded (they are knowledge, handled by crafting). Instance ids are `inventory_context_<section>_<entryId>_<index>` so duplicate definitions across/within sections each keep their own item.
- Item fields are reconstructed from entry metadata with per-section defaults: type per section (cuisine CONSUMABLE, the rest MISC), rarity normalized from string (`Rare` → `RARE`) or numeric tier 1–8 (else COMMON), value from variant price or metadata `price`/`basePrice`/`baseCost`/`value`, weight from metadata `weight` (one-decimal rounded, min 0.1).
- Merge priority: context items fill capacity first; pre-existing backpack items are retained only in the remaining slots (retained items keep their relative order and appear before the additions in the final backpack array).
- Final `weight.current` is recomputed from equipment + backpack; `weight.max` is preserved from the loadout.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/icons.ts`](../../data/inventory/icons.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/inventory/inventorySatchelState.ts`](./inventorySatchelState.md)

## Used by

- [`src/logic/CharacterGenerator.ts`](../CharacterGenerator.md)
- [`src/logic/inventory/index.ts`](./index.md)
- [`test/logic/inventoryContextItems.test.ts`](../../../test/logic/inventoryContextItems.test.md)

## Tests

- Mirror test: [`test/logic/inventoryContextItems.test.ts`](../../../test/logic/inventoryContextItems.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/inventoryContextItems.test.ts`](../../../test/logic/inventoryContextItems.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
