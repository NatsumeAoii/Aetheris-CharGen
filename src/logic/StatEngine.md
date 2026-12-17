# `src/logic/StatEngine.ts`

> Companion doc for [`StatEngine.ts`](./StatEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Computes the full categorized stat block (base/resource/combat/defensive/utility plus DPS) from race data, role data, level, and seeded random draws. Pure arithmetic — no data imports beyond config constants.

Kind: **Engine (generation logic)** · 162 lines · 7 KiB.

## Key contents

- Exports: `StatEngine` (const).


## How the logic works

- `calculateLevelBasedBonus`: `floor(level × linear + sqrt(level) × diminishing)`, and 0 at level ≤ 1.
- `calculateBaseStats`: for every stat in `BASE_STAT_GROWTH_FACTORS`, total = race base + role base + two seeded range rolls + level bonus, then × scaling modifier (`1 + log1p(level/25)`, capped at `MAX_SCALING_MODIFIER`) × race affinity × role affinity (missing = 1.0); floored and capped at `MAX_BASE_STAT`. Unknown race/role falls back to empty data (zeros/1.0).
- Derived stats come from `DERIVATION_FORMULAS`: formula base + Σ(baseStat × dependency multiplier) + level × growth factor + race/role `derivedStats`, floored at 0 via `calculateDerivedStat`.
- Resolution is topological: it repeatedly resolves the first derived stat whose formula dependencies are already resolved (or non-formula base stats). If a dependency cycle leaves nothing resolvable, the remainder are computed once with whatever is available (missing deps count 0) — cycles degrade instead of hanging.
- Soft caps (`STAT_SOFT_CAPS`) are applied afterwards with `applyDiminishingReturns` from `lib/randomUtils`.
- DPS: primary damage is `max(attackPower, magicPower)`; damage component = primary × `primaryDamage` dependency + attackSpeed × `attackSpeed` dependency; crit chance is clamped to 0–100 and only crit bonus above 100 counts; result is a min/max band with 20% variance (min at least 1). The `_level` parameter is accepted but unused.
- Categorization maps each stat through `STAT_CATEGORIES`; base stats win for the `base` bucket, derived values fill the rest, and `combat.dps` is attached last (other engines strip `dps` when flattening stats for weight/prerequisites).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/types/index.ts`](../types/index.md)

## Used by

- [`src/logic/CharacterGenerator.ts`](./CharacterGenerator.md)
- [`test/logic/StatEngine.test.ts`](../../test/logic/StatEngine.test.md)

## Tests

- Mirror test: [`test/logic/StatEngine.test.ts`](../../test/logic/StatEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/StatEngine.test.ts`](../../test/logic/StatEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
