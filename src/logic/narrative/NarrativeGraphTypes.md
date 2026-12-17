# `src/logic/narrative/NarrativeGraphTypes.ts`

> Companion doc for [`NarrativeGraphTypes.ts`](./NarrativeGraphTypes.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Pure type contracts for the narrative graph: the resolver result shape, the structural config shape it consumes (so tests can pass overrides), and the mutable per-call resolver state. No runtime code.

Kind: **Engine (generation logic)** · 51 lines · 2 KiB.

From the file itself: “Structural contract for the resolved narrative graph.”

## Key contents

- Exports: `NarrativeGraphResult` (interface), `LegendaryIdentityConfigShape` (interface), `NarrativeResolverState` (interface).


## How the logic works

- `NarrativeGraphResult` is simply `{ nodes, edges }` of generated narrative nodes/edges.
- `LegendaryIdentityConfigShape` mirrors the real `LEGENDARY_IDENTITY_CONFIG` structurally (LIMITS, DENSITY_COST per significance, density budget and root-chance level brackets, second-ancestral-root settings, per-domain chances) — the resolver depends on the shape, not the concrete config object.
- `NarrativeResolverState` is the resolver's working memory, created fresh per `resolveNarrativeGraph` call: selected ids/tags, node/edge lists, depth/children/parent indexes, domain counts, ancestry root count, density and mythic counters, budget, and the processed-rules set.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)

## Used by

- [`src/logic/narrative/NarrativeGraphResolver.ts`](./NarrativeGraphResolver.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
