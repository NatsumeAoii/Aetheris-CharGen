# `src/logic/MagicEngine.ts`

> Companion doc for [`MagicEngine.ts`](./MagicEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Generates the Magic expansion (spells + hazards) and owns the spell-to-skill conversion used by CharacterGenerator. Spell access is level-gated, casters get more spells, and school affinity to the role biases the weighted pick.

Kind: **Engine (generation logic)** · 158 lines · 6 KiB.

From the file itself: “Converts a generated spell entry into the same ranked shape used by Arcana skills.”

## Key contents

- Exports: `magicSpellToRankedSkill` (function), `mergeMagicSpellsIntoSkills` (function), `MagicEngine` (const).


## How the logic works

- Spell eligibility is by level index: `MAX_SPELL_LEVEL_BY_CHARACTER_LEVEL` brackets supply a `spellLevels` list and `resolveChoice` draws the character's maximum spell level randomly from it (so the cap itself varies per roll within a bracket). Spells above the cap are excluded; if filtering empties the pool, `pickManyWeighted`'s fallback (the full SPELLS list) applies.
- Non-casters (no `CASTER_ROLE_KEYWORDS` match) are capped at `NON_CASTER_MAX_COUNT`; casters use the full level count.
- Weights: rarity base (Common 4 / Uncommon 2 / Rare 1 / Legendary 0.45) × 5 for matching school affinities (necromancer→Death, alchemist→Alchemy, summoner→Summoning, substring role matching) or × 3 for cleric/priest → Warding/Enchantment.
- Normalization keeps the economy in metadata (mana/hp cost, damage, cooldown, range, resist check); hazards map `negativeEffect.description` to `effect` and severity to tier.
- `mergeMagicSpellsIntoSkills` appends generated spells as ranked skills (rank from `SKILL_RANK_BY_LEVEL_AND_RARITY`, default F; cost formatted as `X Mana + Y HP` or `No Cost`; cooldown `Ns` or `Instant`), skipping any spell whose name already exists among the role's skills (case-insensitive).
- New utility spells (24 added) flow through exactly the same path — they are ordinary Petty/Novice/Adept entries, mostly zero-damage with `effect` descriptions.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/config/index.ts`](../config/index.md)
- [`src/data/magic/index.ts`](../data/magic/index.md)
- [`src/types/index.ts`](../types/index.md)
- [`src/logic/expansion/ExpansionUtils.ts`](./ExpansionUtils.md)
- [`src/logic/PoolEngine.ts`](./PoolEngine.md)

## Used by

- [`src/logic/expansion/CharacterExpansionEngine.ts`](./CharacterExpansionEngine.md)
- [`src/logic/CharacterGenerator.ts`](./CharacterGenerator.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
