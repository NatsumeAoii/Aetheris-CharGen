# `src/store/buildPlanner.ts`

> Companion doc for [`buildPlanner.ts`](./buildPlanner.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Pure build-projection helpers: level-curve projection, build-profile evaluation, stat-change simulation and closest-build matching against ideal profiles (`PROJECTION_MILESTONES`). Re-exported through `store/index.ts`.

Kind: **Store / store-layer module** · 212 lines · 7 KiB.

From the file itself: “Build Planner — "What-if" simulation and level projection. Allows users to explore hypothetical scenarios: - "What would my stats look like at level 500?" - "What if I swapped my weapon for a staff?" - "How does my build compare to an ideal tank?" All operations are pure — no state mutation. Returns projected Character snapshots for comparison.”

## Key contents

- Exports: `LevelProjection` (interface), `BuildComparison` (interface), `IdealBuildProfile` (interface), `projectLevelCurve` (function), `PROJECTION_MILESTONES` (const), `evaluateBuildProfiles` (function), `simulateStatChange` (function), `getClosestBuild` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../types/index.md)
- [`src/store/selectors.ts`](./selectors.md)

## Used by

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
