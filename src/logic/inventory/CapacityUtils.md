# `src/logic/inventory/CapacityUtils.ts`

> Companion doc for [`CapacityUtils.ts`](./CapacityUtils.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Maximum carrying weight: 100 base + strength×0.1 + agility×0.2 + endurance×0.1 + the sum of `capacity` over equipped items (finite values only; container capacity modifiers can be negative and reduce the max). Rounded to one decimal, floored at 0. Used by the generator (initial stamp), the move engine (recalculation after swaps), and re-exported by InventoryEngine.

Kind: **Engine (inventory logic)** · 28 lines · 1 KiB.

From the file itself: “Calculates the maximum carrying capacity (weight limit) for a character. Formula: Base (100) + (STR * 0.1) + (AGI * 0.2) + (END * 0.1) + Equipment Capacity”

## Key contents

- Exports: `calculateMaxWeight` (const).


## How the logic works

- Only equipment items contribute — backpack contents never raise capacity.
- Stats are read by literal keys (`strength`/`agility`/`endurance`) from the flattened stat map the caller supplies; missing stats count as 0.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/logic/inventory/InventoryEngine.ts`](./InventoryEngine.md)
- [`src/logic/inventory/InventoryMoveEngine.ts`](./InventoryMoveEngine.md)
- [`src/logic/inventory/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
