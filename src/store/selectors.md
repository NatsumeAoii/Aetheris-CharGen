# `src/store/selectors.ts`

> Companion doc for [`selectors.ts`](./selectors.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Pure derived-state selectors for `useCharacterStore(selector)`: top stats, stat balance, power rating, combat style, inventory value, equipment completeness, rarity distribution, weight utilisation, identity richness, skills-by-rank and build-archetype/summary helpers.

Kind: **Store / store-layer module** · 230 lines · 8 KiB.

From the file itself: “Derived Selectors — Computed views over the character store. These are pure functions that derive display-ready data from the raw Character object. They can be used with Zustand's selector pattern for memoized subscriptions. Usage: const powerRating = useCharacterStore(selectPowerRating) const buildArchetype = useCharacterStore(selectBuildArchetype)”

## Key contents

- Exports: `selectTopStats` (function), `selectStatBalance` (function), `selectTotalStatPoints` (function), `selectEffectivePowerRating` (function), `selectCombatStyle` (function), `selectInventoryValue` (function), `selectEquipmentCompleteness` (function), `selectRarityDistribution` (function), `selectWeightUtilization` (function), `selectIdentityRichness` (function), `selectSkillsByRank` (function), `selectHighestRankSkills` (function), `BuildArchetype` (type), `selectBuildArchetype` (function), `selectCharacterSummary` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../types/index.md)

## Used by

- [`src/store/buildPlanner.ts`](./buildPlanner.md)
- [`src/store/characterAnalyzer.ts`](./characterAnalyzer.md)
- [`src/store/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
