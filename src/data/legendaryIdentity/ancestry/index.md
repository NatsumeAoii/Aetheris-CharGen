# `src/data/legendaryIdentity/ancestry/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data (Legendary Identity) — see Key contents.

Kind: **Static data (Legendary Identity)** · 58 lines · 2 KiB.

## Key contents

- Exports: `ANCESTRY_NARRATIVES` (const), everything from `./ancestralWeapons`, everything from `./bloodOaths`, everything from `./curseConsequences`, everything from `./familyCursesBody`, everything from `./familyCursesFortune`, everything from `./familyCursesMemory`, everything from `./familyCursesMind`, everything from `./familyCursesName`, everything from `./familyCursesSoul`, everything from `./familyCursesTime`, everything from `./familyCursesTransformation`, everything from `./historicEnemies`, everything from `./inheritedDebts`, everything from `./lineages`, everything from `./lostEstates`, everything from `./sacredDuties`, everything from `./unfinishedConflicts`.
- First/main export declaration: `export const ANCESTRY_NARRATIVES … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/ancestry/ancestralWeapons.ts`](./ancestralWeapons.md)
- [`src/data/legendaryIdentity/ancestry/bloodOaths.ts`](./bloodOaths.md)
- [`src/data/legendaryIdentity/ancestry/curseConsequences.ts`](./curseConsequences.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesBody.ts`](./familyCursesBody.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesFortune.ts`](./familyCursesFortune.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesMemory.ts`](./familyCursesMemory.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesMind.ts`](./familyCursesMind.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesName.ts`](./familyCursesName.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesSoul.ts`](./familyCursesSoul.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesTime.ts`](./familyCursesTime.md)
- [`src/data/legendaryIdentity/ancestry/familyCursesTransformation.ts`](./familyCursesTransformation.md)
- [`src/data/legendaryIdentity/ancestry/historicEnemies.ts`](./historicEnemies.md)
- [`src/data/legendaryIdentity/ancestry/inheritedDebts.ts`](./inheritedDebts.md)
- [`src/data/legendaryIdentity/ancestry/lineages.ts`](./lineages.md)
- [`src/data/legendaryIdentity/ancestry/lostEstates.ts`](./lostEstates.md)
- [`src/data/legendaryIdentity/ancestry/sacredDuties.ts`](./sacredDuties.md)
- [`src/data/legendaryIdentity/ancestry/unfinishedConflicts.ts`](./unfinishedConflicts.md)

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
