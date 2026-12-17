# `src/store/eventBus.ts`

> Companion doc for [`eventBus.ts`](./eventBus.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Tiny typed pub/sub event bus for cross-store communication (e.g. character generated/updated events) without circular store imports.

Kind: **Store / store-layer module** · 102 lines · 4 KiB.

From the file itself: “Typed Event Bus — Cross-store communication without coupling. Stores emit events when significant state changes occur. Other stores or UI components subscribe to react without creating circular dependencies.”

## Key contents

- Exports: `CharacterEvent` (type), `eventBus` (const).

## Depends on

- No resolved internal imports.

## Used by

- [`src/store/historyStore.ts`](./historyStore.md)
- [`src/store/index.ts`](./index.md)
- [`src/store/preferencesStore.ts`](./preferencesStore.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
