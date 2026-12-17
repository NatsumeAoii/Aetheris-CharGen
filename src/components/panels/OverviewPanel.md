# `src/components/panels/OverviewPanel.tsx`

> Companion doc for [`OverviewPanel.tsx`](./OverviewPanel.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

One tab panel of the character profile screen. Renders already-generated slices of the `Character` (plus panel-local search/tab state persisted via `usePersistedTab`) — it must not generate content itself.

Kind: **React component** · 146 lines · 6 KiB.

## Key contents

- Exports: `OverviewPanel` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/specialPowerText.ts`](../../lib/specialPowerText.md)
- [`src/types/index.ts`](../../types/index.md)
- [`src/components/ui/PanelActionBar.tsx`](../ui/PanelActionBar.md)
- External packages: `react`.

## Used by

- [`src/routes/character.$id.tsx`](../../routes/character.$id.md)
- [`test/components/OverviewPanel.test.ts`](../../../test/components/OverviewPanel.test.md)

## Tests

- Mirror test: [`test/components/OverviewPanel.test.ts`](../../../test/components/OverviewPanel.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/OverviewPanel.test.ts`](../../../test/components/OverviewPanel.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
