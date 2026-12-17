# `src/data/legendaryIdentity/registry.ts`

> Companion doc for [`registry.ts`](./registry.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Registry wiring the Legendary Identity sub-pools (ancestry/identity/origins/public/relics/future) into the single catalogue the engine draws from.

Kind: **Static data (Legendary Identity)** · 23 lines · 1 KiB.

From the file itself: “Every authored Legendary Identity definition, in stable domain order.”

## Key contents

- Exports: `ALL_NARRATIVE_DEFINITIONS` (const), `NARRATIVE_REGISTRY` (const).
- First/main export declaration: `export const ALL_NARRATIVE_DEFINITIONS … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/legendaryIdentity.ts`](../../types/legendaryIdentity.md)
- [`src/data/legendaryIdentity/ancestry/index.ts`](./ancestry/index.md)
- [`src/data/legendaryIdentity/future/index.ts`](./future/index.md)
- [`src/data/legendaryIdentity/identity/index.ts`](./identity/index.md)
- [`src/data/legendaryIdentity/origins/index.ts`](./origins/index.md)
- [`src/data/legendaryIdentity/public/index.ts`](./public/index.md)
- [`src/data/legendaryIdentity/relics/index.ts`](./relics/index.md)

## Used by

- [`src/data/legendaryIdentity/index.ts`](./index.md)
- [`src/logic/LegendaryIdentityEngine.ts`](../../logic/LegendaryIdentityEngine.md)
- [`test/data/legendaryIdentity.validation.test.ts`](../../../test/data/legendaryIdentity.validation.test.md)
- [`test/logic/LIContentSweep.test.ts`](../../../test/logic/LIContentSweep.test.md)
- [`test/logic/NarrativeGraphResolver.test.ts`](../../../test/logic/NarrativeGraphResolver.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep every entry in exactly the exported shape/type of this file; engines and validation tests assume it.
- Append new entries; do not reorder existing ones — seeded generation picks by index, so reordering silently changes existing seeded characters.
- After adding content run `npx vitest run test/logic/LegendaryIdentityEngine.test.ts test/data/legendaryIdentity.validation.test.ts test/logic/LIContentSweep.test.ts`.

## Related

- Folder barrel [`src/data/legendaryIdentity/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
