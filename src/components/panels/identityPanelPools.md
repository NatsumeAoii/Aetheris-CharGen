# `src/components/panels/identityPanelPools.ts`

> Companion doc for [`identityPanelPools.ts`](./identityPanelPools.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders.

Kind: **React component** · 130 lines · 5 KiB.

## Key contents

- Exports: `IdentityBondPoolItem` (type), `IdentityQuirkPoolItem` (type), `IdentitySecretPoolItem` (type), `IdentityPsychologyPoolItem` (type), `IdentityPanelPools` (interface), `buildIdentityPanelPools` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../../config/index.md)
- [`src/data/identity/index.ts`](../../data/identity/index.md)
- [`src/data/inventory/types.ts`](../../data/inventory/types.md)
- [`src/types/index.ts`](../../types/index.md)

## Used by

- [`src/components/panels/IdentityPanel.tsx`](./IdentityPanel.md)
- [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)

## Tests

- Mirror test: [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
