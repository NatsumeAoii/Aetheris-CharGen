# `src/logic/IdentityEngine.ts`

> Companion doc for [`IdentityEngine.ts`](./IdentityEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the Identity expansion: bonds, quirks, secrets, and psychological traits (phobias/manias/obsessions), plus the flavour sheet (hobby, loves, hates, favourite food/drink, catchphrase). Counts and chances are level-bracketed in `IDENTITY_CONFIG`.

Kind: **Engine (generation logic)** · 115 lines · 4 KiB.

## Key contents

- Exports: `IdentityEngine` (const).


## How the logic works

- Bonds and quirks always generate (`resolveCount` by level); secrets and psychological traits are chance-gated first (`rollChance(resolveChance(...))`) and only then counted — at low level they are often absent entirely.
- All four pools are picked with `PoolEngine.pickManyWeighted` using each definition's `weight`, then normalized by per-pool mappers: bond category = its target and description = its *first* variant's text (the entry's `variant` is a separate seeded pick), quirk category = type with the definition description, secret tier = severity with metadata weight, psychology metadata carries trigger + weight.
- Flavour sheet (added with the preference pools in `data/identity/flavourSheet.ts`): exactly 8 entries — 1 hobby, 2 loves, 2 hates, 1 favourite food, 1 favourite drink, 1 catchphrase — each a phrase turned into a `GeneratedPoolEntry` with a category label and a fixed descriptive line, ids `flavour_<category>_<index>`.
- Everything draws from the seeded PRNG, so identity (including flavour) reproduces from the character seed; note bond description uses variants[0] by design while the displayed variant is the seeded pick — both are deterministic under the seed.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/identity/index.ts`](../data/identity/index.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
