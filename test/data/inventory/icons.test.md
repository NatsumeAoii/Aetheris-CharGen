# `test/data/inventory/icons.test.ts`

> Companion doc for [`icons.test.ts`](./icons.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 607 lines · 22 KiB.

## Key contents

- Covers 15 `describe`/`it` block(s), e.g.:
- “semantic icon resolution”
- “keeps explicit registered icons ahead of semantic matches”
- “matches specific fantasy terms before generic category fallbacks”
- “resolves icons from ids, categories, effects, benefits, and metadata text”
- “uses stable category fallbacks when no semantic rule matches”
- “covers high-volume expansion categories discovered in the data audit”
- “keeps generic words from overpowering more specific icon matches”
- “prefers primary object names over descriptive ambient words”
- “uses inventory data ids to keep variant icons tied to their base item”
- “lets non-inventory duplicate ids resolve from their own context”
- …and 5 more (open the test file).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/bestiary/index.ts`](../../../src/data/bestiary/index.md)
- [`src/data/character/index.ts`](../../../src/data/character/index.md)
- [`src/data/identity/index.ts`](../../../src/data/identity/index.md)
- [`src/data/inventory/index.ts`](../../../src/data/inventory/index.md)
- [`src/data/magic/index.ts`](../../../src/data/magic/index.md)
- [`src/data/mechanics/index.ts`](../../../src/data/mechanics/index.md)
- [`src/data/story/index.ts`](../../../src/data/story/index.md)
- [`src/data/world/index.ts`](../../../src/data/world/index.md)
- [`src/data/inventory/icons.ts`](../../../src/data/inventory/icons.md)
- External packages: `node:fs`, `node:path`, `vitest`.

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
