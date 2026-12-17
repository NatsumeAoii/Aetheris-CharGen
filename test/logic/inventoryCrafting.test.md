# `test/logic/inventoryCrafting.test.ts`

> Companion doc for [`inventoryCrafting.test.ts`](./inventoryCrafting.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 113 lines · 4 KiB.

## Key contents

- Covers 5 `describe`/`it` block(s), e.g.:
- “buildInventoryCraftingState”
- “maps known recipe ids to recipe definitions and marks fully supplied recipes as craftable”
- “counts duplicate ingredient requirements when a recipe needs the same material multiple times”
- “consumes materials and adds unique crafted output atomically”
- “rejects a crafted output that exceeds the explicit weight capacity without consuming materials”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../src/types/index.md)
- [`src/logic/inventory/inventoryCrafting.ts`](../../src/logic/inventory/inventoryCrafting.md)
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
