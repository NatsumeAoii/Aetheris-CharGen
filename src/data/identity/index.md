# `src/data/identity/index.ts`

> Companion doc for [`index.ts`](./index.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines. Hand-authored catalogue, side-effect light, consumed by the engines in `src/logic/` (often through the folder `index.ts` barrel or a direct import).

Kind: **Barrel file** · 6 lines · 0 KiB.

## Key contents

- Pure re-exports (see Depends on):
- re-exports `./bonds`
- re-exports `./phobiasManias`
- re-exports `./quirks`
- re-exports `./secrets`
- re-exports `./flavourSheet`

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/data/identity/bonds.ts`](./bonds.md)
- [`src/data/identity/phobiasManias.ts`](./phobiasManias.md)
- [`src/data/identity/quirks.ts`](./quirks.md)
- [`src/data/identity/secrets.ts`](./secrets.md)
- [`src/data/identity/flavourSheet.ts`](./flavourSheet.md)

## Used by

- [`src/components/panels/identityPanelPools.ts`](../../components/panels/identityPanelPools.md)
- [`src/logic/IdentityEngine.ts`](../../logic/IdentityEngine.md)
- [`test/components/IdentityPanel.test.ts`](../../../test/components/IdentityPanel.test.md)
- [`test/components/identityPanelPools.test.ts`](../../../test/components/identityPanelPools.test.md)
- [`test/data/inventory/icons.test.ts`](../../../test/data/inventory/icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Only add/remove re-export lines here; no logic, no side effects.
- Barrels pull the whole folder into an import graph — for very large data files, direct file imports keep bundle splitting predictable (see `vite.config.ts` manualChunks).

## Related

- Master index [FILE_GUIDE.md](../../../FILE_GUIDE.md)
