# `src/logic/BackstoryEngine.ts`

> Companion doc for [`BackstoryEngine.ts`](./BackstoryEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Writes the narrative backstory (paragraphs, summary, attribution, traits, personality) from template banks in `data/story`. Runs last in generation, after skills (including merged spells) and expansions exist, because its context reads them.

Kind: **Engine (generation logic)** · 228 lines · 9 KiB.

## Key contents

- Exports: `Backstory` (interface), `BackstoryEngine` (const).


## How the logic works

- `buildContext`: highest base stat (first max wins ties) is camel-split for display (`attackPower` → `attack power`) and later re-normalized back to a stat key by stripping spaces — a deliberate round-trip. Gender resolves the full pronoun set (Male he/him/himself, Female she/her/herself, otherwise they/them/themself), and special powers are rendered as display names via `lib/specialPowerText`.
- Template tier is hard-coded by level: ≥500 high, ≥70 mid, otherwise low — applied per section (origin, calling, allegiance, present, destiny/closing, summary, attribution).
- Allegiance pool is chosen by presence: guild + faction → FULL, guild only → GUILD, neither → NONE. When both exist, an extra faction-flavour paragraph is added, choosing the ARCANE/SHADOW/MILITARY pool by keyword scan over faction + guild + role text.
- The destiny paragraph is used only when the character has at least one special power; otherwise the closing pool is used. Every pick goes through `safeTemplate`, which falls back to `An unknown chapter in the chronicle.` (with custom fallbacks for summary/attribution).
- Traits combine `STAT_TRAITS[highestStat]`, `RACE_TRAITS[race]` (falling back to the `default` pool — 30 of 65 races currently have no dedicated pool, and 3 pool keys do not correspond to races), and `ROLE_TRAITS[role]` (only a `default` pool exists), sized by the STORY level config; age-bonus traits are added by bracket (young ≤25, mature ≤200, old ≤1500, ancient — hard-coded thresholds), then topped up to the configured minimum and de-duplicated.
- Personality is drawn from `PERSONALITY_POOL` plus `STAT_PERSONALITY[highestStat]` (count random within the config range), plus age-bonus entries from `AGE_PERSONALITY`.
- All draws use the seeded PRNG helpers (`getRandomElement`/`getRandom` via `pickUnique`), so backstories are reproducible from the seed.

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/types/index.ts`](../types/index.md)
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/data/story/backstory.ts`](../data/story/backstory.md)
- [`src/data/story/index.ts`](../data/story/index.md)
- [`src/lib/specialPowerText.ts`](../lib/specialPowerText.md)
- [`src/config/index.ts`](../config/index.md)

## Used by

- [`src/logic/CharacterGenerator.ts`](./CharacterGenerator.md)
- [`src/store/characterStore.ts`](../store/characterStore.md)
- [`test/logic/BackstoryEngine.test.ts`](../../test/logic/BackstoryEngine.test.md)

## Tests

- Mirror test: [`test/logic/BackstoryEngine.test.ts`](../../test/logic/BackstoryEngine.test.md)

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Mirror test [`test/logic/BackstoryEngine.test.ts`](../../test/logic/BackstoryEngine.test.md)
- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
