# `src/components/Layout/ThemeProvider.tsx`

> Companion doc for [`ThemeProvider.tsx`](./ThemeProvider.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Theme context provider: tracks dark/light theme, reflects it to `data-theme` on `<html>` (the same attribute `index.html` pre-paints to avoid FOUC) and persists the choice.

Kind: **React component (layout)** · 28 lines · 1 KiB.

## Key contents

- Exports: `ThemeProvider` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/hooks/index.ts`](../../hooks/index.md)
- [`src/components/Layout/ThemeContext.tsx`](./ThemeContext.md)
- External packages: `react`.

## Used by

- [`src/routes/__root.tsx`](../../routes/__root.md)
- [`test/components/Layout/TopTabs.test.ts`](../../../test/components/Layout/TopTabs.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
