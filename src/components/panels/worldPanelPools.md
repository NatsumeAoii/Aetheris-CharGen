# `src/components/panels/worldPanelPools.ts`

> Companion doc for [`worldPanelPools.ts`](./worldPanelPools.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders.

Kind: **React component** · 279 lines · 11 KiB.

## Key contents

- Exports: `NamedPoolItem` (interface), `FactionPoolItem` (interface), `CustomPoolItem` (type), `HistoricalEraPoolItem` (type), `WorldPanelPools` (interface), `buildWorldPanelPools` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/world/index.ts`](../../data/world/index.md)
- [`src/config/index.ts`](../../config/index.md)
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/components/panels/WorldPanel.tsx`](./WorldPanel.md)
- [`test/components/worldPanelPools.test.ts`](../../../test/components/worldPanelPools.test.md)

## Tests

- Mirror test: [`test/components/worldPanelPools.test.ts`](../../../test/components/worldPanelPools.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/worldPanelPools.test.ts`](../../../test/components/worldPanelPools.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
