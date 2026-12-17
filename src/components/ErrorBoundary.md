# `src/components/ErrorBoundary.tsx`

> Companion doc for [`ErrorBoundary.tsx`](./ErrorBoundary.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

React class error boundary rendered by the root layout: catches render errors in panels/routes and shows a recoverable fallback instead of a blank screen.

Kind: **React component** · 76 lines · 3 KiB.

From the file itself: “Optional custom fallback. Receives the error and a reset callback.”

## Key contents

- Exports: `ErrorBoundary` (class).

## Depends on

- No resolved internal imports.
- External packages: `react`.

## Used by

- [`src/routes/character.$id.tsx`](../routes/character.$id.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
