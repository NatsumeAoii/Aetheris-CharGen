# `src/config/statsConfig.ts`

> Companion doc for [`statsConfig.ts`](./statsConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Stat tuning for `StatEngine`: base roll ranges, per-stat growth curves, hard/scaling caps, derived-stat formulas, soft caps, display categories, and the injected RACES/ROLES data references. Also runs a dev-only validation that every categorized stat exists in growth factors or formulas.

Kind: **Configuration** · 232 lines · 13 KiB.

From the file itself: “statsConfig.ts — Stat Calculation Configuration Base stats, derived formulas, soft caps, and display categories. Consumed by StatEngine.”

## Key contents

- Exports: `STATS_CONFIG` (const).


## How it is consumed / recheck verdict

- Base stats: roll 5–20 + bonus roll 0–15, plus race/role base values, scaled by `1 + log1p(level/25)` capped at 3.5× and affinities, hard-capped at 9999. Growth factors: primary stats 0.4 linear / 0.8 diminishing, endurance tankier, luck/charisma slower.
- Soft caps (post-derivation diminishing returns): critChance 50 @0.9 severity, critDamageBonus 300 @0.75, attackSpeed 500 @0.8, plus resource/defense utility caps. The comments work through level-9999 examples (e.g. crit damage ~1244% uncapped vs ~480% capped) — these numbers remain the current tuning.
- `DERIVATION_FORMULAS` defines every derived stat (resources, combat, defenses, utility) including the `dps` pseudo-formula (primaryDamage 0.4 / attackSpeed 0.15 weights, 20% variance) that `StatEngine.calculateDps` reads.
- **Readjusted in this recheck:** removed the `DEFENSE_MITIGATION` block (K_BASE/K_PER_LEVEL/caps). It was verified dead — defined with a long design rationale but consumed by *no* code in `src/` or `test/` (StatEngine's DPS ignores defense entirely; the analyzers/planner never read it). Removing it prevents future readers from assuming mitigation is applied anywhere. The formulas/caps above are untouched.
- Races and roles data did not change in the recent additions, so no numeric stat readjustment was needed.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/character/index.ts`](../data/character/index.md)

## Used by

- [`src/config/generation.ts`](./generation.md)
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
