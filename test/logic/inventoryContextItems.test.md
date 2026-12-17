# `test/logic/inventoryContextItems.test.ts`

> Companion doc for [`inventoryContextItems.test.ts`](./inventoryContextItems.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 27 lines · 1 KiB.

## Key contents

- Covers 2 `describe`/`it` block(s), e.g.:
- “buildInventoryContextSatchelItems”
- “preserves duplicate definitions with unique inventory instance ids”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/inventory/inventoryContextItems.ts`](../../src/logic/inventory/inventoryContextItems.md)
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
