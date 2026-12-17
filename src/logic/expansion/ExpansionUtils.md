# `src/logic/expansion/ExpansionUtils.ts`

> Companion doc for [`ExpansionUtils.ts`](./ExpansionUtils.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared plumbing for the expansion engines: level-bracket resolvers, role/association matching helpers, variant picking, the canonical `entry()` normalizer that stamps ids and resolves icons, and the `pickGeneratedEntries` pipeline most engines are built on.

Kind: **Engine (generation logic)** · 170 lines · 6 KiB.

From the file itself: “Resolves the first level bracket matching the supplied level.”

## Key contents

- Exports: `CountBracket` (type), `CountRollBracket` (type), `ChanceBracket` (type), `TierBracket` (type), `LevelBracket` (type), `resolveLevelBracket` (function), `resolveCount` (function), `resolveCountRoll` (function), `resolveChance` (function), `resolveTier` (function), `resolveChoice` (function), `roleMatches` (function), `listIncludes` (function), `includesValue` (function), `matchesAssociation` (function), `slugify` (function), `pickVariant` (function), `entry` (function), `matchingRuleWeight` (function), `pickGeneratedEntries` (function).


## How the logic works

- Bracket resolvers take the first entry with `level <= maxLevel`, else the last entry: `resolveCount` draws a random integer in the bracket's min–max, `resolveCountRoll` first rolls the bracket chance to choose between the primary and fallback count ranges, `resolveChance` returns the bracket chance, `resolveTier` picks a *random* element of the bracket's `tiers` array (not the maximum — contrast `bestiaryCatalog`, which takes the max), and `resolveChoice` draws a random element of a named choice list in the bracket.
- `roleMatches` is a case-insensitive substring test of the role against keywords; `listIncludes` is exact case-insensitive membership; `matchesAssociation` accepts a single string (exact) or a list (exact membership).
- `pickVariant` draws one variant with the seeded PRNG and normalizes it to `{ name, description: desc ?? description ?? '', price }`.
- `entry()` guarantees an id (slugified name when missing) and resolves the display icon via `resolveIconName` — explicit icon first, then data-id fallbacks, then semantic rules over id/name/category/description/effect/metadata text, then category fallbacks. Every generated pool entry in the app passes through here.
- `matchingRuleWeight` returns the highest weight among rules whose item predicate matches *and* whose role keywords match the character (default 1).
- `pickGeneratedEntries` is the standard engine pipeline: optional chance gate → `PoolEngine.pickManyWeighted` (with optional weight getter, fallback pool, duplicates) → per-item `normalize` callback.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/randomUtils.ts`](../../lib/randomUtils.md)
- [`src/data/inventory/icons.ts`](../../data/inventory/icons.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/config/inventoryExpansionConfig.ts`](../../config/inventoryExpansionConfig.md)
- [`src/logic/BestiaryEngine.ts`](./BestiaryEngine.md)
- [`src/logic/IdentityEngine.ts`](./IdentityEngine.md)
- [`src/logic/MagicEngine.ts`](./MagicEngine.md)
- [`src/logic/MechanicsEngine.ts`](./MechanicsEngine.md)
- [`src/logic/WorldEngine.ts`](./WorldEngine.md)
- [`src/logic/bestiaryCatalog.ts`](./bestiaryCatalog.md)
- [`src/logic/inventory/InventoryExpansionEngine.ts`](./inventory/InventoryExpansionEngine.md)
- [`src/logic/inventory/InventoryExpansionFormatters.ts`](./inventory/InventoryExpansionFormatters.md)
- [`src/logic/inventory/InventoryExpansionScoring.ts`](./inventory/InventoryExpansionScoring.md)
- [`test/logic/ExpansionUtils.icons.test.ts`](../../../test/logic/ExpansionUtils.icons.test.md)
- [`test/logic/ExpansionUtils.test.ts`](../../../test/logic/ExpansionUtils.test.md)

## Tests

- Mirror test: [`test/logic/ExpansionUtils.test.ts`](../../../test/logic/ExpansionUtils.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/ExpansionUtils.test.ts`](../../../test/logic/ExpansionUtils.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
