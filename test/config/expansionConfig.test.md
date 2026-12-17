# `test/config/expansionConfig.test.ts`

> Companion doc for [`expansionConfig.test.ts`](./expansionConfig.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 273 lines · 13 KiB.

## Key contents

- Covers 8 `describe`/`it` block(s), e.g.:
- “expansion config”
- “exports domain configs without a dead shared pool config”
- “keeps expansion counts finite and chance values normalized”
- “keeps ordinary amount pools as level-scaled min/max tables”
- “uses the same ten level bands for level-gated pool quality”
- “keeps level-gated quality as variable choice pools instead of fixed values”
- “uses chance only for optional pools or special reveal rolls”
- “keeps bestiary rolls as plain min/max count tables with fair high-level growth”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../src/config/index.md)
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
