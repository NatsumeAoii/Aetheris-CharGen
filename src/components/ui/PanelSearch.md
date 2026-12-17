# `src/components/ui/PanelSearch.tsx`

> Companion doc for [`PanelSearch.tsx`](./PanelSearch.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars).

Kind: **Shared UI primitive** · 55 lines · 2 KiB.

## Key contents

- Exports: `PanelSearch` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../IdentityPanel.md)
- [`src/components/panels/LegendaryIdentityPanel.tsx`](../LegendaryIdentityPanel.md)
- [`src/components/panels/MechanicsPanel.tsx`](../MechanicsPanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../SkillsPanel.md)
- [`src/components/panels/WorldPanel.tsx`](../WorldPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep props small and behaviour generic; panel-specific filtering/content belongs in the owning panel + its `*Pools.ts` helper.
- Preserve keyboard/focus behaviour (these primitives are the accessibility backbone — see `SecondaryTabs` roving tabindex and `hooks/useFocusTrap.ts`) and update `test/components/ui/`.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
