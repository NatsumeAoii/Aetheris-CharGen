# `src/lib/randomUtils.ts`

> Companion doc for [`randomUtils.ts`](./randomUtils.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Seeded PRNG and the single source of generation randomness: `setSeed` swaps the global random source (deterministic PRNG vs `Math.random`), plus `getRandom`, `getRandomNumber`, `getRandomElement(s)` and `applyDiminishingReturns` used by every engine. Determinism rule: engines must draw randomness only through here while a seed is set — never `Math.random()` directly — or seeded characters stop reproducing.

Kind: **Library utility** · 116 lines · 4 KiB.

From the file itself: “Seeded random number generator using Mulberry32 algorithm. Provides deterministic random generation when seeded.”

## Key contents

- Exports: `setSeed` (const), `getRandom` (const), `isSeededRandom` (const), `getRandomElement` (function), `getRandomNumber` (function), `getRandomElements` (function), `applyDiminishingReturns` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/lib/generator.ts`](./generator.md)
- [`src/lib/idUtils.ts`](./idUtils.md)
- [`src/lib/index.ts`](./index.md)
- [`src/logic/BackstoryEngine.ts`](../logic/BackstoryEngine.md)
- [`src/logic/BestiaryEngine.ts`](../logic/BestiaryEngine.md)
- [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
- [`src/logic/expansion/ExpansionUtils.ts`](../logic/expansion/ExpansionUtils.md)
- [`src/logic/IdentityEngine.ts`](../logic/IdentityEngine.md)
- [`src/logic/LoreEngine.ts`](../logic/LoreEngine.md)
- [`src/logic/PoolEngine.ts`](../logic/PoolEngine.md)
- [`src/logic/StatEngine.ts`](../logic/StatEngine.md)
- [`src/logic/inventory/InventoryEngine.ts`](../logic/inventory/InventoryEngine.md)
- [`src/store/characterStore.ts`](../store/characterStore.md)
- [`test/lib/randomUtils.test.ts`](../../test/lib/randomUtils.test.md)
- [`test/logic/BestiaryEngine.test.ts`](../../test/logic/BestiaryEngine.test.md)
- [`test/logic/LegendaryIdentityEngine.test.ts`](../../test/logic/LegendaryIdentityEngine.test.md)
- …and 3 more (search imports of this path; see FILE_GUIDE.md).
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`test/logic/BackstoryEngine.test.ts`](../../test/logic/BackstoryEngine.test.md)
  - [`test/logic/CharacterExpansionEngine.test.ts`](../../test/logic/CharacterExpansionEngine.test.md)
  - [`test/logic/CharacterGenerator.test.ts`](../../test/logic/CharacterGenerator.test.md)
  - [`test/logic/InventoryEngine.accessories.test.ts`](../../test/logic/InventoryEngine.accessories.test.md)
  - [`test/logic/InventoryEngine.guardrails.test.ts`](../../test/logic/InventoryEngine.guardrails.test.md)
  - [`test/logic/InventoryEngine.icons.test.ts`](../../test/logic/InventoryEngine.icons.test.md)
  - [`test/logic/InventoryEngine.metadata.test.ts`](../../test/logic/InventoryEngine.metadata.test.md)
  - [`test/logic/InventoryExpansionEngine.test.ts`](../../test/logic/InventoryExpansionEngine.test.md)
  - [`test/logic/PoolEngine.test.ts`](../../test/logic/PoolEngine.test.md)

## Tests

- Mirror test: [`test/lib/randomUtils.test.ts`](../../test/lib/randomUtils.test.md)

## Editing guidance

- Prefer importing the specific util file directly in UI code so Vite does not pull the whole generator/data graph into the initial chunk (see README).
- Keep functions pure/deterministic unless the file's job is randomness (`randomUtils`) or ids; cover changes in `test/lib/` where present.

## Related

- Folder barrel [`src/lib/index.ts`](./index.md)
- Mirror test [`test/lib/randomUtils.test.ts`](../../test/lib/randomUtils.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
