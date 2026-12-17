# `src/components/panels/LegendaryIdentityPanel.tsx`

> Companion doc for [`LegendaryIdentityPanel.tsx`](./LegendaryIdentityPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

One tab panel of the character profile screen. Renders already-generated slices of the `Character` (plus panel-local search/tab state persisted via `usePersistedTab`) — it must not generate content itself.

Kind: **React component** · 181 lines · 7 KiB.

## Key contents

- Exports: `LegendaryIdentityPanel` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)
- [`src/components/ui/CategoryDisclosure.tsx`](../ui/CategoryDisclosure.md)
- [`src/components/ui/PanelSearch.tsx`](../ui/PanelSearch.md)
- [`src/components/panels/legendaryIdentityPanelPools.ts`](./legendaryIdentityPanelPools.md)
- External packages: `react`.

## Used by

- [`src/components/panels/LorePanel.tsx`](./LorePanel.md)
- [`test/components/LegendaryIdentityPanel.test.tsx`](../../../test/components/LegendaryIdentityPanel.test.md)

## Tests

- Mirror test: [`test/components/LegendaryIdentityPanel.test.tsx`](../../../test/components/LegendaryIdentityPanel.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/LegendaryIdentityPanel.test.tsx`](../../../test/components/LegendaryIdentityPanel.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
