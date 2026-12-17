# `src/components/panels/StatsRadar.tsx`

> Companion doc for [`StatsRadar.tsx`](./StatsRadar.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

React UI component for the character/landing screens. Renders generated data; generation and rules belong in `src/logic/`, `src/lib/` and `src/store/`.

Kind: **React component** · 104 lines · 4 KiB.

## Key contents

- Exports: `StatsRadar` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../../types/index.md)
- External packages: `react`, `recharts`.

## Used by

- [`src/components/panels/StatsPanel.tsx`](./StatsPanel.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
