# `src/components/Layout/ProfileLayout.tsx`

> Companion doc for [`ProfileLayout.tsx`](./ProfileLayout.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Composition root of the character screen: `CharacterShell` + `IdentityRail` on the side and the active tab panel on the right (panels lazy-loaded under `Suspense`).

Kind: **React component (layout)** · 18 lines · 0 KiB.

## Key contents

- Exports: `ProfileLayout` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/components/Layout/CharacterShell.tsx`](./CharacterShell.md)
- External packages: `react`.

## Used by

- [`src/components/Layout/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
