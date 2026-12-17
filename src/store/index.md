# `src/store/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Store-layer barrel: re-exports every store, the event bus, all selectors, the analyser/planner/equipment-optimiser pure functions and `useCharacterPage` from one import path.

Kind: **Store / store-layer module** · 42 lines · 2 KiB.

From the file itself: “Store Layer — Barrel Export All state management, derived selectors, analysis engines, and cross-store infrastructure in one import path.”

## Key contents

- Exports: `useCharacterStore` (re-exported from `./characterStore`), `useHistoryStore` (re-exported from `./historyStore`), `CharacterSnapshot` (re-exported from `./historyStore`), `ComparisonPair` (re-exported from `./historyStore`), `usePreferencesStore` (re-exported from `./preferencesStore`), `Theme` (re-exported from `./preferencesStore`), `VisualDensity` (re-exported from `./preferencesStore`), `VisualMotion` (re-exported from `./preferencesStore`), `PanelScale` (re-exported from `./preferencesStore`), `GenerationPreferences` (re-exported from `./preferencesStore`), `eventBus` (re-exported from `./eventBus`), `CharacterEvent` (re-exported from `./eventBus`), `selectTopStats` (re-exported from `./selectors`), `selectStatBalance` (re-exported from `./selectors`), `selectTotalStatPoints` (re-exported from `./selectors`), `selectEffectivePowerRating` (re-exported from `./selectors`), `selectCombatStyle` (re-exported from `./selectors`), `selectInventoryValue` (re-exported from `./selectors`), `selectEquipmentCompleteness` (re-exported from `./selectors`), `selectRarityDistribution` (re-exported from `./selectors`), `selectWeightUtilization` (re-exported from `./selectors`), `selectIdentityRichness` (re-exported from `./selectors`), `selectSkillsByRank` (re-exported from `./selectors`), `selectHighestRankSkills` (re-exported from `./selectors`), `selectBuildArchetype` (re-exported from `./selectors`), `selectCharacterSummary` (re-exported from `./selectors`), `BuildArchetype` (re-exported from `./selectors`), `analyzeCharacter` (re-exported from `./characterAnalyzer`) — and 20 more.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/store/characterStore.ts`](./characterStore.md)
- [`src/store/historyStore.ts`](./historyStore.md)
- [`src/store/preferencesStore.ts`](./preferencesStore.md)
- [`src/store/eventBus.ts`](./eventBus.md)
- [`src/store/selectors.ts`](./selectors.md)
- [`src/store/characterAnalyzer.ts`](./characterAnalyzer.md)
- [`src/logic/analysis/equipmentOptimizer.ts`](../logic/analysis/equipmentOptimizer.md)
- [`src/store/buildPlanner.ts`](./buildPlanner.md)
- [`src/hooks/useCharacterPage.ts`](./useCharacterPage.md)

## Used by

- No static importers found by import-graph extraction (entry point, test fixture, or reached only via a barrel/dynamic path — check FILE_GUIDE.md).

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
