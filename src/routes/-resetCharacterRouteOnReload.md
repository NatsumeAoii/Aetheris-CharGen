# `src/routes/-resetCharacterRouteOnReload.ts`

> Companion doc for [`-resetCharacterRouteOnReload.ts`](./-resetCharacterRouteOnReload.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Non-route helper (`-` prefix keeps it out of TanStack file routing): detects a browser reload (Navigation Timing API, with a legacy `performance.navigation` fallback) landing on `#/character/...` and replaces history with `#/` so a reload starts fresh at the forge instead of replaying the old character. Called once from `main.tsx`; the predicate is unit-tested.

Kind: **Route / route helper** · 34 lines · 1 KiB.

## Key contents

- Exports: `shouldResetCharacterRouteOnReload` (function), `resetCharacterRouteOnReload` (function).

## Depends on

- No resolved internal imports.

## Used by

- [`src/main.tsx`](../main.md)
- [`test/routes/resetCharacterRouteOnReload.test.ts`](../../test/routes/resetCharacterRouteOnReload.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Never edit `src/routeTree.gen.ts` by hand — rename/add route files here and let the plugin regenerate it (restart dev server if stale).
- Files in this folder that must NOT become routes rely on the `-` prefix or the `routeFileIgnorePattern` in `vite.config.ts` (`buildCharacterDestination`, `.test`).
- Keep URL-visible output deterministic: same seed + name must rebuild the same character (`replay` mode in `lib/generator.ts`).

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
