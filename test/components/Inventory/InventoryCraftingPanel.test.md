# `test/components/Inventory/InventoryCraftingPanel.test.ts`

> Companion doc for [`InventoryCraftingPanel.test.ts`](./InventoryCraftingPanel.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 24 lines · 1 KiB.

## Key contents

- Covers 2 `describe`/`it` block(s), e.g.:
- “InventoryCraftingPanel”
- “adds native tooltips to static crafting controls”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Inventory/InventoryCraftingPanel.tsx`](../../../src/components/Inventory/InventoryCraftingPanel.md)
- [`src/data/inventory/recipes.ts`](../../../src/data/inventory/recipes.md)
- [`test/makeTestCharacter.ts`](../../makeTestCharacter.md)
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
