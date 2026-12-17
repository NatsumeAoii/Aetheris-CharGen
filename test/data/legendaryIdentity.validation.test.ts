import { describe, expect, it } from 'vitest'
import { LEGENDARY_IDENTITY_CONFIG } from '../../src/config/legendaryIdentityConfig'
import { NARRATIVE_COMBINATION_RULES } from '../../src/data/legendaryIdentity/combinationRules'
import { ALL_NARRATIVE_DEFINITIONS, NARRATIVE_REGISTRY } from '../../src/data/legendaryIdentity/registry'
import {
  validateNarrativeCombinationRules,
  validateNarrativeDefinitions,
} from '../../src/logic/narrative/NarrativeGraphValidation'
import type { NarrativeDomain, NarrativeSignificance } from '../../src/types'

describe('legendary identity content registry', () => {
  it('contains authored definitions', () => {
    expect(ALL_NARRATIVE_DEFINITIONS.length).toBeGreaterThan(0)
    expect(NARRATIVE_REGISTRY.size).toBeGreaterThan(0)
  })

  it('passes full definition validation', () => {
    const errors = validateNarrativeDefinitions(ALL_NARRATIVE_DEFINITIONS, NARRATIVE_REGISTRY)
    expect(errors).toEqual([])
  })

  it('passes combination rule validation', () => {
    const errors = validateNarrativeCombinationRules(NARRATIVE_COMBINATION_RULES, NARRATIVE_REGISTRY)
    expect(errors).toEqual([])
  })

  it('every curse root declares a curse family tag', () => {
    const curseRoots = ALL_NARRATIVE_DEFINITIONS.filter(
      (definition) =>
        definition.domain === 'ancestral_inheritance' &&
        definition.tags.includes('inheritance:family_curse'),
    )

    expect(curseRoots.length).toBeGreaterThan(0)
    for (const root of curseRoots) {
      expect(
        root.tags.some((tag) => tag.startsWith('curse:')),
        `${root.id} is missing a curse family tag`,
      ).toBe(true)
    }
  })

  it('every ancestry root maps to an inheritance tag', () => {
    const ancestryRoots = ALL_NARRATIVE_DEFINITIONS.filter(
      (definition) =>
        definition.domain === 'ancestral_inheritance' &&
        definition.tags.some((tag) => tag.startsWith('inheritance:')),
    )

    // Consequence children are allowed to omit inheritance tags; roots must
    // carry them. At minimum, the core 12 categories must each exist.
    const categories = new Set(
      ancestryRoots.flatMap((definition) =>
        definition.tags.filter((tag) => tag.startsWith('inheritance:')),
      ),
    )
    for (const required of [
      'inheritance:blood_oath',
      'inheritance:family_curse',
      'inheritance:lost_estate',
      'inheritance:ancestral_weapon',
      'inheritance:sacred_duty',
      'inheritance:historic_enemy',
      'inheritance:inherited_debt',
      'inheritance:royal_lineage',
      'inheritance:criminal_lineage',
      'inheritance:divine_lineage',
      'inheritance:forbidden_lineage',
      'inheritance:unfinished_conflict',
    ]) {
      expect(categories.has(required), `missing ancestry category ${required}`).toBe(true)
    }
  })
})

describe('legendary identity config', () => {
  it('keeps all chances finite between 0 and 1', () => {
    for (const entry of LEGENDARY_IDENTITY_CONFIG.ROOT_CHANCE_BY_LEVEL) {
      expect(entry.chance).toBeGreaterThanOrEqual(0)
      expect(entry.chance).toBeLessThanOrEqual(1)
    }
    for (const chance of Object.values(LEGENDARY_IDENTITY_CONFIG.DOMAIN_CHANCES)) {
      expect(chance).toBeGreaterThanOrEqual(0)
      expect(chance).toBeLessThanOrEqual(1)
    }
  })

  it('keeps numeric limits as non-negative integers', () => {
    for (const value of Object.values(LEGENDARY_IDENTITY_CONFIG.LIMITS)) {
      expect(Number.isInteger(value)).toBe(true)
      expect(value).toBeGreaterThanOrEqual(0)
    }
  })

  it('has a density cost for every significance', () => {
    const significances: NarrativeSignificance[] = ['mundane', 'notable', 'significant', 'legendary', 'mythic']
    for (const significance of significances) {
      expect(LEGENDARY_IDENTITY_CONFIG.DENSITY_COST[significance]).toBeDefined()
    }
  })

  it('configures only real narrative domains', () => {
    const validDomains: ReadonlySet<NarrativeDomain> = new Set([
      'origin_path',
      'birth_omen',
      'ancestral_inheritance',
      'first_scar',
      'personal_doctrine',
      'hidden_contradiction',
      'name_across_cultures',
      'signature_presence',
      'character_symbol',
      'personal_relic',
      'relic_resonance',
      'reputation_profile',
      'regional_reputation',
      'echo',
      'world_presence',
      'price_of_power',
      'fate_thread',
      'unwritten_chapter',
      'deathless_record',
    ])

    for (const domain of Object.keys(LEGENDARY_IDENTITY_CONFIG.DOMAIN_CHANCES)) {
      expect(validDomains.has(domain as NarrativeDomain), `unknown domain ${domain}`).toBe(true)
    }
  })
})
