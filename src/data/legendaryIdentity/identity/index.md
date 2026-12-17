# `src/data/legendaryIdentity/identity/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data (Legendary Identity) — see Key contents.

Kind: **Static data (Legendary Identity)** · 25 lines · 1 KiB.

## Key contents

- Exports: `IDENTITY_NARRATIVES` (const), everything from `./characterSymbols`, everything from `./contradictions`, everything from `./doctrines`, everything from `./firstScars`, everything from `./namesAcrossCultures`, everything from `./signaturePresence`.
- First/main export declaration: `export const IDENTITY_NARRATIVES … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/identity/characterSymbols.ts`](./characterSymbols.md)
- [`src/data/legendaryIdentity/identity/contradictions.ts`](./contradictions.md)
- [`src/data/legendaryIdentity/identity/doctrines.ts`](./doctrines.md)
- [`src/data/legendaryIdentity/identity/firstScars.ts`](./firstScars.md)
- [`src/data/legendaryIdentity/identity/namesAcrossCultures.ts`](./namesAcrossCultures.md)
- [`src/data/legendaryIdentity/identity/signaturePresence.ts`](./signaturePresence.md)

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
