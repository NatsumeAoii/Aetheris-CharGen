# `src/hooks/useLocalStorage.ts`

> Companion doc for [`useLocalStorage.ts`](./useLocalStorage.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable React hook shared across components/routes.

Kind: **React hook** · 78 lines · 3 KiB.

From the file itself: “Persists state to localStorage under the given key. IMPORTANT: `key` is assumed to be a static string for the lifetime of the component. Changing `key` between renders will NOT re-read from storage and `setValue` will write to the original key.”

## Key contents

- Exports: `useLocalStorage` (function).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/hooks/index.ts`](./index.md)
- [`src/hooks/usePersistedTab.ts`](./usePersistedTab.md)
- [`test/hooks/useLocalStorage.test.tsx`](../../test/hooks/useLocalStorage.test.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/Layout/AppMenu.tsx`](../components/Layout/AppMenu.md)
  - [`src/components/Layout/ThemeProvider.tsx`](../components/Layout/ThemeProvider.md)
  - [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
  - [`src/components/panels/TitlesPanel.tsx`](../components/panels/TitlesPanel.md)

## Tests

- Mirror test: [`test/hooks/useLocalStorage.test.tsx`](../../test/hooks/useLocalStorage.test.md)

## Editing guidance

- Hooks must be usable outside any single panel; keep DOM/`localStorage` access guarded so jsdom tests can run them.
- Cover with `test/hooks/` (renderHook) when behaviour changes.

## Related

- Folder barrel [`src/hooks/index.ts`](./index.md)
- Mirror test [`test/hooks/useLocalStorage.test.tsx`](../../test/hooks/useLocalStorage.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
