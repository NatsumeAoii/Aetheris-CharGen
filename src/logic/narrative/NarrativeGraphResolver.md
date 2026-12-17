# `src/logic/narrative/NarrativeGraphResolver.ts`

> Companion doc for [`NarrativeGraphResolver.ts`](./NarrativeGraphResolver.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

The Legendary Identity graph builder: picks root narratives per domain by level-scaled chances, expands authored follow-ups frontier by frontier, applies tag combination rules, and enforces node/depth/density/mythic caps throughout. All choices are seeded-random but order-stable.

Kind: **Engine (generation logic)** · 535 lines · 20 KiB.

From the file itself: “Authored level-bracket root chance; the first matching bracket wins.”

## Key contents

- Exports: `findAnchorNode` (function), `resolveNarrativeGraph` (function).


## How the logic works

- Root eligibility excludes *branch targets* up front: any definition referenced as a follow-up or combination candidate never rolls as a root — it can only enter through its authored relationship.
- Domain loop is fixed-order (`ROOT_DOMAINS`). `origin_path` and `personal_doctrine` are always attempted; every other domain rolls `DOMAIN_CHANCES[domain] × levelRootChance` (first matching level bracket, sanitized to 0–1). `ancestral_inheritance` allows up to `MAX_ANCESTRAL_ROOTS` roots, with later roots gated by an additional level-boosted chance and blocked entirely after a legendary/mythic first root.
- Eligibility (`isEligible`) enforces, in order: not already selected, node cap, mythic cap, density budget (sum of per-significance costs vs the level budget — budget 0 if no bracket matches), requirement all/any/none + level/age windows, excludes, root caps (per-domain caps and 13 single-root domains), parent depth ≤ `MAX_GRAPH_DEPTH`, children-per-parent cap, and cycle detection by walking the parent chain.
- Weights are the definition's authored weight with modifiers applied in authored order (multiply, then add, per matching modifier), floored at 0; zero-weight definitions are excluded by PoolEngine. Candidate lists are sorted by id before every weighted pick, so results do not depend on registry insertion order.
- Follow-ups resolve frontier-by-frontier (sorted by child id, chance-rolled per follow-up, requirements re-checked against live tags) with a processed-sources set guaranteeing each source expands exactly once across the whole resolution.
- Combination passes alternate with follow-up passes until a pass adds nothing (bounded by `MAX_GRAPH_DEPTH + 1` passes). A rule retires only after it actually selects something; its anchor is the selected node sharing the most required tags. Node rationale/sourceTags record which tags and parents caused each selection.
- Determinism contract: every roll flows through `PoolEngine`/`getRandom` under the caller's seeded PRNG, candidate order is id-sorted, and the resolver never mutates its inputs (definitions are copied into nodes). Missing follow-up/candidate references warn in dev only.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](../../data/legendaryIdentity/combinationRules.md)
- [`src/logic/narrative/NarrativeGraphTypes.ts`](./NarrativeGraphTypes.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)
- [`src/logic/narrative/NarrativeGraphContext.ts`](./NarrativeGraphContext.md)
- External packages: none.

## Used by

- [`src/logic/LegendaryIdentityEngine.ts`](./LegendaryIdentityEngine.md)
- [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)

## Tests

- Mirror test: [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
