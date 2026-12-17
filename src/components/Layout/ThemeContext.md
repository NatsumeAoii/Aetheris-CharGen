# `src/components/Layout/ThemeContext.tsx`

> Companion doc for [`ThemeContext.tsx`](./ThemeContext.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Separate `ThemeContext` + `useTheme` hook definition, split out of the provider file so React Fast Refresh only-export-components lint stays happy.

Kind: **React component (layout)** · 21 lines · 0 KiB.

## Key contents

- Exports: `AppTheme` (type), `ThemeContextValue` (interface), `ThemeContext` (const), `useTheme` (function).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/components/Layout/AppChrome.tsx`](./AppChrome.md)
- [`src/components/Layout/AppMenu.tsx`](./AppMenu.md)
- [`src/components/Layout/ThemeProvider.tsx`](./ThemeProvider.md)
- [`src/components/Layout/TopTabs.tsx`](./TopTabs.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
