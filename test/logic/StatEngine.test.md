# `test/logic/StatEngine.test.ts`

> Companion doc for [`StatEngine.test.ts`](./StatEngine.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 143 lines · 6 KiB.

From the file itself: “At level 9999: linear = 9999*0.4 = 3999.6, diminishing = sqrt(9999)*0.8 ≈ 79.9 Linear should be the dominant term”

## Key contents

- Covers 21 `describe`/`it` block(s), e.g.:
- “StatEngine.calculateLevelBasedBonus”
- “returns 0 at level 1”
- “grows monotonically with level”
- “linear factor dominates at high levels over diminishing factor”
- “StatEngine.calculateBaseStats”
- “produces all 10 base stats”
- “stats are higher at level 100 than level 1”
- “respects MAX_BASE_STAT hard cap at extreme levels”
- “is deterministic with the same seed”
- “StatEngine.calculateDps”
- …and 11 more (open the test file).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/randomUtils.ts`](../../src/lib/randomUtils.md)
- [`src/logic/StatEngine.ts`](../../src/logic/StatEngine.md)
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
