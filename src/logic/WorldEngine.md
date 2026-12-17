# `src/logic/WorldEngine.ts`

> Companion doc for [`WorldEngine.ts`](./WorldEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the World expansion: languages the character plausibly knows, an optional patron deity, customs tied to race/guild/faction, regional landmarks, and an optional historical era. All counts/chances come from `WORLD_CONFIG` level brackets.

Kind: **Engine (generation logic)** · 135 lines · 5 KiB.

## Key contents

- Exports: `WorldEngine` (const).


## How the logic works

- Language weighting: a race's own language weighs 8, any `Common`-type language 4, other learnable languages 1.5, unlearnable/dead languages 0.25 — so characters reliably know their racial tongue plus trade speech.
- Deity: gated by a level chance; candidates are deities whose `favoredRaces`/`favoredRoles` exactly match (case-insensitive) the character; if the roll passes but no candidate/deity draw succeeds, it falls back to any deity. A failed chance yields `null` (no patron).
- Customs candidates must match the character's race, guild, or faction via `matchesAssociation` (string or list field); if none match, `pickManyWeighted`'s fallback pool (all CUSTOMS) takes over. Each custom is normalized with a seeded variant pick; ids are `custom_<type>_<variant>`.
- Landmarks prefer the character's own region (`landmark.region === character.region`), falling back to all landmarks when the region has none.
- History is a three-stage weighted descent — timeframe → era → source text — behind its own chance gate; the entry description prefers the source text over the era description and carries year ranges and key events in metadata.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/world/index.ts`](../data/world/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
