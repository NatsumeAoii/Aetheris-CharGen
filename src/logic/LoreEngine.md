# `src/logic/LoreEngine.ts`

> Companion doc for [`LoreEngine.ts`](./LoreEngine.ts) · Index of all per-file docs: [FILE_GUIDE.md](../../FILE_GUIDE.md)
> Facts below (exports/imports/used-by) were extracted from the file itself on 2026-12-17; update them when the file's exports or role change.

## What this file is

Core lore assignments for CharacterGenerator: race/role selection (respecting illogical-combination bans), region/guild/faction affiliations, special-power eligibility, and per-role skills/titles. Dev-only warnings flag empty or unusable data instead of failing generation.

Kind: **Engine (generation logic)** · 187 lines · 8 KiB.

## Key contents

- Exports: `LoreEngine` (const).


## How the logic works

- `assignRaceAndRole`: a valid preferred race wins, otherwise a seeded random race. Invalid roles for that race come from `unlogicalCombinations` (11 ban entries); a preferred role is honored unless banned (with a bypass chance), a global bypass roll can also ignore bans, and otherwise the role is drawn from the valid remainder. Ultimate fallbacks: `Human`/`Warrior`.
- `determineAffiliations`: region is drawn from `RACE_REGIONS[race]` (15 per race, falling back to all region keys); guild membership is a probability roll into that region's `REGION_GUILDS` list; faction alignment is a second probability roll restricted to factions containing the chosen guild.
- `generateSpecialPowers`: a power is eligible when the character's role is in its (filtered) `roles` list OR its race is in `races`. Each eligible power gets a seeded random potency value from the low/high range chosen by `SPECIAL_POWERS.HIGH_LEVEL_THRESHOLD`. The eligible set is capped at `SPECIAL_POWERS.MAX_ELIGIBLE_POWERS` (9, config) via a seeded `getRandomElements` sample when exceeded — added when the pool doubled to 30 entries (mean eligible per combo 2.09 → 4.37, max 6 → 12). Note the data layer filters each definition's role/race name lists against the actual ROLES/RACES keys at load, so stale names in data silently drop out.
- `generateSkillsAndTitles`: counts come from the level bracket config or the Wanderer config; a prodigy chance can add bonus counts. Ranks are filtered to the configured min/max by `powerLevel`; each skill/title draws a rank, a cost/cooldown string from `SKILL_COST_TABLE` (the `var` unit renders as `Passive / 12 Hours`), and a description template for that rank (falling back to rank F templates).
- Skills and titles are sampled without replacement (`getRandomElements`) from `ROLE_SKILLS[role]` / `ROLE_TITLES[role]` (50 skills and 45 titles per role in current data).

## Depends on

Internal (links go to each file's companion doc; swap the extension back for its source):
- [`src/lib/randomUtils.ts`](../lib/randomUtils.md)
- [`src/config/index.ts`](../config/index.md)
- [`src/data/inventory/icons.ts`](../data/inventory/icons.md)
- [`src/data/character/index.ts`](../data/character/index.md)
- [`src/data/world/index.ts`](../data/world/index.md)

## Used by

- [`src/logic/CharacterGenerator.ts`](./CharacterGenerator.md)
- [`test/logic/LoreEngine.guardrails.test.ts`](../../test/logic/LoreEngine.guardrails.test.md)
- [`test/logic/LoreEngine.icons.test.ts`](../../test/logic/LoreEngine.icons.test.md)

## Tests

- No dedicated mirror test file found under `test/` (behaviour may be covered indirectly, or this is a data/config/style file guarded by other suites).

## Editing guidance

- Determinism is a feature: draw all randomness from `lib/randomUtils` after `setSeed`, keep order of pool iteration stable, and never call `Math.random()`/`Date.now()` for content picks.
- Read tuning numbers from `src/config/*` and content from `src/data/*` — do not hard-code data tables or balance numbers in the engine.
- Add/update the mirror test in `test/logic/<SameName>.test.ts` and run `npx vitest run test/logic/<SameName>.test.ts`.

## Related

- Master index [FILE_GUIDE.md](../../FILE_GUIDE.md)
