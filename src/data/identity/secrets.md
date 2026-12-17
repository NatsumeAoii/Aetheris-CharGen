# `src/data/identity/secrets.ts`

> Companion doc for [`secrets.ts`](./secrets.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Static data module** · 658 lines · 67 KiB.

From the file itself: “A hidden truth about the character's past, allegiances, or nature that is not publicly known. Secrets create narrative tension and may be revealed or discovered during play.”

## Key contents

- Exports: `SecretSeverity` (type), `SecretCategory` (type), `Secret` (interface), `SECRETS` (const).
- First/main export declaration: `export const SECRETS … = [` — copy this shape for new entries.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/inventory/types.ts`](../inventory/types.md)

## Used by

- [`src/data/identity/index.ts`](./index.md)
- Also reached via the barrel(s) above (importers of the barrel, capped):
  - [`src/components/panels/identityPanelPools.ts`](../../components/panels/identityPanelPools.md)
  - [`src/logic/IdentityEngine.ts`](../../logic/IdentityEngine.md)
  - [`test/components/IdentityPanel.test.ts`](../../../test/components/IdentityPanel.test.md)
  - [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)
  - [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Keep the existing entry shape and exported names exactly; `vite.config.ts` manual-chunk rules key off these paths (large domains get their own `data-*` chunks).
- Append rather than reorder entries: `getRandomElement` picks by index under a seed, so reordering changes previously generated seeded characters.
- Validate with the data tests under `test/data/` (where present) plus `npm test`; keep ids/names unique (see the icons/recipes/container tests for the pattern).

## Related

- Folder barrel [`src/data/identity/index.ts`](./index.md)
- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
