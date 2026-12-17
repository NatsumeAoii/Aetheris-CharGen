# `src/logic/MechanicsEngine.ts`

> Companion doc for [`MechanicsEngine.ts`](./MechanicsEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the Mechanics expansion: feats, achievements, an optional affliction, an optional crime record, and an optional martial art. Feats are hard-gated by tier and a parsed stat prerequisite; the rest are chance/weight driven from `MECHANICS_CONFIG`.

Kind: **Engine (generation logic)** · 145 lines · 5 KiB.

## Key contents

- Exports: `MechanicsEngine` (const).


## How the logic works

- Feats: candidates must satisfy `tier <= maxFeatTier` (a random tier drawn from the level bracket) *and* `meetsPrerequisite`. The prerequisite parser only understands the exact format `<Stat> <number> or higher` (case-insensitive), with `constitution` aliased to `endurance`; any other prerequisite format returns false, so such feats are never generated. Weights favour lower tiers (`maxFeatTier + 1 - tier`). The `fallbackPool` here is the same filtered list, i.e. a deliberate no-op — prerequisites are hard gates, not soft preferences.
- Achievements: tier cap is derived from the *feat* tier roll (`min(3, maxFeatTier)`), hidden achievements weigh 0.35 vs 1; if the tier filter empties the pool the fallback is the full ACHIEVEMENTS list.
- Affliction and crime are single-pick chance gates by level: afflictions weight mild severities higher (`max(1, 7 - severity)`); crimes weight by `detectionDifficulty` (harder-to-detect crimes are more likely).
- Martial art: role-keyword matches force chance 1, otherwise the level chance applies; exactly one art when rolled.
- Normalization: crime entries swap fields for display (name = offense, category = severity, description = typicalPunishment, bounty range in metadata); affliction description/effect both come from the affliction's effect text; martial-art benefit is its technique.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/mechanics/index.ts`](../data/mechanics/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`test/logic/MechanicsEngine.test.ts`](../../test/logic/MechanicsEngine.test.md)

## Tests

- Mirror test: [`test/logic/MechanicsEngine.test.ts`](../../test/logic/MechanicsEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/MechanicsEngine.test.ts`](../../test/logic/MechanicsEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
