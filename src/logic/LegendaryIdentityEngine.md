# `src/logic/LegendaryIdentityEngine.ts`

> Companion doc for [`LegendaryIdentityEngine.ts`](./LegendaryIdentityEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Facade for the Legendary Identity system: builds the tag context from a generated character, resolves the narrative graph via `NarrativeGraphResolver`, and partitions the resulting nodes into the typed buckets the UI consumes. Gated entirely by `LEGENDARY_IDENTITY_CONFIG.ENABLED`.

Kind: **Engine (generation logic)** · 158 lines · 4 KiB.

From the file itself: “Returns the empty identity with fresh array copies, safe to hand to any caller.”

## Key contents

- Exports: `EMPTY_LEGENDARY_IDENTITY` (const), `createEmptyLegendaryIdentity` (function), `LegendaryIdentityEngine` (const).


## How the logic works

- When disabled, returns `createEmptyLegendaryIdentity()` — always a fresh set of arrays (the shared `EMPTY_LEGENDARY_IDENTITY` constant is spread-copied so callers can never mutate the singleton's arrays).
- `partitionNodes` maps the 19 narrative domains onto 16 buckets (`DOMAIN_BUCKET_MAP`): origins collect origin_path + birth_omen, ancestry collects ancestral_inheritance, relics collect personal_relic + relic_resonance, reputations collect both reputation domains, and so on.
- Single-node buckets (doctrine, presence, symbol, unwrittenChapter, deathlessRecord) keep the first root node (first parentless node, else the first node); all other buckets keep selection order.
- All randomness lives in the resolver/context stage (PoolEngine seeded draws); this file itself only partitions and reshapes, which makes it deterministically testable.
- Because it runs last in `CharacterExpansionEngine`, its context tags already include identity (including flavour), world, magic, mechanics, bestiary (including the dread beast), and inventory enchantments.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/legendaryIdentityConfig.ts`](../config/legendaryIdentityConfig.md)
- [`src/data/legendaryIdentity/registry.ts`](../data/legendaryIdentity/registry.md)
- [`src/types/legendaryIdentity.ts`](../types/legendaryIdentity.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/narrative/NarrativeGraphContext.ts`](./NarrativeGraphContext.md)
- [`src/logic/narrative/NarrativeGraphResolver.ts`](./NarrativeGraphResolver.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`test/components/LegendaryIdentityPanel.test.tsx`](../../test/components/LegendaryIdentityPanel.test.md)
- [`test/logic/LIContentSweep.test.ts`](../../test/logic/LIContentSweep.test.md)
- [`test/logic/LegendaryIdentityDistribution.test.ts`](../../test/logic/LegendaryIdentityDistribution.test.md)
- [`test/logic/LegendaryIdentityEngine.test.ts`](../../test/logic/LegendaryIdentityEngine.test.md)

## Tests

- Mirror test: [`test/logic/LegendaryIdentityEngine.test.ts`](../../test/logic/LegendaryIdentityEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/LegendaryIdentityEngine.test.ts`](../../test/logic/LegendaryIdentityEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
