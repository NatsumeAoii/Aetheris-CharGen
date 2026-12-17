# `test/logic/BestiaryEngine.test.ts`

> Companion doc for [`BestiaryEngine.test.ts`](./BestiaryEngine.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 29 lines · 1 KiB.

## Key contents

- Covers 3 `describe`/`it` block(s), e.g.:
- “Bestiary mount bags”
- “provides a bag definition and catalog entries for every mount group”
- “generates a compatible mount bag for every owned mount with bag capacity”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/bestiary/index.ts`](../../src/data/bestiary/index.md)
- [`src/lib/randomUtils.ts`](../../src/lib/randomUtils.md)
- [`src/logic/BestiaryEngine.ts`](../../src/logic/BestiaryEngine.md)
- [`src/logic/bestiaryCatalog.ts`](../../src/logic/bestiaryCatalog.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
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
