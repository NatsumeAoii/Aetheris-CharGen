# `test/logic/InventoryEngine.metadata.test.ts`

> Companion doc for [`InventoryEngine.metadata.test.ts`](./InventoryEngine.metadata.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 113 lines · 4 KiB.

## Key contents

- Covers 5 `describe`/`it` block(s), e.g.:
- “InventoryEngine item metadata”
- “keeps inventory definition metadata on generated equipment”
- “applies definition metadata to quickslot items too”
- “keeps duration metadata on generated torch quickslot items”
- “keeps duration metadata on backpack torch tools”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/index.ts`](../../src/data/inventory/index.md)
- [`src/lib/index.ts`](../../src/lib/index.md)
- [`src/logic/inventory/InventoryEngine.ts`](../../src/logic/inventory/InventoryEngine.md)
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
