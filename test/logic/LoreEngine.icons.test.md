# `test/logic/LoreEngine.icons.test.ts`

> Companion doc for [`LoreEngine.icons.test.ts`](./LoreEngine.icons.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 20 lines · 1 KiB.

## Key contents

- Covers 2 `describe`/`it` block(s), e.g.:
- “LoreEngine icon enrichment”
- “adds registered semantic icons to generated skills and titles”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/icons.ts`](../../src/data/inventory/icons.md)
- [`src/lib/randomUtils.ts`](../../src/lib/randomUtils.md)
- [`src/logic/LoreEngine.ts`](../../src/logic/LoreEngine.md)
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
