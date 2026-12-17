# `src/lib/specialPowerText.ts`

> Companion doc for [`specialPowerText.ts`](./specialPowerText.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Shared non-React utility (or, for `generator.ts`, the public generation entry point). Imported by engines, stores, routes and components alike — keep dependency direction pointing inward (lib does not import components).

Kind: **Library utility** · 36 lines · 1 KiB.

From the file itself: “One pre-compiled global regex per power id, built once at module load. Ids are plain identifiers, but escape anyway so unexpected data cannot alter the pattern.”

## Key contents

- Exports: `getSpecialPowerDisplayName` (function), `getSpecialPowerDisplayNames` (function), `replaceSpecialPowerIds` (function).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/character/specialPowers.ts`](../data/character/specialPowers.md)

## Used by

- [`src/components/panels/LorePanel.tsx`](../components/panels/LorePanel.md)
- [`src/components/panels/OverviewPanel.tsx`](../components/panels/OverviewPanel.md)
- [`src/logic/BackstoryEngine.ts`](../logic/BackstoryEngine.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Prefer importing the specific util file directly in UI code so Vite does not pull the whole generator/data graph into the initial chunk (see README).
- Keep functions pure/deterministic unless the file's job is randomness (`randomUtils`) or ids; cover changes in `test/lib/` where present.

## Related

- Folder barrel [`src/lib/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
