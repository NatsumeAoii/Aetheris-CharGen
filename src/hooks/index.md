# `src/hooks/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable React hook shared across components/routes.

Kind: **Barrel file** · 3 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./useFocusTrap`
- re-exports `./useLocalStorage`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/hooks/useFocusTrap.ts`](./useFocusTrap.md)
- [`src/hooks/useLocalStorage.ts`](./useLocalStorage.md)

## Used by

- [`src/components/Layout/AppMenu.tsx`](../components/Layout/AppMenu.md)
- [`src/components/Layout/ThemeProvider.tsx`](../components/Layout/ThemeProvider.md)
- [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
- [`src/components/panels/TitlesPanel.tsx`](../components/panels/TitlesPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
