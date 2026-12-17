# `test/logic/LIContentSweep.test.ts`

> Companion doc for [`LIContentSweep.test.ts`](./LIContentSweep.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 98 lines · 4 KiB.

From the file itself: “generationCount % 100 === 0 forces the level 500-1000 bracket for every 10th index, mixing high-level characters into the sweep so gated domains get a chance to surface alongside common tiers.”

## Key contents

- Covers 4 `describe`/`it` block(s), e.g.:
- “expanded legendary identity content sweep”
- “has grown past the pre-expansion baseline”
- “surfaces a meaningful share of the expanded registry”
- “keeps the level-gated deathless_record domain reachable at high level”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/legendaryIdentity/registry.ts`](../../src/data/legendaryIdentity/registry.md)
- [`src/lib/generator.ts`](../../src/lib/generator.md)
- [`src/logic/LegendaryIdentityEngine.ts`](../../src/logic/LegendaryIdentityEngine.md)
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
