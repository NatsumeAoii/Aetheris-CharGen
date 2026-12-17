# `test/logic/NarrativeGraphResolver.test.ts`

> Companion doc for [`NarrativeGraphResolver.test.ts`](./NarrativeGraphResolver.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 503 lines · 21 KiB.

From the file itself: “Level bracket chance pinned to 1 so unit scenarios exercise authored domain chances deterministically; level scaling has its own test.”

## Key contents

- Covers 23 `describe`/`it` block(s), e.g.:
- “resolveNarrativeGraph”
- “produces the same graph for the same seed and context”
- “always selects origin_path and personal_doctrine roots when data exists”
- “honors requires.all, requires.any, requires.none, and excludes”
- “honors level and age bounds”
- “applies weight modifiers when their requirement matches”
- “resolves authored follow-ups with edges and depth tracking”
- “allows a second ancestral root after the first root grows same-domain branches”
- “scales chance-rolled domains by the level bracket”
- “gates the second ancestral root behind its authored chance”
- …and 13 more (open the test file).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/legendaryIdentityConfig.ts`](../../src/config/legendaryIdentityConfig.md)
- [`src/data/legendaryIdentity/registry.ts`](../../src/data/legendaryIdentity/registry.md)
- [`src/lib/randomUtils.ts`](../../src/lib/randomUtils.md)
- [`src/logic/narrative/NarrativeGraphContext.ts`](../../src/logic/narrative/NarrativeGraphContext.md)
- [`src/logic/narrative/NarrativeGraphResolver.ts`](../../src/logic/narrative/NarrativeGraphResolver.md)
- [`src/types/index.ts`](../../src/types/index.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](../../src/data/legendaryIdentity/combinationRules.md)
- External packages: `vitest`.

## Used by

- Nothing imports it — discovered and run by Vitest (`npm test` / `npx vitest run <path>`).

## Tests

- This file IS a test. Source(s) it exercises are listed under Depends on above.

## Editing guidance

- Run just this file with `npx vitest run <path>`; run the whole suite with `npm test`.
- Keep tests deterministic: seed via `lib/randomUtils.setSeed` or shared fixtures (`test/makeTestCharacter.ts`) instead of relying on `Math.random`.
- Mirror-test rule: when you change the matching `src/` file, update this test in the same change.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
