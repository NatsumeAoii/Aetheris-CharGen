# `src/config/identityConfig.ts`

> Companion doc for [`identityConfig.ts`](./identityConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Identity generation tuning: per-level count brackets for bonds and quirks, chance+count brackets for secrets and psychology, and the Identity panel's ATLAS pool-reveal limits. Consumed by `IdentityEngine` (counts/chances) and `identityPanelPools` (reveal limits).

Kind: **Configuration** · 92 lines · 3 KiB.

## Key contents

- Exports: `IDENTITY_CONFIG` (const).


## How it is consumed / recheck verdict

- Counts are character totals, not pool fractions: bonds reach 5–6 and quirks 6–7 at the top bracket, secrets/psychology are chance-gated (16%→88% / 14%→85% by level) before counting 1–5. The pools grew (bonds 20→30, quirks 18→27, secrets 16→24, psychology 20→30 concepts) with unchanged weights per concept, so the only effect is less repetition — no bracket readjustment needed.
- ATLAS.POOL_LIMITS (6 concepts per pool, 3 variants each) cap how many *non-generated* hooks the panel reveals via seeded slice; larger pools simply make the revealed subset more varied. Left unchanged.
- The flavour sheet deliberately has **no config**: `IdentityEngine` always emits the same fixed 8 entries (1 hobby, 2 loves, 2 hates, 1 food, 1 drink, 1 catchphrase). If counts ever need tuning, add a FLAVOUR section here and read it in IdentityEngine.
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
