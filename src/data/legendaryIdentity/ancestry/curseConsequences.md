# `src/data/legendaryIdentity/ancestry/curseConsequences.ts`

> Companion doc for [`curseConsequences.ts`](./curseConsequences.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data (Legendary Identity) — see Key contents.

Kind: **Static data (Legendary Identity)** · 2,170 lines · 90 KiB.

From the file itself: “Shared consequence nodes unlocked by curse, oath, and enemy roots. These are branch children only; they are not rolled as roots.”

## Key contents

- Exports: `CURSE_CONSEQUENCES` (const).
- First/main export declaration: `export const CURSE_CONSEQUENCES … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../../types/legendaryIdentity.md)

## Used by

- [`src/data/legendaryIdentity/ancestry/index.ts`](./index.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep every entry in exactly the exported shape/type of this file; engines and validation tests assume it.
- Append new entries; do not reorder existing ones — seeded generation picks by index, so reordering silently changes existing seeded characters.
- After adding content run `npx vitest run test/logic/LegendaryIdentityEngine.test.ts test/data/legendaryIdentity.validation.test.ts test/logic/LIContentSweep.test.ts`.

## Related

- Folder barrel [`src/data/legendaryIdentity/ancestry/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
