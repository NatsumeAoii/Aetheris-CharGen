# `test/components/LegendaryIdentityPanel.test.tsx`

> Companion doc for [`LegendaryIdentityPanel.test.tsx`](./LegendaryIdentityPanel.test.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 153 lines · 6 KiB.

## Key contents

- Covers 8 `describe`/`it` block(s), e.g.:
- “LegendaryIdentityPanel”
- “renders section labels for populated groups”
- “hides empty groups and sections entirely”
- “renders parent/child relationships inline”
- “renders secret entries behind an accessible reveal control”
- “marks disputed entries with a Disputed Record badge”
- “never crashes with the empty fallback”
- “does not show raw chance percentages in the UI”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/panels/LegendaryIdentityPanel.tsx`](../../src/components/panels/LegendaryIdentityPanel.md)
- [`src/logic/LegendaryIdentityEngine.ts`](../../src/logic/LegendaryIdentityEngine.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
- [`src/types/index.ts`](../../src/types/index.md)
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

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
