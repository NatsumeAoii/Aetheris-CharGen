# `src/store/preferencesStore.ts`

> Companion doc for [`preferencesStore.ts`](./preferencesStore.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Zustand store for persisted UI + generation preferences (theme, visual density/motion, panel scale, generation preferences such as preferred race/role) in `localStorage`; consumed by the forge's fresh-roll path.

Kind: **Store / store-layer module** · 127 lines · 4 KiB.

From the file itself: “Preferences Store — Persistent user settings. Centralizes all user preferences that were previously scattered across individual useLocalStorage hooks. Single source of truth for theme, density, motion, panel scale, and generation preferences.”

## Key contents

- Exports: `Theme` (type), `VisualDensity` (type), `VisualMotion` (type), `PanelScale` (type), `GenerationPreferences` (interface), `usePreferencesStore` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/store/eventBus.ts`](./eventBus.md)
- External packages: `zustand`, `zustand/middleware`.

## Used by

- [`src/store/characterStore.ts`](./characterStore.md)
- [`src/store/index.ts`](./index.md)
- [`test/store/preferencesStore.test.ts`](../../test/store/preferencesStore.test.md)

## Tests

- Mirror test: [`test/store/preferencesStore.test.ts`](../../test/store/preferencesStore.test.md)

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Mirror test [`test/store/preferencesStore.test.ts`](../../test/store/preferencesStore.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
