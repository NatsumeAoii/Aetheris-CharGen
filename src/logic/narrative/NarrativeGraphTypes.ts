import type {
  GeneratedNarrativeEdge,
  GeneratedNarrativeNode,
  NarrativeDomain,
  NarrativeSignificance,
} from '../../types/legendaryIdentity'

/** Structural contract for the resolved narrative graph. */
export interface NarrativeGraphResult {
  nodes: GeneratedNarrativeNode[]
  edges: GeneratedNarrativeEdge[]
}

/** Balance config consumed by the resolver (kept structural to allow test overrides). */
export interface LegendaryIdentityConfigShape {
  LIMITS: {
    MAX_GRAPH_DEPTH: number
    MAX_NODES: number
    MAX_NODES_PER_PARENT: number
    MAX_ANCESTRAL_ROOTS: number
    MAX_RELICS: number
    MAX_ECHOES: number
    MAX_FATE_THREADS: number
    MAX_CONTRADICTIONS: number
    MAX_MYTHIC_NODES: number
  }
  DENSITY_COST: Record<NarrativeSignificance, number>
  DENSITY_BUDGET_BY_LEVEL: readonly { maxLevel: number; budget: number }[]
  ROOT_CHANCE_BY_LEVEL: readonly { maxLevel: number; chance: number }[]
  SECOND_ANCESTRAL_ROOT: { CHANCE: number; LEVEL_BOOST: number; LEVEL_BOOST_MIN_LEVEL: number }
  DOMAIN_CHANCES: Partial<Record<NarrativeDomain, number>>
}

/** Mutable resolver working state, isolated per generation call. */
export interface NarrativeResolverState {
  selectedIds: Set<string>
  selectedTags: Set<string>
  nodes: GeneratedNarrativeNode[]
  edges: GeneratedNarrativeEdge[]
  depthByNode: Map<string, number>
  childrenByParent: Map<string, number>
  parentByNode: Map<string, string>
  domainCounts: Map<NarrativeDomain, number>
  ancestryRoots: number
  densityUsed: number
  mythicCount: number
  budget: number
  /** Combination rules that have already fired for this graph; each fires at most once. */
  processedRules: Set<string>
}
