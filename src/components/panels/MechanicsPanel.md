# `src/components/panels/MechanicsPanel.tsx`

> Companion doc for [`MechanicsPanel.tsx`](./MechanicsPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

One tab panel of the character profile screen. Renders already-generated slices of the `Character` (plus panel-local search/tab state persisted via `usePersistedTab`) — it must not generate content itself.

Kind: **React component** · 194 lines · 8 KiB.

## Key contents

- Exports: `MechanicsPanel` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- [`src/lib/generatedEntryUtils.ts`](../../lib/generatedEntryUtils.md)
- [`src/components/ui/CategoryDisclosure.tsx`](../ui/CategoryDisclosure.md)
- [`src/components/ui/PanelSearch.tsx`](../ui/PanelSearch.md)
- External packages: `react`.

## Used by

- [`src/components/panels/LorePanel.tsx`](./LorePanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
