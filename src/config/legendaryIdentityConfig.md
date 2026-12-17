# `src/config/legendaryIdentityConfig.ts`

> Companion doc for [`legendaryIdentityConfig.ts`](./legendaryIdentityConfig.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Legendary Identity graph tuning: enable flag, root-chance brackets, hard limits (nodes/depth/per-parent/ancestral roots/per-domain caps/mythic cap), density costs and level budgets, the second-ancestral-root gate, and per-domain root chances. Consumed solely by `NarrativeGraphResolver` (via its structural shape type).

Kind: **Configuration** · 70 lines · 2 KiB.

## Key contents

- Exports: `LEGENDARY_IDENTITY_CONFIG` (const).


## How it is consumed / recheck verdict

- Effective root probability per domain = `DOMAIN_CHANCES[domain] × ROOT_CHANCE_BY_LEVEL[level]` (sanitized 0–1), except always-attempted domains (origin_path, personal_doctrine) which ignore the roll. Density budget (4 → 14 by level) prices nodes by significance (mundane 0 … mythic 4) alongside the node cap of 14.
- The recent additions did not change the 2,027 narrative definitions, and the new context tags (`identity:flavour:`, `bestiary:dread_beast:`) are referenced by no authored requirement (verified by grep over the legendary data), so graph distribution is unchanged and no limit/chance readjustment was needed. If future definitions require those tags, this config is where their domain chances would be tuned.
- `MAX_RELICS`/`MAX_ECHOES`/`MAX_FATE_THREADS`/`MAX_CONTRADICTIONS` cap roots per domain in the resolver; `MAX_ANCESTRAL_ROOTS` (2) plus `SECOND_ANCESTRAL_ROOT` (0.18 + 0.17 at level ≥100, blocked after a legendary/mythic first root) gate the second ancestry root.
- **Verdict:** no readjustment needed.

## Depends on

- No resolved internal imports.

## Used by

- [`src/config/index.ts`](./index.md)
- [`src/logic/LegendaryIdentityEngine.ts`](../logic/LegendaryIdentityEngine.md)
- [`test/data/legendaryIdentity.validation.test.ts`](../../test/data/legendaryIdentity.validation.test.md)
- [`test/logic/LegendaryIdentityDistribution.test.ts`](../../test/logic/LegendaryIdentityDistribution.test.md)
- [`test/logic/NarrativeGraphResolver.test.ts`](../../test/logic/NarrativeGraphResolver.test.md)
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
