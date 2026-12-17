# `src/data/magic/spells.ts`

> Companion doc for [`spells.ts`](./spells.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — magic data (spell catalogue and magical hazards) merged into skills by `MagicEngine`. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 2,302 lines · 79 KiB.

From the file itself: “The mechanical outcome of casting a spell, including damage, healing, or status effects applied to targets.”

## Key contents

- Exports: `SpellSchool` (type), `SpellLevel` (type), `SpellRarity` (type), `SpellComponentType` (type), `SpellComponent` (interface), `ResistType` (type), `SpellEffect` (interface), `Spell` (interface), `SPELLS` (const).
- First/main export declaration: `export const SPELLS … = [` — copy this shape for new entries.

## Depends on

- No resolved internal imports.

## Used by

- [`src/data/magic/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/logic/MagicEngine.ts`](../../logic/MagicEngine.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/magic/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
