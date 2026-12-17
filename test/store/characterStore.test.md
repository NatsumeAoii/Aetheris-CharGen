# `test/store/characterStore.test.ts`

> Companion doc for [`characterStore.test.ts`](./characterStore.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 160 lines · 5 KiB.

## Key contents

- Covers 7 `describe`/`it` block(s), e.g.:
- “useCharacterStore.generate”
- “regenerates from the URL seed and resets the active tab to overview”
- “rebuilds the character when the same URL seed is requested again”
- “moves inventory items through the centralized character state”
- “returns a user-safe rejection when moving inventory without a character”
- “updates the display name without mutating nested character data”
- “updates bestiary companions through the centralized character state”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`test/makeTestCharacter.ts`](../makeTestCharacter.md)
- [`src/types/index.ts`](../../src/types/index.md)
- [`src/store/characterStore.ts`](../../src/store/characterStore.md)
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
