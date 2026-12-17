# `src/components/ui/PanelActionBar.tsx`

> Companion doc for [`PanelActionBar.tsx`](./PanelActionBar.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars).

Kind: **Shared UI primitive** · 45 lines · 1 KiB.

## Key contents

- Exports: `PanelAction` (interface), `PanelActionBar` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/components/panels/OverviewPanel.tsx`](../OverviewPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep props small and behaviour generic; panel-specific filtering/content belongs in the owning panel + its `*Pools.ts` helper.
- Preserve keyboard/focus behaviour (these primitives are the accessibility backbone — see `SecondaryTabs` roving tabindex and `hooks/useFocusTrap.ts`) and update `test/components/ui/`.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
