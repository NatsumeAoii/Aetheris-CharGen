# `src/store/historyStore.ts`

> Companion doc for [`historyStore.ts`](./historyStore.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Zustand store for the Recent Souls archive on the landing page: persisted character snapshots (seed/name/level/race/role/region…), favourites, clear-history and comparison pairs, in `localStorage`.

Kind: **Store / store-layer module** · 156 lines · 5 KiB.

From the file itself: “History Store — Character session tracking, favorites, and comparison. Persists to localStorage. Tracks the last N generated characters as lightweight snapshots (not full Character objects) for the "Recent Characters" list and comparison features.”

## Key contents

- Exports: `CharacterSnapshot` (interface), `ComparisonPair` (interface), `useHistoryStore` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/store/eventBus.ts`](./eventBus.md)
- External packages: `zustand`, `zustand/middleware`.

## Used by

- [`src/routes/index.tsx`](../routes/index.md)
- [`src/store/characterStore.ts`](./characterStore.md)
- [`src/store/index.ts`](./index.md)
- [`test/store/historyStore.test.ts`](../../test/store/historyStore.test.md)
- [`test/store/preferencesStore.test.ts`](../../test/store/preferencesStore.test.md)

## Tests

- Mirror test: [`test/store/historyStore.test.ts`](../../test/store/historyStore.test.md)

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Mirror test [`test/store/historyStore.test.ts`](../../test/store/historyStore.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
