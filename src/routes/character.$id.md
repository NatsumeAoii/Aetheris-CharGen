# `src/routes/character.$id.tsx`

> Companion doc for [`character.$id.tsx`](./character.$id.tsx) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Character route (`/character/$id`, hash form `#/character/<seed>`): reads the seed param and optional `?name=` search, generates/replays the character through the store and `useCharacterPage`, and renders the tabbed profile (`ProfileLayout`). This is the main app screen.

Kind: **Route / route helper** · 173 lines · 7 KiB.

## Key contents

- Exports: `Route` (const).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/components/ErrorBoundary.tsx`](../components/ErrorBoundary.md)
- [`src/components/Layout/CharacterShell.tsx`](../components/Layout/CharacterShell.md)
- [`src/components/Layout/TopTabs.tsx`](../components/Layout/TopTabs.md)
- [`src/components/panels/OverviewPanel.tsx`](../components/panels/OverviewPanel.md)
- [`src/hooks/useCharacterPage.ts`](../hooks/useCharacterPage.md)
- [`src/routes/buildCharacterDestination.ts`](./buildCharacterDestination.md)
- [`src/components/panels/StatsPanel.tsx`](../components/panels/StatsPanel.md)
- [`src/components/panels/SkillsPanel.tsx`](../components/panels/SkillsPanel.md)
- [`src/components/Inventory/InventoryPanel.tsx`](../components/Inventory/InventoryPanel.md)
- [`src/components/panels/LorePanel.tsx`](../components/panels/LorePanel.md)
- [`src/components/panels/WorldPanel.tsx`](../components/panels/WorldPanel.md)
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
