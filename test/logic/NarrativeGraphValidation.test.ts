import { describe, expect, it } from 'vitest'
import {
  validateNarrativeCombinationRules,
  validateNarrativeDefinitions,
} from '../../src/logic/narrative/NarrativeGraphValidation'
import type { NarrativeCombinationRule } from '../../src/data/legendaryIdentity/combinationRules'
import type { NarrativeDefinition } from '../../src/types'

function makeDefinition(overrides: Partial<NarrativeDefinition> & { id: string }): NarrativeDefinition {
  return {
    domain: 'ancestral_inheritance',
    title: 'A Valid Title',
    summary: 'A valid one-sentence summary.',
    details: ['One valid detail line.'],
    weight: 10,
    significance: 'notable',
    visibility: 'public',
    tags: ['inheritance:family_curse'],
    ...overrides,
  }
}

function registryOf(definitions: readonly NarrativeDefinition[]): ReadonlyMap<string, NarrativeDefinition> {
  return new Map(definitions.map((definition) => [definition.id, definition]))
}

function makeRule(overrides: Partial<NarrativeCombinationRule> & { id: string }): NarrativeCombinationRule {
  return {
    chance: 0.5,
    candidates: ['child_a'],
    maxResults: 1,
    relation: 'unlocked',
    ...overrides,
  }
}

describe('validateNarrativeDefinitions', () => {
  it('accepts a valid definition', () => {
    const definitions = [makeDefinition({ id: 'valid_one' })]
    expect(validateNarrativeDefinitions(definitions, registryOf(definitions))).toEqual([])
  })

  it('flags duplicate ids', () => {
    const definitions = [makeDefinition({ id: 'dup' }), makeDefinition({ id: 'dup' })]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('duplicate definition id'))).toBe(true)
  })

  it('flags missing follow-up children', () => {
    const definitions = [
      makeDefinition({ id: 'parent', followUps: [{ id: 'missing_child', chance: 0.5 }] }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('does not exist'))).toBe(true)
  })

  it('flags bad chances', () => {
    const definitions = [
      makeDefinition({ id: 'parent', followUps: [{ id: 'parent', chance: 1.4 }] }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('chance'))).toBe(true)
  })

  it('flags malformed and unapproved tags', () => {
    const definitions = [
      makeDefinition({ id: 'bad_tags', tags: ['Curse:Memory', 'not a tag'] }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.length).toBeGreaterThan(0)
  })

  it('flags self-follow-up cycles', () => {
    const definitions = [
      makeDefinition({ id: 'selfish', followUps: [{ id: 'selfish', chance: 0.5 }] }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('self-follow-up'))).toBe(true)
  })

  it('flags direct two-node follow-up cycles', () => {
    const a = makeDefinition({ id: 'cycle_a', followUps: [{ id: 'cycle_b', chance: 0.5 }] })
    const b = makeDefinition({ id: 'cycle_b', followUps: [{ id: 'cycle_a', chance: 0.5 }] })
    const definitions = [a, b]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('direct follow-up cycle'))).toBe(true)
  })

  it('flags duplicate requirement entries', () => {
    const definitions = [
      makeDefinition({ id: 'dup_req', requires: { all: ['race:human', 'race:human'] } }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('duplicate entries'))).toBe(true)
  })

  it('flags require/exclude overlap on the same tag', () => {
    const definitions = [
      makeDefinition({
        id: 'impossible',
        requires: { all: ['race:human'] },
        excludes: ['race:human'],
      }),
    ]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('requires and excludes the same tag'))).toBe(true)
  })

  it('flags non-positive or non-finite weights', () => {
    const definitions = [makeDefinition({ id: 'zero_weight', weight: 0 })]
    const errors = validateNarrativeDefinitions(definitions, registryOf(definitions))
    expect(errors.some((error) => error.includes('weight'))).toBe(true)
  })

  it('flags empty details and oversized detail lists', () => {
    const empty = validateNarrativeDefinitions(
      [makeDefinition({ id: 'no_details', details: [] })],
      new Map(),
    )
    expect(empty.some((error) => error.includes('1-5 lines'))).toBe(true)

    const oversized = validateNarrativeDefinitions(
      [makeDefinition({ id: 'too_many', details: ['a', 'b', 'c', 'd', 'e', 'f'] })],
      new Map(),
    )
    expect(oversized.some((error) => error.includes('1-5 lines'))).toBe(true)
  })
})

describe('validateNarrativeCombinationRules', () => {
  it('accepts a valid rule', () => {
    const registry = registryOf([makeDefinition({ id: 'child_a' })])
    expect(validateNarrativeCombinationRules([makeRule({ id: 'rule_ok' })], registry)).toEqual([])
  })

  it('flags unknown candidates and repeated candidates', () => {
    const registry = registryOf([makeDefinition({ id: 'child_a' })])
    const errors = validateNarrativeCombinationRules(
      [makeRule({ id: 'rule_bad', candidates: ['child_a', 'child_a', 'ghost_child'] })],
      registry,
    )
    expect(errors.some((error) => error.includes('repeated id'))).toBe(true)
    expect(errors.some((error) => error.includes('ghost_child'))).toBe(true)
  })

  it('flags invalid chance and maxResults', () => {
    const registry = registryOf([makeDefinition({ id: 'child_a' })])
    const errors = validateNarrativeCombinationRules(
      [makeRule({ id: 'rule_chances', chance: 2, maxResults: 0 })],
      registry,
    )
    expect(errors.some((error) => error.includes('chance'))).toBe(true)
    expect(errors.some((error) => error.includes('maxResults'))).toBe(true)
  })
})
