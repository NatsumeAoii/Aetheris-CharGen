# `src/config/mechanicsConfig.ts`

> Companion doc for [`mechanicsConfig.ts`](./mechanicsConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Mechanics generation tuning: feat counts and tier brackets, achievement counts, affliction/crime/martial-art chances, and martial-art role keywords. Consumed by `MechanicsEngine` (which also derives the achievement tier cap from the feat tier roll).

Kind: **Configuration** · 86 lines · 3 KiB.

## Key contents

- Exports: `MECHANICS_CONFIG` (const).


## How it is consumed / recheck verdict

- Feat tier brackets use repeated entries (`[1,2,2]`, `[2,3,3,3]`) because `resolveTier` draws a random element — duplicates are the weighting mechanism, not typos.
- Martial-art keywords are substrings: `monk`/`assassin`/`duelist` match real roles, `fighter` matches Pit Fighter, while `warrior`/`samurai`/`ninja`/`brawler` match no current role names — pre-existing partial coverage, harmless because non-matching roles still roll the level chance (a matched role forces chance 1, it does not gate access). Left unchanged and documented; pools did not change in recent additions.
- Affliction/crime chances rise steadily with level (8% → 50%/60%); counts are fixed at 1 when rolled. Achievement counts start at 0 below level 50.
- **Verdict:** no readjustment needed — mechanics pools (feats 149, achievements 205, afflictions/crimes/martial arts 100 each) were untouched by the recent additions.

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
