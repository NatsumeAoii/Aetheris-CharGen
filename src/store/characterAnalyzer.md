# `src/store/characterAnalyzer.ts`

> Companion doc for [`characterAnalyzer.ts`](./characterAnalyzer.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Pure (stateless) analysis engine living in the store folder: `analyzeCharacter` / `compareCharacters` produce stat analysis, build strengths/weaknesses and equipment gaps. Re-exported through `store/index.ts`.

Kind: **Store / store-layer module** · 315 lines · 10 KiB.

From the file itself: “Character Analyzer — Deep analysis engine for generated characters. Provides rich analytical data about a character's build quality, strengths, weaknesses, and notable features. Used by the UI to display insights, tooltips, and comparison data. This is a pure logic module (no state) — it operates on Character objects.”

## Key contents

- Exports: `StatAnalysis` (interface), `BuildStrength` (interface), `BuildWeakness` (interface), `EquipmentGap` (interface), `CharacterAnalysis` (interface), `analyzeCharacter` (function), `compareCharacters` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../types/index.md)
- [`src/store/selectors.ts`](./selectors.md)

## Used by

- [`src/store/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Do not persist whole `Character` objects as the source of truth — characters are rebuilt from seed + name; only snapshots/preferences/history belong in `localStorage`.
- Keep selectors and analyser/planner functions pure; add new exports to `src/store/index.ts` when they are part of the public store-layer API.
- Update `test/store/` when changing persistence keys or actions.

## Related

- Folder barrel [`src/store/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
