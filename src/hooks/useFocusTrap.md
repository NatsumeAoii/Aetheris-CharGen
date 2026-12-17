# `src/hooks/useFocusTrap.ts`

> Companion doc for [`useFocusTrap.ts`](./useFocusTrap.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable React hook shared across components/routes.

Kind: **React hook** · 67 lines · 2 KiB.

From the file itself: “Traps keyboard focus within a container while active. Returns a ref to attach to the container element. Restores focus to the previously focused element on deactivation.”

## Key contents

- Exports: `useFocusTrap` (function).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/hooks/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/Layout/AppMenu.tsx`](../components/Layout/AppMenu.md)
  - [`src/components/Layout/ThemeProvider.tsx`](../components/Layout/ThemeProvider.md)
  - [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
  - [`src/components/panels/TitlesPanel.tsx`](../components/panels/TitlesPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Hooks must be usable outside any single panel; keep DOM/`localStorage` access guarded so jsdom tests can run them.
- Cover with `test/hooks/` (renderHook) when behaviour changes.

## Related

- Folder barrel [`src/hooks/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
