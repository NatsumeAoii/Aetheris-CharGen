# `src/config/characterConfig.ts`

> Companion doc for [`characterConfig.ts`](./characterConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Core generation tuning (`CHARACTER_CONFIG` + `MAX_LEVEL`): level distribution and pity interplay, age brackets, global probabilities, skills/titles counts and rank windows, special-power values, skill cost table, and story trait/personality counts. Spread into `GENERATION_CONSTANTS` by `generation.ts` and consumed mainly by `CharacterGenerator`, `LoreEngine`, and `BackstoryEngine`.

Kind: **Configuration** · 90 lines · 4 KiB.

## Key contents

- Exports: `MAX_LEVEL` (const), `CHARACTER_CONFIG` (const).


## How it is consumed / recheck verdict

- LEVEL.DISTRIBUTION thresholds are cumulative probabilities for the *non-pity* roll in `CharacterGenerator.determineCharacterLevel` (0.1% Wanderer 5000–9999, then 500–4999, 101–499, 70–100, else 1–69 — the last threshold is 7.0, i.e. always matches). Pity multiples of 10/100/1000 override this distribution entirely.
- AGE.BRACKETS are keyed by *level* (not race): ≤69 → 5–40, ≤100 → 20–60, ≤499 → 50–250, ≤2999 → 200–1500, else 1000–5000. There is no per-race lifespan anywhere in config or data.
- PROBABILITY: prodigy bonus 5% (extra skills/titles), guild membership 50%, faction alignment 30% given a guild, unlogical-combo bypass 5% (twice in `assignRaceAndRole`: preferred-role bypass and global bypass).
- SKILLS_AND_TITLES: per-level count ranges, rank windows (min/max rank names filtered by `powerLevel`), and prodigy `bonus` extras; WANDERER_CONFIG overrides both at the top end. Pool sizes (50 skills / 45 titles per role) were not changed, so no count readjust was needed.
- SPECIAL_POWERS: potency values are random per eligible power — 10–49 below level 100, 50–100 at/above (`HIGH_LEVEL_THRESHOLD`). **Readjusted in this recheck:** added `MAX_ELIGIBLE_POWERS: 9`. Doubling the power pool (15 → 30 entries) raised mean eligible powers per race×role combo from 2.09 to 4.37 and the maximum from 6 to 12 (zero-power combos fell 39% → 12%, median stayed 3). The cap trims only the top ~10% tail (≥9 affected before cap); `LoreEngine` seeded-samples when eligible exceeds it. Values themselves are display-only potency numbers — they do not feed stats.
- SKILL_COST_TABLE maps each of the 13 ranks to cooldown seconds/minutes (`var` renders as `Passive / 12 Hours` for Mythic) and mana cost ranges, used for every generated skill/title row.
- STORY config drives BackstoryEngine trait/personality counts by level and the age-bonus table (note BackstoryEngine's age *brackets* for trait pools are hard-coded separately — young ≤25 / mature ≤200 / old ≤1500 — while these AGE_BONUS maxAge steps are config-driven).
- **Verdict:** one change (power cap); everything else unchanged — level/age/story distributions do not depend on the enlarged pools.

## Depends on

- No resolved internal imports.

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
