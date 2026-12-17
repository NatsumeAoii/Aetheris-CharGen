# `src/data/story/traits.ts`

> Companion doc for [`traits.ts`](./traits.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — narrative data (backstory templates/fragments and trait pools) consumed by `BackstoryEngine`. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 714 lines · 38 KiB.

From the file itself: “Personality and stat-derived trait pools used by the backstory generator. Maps numerical stats and categorical data to narrative descriptors.”

## Key contents

- Exports: `STAT_TRAITS` (const), `RACE_TRAITS` (const), `ROLE_TRAITS` (const), `PERSONALITY_POOL` (const), `STAT_PERSONALITY` (const), `AGE_TRAITS` (const), `AGE_PERSONALITY` (const).
- First/main export declaration: `export const STAT_TRAITS … = {` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/story/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/logic/BackstoryEngine.ts`](../../logic/BackstoryEngine.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/story/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
