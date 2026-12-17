# `test/components/Layout/TopTabs.test.ts`

> Companion doc for [`TopTabs.test.ts`](./TopTabs.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 33 lines · 1 KiB.

## Key contents

- Covers 2 `describe`/`it` block(s), e.g.:
- “TopTabs”
- “adds native tooltips to top-level menu tabs and application menu items”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Layout/ThemeProvider.tsx`](../../../src/components/Layout/ThemeProvider.md)
- [`src/components/Layout/TopTabs.tsx`](../../../src/components/Layout/TopTabs.md)
- External packages: `@testing-library/react`, `@testing-library/user-event`, `react`, `vitest`.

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
