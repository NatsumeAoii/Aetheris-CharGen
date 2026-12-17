# `test/components/Inventory/InventorySlot.test.ts`

> Companion doc for [`InventorySlot.test.ts`](./InventorySlot.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 50 lines · 2 KiB.

## Key contents

- Covers 3 `describe`/`it` block(s), e.g.:
- “InventorySlot”
- “adds native tooltips to empty and occupied inventory slots”
- “ignores malformed drag payloads before forwarding inventory moves”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Inventory/InventorySlot.tsx`](../../../src/components/Inventory/InventorySlot.md)
- [`src/types/index.ts`](../../../src/types/index.md)
- External packages: `@testing-library/react`, `react`, `vitest`.

## Used by

- Nothing imports it — discovered and run by Vitest (`npm test` / `npx vitest run <path>`).

## Tests

- This file IS a test. Source(s) it exercises are listed under Depends on above.

## Editing guidance

- Run just this file with `npx vitest run <path>`; run the whole suite with `npm test`.
- Keep tests deterministic: seed via `lib/randomUtils.setSeed` or shared fixtures (`test/makeTestCharacter.ts`) instead of relying on `Math.random`.
- Mirror-test rule: when you change the matching `src/` file, update this test in the same change.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
