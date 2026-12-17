# `test/data/legendaryIdentity.validation.test.ts`

> Companion doc for [`legendaryIdentity.validation.test.ts`](./legendaryIdentity.validation.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 130 lines · 5 KiB.

## Key contents

- Covers 11 `describe`/`it` block(s), e.g.:
- “legendary identity content registry”
- “contains authored definitions”
- “passes full definition validation”
- “passes combination rule validation”
- “every curse root declares a curse family tag”
- “every ancestry root maps to an inheritance tag”
- “legendary identity config”
- “keeps all chances finite between 0 and 1”
- “keeps numeric limits as non-negative integers”
- “has a density cost for every significance”
- …and 1 more (open the test file).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/legendaryIdentityConfig.ts`](../../src/config/legendaryIdentityConfig.md)
- [`src/data/legendaryIdentity/combinationRules.ts`](../../src/data/legendaryIdentity/combinationRules.md)
- [`src/data/legendaryIdentity/registry.ts`](../../src/data/legendaryIdentity/registry.md)
- [`src/logic/narrative/NarrativeGraphValidation.ts`](../../src/logic/narrative/NarrativeGraphValidation.md)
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
