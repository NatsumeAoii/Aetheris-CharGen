# `src/config/magicConfig.ts`

> Companion doc for [`magicConfig.ts`](./magicConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Magic generation tuning: caster role keywords, spell/hazard counts by level, the non-caster spell cap, spell level order, the spell-level→skill-rank map, and per-level maximum spell-level brackets. Consumed by `MagicEngine`.

Kind: **Configuration** · 68 lines · 3 KiB.

## Key contents

- Exports: `MAGIC_CONFIG` (const).


## How it is consumed / recheck verdict

- The spell pool grew 68 → 92 (Petty 13 → 25, Novice → 29, Adept → 24, Master unchanged at 14); counts are per-character totals, so no count readjustment was required — the change shifts *composition* (more utility cantrips in low-level lists, where only Petty is allowed below level 50), which is the intended fun effect. Damage spells remain weighted equally (rarity-based), competing with the new utility commons.
- `MAX_SPELL_LEVEL_BY_CHARACTER_LEVEL` brackets feed `resolveChoice`: the drawn maximum level is a random element of the bracket list (e.g. `['Petty','Novice','Novice']` at ≤69 skews Novice), not a fixed cap.
- Casters are detected by substring keywords (`mage` matches Archmage/Frost Mage/Blood Mage, `oracle` matches Battle Oracle, `bard` matches Bard only, etc.); everyone else is capped by `NON_CASTER_MAX_COUNT` (1 spell). Hazard counts stay 0 below level 50.
- `SKILL_RANK_BY_LEVEL_AND_RARITY` maps merged spells into Arcana skill ranks (Petty Common = F … Master Legendary); new utility spells map through the same table with no changes needed.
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
