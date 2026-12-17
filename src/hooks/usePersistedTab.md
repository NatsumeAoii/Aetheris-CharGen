# `src/hooks/usePersistedTab.ts`

> Companion doc for [`usePersistedTab.ts`](./usePersistedTab.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable React hook shared across components/routes.

Kind: **React hook** · 16 lines · 0 KiB.

## Key contents

- Exports: `usePersistedTab` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/hooks/useLocalStorage.ts`](./useLocalStorage.md)

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../components/panels/IdentityPanel.md)
- [`src/components/Inventory/InventoryPanel.tsx`](../components/Inventory/InventoryPanel.md)
- [`src/components/panels/LorePanel.tsx`](../components/panels/LorePanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
- [`src/components/panels/StatsPanel.tsx`](../components/panels/StatsPanel.md)
- [`src/components/panels/WorldPanel.tsx`](../components/panels/WorldPanel.md)
- [`test/hooks/usePersistedTab.test.tsx`](../../test/hooks/usePersistedTab.test.md)

## Tests

- Mirror test: [`test/hooks/usePersistedTab.test.tsx`](../../test/hooks/usePersistedTab.test.md)

## Editing guidance

- Hooks must be usable outside any single panel; keep DOM/`localStorage` access guarded so jsdom tests can run them.
- Cover with `test/hooks/` (renderHook) when behaviour changes.

## Related

- Folder barrel [`src/hooks/index.ts`](./index.md)
- Mirror test [`test/hooks/usePersistedTab.test.tsx`](../../test/hooks/usePersistedTab.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
