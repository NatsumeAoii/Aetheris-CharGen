# `src/components/ui/SecondaryTabs.tsx`

> Companion doc for [`SecondaryTabs.tsx`](./SecondaryTabs.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars).

Kind: **Shared UI primitive** · 102 lines · 3 KiB.

## Key contents

- Exports: `SecondaryTabItem` (interface), `SecondaryTabs` (function).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../IdentityPanel.md)
- [`src/components/Inventory/InventoryPanel.tsx`](../Inventory/InventoryPanel.md)
- [`src/components/panels/LorePanel.tsx`](../LorePanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../SkillsPanel.md)
- [`src/components/panels/StatsPanel.tsx`](../StatsPanel.md)
- [`src/components/panels/WorldPanel.tsx`](../WorldPanel.md)
- [`test/components/ui/SecondaryTabs.test.ts`](../../../test/components/ui/SecondaryTabs.test.md)

## Tests

- Mirror test: [`test/components/ui/SecondaryTabs.test.ts`](../../../test/components/ui/SecondaryTabs.test.md)

## Editing guidance

- Keep props small and behaviour generic; panel-specific filtering/content belongs in the owning panel + its `*Pools.ts` helper.
- Preserve keyboard/focus behaviour (these primitives are the accessibility backbone — see `SecondaryTabs` roving tabindex and `hooks/useFocusTrap.ts`) and update `test/components/ui/`.

## Related

- Mirror test [`test/components/ui/SecondaryTabs.test.ts`](../../../test/components/ui/SecondaryTabs.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
