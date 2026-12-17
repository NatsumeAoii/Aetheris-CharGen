# `src/config/generation.ts`

> Companion doc for [`generation.ts`](./generation.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Composite `GENERATION_CONSTANTS`: spreads `CHARACTER_CONFIG` at the top level and nests `INVENTORY`/`STATS` under their own keys, re-exporting `MAX_LEVEL`. No numbers of its own — it exists so `CharacterGenerator`/`StatEngine` can read one object while inventory/stats-only consumers import their sub-configs directly (see its header comment on chunking).

Kind: **Configuration** · 21 lines · 1 KiB.

From the file itself: “Composite generation constants used by CharacterGenerator. CHARACTER_CONFIG properties are spread at the top level (LEVEL, AGE, PROBABILITY, etc.) while INVENTORY and STATS are nested under their own keys. This is intentional: engines that only need inventory or stats config should import those directly from '../config/inventoryConfig' or '../config/statsConfig' rather than going through this composite object.”

## Key contents

- Exports: `GENERATION_CONSTANTS` (const), `MAX_LEVEL`.


## How it is consumed / recheck verdict

- Because CHARACTER_CONFIG is spread, new keys there (e.g. `SPECIAL_POWERS.MAX_ELIGIBLE_POWERS`) are automatically reachable as `GENERATION_CONSTANTS.SPECIAL_POWERS...` with no edit here.
- **Verdict:** no readjustment needed or possible — pure composition layer; tuning lives in the three source configs.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/characterConfig.ts`](./characterConfig.md)
- [`src/config/inventoryConfig.ts`](./inventoryConfig.md)
- [`src/config/statsConfig.ts`](./statsConfig.md)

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
