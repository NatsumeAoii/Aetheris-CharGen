# `src/logic/narrative/NarrativeGraphValidation.ts`

> Companion doc for [`NarrativeGraphValidation.ts`](./NarrativeGraphValidation.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Offline validation for Legendary Identity content: checks every narrative definition and combination rule for structural errors (ids, domains, lengths, weights, tags, requirements, modifiers, follow-up references) and returns human-readable error strings (empty = valid). Exercised by the data validation tests, never at generation time.

Kind: **Engine (generation logic)** · 307 lines · 10 KiB.

From the file itself: “Validates a batch of narrative definitions and returns human-readable errors.”

## Key contents

- Exports: `validateNarrativeDefinitions` (function), `validateNarrativeCombinationRules` (function).


## How the logic works

- Definition checks: non-empty unique ids; domain/significance/visibility whitelists; title ≤ 80 chars, summary ≤ 240, 1–5 detail lines each ≤ 240 and non-empty; finite positive weight.
- Tag checks go through `data/legendaryIdentity/tags`: format validity first, then approval (`isApprovedTag`) — for the definition's tags, `requires.all/any/none`, `excludes`, modifier requirements, follow-up requirements, and combination-rule tag lists. Duplicates within any list are errors, and a tag appearing in both `requires.all` and `excludes` is a contradiction error.
- Requirement ranges are validated numerically (finite, non-negative, min ≤ max for level and age windows).
- Modifiers must define add and/or multiply with finite values (multiply non-negative). Follow-ups cannot self-reference, must have a 0–1 chance, a positive-integer maxResults when present, and must resolve in the registry or the local batch.
- Cycle detection is deliberately shallow: direct 2-cycles (a→b→a) are errors; longer cycles are left to the resolver's runtime parent-chain guard.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](../../data/legendaryIdentity/combinationRules.md)
- [`src/data/legendaryIdentity/tags.ts`](../../data/legendaryIdentity/tags.md)

## Used by

- [`test/data/legendaryIdentity.validation.test.ts`](../../../test/data/legendaryIdentity.validation.test.md)
- [`test/logic/NarrativeGraphValidation.test.ts`](../../../test/logic/NarrativeGraphValidation.test.md)

## Tests

- Mirror test: [`test/logic/NarrativeGraphValidation.test.ts`](../../../test/logic/NarrativeGraphValidation.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/NarrativeGraphValidation.test.ts`](../../../test/logic/NarrativeGraphValidation.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
