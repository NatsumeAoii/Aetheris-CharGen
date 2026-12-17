# `src/config/worldConfig.ts`

> Companion doc for [`worldConfig.ts`](./worldConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

World generation tuning: language/custom/landmark counts, deity and history chances, history source-reveal brackets, and the World panel's ATLAS reveal limits. Consumed by `WorldEngine` (generation) and `worldPanelPools` (panel reveals, including SOURCE_REVEAL).

Kind: **Configuration** · 98 lines · 4 KiB.

## Key contents

- Exports: `WORLD_CONFIG` (const).


## How it is consumed / recheck verdict

- Note the split consumption: `WorldEngine.pickHistory` uses only `HISTORY.CHANCE_BY_LEVEL` and picks a single source text; `HISTORY.SOURCE_REVEAL_BY_LEVEL` (chance + count/fallbackCount brackets) is *not* dead — `worldPanelPools` uses it to decide how many history sources the panel reveals. Keep both in sync if history behaviour changes.
- Deity chance rises 24% → 86% by level; candidates prefer favored races/roles with a full-pool fallback in the engine.
- ATLAS.POOL_LIMITS cap panel reveals (homeRegions/regionGuilds/factions 5, languages 3, customs 2, deities/history/landmarks 4–5, customVariations 1).
- All world pools (deities 25, languages 28, customs 44, landmarks 40, factions/regions unchanged) kept their sizes in recent additions, so no bracket readadjustment was needed.
- **Verdict:** no readjustment needed.

## Depends on

- No resolved internal imports.

## Used by

- [`src/config/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/panels/identityPanelPools.ts`](../components/panels/identityPanelPools.md)
  - [`src/components/panels/worldPanelPools.ts`](../components/panels/worldPanelPools.md)
  - [`src/logic/BackstoryEngine.ts`](../logic/BackstoryEngine.md)
  - [`src/logic/BestiaryEngine.ts`](../logic/BestiaryEngine.md)
  - [`src/logic/CharacterGenerator.ts`](../logic/CharacterGenerator.md)
  - [`src/logic/IdentityEngine.ts`](../logic/IdentityEngine.md)
  - [`src/logic/LoreEngine.ts`](../logic/LoreEngine.md)
  - [`src/logic/MagicEngine.ts`](../logic/MagicEngine.md)
  - [`src/logic/MechanicsEngine.ts`](../logic/MechanicsEngine.md)
  - [`src/logic/StatEngine.ts`](../logic/StatEngine.md)
  - [`src/logic/WorldEngine.ts`](../logic/WorldEngine.md)
  - [`src/logic/bestiaryCatalog.ts`](../logic/bestiaryCatalog.md)
  - …and 6 more via barrel.

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Change numbers here, not in engines/data, when rebalancing counts or chances; keep the `*_BY_LEVEL` bracket shape (`maxLevel` ascending, ending in `Infinity`) intact where used.
- Export through `src/config/index.ts` if a new config object is added; run `npx vitest run test/config/ test/logic/` (or `npm test`) after tuning changes.

## Related

- Folder barrel [`src/config/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
