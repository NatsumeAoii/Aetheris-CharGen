import { LEGENDARY_IDENTITY_CONFIG } from '../config/legendaryIdentityConfig'
import {
  ALL_NARRATIVE_DEFINITIONS,
  NARRATIVE_REGISTRY,
} from '../data/legendaryIdentity/registry'
import type {
  GeneratedLegendaryIdentity,
  GeneratedNarrativeNode,
  NarrativeDomain,
} from '../types/legendaryIdentity'
import type { Character } from '../types'
import { buildNarrativeContext } from './narrative/NarrativeGraphContext'
import { resolveNarrativeGraph } from './narrative/NarrativeGraphResolver'

export const EMPTY_LEGENDARY_IDENTITY: GeneratedLegendaryIdentity = {
  origins: [],
  ancestry: [],
  scars: [],
  doctrine: null,
  contradictions: [],
  names: [],
  presence: null,
  symbol: null,
  relics: [],
  reputations: [],
  echoes: [],
  worldPresence: [],
  prices: [],
  fateThreads: [],
  unwrittenChapter: null,
  deathlessRecord: null,
  nodes: [],
  edges: [],
}

/** Returns the empty identity with fresh array copies, safe to hand to any caller. */
export function createEmptyLegendaryIdentity(): GeneratedLegendaryIdentity {
  return {
    ...EMPTY_LEGENDARY_IDENTITY,
    origins: [],
    ancestry: [],
    scars: [],
    contradictions: [],
    names: [],
    relics: [],
    reputations: [],
    echoes: [],
    worldPresence: [],
    prices: [],
    fateThreads: [],
    nodes: [],
    edges: [],
  }
}

const DOMAIN_BUCKET_MAP: Record<
  NarrativeDomain,
  | 'origins'
  | 'ancestry'
  | 'scars'
  | 'doctrine'
  | 'contradictions'
  | 'names'
  | 'presence'
  | 'symbol'
  | 'relics'
  | 'reputations'
  | 'echoes'
  | 'worldPresence'
  | 'prices'
  | 'fateThreads'
  | 'unwrittenChapter'
  | 'deathlessRecord'
> = {
  origin_path: 'origins',
  birth_omen: 'origins',
  ancestral_inheritance: 'ancestry',
  first_scar: 'scars',
  personal_doctrine: 'doctrine',
  hidden_contradiction: 'contradictions',
  name_across_cultures: 'names',
  signature_presence: 'presence',
  character_symbol: 'symbol',
  personal_relic: 'relics',
  relic_resonance: 'relics',
  reputation_profile: 'reputations',
  regional_reputation: 'reputations',
  echo: 'echoes',
  world_presence: 'worldPresence',
  price_of_power: 'prices',
  fate_thread: 'fateThreads',
  unwritten_chapter: 'unwrittenChapter',
  deathless_record: 'deathlessRecord',
}

const SINGLE_NODE_BUCKETS = new Set(['doctrine', 'presence', 'symbol', 'unwrittenChapter', 'deathlessRecord'])

function firstRoot(bucket: readonly GeneratedNarrativeNode[]): GeneratedNarrativeNode | null {
  return bucket.find((node) => !node.parentId) ?? bucket[0] ?? null
}

function partitionNodes(nodes: readonly GeneratedNarrativeNode[]): Omit<GeneratedLegendaryIdentity, 'nodes' | 'edges'> {
  const result = createEmptyLegendaryIdentity()
  const buckets = new Map<string, GeneratedNarrativeNode[]>()

  for (const node of nodes) {
    const bucket = DOMAIN_BUCKET_MAP[node.domain]
    const list = buckets.get(bucket) ?? []
    list.push(node)
    buckets.set(bucket, list)
  }

  for (const [bucket, bucketNodes] of buckets) {
    if (SINGLE_NODE_BUCKETS.has(bucket)) {
      const key = bucket as 'doctrine' | 'presence' | 'symbol' | 'unwrittenChapter' | 'deathlessRecord'
      result[key] = firstRoot(bucketNodes)
    } else {
      const key = bucket as
        | 'origins'
        | 'ancestry'
        | 'scars'
        | 'contradictions'
        | 'names'
        | 'relics'
        | 'reputations'
        | 'echoes'
        | 'worldPresence'
        | 'prices'
        | 'fateThreads'
      result[key] = bucketNodes
    }
  }

  return result
}

export const LegendaryIdentityEngine = {
  generate(character: Character): GeneratedLegendaryIdentity {
    if (!LEGENDARY_IDENTITY_CONFIG.ENABLED) {
      return createEmptyLegendaryIdentity()
    }

    const context = buildNarrativeContext(character)
    const { nodes, edges } = resolveNarrativeGraph(
      ALL_NARRATIVE_DEFINITIONS,
      NARRATIVE_REGISTRY,
      context,
      LEGENDARY_IDENTITY_CONFIG,
    )

    return {
      ...partitionNodes(nodes),
      nodes,
      edges,
    }
  },
}
