# `src/routes/index.tsx`

> Companion doc for [`index.tsx`](./index.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Landing/forge route (`/`): welcome screen with a react-hook-form + Valibot name/seed form, the `ForgeHero` landing component, and a Recent Souls list backed by `historyStore` (reopen/favourite/clear). Submitting navigates via `buildCharacterDestination` to `/character/$id`.

Kind: **Route / route helper** · 208 lines · 9 KiB.

## Key contents

- Exports: `Route` (const), `WelcomeScreen` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/Landing/ForgeHero.tsx`](../components/Landing/ForgeHero.md)
- [`src/store/historyStore.ts`](../store/historyStore.md)
- [`src/routes/buildCharacterDestination.ts`](./buildCharacterDestination.md)
- External packages: `@hookform/resolvers/valibot`, `@tanstack/react-router`, `react`, `react-hook-form`, `react-icons/fa`, `valibot`.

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
