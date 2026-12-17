# `src/components/Layout/AppChrome.tsx`

> Companion doc for [`AppChrome.tsx`](./AppChrome.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

App frame used by the root route: page chrome around the outlet (header/menu mount point) inside `ThemeProvider`.

Kind: **React component (layout)** · 30 lines · 1 KiB.

## Key contents

- Exports: `AppChrome` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/CommandMenu.tsx`](../CommandMenu.md)
- [`src/components/Layout/ThemeContext.tsx`](./ThemeContext.md)
- External packages: `react`, `sonner`.

## Used by

- [`src/routes/__root.tsx`](../../routes/__root.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
