# `src/logic/BestiaryEngine.ts`

> Companion doc for [`BestiaryEngine.ts`](./BestiaryEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the Bestiary expansion: mounts (+mount bags), pets, summons, and the character's dread beast, each as display entries with a singular 'chosen' companion and (for mounts/pets) a random favourite. Tier caps and counts are level-bracketed in `BESTIARY_CONFIG`.

Kind: **Engine (generation logic)** · 274 lines · 9 KiB.

From the file itself: “Personal name for a generated companion, by tier band (low / mid / high).”

## Key contents

- Exports: `BestiaryEngine` (const).


## How the logic works

- Tier caps are *drawn* per kind via `resolveTier` (random element of the bracket's tiers list), then candidates are filtered by tier and availability: `ALL_ROLES`/`ALL_RACES` always pass; `SPECIFIC_RACE`/`SPECIFIC_ROLE` require an exact (case-insensitive) match in the definition's validRaces/validRoles — data must use exact race/role names.
- Picks are weighted toward lower tiers within the cap (`maxTier + 1 - tier`). Mounts/pets/summons/dread each use their own count bracket; summoners (role-keyword match) are guaranteed at least one summon.
- Normalization picks a random variant (mounts/pets via direct `getRandomElement`, summons via `pickVariant`): entry name is the variant name, mount stats come from variant `baseStats` falling back to the group baseline, pet bonus from variant `passiveBonus` falling back to group bonus. Every companion also gets a personal `givenName` from `COMPANION_NAMES` by tier band (≤2 / 3–4 / 5+).
- Dread beasts (new) mirror pets: variant name as entry name, `price` = bounty, metadata carries habitat, threat stat/value/type, and bounty; there is deliberately no personal name and no favourite field.
- Mount bags are generated per selected mount definition (found by `mountId`), with their own count bracket and a weighted tier pick capped by the mount tier cap; the singular `mountBag` is matched to the primary mount.
- Favourites are a fresh random element of the generated mounts/pets lists (not necessarily the primary companion).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/bestiary/index.ts`](../data/bestiary/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`test/logic/BestiaryEngine.test.ts`](../../test/logic/BestiaryEngine.test.md)
- [`test/logic/CharacterExpansionEngine.test.ts`](../../test/logic/CharacterExpansionEngine.test.md)

## Tests

- Mirror test: [`test/logic/BestiaryEngine.test.ts`](../../test/logic/BestiaryEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/BestiaryEngine.test.ts`](../../test/logic/BestiaryEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
