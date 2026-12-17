# `test/components/worldPanelPools.test.ts`

> Companion doc for [`worldPanelPools.test.ts`](./worldPanelPools.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 67 lines · 3 KiB.

## Key contents

- Covers 5 `describe`/`it` block(s), e.g.:
- “buildWorldPanelPools”
- “limits revealed world pools to character-specific slices”
- “uses character identity as part of deterministic pool selection”
- “keeps culture pools compact from config limits”
- “reveals only a configured handful of historical sources per era”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../src/config/index.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
- [`src/components/panels/worldPanelPools.ts`](../../src/components/panels/worldPanelPools.md)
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
