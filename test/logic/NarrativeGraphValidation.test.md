# `test/logic/NarrativeGraphValidation.test.ts`

> Companion doc for [`NarrativeGraphValidation.test.ts`](./NarrativeGraphValidation.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 156 lines · 6 KiB.

## Key contents

- Covers 16 `describe`/`it` block(s), e.g.:
- “validateNarrativeDefinitions”
- “accepts a valid definition”
- “flags duplicate ids”
- “flags missing follow-up children”
- “flags bad chances”
- “flags malformed and unapproved tags”
- “flags self-follow-up cycles”
- “flags direct two-node follow-up cycles”
- “flags duplicate requirement entries”
- “flags require/exclude overlap on the same tag”
- …and 6 more (open the test file).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/narrative/NarrativeGraphValidation.ts`](../../src/logic/narrative/NarrativeGraphValidation.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](../../src/data/legendaryIdentity/combinationRules.md)
- [`src/types/index.ts`](../../src/types/index.md)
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
