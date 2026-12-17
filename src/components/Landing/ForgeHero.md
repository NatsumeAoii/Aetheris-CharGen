# `src/components/Landing/ForgeHero.tsx`

> Companion doc for [`ForgeHero.tsx`](./ForgeHero.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Landing-page hero block for the forge/welcome route (title + intro art/text above the name/seed form).

Kind: **React component** · 23 lines · 1 KiB.

## Key contents

- Exports: `ForgeHero` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/routes/index.tsx`](../../routes/index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
