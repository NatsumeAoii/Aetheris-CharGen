# `src/config/bestiaryConfig.ts`

> Companion doc for [`bestiaryConfig.ts`](./bestiaryConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Bestiary generation tuning: per-kind count brackets and tier-cap brackets for mounts, mount bags, pets, and summons — plus `DREAD_BEASTS`, added when the dread-beast pool landed, mirroring the PETS tier brackets with a flatter count curve.

Kind: **Configuration** · 122 lines · 5 KiB.

## Key contents

- Exports: `BESTIARY_CONFIG` (const).


## How it is consumed / recheck verdict

- Tier brackets list *choices* (`[1,2,2]`, `[4,5,6]`, …) because the engine draws the cap randomly via `resolveTier`; duplicates weight the draw. `bestiaryCatalog` instead takes the bracket maximum for selector listings — the two usages intentionally differ.
- DREAD_BEASTS counts (added with the pool): always exactly 1 dread from level 1 (tier-1 marsh/hedge categories), 1–2 from level 499, exactly 2 at Infinity. Tier 6 categories are role-gated in data (Monster Hunter/Exorcist/Crusader/Inquisitor/Zealot/Titan Slayer/Ranger/Dragon Sage), but all-roles categories exist at tiers 1–5, so every character still receives a dread appropriate to level.
- Companion personal names (COMPANION_NAMES) deliberately have no config: tier bands (≤2 / 3–4 / 5+) are hard-coded in `BestiaryEngine.companionName`.
- Mount/pet/summon pools did not change size (24 categories each; only personal names and dread beasts were added), so their brackets needed no readjustment.
- **Verdict:** dread brackets were aligned to PETS at creation; nothing further needed.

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
