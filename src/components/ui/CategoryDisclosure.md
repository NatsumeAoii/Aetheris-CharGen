# `src/components/ui/CategoryDisclosure.tsx`

> Companion doc for [`CategoryDisclosure.tsx`](./CategoryDisclosure.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars).

Kind: **Shared UI primitive** · 24 lines · 1 KiB.

## Key contents

- Exports: `CategoryDisclosure` (function).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/components/panels/IdentityPanel.tsx`](../IdentityPanel.md)
- [`src/components/Inventory/InventoryStablePanel.tsx`](../Inventory/InventoryStablePanel.md)
- [`src/components/panels/LegendaryIdentityPanel.tsx`](../LegendaryIdentityPanel.md)
- [`src/components/panels/MechanicsPanel.tsx`](../MechanicsPanel.md)
- [`src/components/panels/WorldPanel.tsx`](../WorldPanel.md)
- [`test/components/ui/CategoryDisclosure.test.ts`](../../../test/components/ui/CategoryDisclosure.test.md)

## Tests

- Mirror test: [`test/components/ui/CategoryDisclosure.test.ts`](../../../test/components/ui/CategoryDisclosure.test.md)

## Editing guidance

- Keep props small and behaviour generic; panel-specific filtering/content belongs in the owning panel + its `*Pools.ts` helper.
- Preserve keyboard/focus behaviour (these primitives are the accessibility backbone — see `SecondaryTabs` roving tabindex and `hooks/useFocusTrap.ts`) and update `test/components/ui/`.

## Related

- Mirror test [`test/components/ui/CategoryDisclosure.test.ts`](../../../test/components/ui/CategoryDisclosure.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
