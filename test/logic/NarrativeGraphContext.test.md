# `test/logic/NarrativeGraphContext.test.ts`

> Companion doc for [`NarrativeGraphContext.test.ts`](./NarrativeGraphContext.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 93 lines · 4 KiB.

## Key contents

- Covers 8 `describe`/`it` block(s), e.g.:
- “buildNarrativeContext”
- “derives core tags from race, role, region, guild, and faction”
- “derives tags from identity, world, magic, and mechanics sections”
- “derives inventory rarity and type tags”
- “normalizes multi-word strings into canonical tag fragments”
- “never throws on missing optional sections”
- “skips ”
- “tags skills as skill: and never as power:”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/logic/narrative/NarrativeGraphContext.ts`](../../src/logic/narrative/NarrativeGraphContext.md)
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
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
