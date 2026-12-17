import { afterEach, describe, expect, it } from 'vitest'
import { LEGENDARY_IDENTITY_CONFIG } from '../../src/config/legendaryIdentityConfig'
import { ALL_NARRATIVE_DEFINITIONS, NARRATIVE_REGISTRY } from '../../src/data/legendaryIdentity/registry'
import { setSeed } from '../../src/lib/randomUtils'
import type { NarrativeContext } from '../../src/logic/narrative/NarrativeGraphContext'
import { resolveNarrativeGraph } from '../../src/logic/narrative/NarrativeGraphResolver'
import type { NarrativeDefinition } from '../../src/types'
import type { NarrativeCombinationRule } from '../../src/data/legendaryIdentity/combinationRules'

const TEST_CONFIG = {
  ...LEGENDARY_IDENTITY_CONFIG,
  DOMAIN_CHANCES: Object.fromEntries(
    Object.keys(LEGENDARY_IDENTITY_CONFIG.DOMAIN_CHANCES).map((domain) => [domain, 1]),
  ),
  // Level bracket chance pinned to 1 so unit scenarios exercise authored
  // domain chances deterministically; level scaling has its own test.
  ROOT_CHANCE_BY_LEVEL: [{ maxLevel: Infinity, chance: 1 }],
  // Second ancestry root pinned to always so root-cap scenarios stay
  // deterministic; the probabilistic gating has its own tests.
  SECOND_ANCESTRAL_ROOT: { CHANCE: 1, LEVEL_BOOST: 0, LEVEL_BOOST_MIN_LEVEL: 100 },
  // Generous budget so unit scenarios exercise eligibility rather than
  // density starvation; budget enforcement is covered by its own test.
  DENSITY_BUDGET_BY_LEVEL: [{ maxLevel: Infinity, budget: 30 }],
}

function makeContext(tags: readonly string[] = [], overrides: Partial<NarrativeContext> = {}): NarrativeContext {
  return {
    level: 50,
    age: 30,
    race: 'Human',
    role: 'Ranger',
    region: 'Ashcoast',
    guild: 'Iron Archive',
    faction: 'Night Accord',
    allTags: new Set(tags),
    ...overrides,
  }
}

function makeDefinition(overrides: Partial<NarrativeDefinition> & { id: string }): NarrativeDefinition {
  return {
    domain: 'ancestral_inheritance',
    title: `Title ${overrides.id}`,
    summary: `Summary for ${overrides.id}.`,
    details: [`Detail one for ${overrides.id}.`],
    weight: 10,
    significance: 'notable',
    visibility: 'public',
    tags: [],
    ...overrides,
  }
}

function registryOf(definitions: readonly NarrativeDefinition[]): ReadonlyMap<string, NarrativeDefinition> {
  return new Map(definitions.map((definition) => [definition.id, definition]))
}

afterEach(() => {
  setSeed(null)
})

describe('resolveNarrativeGraph', () => {
  it('produces the same graph for the same seed and context', () => {
    const roots = [
      makeDefinition({ id: 'root_a', domain: 'origin_path' }),
      makeDefinition({ id: 'root_b', domain: 'origin_path' }),
      makeDefinition({ id: 'root_c', domain: 'personal_doctrine' }),
    ]
    const registry = registryOf(roots)

    setSeed('same-seed')
    const first = resolveNarrativeGraph(roots, registry, makeContext(), TEST_CONFIG)
    setSeed('same-seed')
    const second = resolveNarrativeGraph(roots, registry, makeContext(), TEST_CONFIG)

    expect(first).toEqual(second)
    expect(first.nodes.length).toBeGreaterThan(0)
  })

  it('always selects origin_path and personal_doctrine roots when data exists', () => {
    const roots = [
      makeDefinition({ id: 'origin_only', domain: 'origin_path' }),
      makeDefinition({ id: 'doctrine_only', domain: 'personal_doctrine' }),
    ]

    setSeed('always-root-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    expect(nodes.some((node) => node.id === 'origin_only')).toBe(true)
    expect(nodes.some((node) => node.id === 'doctrine_only')).toBe(true)
  })

  it('honors requires.all, requires.any, requires.none, and excludes', () => {
    const roots = [
      makeDefinition({ id: 'needs_all', domain: 'ancestral_inheritance', requires: { all: ['origin:exile', 'race:human'] } }),
      makeDefinition({ id: 'needs_any', domain: 'ancestral_inheritance', requires: { any: ['role:mage', 'role:ranger'] } }),
      makeDefinition({ id: 'needs_none_blocked', domain: 'ancestral_inheritance', requires: { none: ['race:human'] } }),
      makeDefinition({ id: 'excluded_blocked', domain: 'ancestral_inheritance', excludes: ['origin:exile'] }),
    ]
    const context = makeContext(['origin:exile', 'race:human', 'role:ranger'])

    setSeed('eligibility-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), context, TEST_CONFIG, )
    const ids = nodes.map((node) => node.id)

    expect(ids).toContain('needs_all')
    expect(ids).toContain('needs_any')
    expect(ids).not.toContain('needs_none_blocked')
    expect(ids).not.toContain('excluded_blocked')
  })

  it('honors level and age bounds', () => {
    const roots = [
      makeDefinition({ id: 'high_level_only', domain: 'ancestral_inheritance', requires: { minLevel: 500 } }),
      makeDefinition({ id: 'elders_only', domain: 'ancestral_inheritance', requires: { minAge: 200 } }),
    ]

    setSeed('bounds-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext([], { level: 10, age: 20 }), TEST_CONFIG)

    expect(nodes).toHaveLength(0)
  })

  it('applies weight modifiers when their requirement matches', () => {
    const boosted = makeDefinition({
      id: 'boosted',
      domain: 'ancestral_inheritance',
      weight: 1,
      modifiers: [{ when: { all: ['origin:exile'] }, multiply: 10000 }],
    })
    const plain = makeDefinition({ id: 'plain', domain: 'ancestral_inheritance', weight: 1 })
    const roots = [boosted, plain]

    // With the modifier active the boosted candidate wins every weighted pick.
    setSeed('modifier-seed')
    const withTag = resolveNarrativeGraph(roots, registryOf(roots), makeContext(['origin:exile']), TEST_CONFIG)
    expect(withTag.nodes.some((node) => node.id === 'boosted')).toBe(true)
  })

  it('resolves authored follow-ups with edges and depth tracking', () => {
    const child = makeDefinition({ id: 'child_node', tags: ['consequence:test'] })
    const root = makeDefinition({
      id: 'parent_node',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'child_node', chance: 1, relation: 'caused' }],
    })
    const roots = [root, child]

    setSeed('followup-seed')
    const { nodes, edges } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    expect(nodes.some((node) => node.id === 'parent_node')).toBe(true)
    expect(nodes.some((node) => node.id === 'child_node' && node.parentId === 'parent_node')).toBe(true)
    expect(edges).toContainEqual({ from: 'parent_node', to: 'child_node', relation: 'caused' })
  })

  it('allows a second ancestral root after the first root grows same-domain branches', () => {
    const childA = makeDefinition({ id: 'child_a', domain: 'ancestral_inheritance', tags: ['curse:memory'] })
    const childB = makeDefinition({ id: 'child_b', domain: 'ancestral_inheritance', tags: ['curse:body'] })
    const rootA = makeDefinition({
      id: 'root_a',
      domain: 'ancestral_inheritance',
      tags: ['curse:memory'],
      followUps: [{ id: 'child_a', chance: 1, relation: 'caused' }],
    })
    const rootB = makeDefinition({
      id: 'root_b',
      domain: 'ancestral_inheritance',
      tags: ['curse:body'],
      followUps: [{ id: 'child_b', chance: 1, relation: 'caused' }],
    })
    const roots = [rootA, rootB, childA, childB]

    setSeed('two-ancestral-roots-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    expect(nodes.some((node) => node.id === 'root_a')).toBe(true)
    expect(nodes.some((node) => node.id === 'root_b')).toBe(true)
    expect(nodes.some((node) => node.id === 'child_a')).toBe(true)
    expect(nodes.some((node) => node.id === 'child_b')).toBe(true)
  })

  it('scales chance-rolled domains by the level bracket', () => {
    const config = {
      ...TEST_CONFIG,
      ROOT_CHANCE_BY_LEVEL: [{ maxLevel: 10, chance: 0 }, { maxLevel: Infinity, chance: 1 }],
    }

    setSeed('level-scaling-seed')
    const low = resolveNarrativeGraph(ALL_NARRATIVE_DEFINITIONS, NARRATIVE_REGISTRY, makeContext([], { level: 5 }), config)
    const lowDomains = new Set(low.nodes.map((node) => node.domain))
    expect(lowDomains.has('origin_path')).toBe(true)
    expect(lowDomains.has('personal_doctrine')).toBe(true)
    expect(lowDomains.has('ancestral_inheritance')).toBe(false)
    expect(lowDomains.has('birth_omen')).toBe(false)

    setSeed('level-scaling-seed')
    const high = resolveNarrativeGraph(ALL_NARRATIVE_DEFINITIONS, NARRATIVE_REGISTRY, makeContext([], { level: 500 }), config)
    const highDomains = new Set(high.nodes.map((node) => node.domain))
    expect(highDomains.has('ancestral_inheritance')).toBe(true)
    expect(highDomains.has('birth_omen')).toBe(true)
  })

  it('gates the second ancestral root behind its authored chance', () => {
    const roots = [
      makeDefinition({ id: 'root_a', domain: 'ancestral_inheritance' }),
      makeDefinition({ id: 'root_b', domain: 'ancestral_inheritance' }),
    ]
    const gated = {
      ...TEST_CONFIG,
      SECOND_ANCESTRAL_ROOT: { ...TEST_CONFIG.SECOND_ANCESTRAL_ROOT, CHANCE: 0 },
    }

    setSeed('gated-second-root-seed')
    const nodes = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), gated).nodes
    const rootIds = nodes
      .filter((node) => node.domain === 'ancestral_inheritance' && !node.parentId)
      .map((node) => node.id)
    expect(rootIds).toHaveLength(1)
  })

  it('never takes a second ancestral root after a legendary first root', () => {
    const roots = [
      makeDefinition({ id: 'legend_first', domain: 'ancestral_inheritance', significance: 'legendary' }),
      // minLevel 9999 keeps this root permanently ineligible so the pick is
      // deterministic and the legendary gate is what blocks the second root.
      makeDefinition({ id: 'plain_second', domain: 'ancestral_inheritance', requires: { minLevel: 9999 } }),
    ]

    setSeed('legendary-first-root-seed')
    const nodes = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG).nodes
    const rootIds = nodes
      .filter((node) => node.domain === 'ancestral_inheritance' && !node.parentId)
      .map((node) => node.id)
    expect(rootIds).toEqual(['legend_first'])
  })

  it('retires a combination rule after it fires, capping its total output', () => {
    const rule: NarrativeCombinationRule = {
      id: 'combo_test_single_fire',
      requiresAll: ['curse:memory', 'enemy:ancestral'],
      chance: 1,
      candidates: ['combo_child_a', 'combo_child_b', 'combo_child_c'],
      maxResults: 1,
      relation: 'unlocked',
    }
    const root = makeDefinition({ id: 'combo_root', domain: 'ancestral_inheritance', tags: ['curse:memory', 'enemy:ancestral'] })
    const childA = makeDefinition({ id: 'combo_child_a', tags: ['consequence:combo_a'] })
    const childB = makeDefinition({ id: 'combo_child_b', tags: ['consequence:combo_b'] })
    const childC = makeDefinition({ id: 'combo_child_c', tags: ['consequence:combo_c'] })
    const roots = [root, childA, childB, childC]

    for (let attempt = 0; attempt < 10; attempt += 1) {
      setSeed(`combo-single-fire-${attempt}`)
      const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG, [rule])
      const fired = nodes.filter((node) => node.id.startsWith('combo_child_'))
      expect(fired, `seed combo-single-fire-${attempt}`).toHaveLength(1)
    }
  })

  it('attaches combination consequences to the most specific contributing node', () => {
    const rule: NarrativeCombinationRule = {
      id: 'combo_test_anchor',
      requiresAll: ['curse:memory', 'enemy:ancestral'],
      chance: 1,
      candidates: ['anchor_child'],
      maxResults: 1,
      relation: 'unlocked',
    }
    const specific = makeDefinition({ id: 'specific_root', domain: 'ancestral_inheritance', tags: ['curse:memory', 'enemy:ancestral'] })
    const partial = makeDefinition({ id: 'partial_root', domain: 'ancestral_inheritance', tags: ['curse:memory'] })
    const child = makeDefinition({ id: 'anchor_child', tags: ['consequence:anchored'] })
    const roots = [specific, partial, child]

    setSeed('anchor-specificity-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG, [rule])

    const attached = nodes.find((node) => node.id === 'anchor_child')
    expect(attached?.parentId).toBe('specific_root')
    expect(attached?.sourceTags).toEqual(['curse:memory', 'enemy:ancestral'])
    expect(attached?.rationale.join(' ')).toContain('Combined from: curse:memory + enemy:ancestral')
  })

  it('ignores missing follow-up references without throwing', () => {
    const root = makeDefinition({
      id: 'broken_parent',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'does_not_exist', chance: 1 }],
    })

    setSeed('missing-child-seed')
    expect(() => resolveNarrativeGraph([root], registryOf([root]), makeContext(), TEST_CONFIG)).not.toThrow()
  })

  it('enforces the depth limit', () => {
    const depthChild = makeDefinition({
      id: 'depth_child',
      followUps: [{ id: 'depth_grandchild', chance: 1 }],
    })
    const depthGrandchild = makeDefinition({ id: 'depth_grandchild' })
    const root = makeDefinition({
      id: 'depth_root',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'depth_child', chance: 1 }],
    })
    const roots = [root, depthChild, depthGrandchild]
    const config = {
      ...TEST_CONFIG,
      LIMITS: { ...TEST_CONFIG.LIMITS, MAX_GRAPH_DEPTH: 1 },
    }

    setSeed('depth-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), config)

    expect(nodes.some((node) => node.id === 'depth_child')).toBe(true)
    expect(nodes.some((node) => node.id === 'depth_grandchild')).toBe(false)
  })

  it('enforces the total node limit', () => {
    const children = Array.from({ length: 10 }, (_, index) => makeDefinition({ id: `node_${index}` }))
    const root = makeDefinition({
      id: 'hub_root',
      domain: 'ancestral_inheritance',
      followUps: children.map((child) => ({ id: child.id, chance: 1 })),
    })
    const roots = [root, ...children]
    const config = {
      ...TEST_CONFIG,
      LIMITS: { ...TEST_CONFIG.LIMITS, MAX_NODES: 4, MAX_NODES_PER_PARENT: 20 },
    }

    setSeed('node-limit-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), config)

    expect(nodes.length).toBeLessThanOrEqual(4)
  })

  it('enforces the children-per-parent limit', () => {
    const children = Array.from({ length: 6 }, (_, index) => makeDefinition({ id: `child_${index}` }))
    const root = makeDefinition({
      id: 'strict_parent',
      domain: 'ancestral_inheritance',
      followUps: children.map((child) => ({ id: child.id, chance: 1 })),
    })
    const roots = [root, ...children]

    setSeed('parent-limit-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    const childNodes = nodes.filter((node) => node.parentId === 'strict_parent')
    expect(childNodes.length).toBeLessThanOrEqual(TEST_CONFIG.LIMITS.MAX_NODES_PER_PARENT)
  })

  it('enforces the mythic node limit', () => {
    const roots = [
      makeDefinition({ id: 'mythic_a', domain: 'ancestral_inheritance', significance: 'mythic' }),
      makeDefinition({ id: 'mythic_b', domain: 'ancestral_inheritance', significance: 'mythic' }),
      makeDefinition({ id: 'mythic_c', domain: 'ancestral_inheritance', significance: 'mythic' }),
      makeDefinition({ id: 'mythic_d', domain: 'ancestral_inheritance', significance: 'mythic' }),
    ]
    const config = {
      ...TEST_CONFIG,
      LIMITS: { ...TEST_CONFIG.LIMITS, MAX_ANCESTRAL_ROOTS: 10, MAX_MYTHIC_NODES: 2 },
      DENSITY_BUDGET_BY_LEVEL: [{ maxLevel: Infinity, budget: 100 }],
    }

    setSeed('mythic-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), config)

    expect(nodes.filter((node) => node.significance === 'mythic').length).toBeLessThanOrEqual(2)
  })

  it('enforces the narrative density budget', () => {
    const roots = Array.from({ length: 8 }, (_, index) =>
      makeDefinition({ id: `dense_${index}`, domain: 'ancestral_inheritance', significance: 'legendary' }),
    )
    const config = {
      ...TEST_CONFIG,
      LIMITS: { ...TEST_CONFIG.LIMITS, MAX_ANCESTRAL_ROOTS: 10 },
      DENSITY_BUDGET_BY_LEVEL: [{ maxLevel: Infinity, budget: 3 }],
    }

    setSeed('budget-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), config)

    // legendary costs 3; a second root would exceed the budget of 3.
    expect(nodes.length).toBeLessThanOrEqual(1)
  })

  it('never selects the same definition twice, even across follow-ups', () => {
    const shared = makeDefinition({ id: 'shared_child' })
    const rootA = makeDefinition({
      id: 'root_a',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'shared_child', chance: 1 }],
    })
    const rootB = makeDefinition({
      id: 'root_b',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'shared_child', chance: 1 }],
    })
    const roots = [rootA, rootB, shared]

    setSeed('duplicate-seed')
    const { nodes } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    const ids = nodes.map((node) => node.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('rejects self-follow-ups and never creates cycles', () => {
    const selfish = makeDefinition({
      id: 'selfish',
      domain: 'ancestral_inheritance',
      followUps: [{ id: 'selfish', chance: 1 }],
    })
    const cyclicA = makeDefinition({
      id: 'cyclic_a',
      followUps: [{ id: 'cyclic_b', chance: 1 }],
    })
    const cyclicB = makeDefinition({
      id: 'cyclic_b',
      followUps: [{ id: 'cyclic_a', chance: 1 }],
    })
    const roots = [selfish, cyclicA, cyclicB]

    setSeed('cycle-seed')
    const { nodes, edges } = resolveNarrativeGraph(roots, registryOf(roots), makeContext(), TEST_CONFIG)

    expect(edges.every((edge) => edge.from !== edge.to)).toBe(true)
    const ids = nodes.map((node) => node.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('does not mutate definitions, context, or config', () => {
    const child = makeDefinition({ id: 'immutable_child', tags: ['consequence:x'] })
    const root = makeDefinition({
      id: 'immutable_root',
      domain: 'ancestral_inheritance',
      tags: ['origin:exile'],
      followUps: [{ id: 'immutable_child', chance: 1 }],
    })
    const roots = [root, child]
    const registry = registryOf(roots)
    const context = makeContext(['race:human'])

    const rootSnapshot = JSON.parse(JSON.stringify(root))
    const contextTagsBefore = new Set(context.allTags)

    setSeed('mutation-seed')
    resolveNarrativeGraph(roots, registry, context, TEST_CONFIG)

    expect(root).toEqual(rootSnapshot)
    expect(context.allTags.size).toBe(contextTagsBefore.size)
    for (const tag of contextTagsBefore) {
      expect(context.allTags.has(tag)).toBe(true)
    }
  })

  it('fires real combination rules only when required tags converge', () => {
    // Uses the shipped registry and combination rules end to end. The test
    // context includes memory-curse tags, so the real curse roots are
    // eligible as ancestry roots; their follow-up chains plus the shipped
    // combination rules should eventually surface the betrayal memory.
    //
    // The target is a deep combination outcome selected in ~1.6% of graphs, so
    // the attempt window must stay well clear of the per-seed hit rate: at a
    // fixed 160 seeds this guardrail sat near 92% reliability and flipped as
    // soon as the registry grew. 400 seeds keeps the same assertion (the
    // shipped rules can surface the node) at ~99.8% reliability without
    // depending on one exact seed landing inside the window.
    const memoryCurseContext = makeContext(['curse:memory', 'enemy:ancestral', 'relic:ancestral'])

    let fired = false
    for (let attempt = 0; attempt < 400 && !fired; attempt += 1) {
      setSeed(`combo-fire-${attempt}`)
      const { nodes } = resolveNarrativeGraph(
        ALL_NARRATIVE_DEFINITIONS,
        NARRATIVE_REGISTRY,
        memoryCurseContext,
        TEST_CONFIG,
      )
      fired = nodes.some((node) => node.id === 'ancestor_consequence_first_betrayal_memory')
    }
    expect(fired).toBe(true)

    // Combination rules are tag-driven only: with a context that satisfies
    // no rule's requirements, no combination candidate may appear via rules.
    const plainContext = makeContext([])
    const emptyConfig = { ...TEST_CONFIG, DOMAIN_CHANCES: {} }
    for (let attempt = 0; attempt < 10; attempt += 1) {
      setSeed(`combo-blocked-${attempt}`)
      const { nodes } = resolveNarrativeGraph(
        ALL_NARRATIVE_DEFINITIONS,
        NARRATIVE_REGISTRY,
        plainContext,
        emptyConfig,
      )
      expect(nodes.some((node) => node.id === 'ancestor_consequence_first_betrayal_memory')).toBe(false)
    }
  })
})
