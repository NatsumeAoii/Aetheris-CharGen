# `src/components/Layout/TopTabs.tsx`

> Companion doc for [`TopTabs.tsx`](./TopTabs.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Primary profile tab bar and the owner of the `TabId` union (`overview|lore|world|stats|skills|inventory`, labelled Overview/Chronicle/Atlas/Codex/Arcana/Vault): renders icon tabs, the theme toggle and mounts `AppMenu`. Tab type is shared with the character store and persisted-tab hook.

Kind: **React component (layout)** · 162 lines · 8 KiB.

## Key contents

- Exports: `TabId` (type), `TopTabs` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Layout/ThemeContext.tsx`](./ThemeContext.md)
- [`src/components/Layout/AppMenu.tsx`](./AppMenu.md)
- External packages: `react`.

## Used by

- [`src/components/Layout/index.ts`](./index.md)
- [`src/routes/character.$id.tsx`](../../routes/character.$id.md)
- [`src/store/characterStore.ts`](../../store/characterStore.md)
- [`test/components/Layout/TopTabs.test.ts`](../../../test/components/Layout/TopTabs.test.md)

## Tests

- Mirror test: [`test/components/Layout/TopTabs.test.ts`](../../../test/components/Layout/TopTabs.test.md)

## Editing guidance

- Keep layout components free of generation logic — they receive the generated character/state from routes and the store.
- New tabs must extend the `TabId` union in `TopTabs.tsx` and the panel switch in `ProfileLayout.tsx` together.

## Related

- Folder barrel [`src/components/Layout/index.ts`](./index.md)
- Mirror test [`test/components/Layout/TopTabs.test.ts`](../../../test/components/Layout/TopTabs.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
