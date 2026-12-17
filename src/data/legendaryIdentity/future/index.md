# `src/data/legendaryIdentity/future/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data (Legendary Identity) — see Key contents.

Kind: **Static data (Legendary Identity)** · 19 lines · 1 KiB.

## Key contents

- Exports: `FUTURE_NARRATIVES` (const), everything from `./deathlessRecords`, everything from `./fateThreads`, everything from `./pricesOfPower`, everything from `./unwrittenChapters`.
- First/main export declaration: `export const FUTURE_NARRATIVES … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/future/deathlessRecords.ts`](./deathlessRecords.md)
- [`src/data/legendaryIdentity/future/fateThreads.ts`](./fateThreads.md)
- [`src/data/legendaryIdentity/future/pricesOfPower.ts`](./pricesOfPower.md)
- [`src/data/legendaryIdentity/future/unwrittenChapters.ts`](./unwrittenChapters.md)

## Used by

- [`src/data/legendaryIdentity/index.ts`](../index.md)
- [`src/data/legendaryIdentity/registry.ts`](../registry.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep every entry in exactly the exported shape/type of this file; engines and validation tests assume it.
- Append new entries; do not reorder existing ones — seeded generation picks by index, so reordering silently changes existing seeded characters.
- After adding content run `npx vitest run test/logic/LegendaryIdentityEngine.test.ts test/data/legendaryIdentity.validation.test.ts test/logic/LIContentSweep.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
