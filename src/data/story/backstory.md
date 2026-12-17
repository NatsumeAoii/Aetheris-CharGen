# `src/data/story/backstory.ts`

> Companion doc for [`backstory.ts`](./backstory.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — narrative data (backstory templates/fragments and trait pools) consumed by `BackstoryEngine`. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 506 lines · 59 KiB.

From the file itself: “Backstory narrative template banks organized by section (origin, calling, allegiance, present, destiny, closing, attribution, summary) and quality tier (low, mid, high) based on the character's stats.”

## Key contents

- Exports: `BackstoryContext` (interface), `TemplateFn` (type), `ORIGIN_LOW` (const), `ORIGIN_MID` (const), `ORIGIN_HIGH` (const), `CALLING_LOW` (const), `CALLING_MID` (const), `CALLING_HIGH` (const), `ALLEGIANCE_FULL_LOW` (const), `ALLEGIANCE_FULL_MID` (const), `ALLEGIANCE_FULL_HIGH` (const), `ALLEGIANCE_GUILD_LOW` (const), `ALLEGIANCE_GUILD_MID` (const), `ALLEGIANCE_GUILD_HIGH` (const), `ALLEGIANCE_NONE_LOW` (const), `ALLEGIANCE_NONE_MID` (const), `ALLEGIANCE_NONE_HIGH` (const), `PRESENT_LOW` (const), `PRESENT_MID` (const), `PRESENT_HIGH` (const), `DESTINY_LOW` (const), `DESTINY_MID` (const), `DESTINY_HIGH` (const), `CLOSING_LOW` (const), `CLOSING_MID` (const), `CLOSING_HIGH` (const), `ATTRIBUTION_LOW` (const), `ATTRIBUTION_MID` (const) — and 7 more.
- First/main export declaration: `export const ORIGIN_LOW … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/story/index.ts`](./index.md)
- [`src/logic/BackstoryEngine.ts`](../../logic/BackstoryEngine.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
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
