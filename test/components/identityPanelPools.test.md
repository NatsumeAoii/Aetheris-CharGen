# `test/components/identityPanelPools.test.ts`

> Companion doc for [`identityPanelPools.test.ts`](./identityPanelPools.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 36 lines · 2 KiB.

## Key contents

- Covers 3 `describe`/`it` block(s), e.g.:
- “buildIdentityPanelPools”
- “keeps known identity entries pinned in the revealed pools”
- “limits revealed identity pools from config”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../src/config/index.md)
- [`src/data/identity/index.ts`](../../src/data/identity/index.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
- [`src/components/panels/identityPanelPools.ts`](../../src/components/panels/identityPanelPools.md)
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
