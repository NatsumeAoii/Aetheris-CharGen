import type {
  GeneratedNarrativeNode,
  NarrativeDefinition,
  NarrativeDomain,
  NarrativeRelation,
  NarrativeRequirement,
} from '../../types/legendaryIdentity'
import type { NarrativeCombinationRule } from '../../data/legendaryIdentity/combinationRules'
import { NARRATIVE_COMBINATION_RULES } from '../../data/legendaryIdentity/combinationRules'
import type {
  LegendaryIdentityConfigShape,
  NarrativeGraphResult,
  NarrativeResolverState,
} from './NarrativeGraphTypes'
import { PoolEngine } from '../PoolEngine'
import type { NarrativeContext } from './NarrativeGraphContext'

type ResolverState = NarrativeResolverState

const ALWAYS_ATTEMPT_DOMAINS: readonly NarrativeDomain[] = ['origin_path', 'personal_doctrine'] as const

// ancestral_inheritance is intentionally absent: its root cap counts only
// roots (state.ancestryRoots), not same-domain branch children.
const DOMAIN_ROOT_CAPS: Partial<Record<NarrativeDomain, keyof LegendaryIdentityConfigShape['LIMITS']>> = {
  personal_relic: 'MAX_RELICS',
  echo: 'MAX_ECHOES',
  fate_thread: 'MAX_FATE_THREADS',
  hidden_contradiction: 'MAX_CONTRADICTIONS',
}

const SINGLE_ROOT_DOMAINS = new Set<NarrativeDomain>([
  'origin_path',
  'birth_omen',
  'first_scar',
  'personal_doctrine',
  'name_across_cultures',
  'signature_presence',
  'character_symbol',
  'reputation_profile',
  'regional_reputation',
  'world_presence',
  'price_of_power',
  'unwritten_chapter',
  'deathless_record',
])

const ROOT_DOMAINS: readonly NarrativeDomain[] = [
  'origin_path',
  'birth_omen',
  'ancestral_inheritance',
  'first_scar',
  'personal_doctrine',
  'name_across_cultures',
  'signature_presence',
  'character_symbol',
  'personal_relic',
  'reputation_profile',
  'regional_reputation',
  'hidden_contradiction',
  'echo',
  'world_presence',
  'price_of_power',
  'fate_thread',
  'unwritten_chapter',
  'deathless_record',
]

function requirementMatches(requirement: NarrativeRequirement | undefined, state: ResolverState, context: NarrativeContext): boolean {
  if (!requirement) return true

  if (requirement.all && !requirement.all.every((tag) => state.selectedTags.has(tag))) return false
  if (requirement.any && !requirement.any.some((tag) => state.selectedTags.has(tag))) return false
  if (requirement.none && requirement.none.some((tag) => state.selectedTags.has(tag))) return false
  if (typeof requirement.minLevel === 'number' && context.level < requirement.minLevel) return false
  if (typeof requirement.maxLevel === 'number' && context.level > requirement.maxLevel) return false
  if (typeof requirement.minAge === 'number' && context.age < requirement.minAge) return false
  if (typeof requirement.maxAge === 'number' && context.age > requirement.maxAge) return false

  return true
}

function sanitizeChance(chance: number): number {
  if (!Number.isFinite(chance)) return 0
  return Math.min(1, Math.max(0, chance))
}

/** Authored level-bracket root chance; the first matching bracket wins. */
function rootChanceForLevel(config: LegendaryIdentityConfigShape, level: number): number {
  const bracket = config.ROOT_CHANCE_BY_LEVEL.find((entry) => level <= entry.maxLevel)
  return bracket ? sanitizeChance(bracket.chance) : 1
}

function computeWeight(definition: NarrativeDefinition, state: ResolverState, context: NarrativeContext): number {
  let weight = definition.weight
  if (!Number.isFinite(weight) || weight <= 0) return 0

  for (const modifier of definition.modifiers ?? []) {
    if (!requirementMatches(modifier.when, state, context)) continue
    if (typeof modifier.multiply === 'number' && Number.isFinite(modifier.multiply)) {
      weight *= modifier.multiply
    }
    if (typeof modifier.add === 'number' && Number.isFinite(modifier.add)) {
      weight += modifier.add
    }
  }

  return Math.max(0, weight)
}

function densityCost(definition: NarrativeDefinition, config: LegendaryIdentityConfigShape): number {
  return config.DENSITY_COST[definition.significance] ?? 0
}

function wouldCreateCycle(parentId: string, childId: string, state: ResolverState): boolean {
  if (parentId === childId) return true
  let cursor: string | undefined = parentId
  while (cursor) {
    if (cursor === childId) return true
    cursor = state.parentByNode.get(cursor)
  }
  return false
}

interface EligibilityOptions {
  parentId?: string
  isRoot: boolean
}

function isEligible(
  definition: NarrativeDefinition,
  state: ResolverState,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
  options: EligibilityOptions,
): boolean {
  if (state.selectedIds.has(definition.id)) return false
  if (state.nodes.length >= config.LIMITS.MAX_NODES) return false
  if (definition.significance === 'mythic' && state.mythicCount >= config.LIMITS.MAX_MYTHIC_NODES) return false
  if (state.densityUsed + densityCost(definition, config) > state.budget) return false

  if (!requirementMatches(definition.requires, state, context)) return false
  if (definition.excludes && definition.excludes.some((tag) => state.selectedTags.has(tag))) return false

  if (options.isRoot) {
    if (definition.domain === 'ancestral_inheritance' && state.ancestryRoots >= config.LIMITS.MAX_ANCESTRAL_ROOTS) {
      return false
    }
    const capKey = DOMAIN_ROOT_CAPS[definition.domain]
    if (capKey) {
      const cap = config.LIMITS[capKey]
      if ((state.domainCounts.get(definition.domain) ?? 0) >= cap) return false
    }
    if (SINGLE_ROOT_DOMAINS.has(definition.domain) && (state.domainCounts.get(definition.domain) ?? 0) >= 1) {
      return false
    }
  }

  if (options.parentId) {
    const parentDepth = state.depthByNode.get(options.parentId)
    if (parentDepth === undefined) return false
    if (parentDepth + 1 > config.LIMITS.MAX_GRAPH_DEPTH) return false
    if ((state.childrenByParent.get(options.parentId) ?? 0) >= config.LIMITS.MAX_NODES_PER_PARENT) return false
    if (wouldCreateCycle(options.parentId, definition.id, state)) return false
  }

  return true
}

function describeRequirementSources(requirement: NarrativeRequirement | undefined): string[] {
  if (!requirement) return []
  return [
    ...(requirement.all ?? []),
    ...(requirement.any ?? []),
  ]
}

function addNode(
  definition: NarrativeDefinition,
  state: ResolverState,
  config: LegendaryIdentityConfigShape,
  options: EligibilityOptions & {
    relation?: NarrativeRelation
    probability?: number
    combinationTags?: readonly string[]
  },
): GeneratedNarrativeNode {
  const parentDepth = options.parentId ? (state.depthByNode.get(options.parentId) ?? 0) : 0
  const depth = options.isRoot ? 0 : parentDepth + 1
  let sourceTags = describeRequirementSources(definition.requires).filter((tag) => state.selectedTags.has(tag))

  const rationale: string[] = []
  if (options.isRoot) {
    rationale.push(`Selected as a ${definition.domain.replace(/_/g, ' ')} of this chronicle.`)
  } else if (options.parentId) {
    const parent = state.nodes.find((node) => node.id === options.parentId)
    rationale.push(`${options.relation === 'contradicts' ? 'Stands in tension with' : 'Follows from'} ${parent?.title ?? options.parentId}.`)
  }
  if (options.combinationTags && options.combinationTags.length > 0) {
    const present = options.combinationTags.filter((tag) => state.selectedTags.has(tag))
    if (present.length > 0) {
      rationale.push(`Combined from: ${present.join(' + ')}.`)
      sourceTags = present
    }
  }
  if (sourceTags.length > 0) {
    rationale.push(`Made eligible by: ${sourceTags.join(', ')}.`)
  }

  const node: GeneratedNarrativeNode = {
    id: definition.id,
    domain: definition.domain,
    title: definition.title,
    summary: definition.summary,
    details: [...definition.details],
    significance: definition.significance,
    visibility: definition.visibility,
    tags: [...definition.tags],
    sourceTags,
    rationale,
    ...(options.parentId ? { parentId: options.parentId } : {}),
    ...(typeof options.probability === 'number' ? { probability: options.probability } : {}),
  }

  state.selectedIds.add(definition.id)
  state.nodes.push(node)
  state.depthByNode.set(definition.id, depth)
  state.densityUsed += densityCost(definition, config)
  if (definition.significance === 'mythic') state.mythicCount += 1
  state.domainCounts.set(definition.domain, (state.domainCounts.get(definition.domain) ?? 0) + 1)
  if (options.isRoot && definition.domain === 'ancestral_inheritance') state.ancestryRoots += 1

  for (const tag of definition.tags) {
    state.selectedTags.add(tag)
  }

  if (options.parentId) {
    state.parentByNode.set(definition.id, options.parentId)
    state.childrenByParent.set(options.parentId, (state.childrenByParent.get(options.parentId) ?? 0) + 1)
    state.edges.push({
      from: options.parentId,
      to: definition.id,
      relation: options.relation ?? 'unlocked',
    })
  }

  return node
}

function sortedDefinitions(definitions: readonly NarrativeDefinition[]): NarrativeDefinition[] {
  return [...definitions].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
}

function pickWeightedEligible(
  candidates: readonly NarrativeDefinition[],
  state: ResolverState,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
  options: EligibilityOptions,
): NarrativeDefinition | undefined {
  const eligible = sortedDefinitions(candidates).filter((definition) =>
    isEligible(definition, state, context, config, options),
  )
  if (eligible.length === 0) return undefined
  return PoolEngine.pickWeighted(eligible, (definition) => computeWeight(definition, state, context))
}

interface ResolutionProgress {
  processedSources: Set<string>
}

/**
 * Resolves follow-ups for every node not yet used as a source, one frontier
 * at a time. Sources are tracked across calls so roots added later still get
 * their follow-up frontier exactly once, and no source is processed twice.
 */
function resolveFollowUps(
  state: ResolverState,
  registry: ReadonlyMap<string, NarrativeDefinition>,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
  progress: ResolutionProgress,
): void {
  // Recompute the frontier each iteration so children selected in this
  // same call get their own follow-up chance (bounded by the depth cap in
  // eligibility), and each source is processed exactly once across calls.
  for (let frontier = 0; frontier <= config.LIMITS.MAX_GRAPH_DEPTH + 1; frontier += 1) {
    const frontierSources = state.nodes.filter((node) => !progress.processedSources.has(node.id))
    if (frontierSources.length === 0) break

    for (const source of frontierSources) {
      progress.processedSources.add(source.id)
      const definition = registry.get(source.id)
      if (!definition?.followUps) continue
      const followUps = [...definition.followUps].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
      for (const followUp of followUps) {
        if ((state.childrenByParent.get(source.id) ?? 0) >= config.LIMITS.MAX_NODES_PER_PARENT) break

        const child = registry.get(followUp.id)
        if (!child) {
          if (import.meta.env?.DEV && import.meta.env.MODE !== 'test') {
            console.warn(`[Aetheris] Narrative follow-up "${followUp.id}" referenced by "${source.id}" is not in the registry.`)
          }
          continue
        }

        const chance = sanitizeChance(followUp.chance)
        if (!PoolEngine.rollChance(chance)) continue
        if (!requirementMatches(followUp.requires, state, context)) continue
        if (!isEligible(child, state, context, config, { parentId: source.id, isRoot: false })) continue

        addNode(child, state, config, {
          parentId: source.id,
          isRoot: false,
          relation: followUp.relation ?? 'unlocked',
          probability: chance,
        })
      }
    }
  }
}

function resolveCombinationPass(
  state: ResolverState,
  registry: ReadonlyMap<string, NarrativeDefinition>,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
  combinationRules: readonly NarrativeCombinationRule[],
): void {
  const sortedRules = [...combinationRules].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))

  for (const rule of sortedRules) {
    // A rule that has fired is retired for this graph, so its authored
    // maxResults bounds its total output across all passes.
    if (state.processedRules.has(rule.id)) continue
    if (rule.requiresAll && !rule.requiresAll.every((tag) => state.selectedTags.has(tag))) continue
    if (rule.requiresAny && !rule.requiresAny.some((tag) => state.selectedTags.has(tag))) continue
    if (rule.excludes && rule.excludes.some((tag) => state.selectedTags.has(tag))) continue

    const chance = sanitizeChance(rule.chance)
    if (!PoolEngine.rollChance(chance)) continue

    const anchor = findAnchorNode(rule, state)
    if (!anchor) continue

    const candidates = rule.candidates
      .map((id) => registry.get(id))
      .filter((definition): definition is NarrativeDefinition => {
        if (!definition) {
          if (import.meta.env?.DEV && import.meta.env.MODE !== 'test') {
            console.warn(`[Aetheris] Combination rule "${rule.id}" references missing definition.`)
          }
          return false
        }
        return true
      })

    const selected = PoolEngine.pickManyWeighted(
      sortedDefinitions(candidates).filter((definition) =>
        isEligible(definition, state, context, config, { parentId: anchor.id, isRoot: false }),
      ),
      Math.max(1, Math.floor(rule.maxResults)),
      (definition) => computeWeight(definition, state, context),
    )

    if (selected.length > 0) state.processedRules.add(rule.id)

    for (const definition of selected) {
      addNode(definition, state, config, {
        parentId: anchor.id,
        isRoot: false,
        relation: rule.relation,
        probability: chance,
        combinationTags: [...(rule.requiresAll ?? []), ...(rule.requiresAny ?? [])],
      })
    }
  }
}

/**
 * Picks the most specific contributing node: the selected node matching the
 * most of the rule's required tags, so combined consequences attach to the
 * node that actually carries the combined condition.
 */
export function findAnchorNode(rule: NarrativeCombinationRule, state: ResolverState): GeneratedNarrativeNode | undefined {
  const anchorTags = [...(rule.requiresAll ?? []), ...(rule.requiresAny ?? [])]
  let best: GeneratedNarrativeNode | undefined
  let bestScore = 0
  for (const node of state.nodes) {
    let score = 0
    for (const tag of node.tags) {
      if (anchorTags.includes(tag)) score += 1
    }
    if (score > bestScore) {
      best = node
      bestScore = score
    }
  }
  return best
}

function selectRoot(
  definitions: readonly NarrativeDefinition[],
  state: ResolverState,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
): GeneratedNarrativeNode | undefined {
  const definition = pickWeightedEligible(definitions, state, context, config, { isRoot: true })
  if (!definition) return undefined
  return addNode(definition, state, config, { isRoot: true })
}

/**
 * Resolves the Legendary Identity narrative graph for one character context.
 *
 * Determinism: all chance rolls and weighted picks flow through PoolEngine /
 * getRandom, so an active seeded PRNG produces a stable graph.
 *
 * The resolver never mutates the provided definitions, registry, context,
 * or config.
 */
export function resolveNarrativeGraph(
  roots: readonly NarrativeDefinition[],
  registry: ReadonlyMap<string, NarrativeDefinition>,
  context: NarrativeContext,
  config: LegendaryIdentityConfigShape,
  combinationRules: readonly NarrativeCombinationRule[] = NARRATIVE_COMBINATION_RULES,
): NarrativeGraphResult {
  const budgetEntry = config.DENSITY_BUDGET_BY_LEVEL.find((entry) => context.level <= entry.maxLevel)
  const state: ResolverState = {
    selectedIds: new Set(),
    selectedTags: new Set(context.allTags),
    nodes: [],
    edges: [],
    depthByNode: new Map(),
    childrenByParent: new Map(),
    parentByNode: new Map(),
    domainCounts: new Map(),
    ancestryRoots: 0,
    densityUsed: 0,
    mythicCount: 0,
    budget: budgetEntry?.budget ?? 0,
    processedRules: new Set<string>(),
  }

  const byId = new Map<string, NarrativeDefinition>()
  for (const definition of roots) {
    if (!byId.has(definition.id)) byId.set(definition.id, definition)
  }
  const combinedRegistry: ReadonlyMap<string, NarrativeDefinition> = new Map([...byId, ...registry])

  // Definitions referenced as authored branch targets (follow-ups or
  // combination candidates) are never rolled as roots — they enter the
  // graph only through their authored relationships.
  const branchTargetIds = new Set<string>()
  for (const definition of combinedRegistry.values()) {
    for (const followUp of definition.followUps ?? []) {
      branchTargetIds.add(followUp.id)
    }
  }
  for (const rule of combinationRules) {
    for (const candidate of rule.candidates) {
      branchTargetIds.add(candidate)
    }
  }

  const definitionsByDomain = new Map<NarrativeDomain, NarrativeDefinition[]>()
  for (const definition of roots) {
    if (branchTargetIds.has(definition.id)) continue
    const list = definitionsByDomain.get(definition.domain) ?? []
    list.push(definition)
    definitionsByDomain.set(definition.domain, list)
  }

  const progress: ResolutionProgress = { processedSources: new Set() }
  // Planned level scaling: the character's level bracket multiplies every
  // chance-rolled domain chance (ROOT_CHANCE_BY_LEVEL × DOMAIN_CHANCES).
  const levelRootChance = rootChanceForLevel(config, context.level)

  for (const domain of ROOT_DOMAINS) {
    const pool = definitionsByDomain.get(domain)
    if (!pool || pool.length === 0) continue
    if (state.nodes.length >= config.LIMITS.MAX_NODES) break

    if (ALWAYS_ATTEMPT_DOMAINS.includes(domain)) {
      selectRoot(pool, state, context, config)
      resolveFollowUps(state, combinedRegistry, context, config, progress)
      continue
    }

    const chance = sanitizeChance((config.DOMAIN_CHANCES[domain] ?? 0) * levelRootChance)
    if (!PoolEngine.rollChance(chance)) continue

    if (domain === 'ancestral_inheritance') {
      // "Up to two" stays meaningful: the first root rides the normal domain
      // roll; further roots are gated behind a lower, level-scaled chance and
      // never follow a legendary or mythic first root.
      let previousRoot: GeneratedNarrativeNode | undefined
      while (state.ancestryRoots < config.LIMITS.MAX_ANCESTRAL_ROOTS) {
        if (previousRoot) {
          if (previousRoot.significance === 'legendary' || previousRoot.significance === 'mythic') {
            break
          }
          const secondChance = sanitizeChance(
            config.SECOND_ANCESTRAL_ROOT.CHANCE +
              (context.level >= config.SECOND_ANCESTRAL_ROOT.LEVEL_BOOST_MIN_LEVEL
                ? config.SECOND_ANCESTRAL_ROOT.LEVEL_BOOST
                : 0),
          )
          if (!PoolEngine.rollChance(secondChance)) break
        }
        const node = selectRoot(pool, state, context, config)
        if (!node) break
        previousRoot = node
        resolveFollowUps(state, combinedRegistry, context, config, progress)
      }
      continue
    }

    selectRoot(pool, state, context, config)
    resolveFollowUps(state, combinedRegistry, context, config, progress)
  }

  // Alternating combination/follow-up passes until nothing new is selected
  // or the caps stop new selection. The pass counter bounds the loop, so no
  // rule combination can cycle forever.
  for (let pass = 0; pass < config.LIMITS.MAX_GRAPH_DEPTH + 1; pass += 1) {
    const before = state.nodes.length
    resolveCombinationPass(state, combinedRegistry, context, config, combinationRules)
    resolveFollowUps(state, combinedRegistry, context, config, progress)
    if (state.nodes.length === before) break
  }

  return { nodes: state.nodes, edges: state.edges }
}
