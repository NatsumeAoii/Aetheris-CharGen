# `src/components/panels/legendaryIdentityPanelPools.ts`

> Companion doc for [`legendaryIdentityPanelPools.ts`](./legendaryIdentityPanelPools.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders.

Kind: **React component** · 135 lines · 4 KiB.

From the file itself: “Partitions the generated legend into the six display sections used by the Lore > Legacy panel. Empty groups are omitted entirely.”

## Key contents

- Exports: `LegendarySection` (interface), `LegendaryGroup` (interface), `buildLegendarySections` (function), `buildProvenanceMap` (function), `filterSections` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)

## Used by

- [`src/components/panels/LegendaryIdentityPanel.tsx`](./LegendaryIdentityPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
