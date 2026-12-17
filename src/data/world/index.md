# `src/data/world/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables). Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 9 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./customs`
- re-exports `./deities`
- re-exports `./factions`
- re-exports `./history`
- re-exports `./landmarks`
- re-exports `./languages`
- re-exports `./raceGuild`
- re-exports `./raceRegion`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/world/customs.ts`](./customs.md)
- [`src/data/world/deities.ts`](./deities.md)
- [`src/data/world/factions.ts`](./factions.md)
- [`src/data/world/history.ts`](./history.md)
- [`src/data/world/landmarks.ts`](./landmarks.md)
- [`src/data/world/languages.ts`](./languages.md)
- [`src/data/world/raceGuild.ts`](./raceGuild.md)
- [`src/data/world/raceRegion.ts`](./raceRegion.md)

## Used by

- [`src/components/panels/WorldPanel.tsx`](../../components/panels/WorldPanel.md)
- [`src/components/panels/worldPanelPools.ts`](../../components/panels/worldPanelPools.md)
- [`src/logic/LoreEngine.ts`](../../logic/LoreEngine.md)
- [`src/logic/WorldEngine.ts`](../../logic/WorldEngine.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
