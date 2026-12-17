# `src/components/CommandMenu.tsx`

> Companion doc for [`CommandMenu.tsx`](./CommandMenu.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Command-palette overlay (cmdk) for quick actions/navigation, opened from the app menu; keyboard-first (arrows/enter/esc).

Kind: **React component** · 155 lines · 5 KiB.

From the file itself: “Returns the platform-appropriate modifier key label.”

## Key contents

- Exports: `CommandMenu` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/store/characterStore.ts`](../store/characterStore.md)
- [`src/lib/clipboard.ts`](../lib/clipboard.md)
- [`src/lib/exportImage.ts`](../lib/exportImage.md)
- External packages: `@tanstack/react-router`, `cmdk`, `react`, `sonner`.

## Used by

- [`src/components/Layout/AppChrome.tsx`](./Layout/AppChrome.md)
- [`test/components/CommandMenu.test.tsx`](../../test/components/CommandMenu.test.md)

## Tests

- Mirror test: [`test/components/CommandMenu.test.tsx`](../../test/components/CommandMenu.test.md)

## Editing guidance

- Stay presentational: props in, callbacks out; do not import the generator or data catalogues directly in UI code.
- Reuse `src/components/ui/` primitives, `hooks/usePersistedTab.ts` for sub-tab persistence and `lib/generatedEntryUtils.ts` for filtering/entry metadata.
- Components under `test/components/` are often tested as pure pool/helper logic (`*.test.ts`) rather than full renders — keep helpers exported and pure so they stay testable that way.

## Related

- Mirror test [`test/components/CommandMenu.test.tsx`](../../test/components/CommandMenu.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
