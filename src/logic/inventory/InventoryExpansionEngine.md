# `src/logic/inventory/InventoryExpansionEngine.ts`

> Companion doc for [`InventoryExpansionEngine.ts`](./InventoryExpansionEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the non-loadout inventory context (curios, cuisine, enchantments, instruments, merchandise, recipes) with a per-section fallback, delegating weighting to InventoryExpansionScoring and shaping to InventoryExpansionFormatters.

Kind: **Engine (inventory logic)** · 103 lines · 4 KiB.

From the file itself: “Generates non-loadout inventory context with section-level fallbacks.”

## Key contents

- Exports: `generateInventoryContext` (function), `InventoryExpansionEngine` (const).


## How the logic works

- Each builder resolves its count from `INVENTORY_EXPANSION_CONFIG` by level and uses `pickGeneratedEntries`; curios are unweighted, the others use scoring weights.
- Enchantments are pre-filtered to rarity ≤ the level-resolved maximum (with the full list as fallback pool); recipes are pre-filtered to difficulty ≥ the level-resolved minimum (again with full-list fallback) — the fallbacks only fire if filtering empties the pool.
- Every section is wrapped in `safeGenerateSection` with an `[]` fallback, so one bad pool yields an empty section, not a failed character.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../config/index.md)
- [`src/data/inventory/index.ts`](../../data/inventory/index.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](../ExpansionUtils.md)
- [`src/logic/expansion/ExpansionErrorHandler.ts`](../ExpansionErrorHandler.md)
- [`src/logic/inventory/InventoryExpansionFormatters.ts`](./InventoryExpansionFormatters.md)
- [`src/logic/inventory/InventoryExpansionScoring.ts`](./InventoryExpansionScoring.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](../CharacterExpansionEngine.md)
- [`src/logic/inventory/index.ts`](./index.md)
- [`test/logic/InventoryExpansionEngine.test.ts`](../../../test/logic/InventoryExpansionEngine.test.md)

## Tests

- Mirror test: [`test/logic/InventoryExpansionEngine.test.ts`](../../../test/logic/InventoryExpansionEngine.test.md)

## Editing guidance

- All randomness through `lib/randomUtils` (seeded) — never `Math.random()` — so seeded loadouts reproduce.
- Re-export public functions from `src/logic/inventory/index.ts`; UI must go through these functions / the character store, not mutate `Character.inventory` directly.
- Cover changes in `test/logic/Inventory*.test.ts` / `inventory*` tests and run `npm test`.

## Related

- Folder barrel [`src/logic/inventory/index.ts`](./index.md)
- Mirror test [`test/logic/InventoryExpansionEngine.test.ts`](../../../test/logic/InventoryExpansionEngine.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
