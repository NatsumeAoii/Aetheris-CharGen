# `src/components/panels/WorldPanel.tsx`

> Companion doc for [`WorldPanel.tsx`](./WorldPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

One tab panel of the character profile screen. Renders already-generated slices of the `Character` (plus panel-local search/tab state persisted via `usePersistedTab`) — it must not generate content itself.

Kind: **React component** · 636 lines · 30 KiB.

## Key contents

- Exports: `WorldPanel` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/data/world/index.ts`](../../data/world/index.md)
- [`src/lib/generatedEntryUtils.ts`](../../lib/generatedEntryUtils.md)
- [`src/hooks/usePersistedTab.ts`](../../hooks/usePersistedTab.md)
- [`src/components/ui/SecondaryTabs.tsx`](../ui/SecondaryTabs.md)
- [`src/components/ui/CategoryDisclosure.tsx`](../ui/CategoryDisclosure.md)
- [`src/components/ui/PanelSearch.tsx`](../ui/PanelSearch.md)
- [`src/components/panels/worldPanelPools.ts`](./worldPanelPools.md)
- External packages: `react`.

## Used by

- [`src/routes/character.$id.tsx`](../../routes/character.$id.md)
- [`test/components/WorldPanel.test.ts`](../../../test/components/WorldPanel.test.md)

## Tests

- Mirror test: [`test/components/WorldPanel.test.ts`](../../../test/components/WorldPanel.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/WorldPanel.test.ts`](../../../test/components/WorldPanel.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
