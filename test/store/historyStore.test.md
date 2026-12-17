# `test/store/historyStore.test.ts`

> Companion doc for [`historyStore.test.ts`](./historyStore.test.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Test — see Key contents.

Kind: **Test** · 118 lines · 5 KiB.

## Key contents

- Covers 10 `describe`/`it` block(s), e.g.:
- “historyStore”
- “adds a new entry with a timestamp and isFavorite: false”
- “deduplicates by seed — updates existing entry and moves it to front”
- “preserves isFavorite when deduplicating”
- “removes an entry by seed”
- “toggles favorite on and off”
- “clearHistory removes non-favorites but keeps favorites”
- “clears comparison when a compared entry is removed”
- “getRecent returns the N most recent entries”
- “getFavorites returns only favorited entries”

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/store/historyStore.ts`](../../src/store/historyStore.md)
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
