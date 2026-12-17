# `src/logic/PoolEngine.ts`

> Companion doc for [`PoolEngine.ts`](./PoolEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared weighted-random sampling primitives used by nearly every expansion engine. Everything is built on `getRandom()` from `lib/randomUtils`, so picks are reproducible under an active seed.

Kind: **Engine (generation logic)** · 109 lines · 4 KiB.

## Key contents

- Exports: `PoolEngine` (const).


## How the logic works

- `rollChance(chance)`: non-finite or ≤ 0 is false and ≥ 1 is true — both return *without consuming a PRNG draw*; only strictly-inside chances draw. This draw-consumption detail matters for seed reproducibility when tuning configs.
- Weight resolution: an explicit getter wins; otherwise an item's own numeric `weight` property is used (`Number(...)` coercion); items without either default to weight 1. Non-finite or ≤ 0 weights normalize to 0 and are filtered out entirely (a weight-0 item can never be picked, silently).
- `pickWeighted` walks a cursor of `getRandom() × totalWeight` across candidates in pool order, falling back to the last candidate on floating-point edge cases.
- `pickManyWeighted` samples without replacement by repeatedly picking from the remaining candidates and removing the winner (unless `allowDuplicates`). Count is clamped by `clampCount` (finite, floored, capped at pool length unless duplicates allowed).
- If the primary pool yields zero weighted candidates, the `fallbackPool` (if supplied) is weighted instead — this is how several engines degrade to the full catalogue when filters empty out.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)

## Used by

- [`src/logic/BestiaryEngine.ts`](./BestiaryEngine.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/logic/IdentityEngine.ts`](./IdentityEngine.md)
- [`src/logic/MagicEngine.ts`](./MagicEngine.md)
- [`src/logic/MechanicsEngine.ts`](./MechanicsEngine.md)
- [`src/logic/narrative/NarrativeGraphResolver.ts`](./NarrativeGraphResolver.md)
- [`src/logic/WorldEngine.ts`](./WorldEngine.md)
- [`test/logic/PoolEngine.test.ts`](../../test/logic/PoolEngine.test.md)

## Tests

- Mirror test: [`test/logic/PoolEngine.test.ts`](../../test/logic/PoolEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/PoolEngine.test.ts`](../../test/logic/PoolEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
