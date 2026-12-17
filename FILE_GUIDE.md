# FILE_GUIDE — what every file in this repo is for

One companion `.md` per project file, generated from the files themselves (exports, imports and the reverse import graph were extracted on 2026-12-17). Start here when you are new, or open the `.md` sitting next to any source file.

## How the per-file docs work

- Naming: strip the file's final extension and add `.md` — `src/logic/StatEngine.ts` → `src/logic/StatEngine.md`, `test/logic/StatEngine.test.ts` → `test/logic/StatEngine.test.md`, `vite.config.ts` → `vite.config.md`, `.gitignore` → `.gitignore.md`.
- Files that already are `.md` (`README.md`, `CHANGELOG.md`, everything in `docs/`, `plans/`, `.workRules/`) are self-documenting — no `*.md.md` copies were made; they are listed in the index below with a one-line summary.
- Exception: `public/*` companions live in `docs/file-guide/public/` so Vite does not copy documentation into `dist/`.
- Each companion has: what the file is, key contents (real exports/selectors/keys), who it depends on, who uses it (reverse import graph), its mirror test, and editing rules for its kind of file.
- Companions are documentation, not code: TypeScript, ESLint, Vitest and the TanStack Router only consume `ts/tsx/js/css` sources, so `npm run build`, `npm run lint` and `npm test` are unaffected (verified after generation).

## Read first

1. [`README.md`](README.md) — quick start, scripts, architecture overview, troubleshooting.
2. [`.workRules/aiContext.md`](.workRules/aiContext.md) — agent/project rules, incl. the two tier systems (6-tier data vs 8-tier runtime rarity). Read before changing generation.
3. [`.workRules/dataRules.md`](.workRules/dataRules.md) — rules for authoring/editing the big `src/data/*` catalogues.
4. [`src/lib/generator.ts`](src/lib/generator.ts) + its companion [`src/lib/generator.md`](src/lib/generator.md) — the single public generation entry point and determinism contract.

## Architecture in one screen

```text
index.html ─▶ src/main.tsx (hash router, style layers)
                └─▶ src/routeTree.gen.ts (GENERATED — never edit)
                      ├─ src/routes/index.tsx          landing / forge form + Recent Souls
                      └─ src/routes/character.$id.tsx  character screen (ProfileLayout + tab panels)
src/store/characterStore.ts ─▶ src/lib/generator.ts ─▶ src/logic/CharacterGenerator.ts
        (Zustand; fresh vs replay)      (seeded PRNG)        ├─ LoreEngine / StatEngine / MagicEngine / BackstoryEngine
                                                               ├─ logic/inventory/*Engine (loadout, moves, crafting)
                                                               └─ CharacterExpansionEngine + LegendaryIdentityEngine
src/data/<domain>/  static catalogues ─┐   consumed by engines      src/config/<domain>Config.ts  tuning numbers
src/components/     panels & layout  ◀─┘   render the generated Character; rules stay in logic/store
test/               Vitest suites mirroring src/ (run: npm test)
_legacy/            pre-React vanilla prototype — reference/port source only, never imported
```

Determinism contract (the thing most likely to bite future work): the same seed + name must rebuild the same character. All content randomness goes through `src/lib/randomUtils.ts` after `setSeed()`; data-file order is therefore behaviour — append entries, never reorder.

## Working-tree notes (docs describe the files on disk now)

- Inventory logic moved: the flat `src/logic/InventoryEngine.ts`, `CapacityUtils.ts`, `inventoryContextItems.ts`, `inventoryCrafting.ts`, `InventoryMoveEngine.ts` etc. now live under `src/logic/inventory/` (old paths show as deleted in `git status`). Import from the new folder or its `index.ts` barrel.
- `public/vite.svg` and `src/assets/react.svg` are deleted on disk; the live public assets are `public/favicon.svg` and `public/og-image.svg` (referenced from `index.html`).
- Several stores/engines/panels are untracked-but-present (`src/store/preferencesStore.ts`, `historyStore.ts`, `src/logic/LegendaryIdentityEngine.ts`, `NarrativeGraph*.ts`, `src/data/legendaryIdentity/**`, `src/components/panels/LegendaryIdentityPanel.tsx`, …) — they are documented here like everything else; commit them when ready.
- `tailwind.config.js` is a v3-style config; no `@config` reference was found in `src/` and the active Tailwind v4 entry is `@import "tailwindcss"` in `src/styles/theme.css` (compiled via `postcss.config.js`). Verify before editing it.

## Intentionally not documented per-file

These trees are tool output, caches, dependencies or duplicate checkouts — a companion per file would be noise (counts on disk at generation time):

- `node_modules/` — ~18,692 files: installed dependencies; regenerate with `npm ci`.
- `.git/` — ~647 files: repository history/objects.
- `dist/` — ~47 files: production build output (`npm run build`); gitignored.
- `worktrees/` — ~38 files: linked duplicate checkouts of this repo (gitignored).
- `.vercel/` — ~2 files: Vercel deployment cache (gitignored).
- `.kilo/` — ~117,016 files: Kilo tool installation/cache (gitignored; also ignored by ESLint/Vitest).
- `.superpowers/` — ~4 files: brainstorm-tool server logs/state (gitignored).

Generated companions created: **342**. Self-documenting `.md` files: **13**. Documented project files total: **355**.

## Index — every file

Doc links point at the companion `.md`; “(self)” files are the `.md` itself.

### `(repo root)` (16 files)

| File | What it's for | Doc |
|---|---|---|
| `.gitignore` | Ignores logs, `node_modules/`, `dist/`/coverage, `.env*` (except examples), `.kilo`, tool caches (`.vite`, `.vitest`, `*.tsbuildinfo`), `.vscode/*` except `extensions.… | [doc](.gitignore.md) |
| `CHANGELOG.md` | Changelog — All notable changes to Aetheris Character Forge are documented here. | (self) |
| `CODE_OF_CONDUCT.md` | Code of Conduct — Aetheris Character Forge should be practical to discuss, review, and maintain. This code of conduct sets expectations for collaboration in issues, pull requests, code review, documentation, and project discussion. | (self) |
| `LICENSE.md` | MIT License | (self) |
| `README.md` | Aetheris Character Forge — Aetheris Character Forge is a deterministic fantasy RPG character generator built as a React single-page app. A character can be regenerated from the same seed and name, then explored through profile, lore, world, mechanics, skills, inventory, vault, stable, and bestiary-oriented views. | (self) |
| `eslint.config.js` | ESLint 9 flat config for `**/*.{ts,tsx}`: JS + typescript-eslint recommended, react-hooks and react-refresh/Vite rules, browser globals; `no-unused-vars` is an error e… | [doc](eslint.config.md) |
| `index.html` | The single Vite HTML entry: `<div id="root">`, module script `/src/main.tsx`, Cinzel + Inter fonts, favicon `/favicon.svg`, Open Graph/Twitter meta, and an inline FOUC… | [doc](index.md) |
| `package-lock.json` | Generated npm lockfile pinning every dependency version | [doc](package-lock.md) |
| `package.json` | npm manifest (`fantasy-character-generator`, private, ESM, Node >=22) | [doc](package.md) |
| `postcss.config.js` | PostCSS pipeline: `@tailwindcss/postcss` (Tailwind v4) plus autoprefixer | [doc](postcss.config.md) |
| `tailwind.config.js` | Tailwind v3-style config mapping font sizes/weights/leading/fonts/spacing/radius/shadows to the CSS variables defined in `src/styles/theme.css` (`--fs-*`, `--fw-*`, `-… | [doc](tailwind.config.md) |
| `tsconfig.app.json` | App TypeScript config for `src/` only: strict, ES2022, bundler module resolution, `react-jsx`, `noEmit`, `noUnusedLocals/Parameters`, `erasableSyntaxOnly`, `verbatimMo… | [doc](tsconfig.app.md) |
| `tsconfig.json` | Solution-style root tsconfig: no files of its own, references `tsconfig.app.json` (src) and `tsconfig.node.json` (Vite config) | [doc](tsconfig.md) |
| `tsconfig.node.json` | Node-side TypeScript config (strict, ES2023, node types) including only `vite.config.ts` — note `vitest.config.ts` is not type-checked by either project. | [doc](tsconfig.node.md) |
| `vite.config.ts` | Vite config: React plugin + TanStackRouterVite (`autoCodeSplitting:false` because an apostrophe in the workspace path breaks its generated import, route tree written t… | [doc](vite.config.md) |
| `vitest.config.ts` | Vitest config: React plugin, globals, jsdom environment, `test/setup.ts` setup file, CSS processing on, excludes `.kilo`, `node_modules`, `dist`. | [doc](vitest.config.md) |

### `.github/` (1 files)

| File | What it's for | Doc |
|---|---|---|
| `.github/workflows/deploy.yml` | GitHub Pages workflow: on push to `main` or manual dispatch — Node 22, `npm ci`, `npm run lint`, `npm run build`, upload `dist/`; a second job deploys it to Pages with… | [doc](.github/workflows/deploy.md) |

### `.vscode/` (1 files)

| File | What it's for | Doc |
|---|---|---|
| `.vscode/settings.json` | Workspace VS Code settings: empty CSS custom-data and `unknownAtRules` lint ignored for css/scss/less (so Tailwind v4 at-rules do not warn). | [doc](.vscode/settings.md) |

### `.workRules/` (2 files)

| File | What it's for | Doc |
|---|---|---|
| `.workRules/aiContext.md` | AI Context Rules — Rules for any AI assistant working on this codebase. Read these before making changes. | (self) |
| `.workRules/dataRules.md` | Data Rules — Rules for editing or creating anything under `src/data/`. | (self) |

### `_legacy/` (24 files)

| File | What it's for | Doc |
|---|---|---|
| `_legacy/.vscode/settings.json` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/.vscode/settings.md) |
| `_legacy/img/bg.webp` | Legacy artwork for the pre-React prototype | [doc](_legacy/img/bg.md) |
| `_legacy/img/wizard.webp` | Legacy artwork for the pre-React prototype | [doc](_legacy/img/wizard.md) |
| `_legacy/index.html` | Standalone prototype page/styles from before the React rewrite | [doc](_legacy/index.md) |
| `_legacy/js/characterCreation.js` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/js/characterCreation.md) |
| `_legacy/js/data/factions.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/factions.md) |
| `_legacy/js/data/race.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/race.md) |
| `_legacy/js/data/raceGuild.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/raceGuild.md) |
| `_legacy/js/data/raceRegion.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/raceRegion.md) |
| `_legacy/js/data/racerolestats.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/racerolestats.md) |
| `_legacy/js/data/ranks.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/ranks.md) |
| `_legacy/js/data/roleSkills.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/roleSkills.md) |
| `_legacy/js/data/roleTitles.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/roleTitles.md) |
| `_legacy/js/data/roles.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/roles.md) |
| `_legacy/js/data/specialPowers.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/specialPowers.md) |
| `_legacy/js/data/ttstring.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/ttstring.md) |
| `_legacy/js/data/unlogicalCombinations.js` | Original hand-authored dataset of the vanilla-JS prototype; the data the current `src/data/*` TypeScript catalogues were ported from. | [doc](_legacy/js/data/unlogicalCombinations.md) |
| `_legacy/js/engine/LoreEngine.js` | Original generation engine of the vanilla-JS prototype (predecessor of `src/logic/*Engine.ts`). | [doc](_legacy/js/engine/LoreEngine.md) |
| `_legacy/js/engine/StatEngine.js` | Original generation engine of the vanilla-JS prototype (predecessor of `src/logic/*Engine.ts`). | [doc](_legacy/js/engine/StatEngine.md) |
| `_legacy/js/generation.config.js` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/js/generation.config.md) |
| `_legacy/js/main.js` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/js/main.md) |
| `_legacy/js/randomUtils.js` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/js/randomUtils.md) |
| `_legacy/js/state/GenerationStateManager.js` | Part of the original vanilla-JS prototype that preceded the React/TypeScript app. | [doc](_legacy/js/state/GenerationStateManager.md) |
| `_legacy/style.css` | Standalone prototype page/styles from before the React rewrite | [doc](_legacy/style.md) |

### `docs/` (4 files)

| File | What it's for | Doc |
|---|---|---|
| `docs/superpowers/plans/2026-04-21-character-expansion-engine.md` | Character Expansion Engine Implementation Plan — > **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. | (self) |
| `docs/superpowers/plans/2026-04-24-recipe-catalog-normalization.md` | Recipe Catalog Normalization Implementation Plan — > **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. | (self) |
| `docs/superpowers/specs/2026-04-20-cathedral-brass-frontend-redesign-design.md` | Cathedral Brass Frontend Redesign Design — This redesign keeps the current product layout recognizable while substantially upgrading the frontend system behind it. The landing page remains a centered forge experience, and the generated character page keeps its fixed top command bar, left identity rail, and right content well. The work is  | (self) |
| `docs/superpowers/specs/2026-04-24-recipe-catalog-normalization-design.md` | Recipe Catalog Normalization Design — **Date:** 2026-04-24 | (self) |

### `plans/` (3 files)

| File | What it's for | Doc |
|---|---|---|
| `plans/legendary-identity-content-expansion.md` | Aetheris Legendary Identity Content Expansion Plan — > **Purpose:** Expand the existing Legendary Identity system with a very large, varied, coherent body of Aetheris-native content. > > **Scope:** Authored data only, plus the validation and organization rules needed to keep that data correct. > > **Existing implementation:** The graph re | (self) |
| `plans/legendary-identity-content-manifest.md` | Legendary Identity Content Manifest — Status: **Phase 1 content expansion complete.** All work lands in `src/data/legendaryIdentity/` and follows the schema in `src/types/legendaryIdentity.ts`, the tag taxonomy in `src/data/legendaryIdentity/tags.ts`, and the graph rules in `src/logic/narrative/NarrativeGraphResolver.ts`. | (self) |
| `plans/the-great-plan.md` | Aetheris Legendary Identity Graph — > **Status:** Approved implementation specification > > **Scope:** A deterministic, deeply nested lore system that makes every generated Aetheris character feel like a coherent person shaped by ancestry, culture, consequence, reputation, power, and uncertain legend. > > **This is not a D&D helper, c | (self) |

### `public/` (2 files)

| File | What it's for | Doc |
|---|---|---|
| `public/favicon.svg` | Static asset served verbatim from `public/` (copied to `dist/` at the site root) | [doc](docs/file-guide/public/favicon.md) |
| `public/og-image.svg` | Static asset served verbatim from `public/` (copied to `dist/` at the site root) | [doc](docs/file-guide/public/og-image.md) |

### `src/` (228 files)

| File | What it's for | Doc |
|---|---|---|
| `src/components/CommandMenu.tsx` | Command-palette overlay (cmdk) for quick actions/navigation, opened from the app menu; keyboard-first (arrows/enter/esc). | [doc](src/components/CommandMenu.md) |
| `src/components/ErrorBoundary.tsx` | React class error boundary rendered by the root layout: catches render errors in panels/routes and shows a recoverable fallback instead of a blank screen. | [doc](src/components/ErrorBoundary.md) |
| `src/components/panels/IdentityPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/IdentityPanel.md) |
| `src/components/Inventory/CurrencyDisplay.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/CurrencyDisplay.md) |
| `src/components/Inventory/InventoryCraftingPanel.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/InventoryCraftingPanel.md) |
| `src/components/Inventory/InventoryPanel.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/InventoryPanel.md) |
| `src/components/Inventory/InventorySlot.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/InventorySlot.md) |
| `src/components/Inventory/InventoryStablePanel.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/InventoryStablePanel.md) |
| `src/components/Inventory/InventoryVaultPanel.tsx` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/InventoryVaultPanel.md) |
| `src/components/Inventory/index.ts` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/index.md) |
| `src/components/Inventory/itemTooltipRows.ts` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/itemTooltipRows.md) |
| `src/components/Inventory/stackInventoryItems.ts` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/stackInventoryItems.md) |
| `src/components/Inventory/tooltipPosition.ts` | Inventory-screen UI under `src/components/Inventory/` (equipment slots, backpack satchel, vault, crafting and stable/bestiary panels) | [doc](src/components/Inventory/tooltipPosition.md) |
| `src/components/Landing/ForgeHero.tsx` | Landing-page hero block for the forge/welcome route (title + intro art/text above the name/seed form). | [doc](src/components/Landing/ForgeHero.md) |
| `src/components/Layout/AppChrome.tsx` | App frame used by the root route: page chrome around the outlet (header/menu mount point) inside `ThemeProvider`. | [doc](src/components/Layout/AppChrome.md) |
| `src/components/Layout/AppMenu.tsx` | Layout/chrome component: app frame, profile shell, identity rail, tab bar, theme wiring and top-level menus. | [doc](src/components/Layout/AppMenu.md) |
| `src/components/Layout/CharacterShell.tsx` | Layout/chrome component: app frame, profile shell, identity rail, tab bar, theme wiring and top-level menus. | [doc](src/components/Layout/CharacterShell.md) |
| `src/components/Layout/IdentityRail.tsx` | Layout/chrome component: app frame, profile shell, identity rail, tab bar, theme wiring and top-level menus. | [doc](src/components/Layout/IdentityRail.md) |
| `src/components/Layout/ProfileLayout.tsx` | Composition root of the character screen: `CharacterShell` + `IdentityRail` on the side and the active tab panel on the right (panels lazy-loaded under `Suspense`). | [doc](src/components/Layout/ProfileLayout.md) |
| `src/components/Layout/ThemeContext.tsx` | Separate `ThemeContext` + `useTheme` hook definition, split out of the provider file so React Fast Refresh only-export-components lint stays happy. | [doc](src/components/Layout/ThemeContext.md) |
| `src/components/Layout/ThemeProvider.tsx` | Theme context provider: tracks dark/light theme, reflects it to `data-theme` on `<html>` (the same attribute `index.html` pre-paints to avoid FOUC) and persists the ch… | [doc](src/components/Layout/ThemeProvider.md) |
| `src/components/Layout/TopTabs.tsx` | Primary profile tab bar and the owner of the `TabId` union (`overview∶lore∶world∶stats∶skills∶inventory`, labelled Overview/Chronicle/Atlas/Codex/Arcana/Vault): render… | [doc](src/components/Layout/TopTabs.md) |
| `src/components/Layout/index.ts` | Layout/chrome component: app frame, profile shell, identity rail, tab bar, theme wiring and top-level menus. | [doc](src/components/Layout/index.md) |
| `src/components/panels/LegendaryIdentityPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/LegendaryIdentityPanel.md) |
| `src/components/panels/LorePanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/LorePanel.md) |
| `src/components/panels/MechanicsPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/MechanicsPanel.md) |
| `src/components/panels/OverviewPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/OverviewPanel.md) |
| `src/components/panels/SkillsPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/SkillsPanel.md) |
| `src/components/panels/StatsPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/StatsPanel.md) |
| `src/components/panels/StatsRadar.tsx` | React UI component for the character/landing screens | [doc](src/components/panels/StatsRadar.md) |
| `src/components/panels/TitlesPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/TitlesPanel.md) |
| `src/components/panels/WorldPanel.tsx` | One tab panel of the character profile screen | [doc](src/components/panels/WorldPanel.md) |
| `src/components/panels/identityPanelPools.ts` | Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders. | [doc](src/components/panels/identityPanelPools.md) |
| `src/components/panels/legendaryIdentityPanelPools.ts` | Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders. | [doc](src/components/panels/legendaryIdentityPanelPools.md) |
| `src/components/ui/CategoryDisclosure.tsx` | Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars). | [doc](src/components/ui/CategoryDisclosure.md) |
| `src/components/ui/PanelActionBar.tsx` | Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars). | [doc](src/components/ui/PanelActionBar.md) |
| `src/components/ui/PanelSearch.tsx` | Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars). | [doc](src/components/ui/PanelSearch.md) |
| `src/components/ui/SecondaryTabs.tsx` | Reusable presentational control shared by the character panels (search, secondary tabs, disclosures, action bars). | [doc](src/components/ui/SecondaryTabs.md) |
| `src/components/panels/worldPanelPools.ts` | Panel-local data pools/derived lists for a component panel: pure helpers that turn `Character` slices into the searchable/groupable rows the panel renders. | [doc](src/components/panels/worldPanelPools.md) |
| `src/config/bestiaryConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/bestiaryConfig.md) |
| `src/config/characterConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/characterConfig.md) |
| `src/config/generation.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/generation.md) |
| `src/config/identityConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/identityConfig.md) |
| `src/config/index.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/index.md) |
| `src/config/inventoryConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/inventoryConfig.md) |
| `src/config/inventoryExpansionConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/inventoryExpansionConfig.md) |
| `src/config/legendaryIdentityConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/legendaryIdentityConfig.md) |
| `src/config/magicConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/magicConfig.md) |
| `src/config/mechanicsConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/mechanicsConfig.md) |
| `src/config/statsConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/statsConfig.md) |
| `src/config/worldConfig.ts` | Generator tuning constants (counts by level, probabilities, tier ranges, weights) | [doc](src/config/worldConfig.md) |
| `src/data/bestiary/companionNames.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/companionNames.md) |
| `src/data/bestiary/dreadBeasts.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/dreadBeasts.md) |
| `src/data/bestiary/index.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/index.md) |
| `src/data/bestiary/mountBags.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/mountBags.md) |
| `src/data/bestiary/mounts.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/mounts.md) |
| `src/data/bestiary/pets.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/pets.md) |
| `src/data/bestiary/summons.ts` | Static data — creature data (mounts, pets, summons and mount bags/containers) consumed by `BestiaryEngine` and surfaced in the Stable UI | [doc](src/data/bestiary/summons.md) |
| `src/data/character/collectionDesc.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/collectionDesc.md) |
| `src/data/character/index.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/index.md) |
| `src/data/character/races.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/races.md) |
| `src/data/character/ranks.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/ranks.md) |
| `src/data/character/roleSkills.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/roleSkills.md) |
| `src/data/character/roleTitles.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/roleTitles.md) |
| `src/data/character/roles.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/roles.md) |
| `src/data/character/specialPowers.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/specialPowers.md) |
| `src/data/character/unlogicalCombinations.ts` | Static data — core character definition data (races, roles, ranks, per-role skills/titles, special powers, collection descriptions, and illogical-combination bans) | [doc](src/data/character/unlogicalCombinations.md) |
| `src/data/identity/bonds.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/bonds.md) |
| `src/data/identity/flavourSheet.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/flavourSheet.md) |
| `src/data/identity/index.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/index.md) |
| `src/data/identity/phobiasManias.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/phobiasManias.md) |
| `src/data/identity/quirks.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/quirks.md) |
| `src/data/identity/secrets.ts` | Static data — identity flavour pools (bonds, quirks, secrets, phobias & manias) drawn by the identity/backstory engines | [doc](src/data/identity/secrets.md) |
| `src/data/inventory/accessories.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/accessories.md) |
| `src/data/inventory/armors.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/armors.md) |
| `src/data/inventory/artifacts.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/artifacts.md) |
| `src/data/inventory/consumables.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/consumables.md) |
| `src/data/inventory/containers.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/containers.md) |
| `src/data/inventory/cuisine.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/cuisine.md) |
| `src/data/inventory/currency.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/currency.md) |
| `src/data/inventory/enchantments.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/enchantments.md) |
| `src/data/inventory/icons.ts` | Icon-name catalogue mapping logical icon names to react-icons (`Gi*` etc.) identifiers; engines store icon names on items and the UI resolves them through here | [doc](src/data/inventory/icons.md) |
| `src/data/inventory/index.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/index.md) |
| `src/data/inventory/instruments.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/instruments.md) |
| `src/data/inventory/materials.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/materials.md) |
| `src/data/inventory/merchandise.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/merchandise.md) |
| `src/data/inventory/quickslots.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/quickslots.md) |
| `src/data/inventory/recipes.ts` | Crafting recipe catalogue (ingredients, tools/stations, yields) normalised as data; consumed by `logic/inventory/inventoryCrafting.ts` and the crafting panel UI. | [doc](src/data/inventory/recipes.md) |
| `src/data/inventory/slots.ts` | Canonical equipment-slot list: ordered `INVENTORY_EQUIPMENT_SLOTS` (satisfies `ItemSlot[]`), the slot set + `isItemSlot` guard, human slot labels, and ghost-icon names… | [doc](src/data/inventory/slots.md) |
| `src/data/inventory/types.ts` | Data-layer types for inventory definitions (material/condition/grammar/vendor shapes consumed by `data/inventory/*` catalogues and engines). | [doc](src/data/inventory/types.md) |
| `src/data/inventory/weapons.ts` | Static data — inventory catalogues (weapons, armours, accessories, consumables, materials, containers, quickslots, enchantments, cuisine, instruments, merchandise, cur… | [doc](src/data/inventory/weapons.md) |
| `src/data/legendaryIdentity/ancestry/ancestralWeapons.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/ancestralWeapons.md) |
| `src/data/legendaryIdentity/ancestry/bloodOaths.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/bloodOaths.md) |
| `src/data/legendaryIdentity/ancestry/curseConsequences.ts` | Shared consequence nodes unlocked by curse, oath, and enemy roots | [doc](src/data/legendaryIdentity/ancestry/curseConsequences.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesBody.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesBody.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesFortune.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesFortune.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesMemory.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesMemory.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesMind.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesMind.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesName.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesName.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesSoul.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesSoul.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesTime.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesTime.md) |
| `src/data/legendaryIdentity/ancestry/familyCursesTransformation.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/familyCursesTransformation.md) |
| `src/data/legendaryIdentity/ancestry/historicEnemies.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/historicEnemies.md) |
| `src/data/legendaryIdentity/ancestry/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/index.md) |
| `src/data/legendaryIdentity/ancestry/inheritedDebts.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/inheritedDebts.md) |
| `src/data/legendaryIdentity/ancestry/lineages.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/lineages.md) |
| `src/data/legendaryIdentity/ancestry/lostEstates.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/lostEstates.md) |
| `src/data/legendaryIdentity/ancestry/sacredDuties.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/sacredDuties.md) |
| `src/data/legendaryIdentity/ancestry/unfinishedConflicts.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/ancestry/unfinishedConflicts.md) |
| `src/data/legendaryIdentity/combinationRules.ts` | Compatibility/conflict rules between Legendary Identity pools (which ancestry/identity/future pairings are allowed, weighted or forbidden); enforced by `LegendaryIdent… | [doc](src/data/legendaryIdentity/combinationRules.md) |
| `src/data/legendaryIdentity/future/deathlessRecords.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/future/deathlessRecords.md) |
| `src/data/legendaryIdentity/future/fateThreads.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/future/fateThreads.md) |
| `src/data/legendaryIdentity/future/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/future/index.md) |
| `src/data/legendaryIdentity/future/pricesOfPower.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/future/pricesOfPower.md) |
| `src/data/legendaryIdentity/future/unwrittenChapters.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/future/unwrittenChapters.md) |
| `src/data/legendaryIdentity/identity/characterSymbols.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/characterSymbols.md) |
| `src/data/legendaryIdentity/identity/contradictions.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/contradictions.md) |
| `src/data/legendaryIdentity/identity/doctrines.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/doctrines.md) |
| `src/data/legendaryIdentity/identity/firstScars.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/firstScars.md) |
| `src/data/legendaryIdentity/identity/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/index.md) |
| `src/data/legendaryIdentity/identity/namesAcrossCultures.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/namesAcrossCultures.md) |
| `src/data/legendaryIdentity/identity/signaturePresence.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/identity/signaturePresence.md) |
| `src/data/legendaryIdentity/index.ts` | Barrel module re-exporting this folder's public API. | [doc](src/data/legendaryIdentity/index.md) |
| `src/data/legendaryIdentity/origins/birthOmens.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/origins/birthOmens.md) |
| `src/data/legendaryIdentity/origins/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/origins/index.md) |
| `src/data/legendaryIdentity/origins/originPaths.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/origins/originPaths.md) |
| `src/data/legendaryIdentity/public/echoes.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/public/echoes.md) |
| `src/data/legendaryIdentity/public/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/public/index.md) |
| `src/data/legendaryIdentity/public/regionalReputations.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/public/regionalReputations.md) |
| `src/data/legendaryIdentity/public/reputationProfiles.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/public/reputationProfiles.md) |
| `src/data/legendaryIdentity/public/worldPresence.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/public/worldPresence.md) |
| `src/data/legendaryIdentity/registry.ts` | Registry wiring the Legendary Identity sub-pools (ancestry/identity/origins/public/relics/future) into the single catalogue the engine draws from. | [doc](src/data/legendaryIdentity/registry.md) |
| `src/data/legendaryIdentity/relics/index.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/relics/index.md) |
| `src/data/legendaryIdentity/relics/personalRelics.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/relics/personalRelics.md) |
| `src/data/legendaryIdentity/relics/relicResonance.ts` | Static data (Legendary Identity) | [doc](src/data/legendaryIdentity/relics/relicResonance.md) |
| `src/data/legendaryIdentity/tags.ts` | Tag vocabulary for Legendary Identity entries, used by `combinationRules` to enforce/block thematic combinations. | [doc](src/data/legendaryIdentity/tags.md) |
| `src/data/magic/hazards.ts` | Static data — magic data (spell catalogue and magical hazards) merged into skills by `MagicEngine` | [doc](src/data/magic/hazards.md) |
| `src/data/magic/index.ts` | Static data — magic data (spell catalogue and magical hazards) merged into skills by `MagicEngine` | [doc](src/data/magic/index.md) |
| `src/data/magic/spells.ts` | Static data — magic data (spell catalogue and magical hazards) merged into skills by `MagicEngine` | [doc](src/data/magic/spells.md) |
| `src/data/mechanics/achievements.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/achievements.md) |
| `src/data/mechanics/afflictions.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/afflictions.md) |
| `src/data/mechanics/crimes.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/crimes.md) |
| `src/data/mechanics/feats.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/feats.md) |
| `src/data/mechanics/index.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/index.md) |
| `src/data/mechanics/martialArts.ts` | Static data — game-mechanics flavour pools (achievements, afflictions, crimes, feats, martial arts) | [doc](src/data/mechanics/martialArts.md) |
| `src/data/story/backstory.ts` | Static data — narrative data (backstory templates/fragments and trait pools) consumed by `BackstoryEngine` | [doc](src/data/story/backstory.md) |
| `src/data/story/index.ts` | Static data — narrative data (backstory templates/fragments and trait pools) consumed by `BackstoryEngine` | [doc](src/data/story/index.md) |
| `src/data/story/traits.ts` | Static data — narrative data (backstory templates/fragments and trait pools) consumed by `BackstoryEngine` | [doc](src/data/story/traits.md) |
| `src/data/world/customs.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/customs.md) |
| `src/data/world/deities.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/deities.md) |
| `src/data/world/factions.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/factions.md) |
| `src/data/world/history.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/history.md) |
| `src/data/world/index.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/index.md) |
| `src/data/world/landmarks.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/landmarks.md) |
| `src/data/world/languages.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/languages.md) |
| `src/data/world/raceGuild.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/raceGuild.md) |
| `src/data/world/raceRegion.ts` | Static data — world lore data (factions, deities, history, landmarks, languages, customs, and per-race guild/region tables) | [doc](src/data/world/raceRegion.md) |
| `src/hooks/index.ts` | Reusable React hook shared across components/routes. | [doc](src/hooks/index.md) |
| `src/hooks/useFocusTrap.ts` | Reusable React hook shared across components/routes. | [doc](src/hooks/useFocusTrap.md) |
| `src/hooks/useLocalStorage.ts` | Reusable React hook shared across components/routes. | [doc](src/hooks/useLocalStorage.md) |
| `src/hooks/usePersistedTab.ts` | Reusable React hook shared across components/routes. | [doc](src/hooks/usePersistedTab.md) |
| `src/index.css` | Reserved base-styles file — its own comment says the Tailwind import is handled by `theme.css` and this file is for future custom base styles | [doc](src/index.md) |
| `src/lib/characterInput.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/characterInput.md) |
| `src/lib/clipboard.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/clipboard.md) |
| `src/lib/exportImage.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/exportImage.md) |
| `src/lib/generatedEntryUtils.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/generatedEntryUtils.md) |
| `src/lib/generator.ts` | THE public generation entry point — per its header, the only API for generating a character | [doc](src/lib/generator.md) |
| `src/lib/idUtils.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/idUtils.md) |
| `src/lib/index.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/index.md) |
| `src/lib/randomUtils.ts` | Seeded PRNG and the single source of generation randomness: `setSeed` swaps the global random source (deterministic PRNG vs `Math.random`), plus `getRandom`, `getRando… | [doc](src/lib/randomUtils.md) |
| `src/lib/rankUtils.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/rankUtils.md) |
| `src/lib/rarityUtils.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/rarityUtils.md) |
| `src/lib/specialPowerText.ts` | Shared non-React utility (or, for `generator.ts`, the public generation entry point) | [doc](src/lib/specialPowerText.md) |
| `src/logic/BackstoryEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/BackstoryEngine.md) |
| `src/logic/BestiaryEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/BestiaryEngine.md) |
| `src/logic/expansion/CharacterExpansionEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/expansion/CharacterExpansionEngine.md) |
| `src/logic/CharacterGenerator.ts` | Generation orchestrator: validates core data, assigns race+role via `LoreEngine` (honouring preferred race/role), rolls level (with the 10/100/1000 pity brackets from… | [doc](src/logic/CharacterGenerator.md) |
| `src/logic/expansion/ExpansionErrorHandler.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/expansion/ExpansionErrorHandler.md) |
| `src/logic/expansion/ExpansionUtils.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/expansion/ExpansionUtils.md) |
| `src/logic/IdentityEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/IdentityEngine.md) |
| `src/logic/LegendaryIdentityEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/LegendaryIdentityEngine.md) |
| `src/logic/LoreEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/LoreEngine.md) |
| `src/logic/MagicEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/MagicEngine.md) |
| `src/logic/MechanicsEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/MechanicsEngine.md) |
| `src/logic/narrative/NarrativeGraphContext.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/narrative/NarrativeGraphContext.md) |
| `src/logic/narrative/NarrativeGraphResolver.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/narrative/NarrativeGraphResolver.md) |
| `src/logic/narrative/NarrativeGraphTypes.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/narrative/NarrativeGraphTypes.md) |
| `src/logic/narrative/NarrativeGraphValidation.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/narrative/NarrativeGraphValidation.md) |
| `src/logic/PoolEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/PoolEngine.md) |
| `src/logic/StatEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/StatEngine.md) |
| `src/logic/WorldEngine.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/WorldEngine.md) |
| `src/logic/analysis/equipmentOptimizer.ts` | Pure equipment/build analysis logic for optimiser/planner features; no React, no state. | [doc](src/logic/analysis/equipmentOptimizer.md) |
| `src/logic/bestiaryCatalog.ts` | Non-React procedural generation engine: combines `src/data/*` catalogues with `src/config/*` tuning under the seeded PRNG to produce part of a `Character` | [doc](src/logic/bestiaryCatalog.md) |
| `src/logic/inventory/CapacityUtils.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/CapacityUtils.md) |
| `src/logic/inventory/InventoryEngine.ts` | Inventory generation engine: builds a level/role-appropriate loadout (equipment slots, containers, throwables/torches/quickslots, currency by wealth tier) from `data/i… | [doc](src/logic/inventory/InventoryEngine.md) |
| `src/logic/inventory/InventoryExpansionEngine.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/InventoryExpansionEngine.md) |
| `src/logic/inventory/InventoryExpansionFormatters.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/InventoryExpansionFormatters.md) |
| `src/logic/inventory/InventoryExpansionScoring.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/InventoryExpansionScoring.md) |
| `src/logic/inventory/InventoryMoveEngine.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/InventoryMoveEngine.md) |
| `src/logic/inventory/index.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/index.md) |
| `src/logic/inventory/inventoryContextItems.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/inventoryContextItems.md) |
| `src/logic/inventory/inventoryCrafting.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/inventoryCrafting.md) |
| `src/logic/inventory/inventoryItemMetadata.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/inventoryItemMetadata.md) |
| `src/logic/inventory/inventoryMoveFeedback.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/inventoryMoveFeedback.md) |
| `src/logic/inventory/inventorySatchelState.ts` | Non-React inventory generation/movement/crafting logic (this folder is where the inventory engines live in the current working tree — moved out of the flat `src/logic/… | [doc](src/logic/inventory/inventorySatchelState.md) |
| `src/main.tsx` | App bootstrap and the only frontend entry: loads the three style layers (`theme.css`, `customization.css`, `cathedral.css`) plus `index.css`, calls `resetCharacterRout… | [doc](src/main.md) |
| `src/routeTree.gen.ts` | GENERATED by the TanStack Router Vite plugin from the files in `src/routes/` | [doc](src/routeTree.gen.md) |
| `src/routes/-resetCharacterRouteOnReload.ts` | Non-route helper (`-` prefix keeps it out of TanStack file routing): detects a browser reload (Navigation Timing API, with a legacy `performance.navigation` fallback)… | [doc](src/routes/-resetCharacterRouteOnReload.md) |
| `src/routes/__root.tsx` | TanStack root route layout for every page: wraps the outlet in `ThemeProvider` > `AppChrome` (header/menu) > `Suspense` with a cathedral-panel skeleton fallback (`AppF… | [doc](src/routes/__root.md) |
| `src/routes/buildCharacterDestination.ts` | Non-route helper (excluded from routing by `routeFileIgnorePattern` in `vite.config.ts`): normalises name/seed via `lib/characterInput`, mints a fallback seed (random… | [doc](src/routes/buildCharacterDestination.md) |
| `src/routes/character.$id.tsx` | Character route (`/character/$id`, hash form `#/character/<seed>`): reads the seed param and optional `?name=` search, generates/replays the character through the stor… | [doc](src/routes/character.$id.md) |
| `src/routes/index.tsx` | Landing/forge route (`/`): welcome screen with a react-hook-form + Valibot name/seed form, the `ForgeHero` landing component, and a Recent Souls list backed by `histor… | [doc](src/routes/index.md) |
| `src/store/buildPlanner.ts` | Pure build-projection helpers: level-curve projection, build-profile evaluation, stat-change simulation and closest-build matching against ideal profiles (`PROJECTION_… | [doc](src/store/buildPlanner.md) |
| `src/store/characterAnalyzer.ts` | Pure (stateless) analysis engine living in the store folder: `analyzeCharacter` / `compareCharacters` produce stat analysis, build strengths/weaknesses and equipment gaps | [doc](src/store/characterAnalyzer.md) |
| `src/store/characterStore.ts` | Core Zustand store (with devtools): holds the generated `Character`, active tab, current seed, loading/error state and the lifetime `generationCount` pity counter (plu… | [doc](src/store/characterStore.md) |
| `src/store/eventBus.ts` | Tiny typed pub/sub event bus for cross-store communication (e.g | [doc](src/store/eventBus.md) |
| `src/store/historyStore.ts` | Zustand store for the Recent Souls archive on the landing page: persisted character snapshots (seed/name/level/race/role/region…), favourites, clear-history and compar… | [doc](src/store/historyStore.md) |
| `src/store/index.ts` | Store-layer barrel: re-exports every store, the event bus, all selectors, the analyser/planner/equipment-optimiser pure functions and `useCharacterPage` from one impor… | [doc](src/store/index.md) |
| `src/store/preferencesStore.ts` | Zustand store for persisted UI + generation preferences (theme, visual density/motion, panel scale, generation preferences such as preferred race/role) in `localStorag… | [doc](src/store/preferencesStore.md) |
| `src/store/selectors.ts` | Pure derived-state selectors for `useCharacterStore(selector)`: top stats, stat balance, power rating, combat style, inventory value, equipment completeness, rarity di… | [doc](src/store/selectors.md) |
| `src/hooks/useCharacterPage.ts` | Page-level hook wiring the character route to the store (moved out of `src/hooks/`): reads route seed/name, triggers generation/replay and exposes character + tab + lo… | [doc](src/hooks/useCharacterPage.md) |
| `src/styles/cathedral.css` | Global/accessibility-layer CSS | [doc](src/styles/cathedral.md) |
| `src/styles/customization.css` | Global/accessibility-layer CSS | [doc](src/styles/customization.md) |
| `src/styles/theme.css` | Global/accessibility-layer CSS | [doc](src/styles/theme.md) |
| `src/types/index.ts` | Central shared contracts for the whole app: `Stats`/`Affinities`, `RaceData`/`RoleData`, ranked skills/titles, `Item`/`ItemMetadata`/`Inventory` (slots, currency, weig… | [doc](src/types/index.md) |
| `src/types/legendaryIdentity.ts` | Type contracts for the Legendary Identity system (generated record, pools, tags, combination results) generated by `logic/LegendaryIdentityEngine` from `data/legendary… | [doc](src/types/legendaryIdentity.md) |
| `src/types/potionStats.ts` | Potion stat-block types attached to consumable/potion items (`ItemMetadata.potionStats`); keeps potion effect numbers typed instead of loose metadata strings. | [doc](src/types/potionStats.md) |
| `src/vite-env.d.ts` | Ambient Vite types (`vite/client`) plus a typed `ImportMetaEnv.VITE_APP_VERSION` — the version string `vite.config.ts` injects from `package.json` at build time (read… | [doc](src/vite-env.d.md) |

### `test/` (74 files)

| File | What it's for | Doc |
|---|---|---|
| `test/components/CommandMenu.test.tsx` | Test | [doc](test/components/CommandMenu.test.md) |
| `test/components/IdentityPanel.test.ts` | Test | [doc](test/components/IdentityPanel.test.md) |
| `test/components/Inventory/InventoryCraftingPanel.test.ts` | Test | [doc](test/components/Inventory/InventoryCraftingPanel.test.md) |
| `test/components/Inventory/InventoryPanel.test.ts` | Test | [doc](test/components/Inventory/InventoryPanel.test.md) |
| `test/components/Inventory/InventorySlot.test.ts` | Test | [doc](test/components/Inventory/InventorySlot.test.md) |
| `test/components/Inventory/InventoryVaultPanel.test.ts` | Test | [doc](test/components/Inventory/InventoryVaultPanel.test.md) |
| `test/components/Inventory/itemTooltipRows.test.ts` | Test | [doc](test/components/Inventory/itemTooltipRows.test.md) |
| `test/components/Inventory/tooltipPosition.test.ts` | Test | [doc](test/components/Inventory/tooltipPosition.test.md) |
| `test/components/Layout/TopTabs.test.ts` | Test | [doc](test/components/Layout/TopTabs.test.md) |
| `test/components/LegendaryIdentityPanel.test.tsx` | Test | [doc](test/components/LegendaryIdentityPanel.test.md) |
| `test/components/LorePanel.test.ts` | Test | [doc](test/components/LorePanel.test.md) |
| `test/components/OverviewPanel.test.ts` | Test | [doc](test/components/OverviewPanel.test.md) |
| `test/components/SkillsPanel.test.ts` | Test | [doc](test/components/SkillsPanel.test.md) |
| `test/components/StatsPanel.test.ts` | Test | [doc](test/components/StatsPanel.test.md) |
| `test/components/WorldPanel.test.ts` | Test | [doc](test/components/WorldPanel.test.md) |
| `test/components/identityPanelPools.test.ts` | Test | [doc](test/components/identityPanelPools.test.md) |
| `test/components/ui/CategoryDisclosure.test.ts` | Test | [doc](test/components/ui/CategoryDisclosure.test.md) |
| `test/components/ui/SecondaryTabs.test.ts` | Test | [doc](test/components/ui/SecondaryTabs.test.md) |
| `test/components/worldPanelPools.test.ts` | Test | [doc](test/components/worldPanelPools.test.md) |
| `test/config/expansionConfig.test.ts` | Test | [doc](test/config/expansionConfig.test.md) |
| `test/data/inventory/containers.test.ts` | Test | [doc](test/data/inventory/containers.test.md) |
| `test/data/inventory/icons.test.ts` | Test | [doc](test/data/inventory/icons.test.md) |
| `test/data/inventory/recipes.test.ts` | Test | [doc](test/data/inventory/recipes.test.md) |
| `test/data/legendaryIdentity.validation.test.ts` | Test | [doc](test/data/legendaryIdentity.validation.test.md) |
| `test/hooks/useLocalStorage.test.tsx` | Test | [doc](test/hooks/useLocalStorage.test.md) |
| `test/hooks/usePersistedTab.test.tsx` | Test | [doc](test/hooks/usePersistedTab.test.md) |
| `test/lib/clipboard.test.ts` | Test | [doc](test/lib/clipboard.test.md) |
| `test/lib/exportImage.test.ts` | Test | [doc](test/lib/exportImage.test.md) |
| `test/lib/generatedEntryUtils.test.ts` | Test | [doc](test/lib/generatedEntryUtils.test.md) |
| `test/lib/randomUtils.test.ts` | Test | [doc](test/lib/randomUtils.test.md) |
| `test/logic/BackstoryEngine.test.ts` | Test | [doc](test/logic/BackstoryEngine.test.md) |
| `test/logic/BestiaryEngine.test.ts` | Test | [doc](test/logic/BestiaryEngine.test.md) |
| `test/logic/CharacterExpansionEngine.test.ts` | Test | [doc](test/logic/CharacterExpansionEngine.test.md) |
| `test/logic/CharacterGenerator.test.ts` | Test | [doc](test/logic/CharacterGenerator.test.md) |
| `test/logic/ExpansionErrorHandler.test.ts` | Test | [doc](test/logic/ExpansionErrorHandler.test.md) |
| `test/logic/ExpansionUtils.icons.test.ts` | Test | [doc](test/logic/ExpansionUtils.icons.test.md) |
| `test/logic/ExpansionUtils.test.ts` | Test | [doc](test/logic/ExpansionUtils.test.md) |
| `test/logic/InventoryEngine.accessories.test.ts` | Test | [doc](test/logic/InventoryEngine.accessories.test.md) |
| `test/logic/InventoryEngine.guardrails.test.ts` | Test | [doc](test/logic/InventoryEngine.guardrails.test.md) |
| `test/logic/InventoryEngine.icons.test.ts` | Test | [doc](test/logic/InventoryEngine.icons.test.md) |
| `test/logic/InventoryEngine.metadata.test.ts` | Test | [doc](test/logic/InventoryEngine.metadata.test.md) |
| `test/logic/InventoryExpansionEngine.test.ts` | Test | [doc](test/logic/InventoryExpansionEngine.test.md) |
| `test/logic/InventoryMoveEngine.test.ts` | Test | [doc](test/logic/InventoryMoveEngine.test.md) |
| `test/logic/LIContentSweep.test.ts` | generationCount % 100 === 0 forces the level 500-1000 bracket for every 10th index, mixing high-level characters into the sweep so gated domains get a chance to surfac… | [doc](test/logic/LIContentSweep.test.md) |
| `test/logic/LegendaryIdentityDistribution.test.ts` | Test | [doc](test/logic/LegendaryIdentityDistribution.test.md) |
| `test/logic/LegendaryIdentityEngine.test.ts` | Test | [doc](test/logic/LegendaryIdentityEngine.test.md) |
| `test/logic/LoreEngine.guardrails.test.ts` | Test | [doc](test/logic/LoreEngine.guardrails.test.md) |
| `test/logic/LoreEngine.icons.test.ts` | Test | [doc](test/logic/LoreEngine.icons.test.md) |
| `test/logic/MechanicsEngine.test.ts` | Test | [doc](test/logic/MechanicsEngine.test.md) |
| `test/logic/NarrativeGraphContext.test.ts` | Test | [doc](test/logic/NarrativeGraphContext.test.md) |
| `test/logic/NarrativeGraphResolver.test.ts` | Level bracket chance pinned to 1 so unit scenarios exercise authored domain chances deterministically; level scaling has its own test. | [doc](test/logic/NarrativeGraphResolver.test.md) |
| `test/logic/NarrativeGraphValidation.test.ts` | Test | [doc](test/logic/NarrativeGraphValidation.test.md) |
| `test/logic/PoolEngine.test.ts` | Test | [doc](test/logic/PoolEngine.test.md) |
| `test/logic/StatEngine.test.ts` | At level 9999: linear = 9999*0.4 = 3999.6, diminishing = sqrt(9999)*0.8 ≈ 79.9 Linear should be the dominant term | [doc](test/logic/StatEngine.test.md) |
| `test/logic/equipmentOptimizer.test.ts` | Test | [doc](test/logic/equipmentOptimizer.test.md) |
| `test/logic/inventoryContextItems.test.ts` | Test | [doc](test/logic/inventoryContextItems.test.md) |
| `test/logic/inventoryCrafting.test.ts` | Test | [doc](test/logic/inventoryCrafting.test.md) |
| `test/logic/inventoryItemMetadata.test.ts` | Test | [doc](test/logic/inventoryItemMetadata.test.md) |
| `test/logic/inventoryMoveFeedback.test.ts` | Test | [doc](test/logic/inventoryMoveFeedback.test.md) |
| `test/makeTestCharacter.ts` | Shared test fixture: builds a real character through the public `generateCharacter` with the fixed seed `cathedral-brass-fixture` / name `Lyra Ashdown`, then applies c… | [doc](test/makeTestCharacter.md) |
| `test/routes/buildCharacterDestination.test.ts` | Test | [doc](test/routes/buildCharacterDestination.test.md) |
| `test/routes/characterIdentityRoute.test.ts` | Test | [doc](test/routes/characterIdentityRoute.test.md) |
| `test/routes/characterInventoryRoute.test.ts` | Test | [doc](test/routes/characterInventoryRoute.test.md) |
| `test/routes/characterPanelDensity.test.ts` | Test | [doc](test/routes/characterPanelDensity.test.md) |
| `test/routes/characterRouteExport.test.ts` | Test | [doc](test/routes/characterRouteExport.test.md) |
| `test/routes/resetCharacterRouteOnReload.test.ts` | Test | [doc](test/routes/resetCharacterRouteOnReload.test.md) |
| `test/routes/rootRoute.test.ts` | Test | [doc](test/routes/rootRoute.test.md) |
| `test/routes/welcomeRouteHistory.test.ts` | Test | [doc](test/routes/welcomeRouteHistory.test.md) |
| `test/setup.ts` | Vitest setup: registers `@testing-library/jest-dom` matchers and, after every test, unmounts the DOM, clears `localStorage` and removes `data-theme` so theme/storage s… | [doc](test/setup.md) |
| `test/store/characterStore.test.ts` | Test | [doc](test/store/characterStore.test.md) |
| `test/store/historyStore.test.ts` | Test | [doc](test/store/historyStore.test.md) |
| `test/store/preferencesStore.test.ts` | Test | [doc](test/store/preferencesStore.test.md) |
| `test/styles/cathedralTheme.test.ts` | Test | [doc](test/styles/cathedralTheme.test.md) |
| `test/styles/customizationTheme.test.ts` | Test | [doc](test/styles/customizationTheme.test.md) |

---

Regeneration: companions are snapshots of exports/imports at generation time. When you add/remove exports or files, update the affected companions (and this index) in the same change — or re-run the extraction. Deleting a source file: delete its companion too.
