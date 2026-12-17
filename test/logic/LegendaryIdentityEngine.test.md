# `test/logic/LegendaryIdentityEngine.test.ts`

> Companion doc for [`LegendaryIdentityEngine.test.ts`](./LegendaryIdentityEngine.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 120 lines · 4 KiB.

## Key contents

- Covers 9 `describe`/`it` block(s), e.g.:
- “LegendaryIdentityEngine”
- “empty fallback has the full display shape with fresh arrays”
- “generates a deterministic legend for the same seeded character”
- “always produces an origin path and a personal doctrine when data exists”
- “partitions nodes into the correct display buckets”
- “respects hard caps on nodes, mythic entries, echoes, and fate threads”
- “low-level ordinary characters do not receive gated deathless records”
- “builds parent-child edges that reference real nodes”
- “every selected node carries provenance rationale”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/generator.ts`](../../src/lib/generator.md)
- [`src/lib/randomUtils.ts`](../../src/lib/randomUtils.md)
- [`src/logic/LegendaryIdentityEngine.ts`](../../src/logic/LegendaryIdentityEngine.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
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
