# `src/routes/__root.tsx`

> Companion doc for [`__root.tsx`](./__root.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

TanStack root route layout for every page: wraps the outlet in `ThemeProvider` > `AppChrome` (header/menu) > `Suspense` with a cathedral-panel skeleton fallback (`AppFallback`).

Kind: **Route / route helper** · 29 lines · 1 KiB.

## Key contents

- Exports: `Route` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Layout/AppChrome.tsx`](../components/Layout/AppChrome.md)
- [`src/components/Layout/ThemeProvider.tsx`](../components/Layout/ThemeProvider.md)
- External packages: `@tanstack/react-router`, `react`.

## Used by

- [`src/routeTree.gen.ts`](../routeTree.gen.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Never edit `src/routeTree.gen.ts` by hand — rename/add route files here and let the plugin regenerate it (restart dev server if stale).
- Files in this folder that must NOT become routes rely on the `-` prefix or the `routeFileIgnorePattern` in `vite.config.ts` (`buildCharacterDestination`, `.test`).
- Keep URL-visible output deterministic: same seed + name must rebuild the same character (`replay` mode in `lib/generator.ts`).

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
