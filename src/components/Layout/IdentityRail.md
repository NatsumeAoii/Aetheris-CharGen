# `src/components/Layout/IdentityRail.tsx`

> Companion doc for [`IdentityRail.tsx`](./IdentityRail.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Layout/chrome component: app frame, profile shell, identity rail, tab bar, theme wiring and top-level menus.

Kind: **React component (layout)** · 74 lines · 3 KiB.

## Key contents

- Exports: `IdentityRail` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/components/Layout/CharacterShell.tsx`](./CharacterShell.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
