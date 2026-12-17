export type NarrativeDomain =
  | 'origin_path'
  | 'birth_omen'
  | 'ancestral_inheritance'
  | 'first_scar'
  | 'personal_doctrine'
  | 'hidden_contradiction'
  | 'name_across_cultures'
  | 'signature_presence'
  | 'character_symbol'
  | 'personal_relic'
  | 'relic_resonance'
  | 'reputation_profile'
  | 'regional_reputation'
  | 'echo'
  | 'world_presence'
  | 'price_of_power'
  | 'fate_thread'
  | 'unwritten_chapter'
  | 'deathless_record'

export type NarrativeSignificance =
  | 'mundane'
  | 'notable'
  | 'significant'
  | 'legendary'
  | 'mythic'

export type NarrativeVisibility = 'public' | 'private' | 'secret' | 'disputed'

export type NarrativeRelation =
  | 'caused'
  | 'unlocked'
  | 'complicates'
  | 'contradicts'
  | 'resonates_with'
  | 'reputes'
  | 'foreshadows'

export interface NarrativeRequirement {
  all?: readonly string[]
  any?: readonly string[]
  none?: readonly string[]
  minLevel?: number
  maxLevel?: number
  minAge?: number
  maxAge?: number
}

export interface NarrativeWeightModifier {
  when: NarrativeRequirement
  add?: number
  multiply?: number
}

export interface NarrativeFollowUp {
  id: string
  chance: number
  maxResults?: number
  relation?: NarrativeRelation
  requires?: NarrativeRequirement
}

export interface NarrativeDefinition {
  id: string
  domain: NarrativeDomain
  title: string
  summary: string
  details: readonly string[]
  weight: number
  significance: NarrativeSignificance
  visibility: NarrativeVisibility
  tags: readonly string[]
  requires?: NarrativeRequirement
  excludes?: readonly string[]
  modifiers?: readonly NarrativeWeightModifier[]
  followUps?: readonly NarrativeFollowUp[]
}

export interface GeneratedNarrativeNode {
  id: string
  domain: NarrativeDomain
  title: string
  summary: string
  details: readonly string[]
  significance: NarrativeSignificance
  visibility: NarrativeVisibility
  tags: readonly string[]
  sourceTags: readonly string[]
  parentId?: string
  probability?: number
  rationale: readonly string[]
}

export interface GeneratedNarrativeEdge {
  from: string
  to: string
  relation: NarrativeRelation
}

export interface GeneratedLegendaryIdentity {
  origins: GeneratedNarrativeNode[]
  ancestry: GeneratedNarrativeNode[]
  scars: GeneratedNarrativeNode[]
  doctrine: GeneratedNarrativeNode | null
  contradictions: GeneratedNarrativeNode[]
  names: GeneratedNarrativeNode[]
  presence: GeneratedNarrativeNode | null
  symbol: GeneratedNarrativeNode | null
  relics: GeneratedNarrativeNode[]
  reputations: GeneratedNarrativeNode[]
  echoes: GeneratedNarrativeNode[]
  worldPresence: GeneratedNarrativeNode[]
  prices: GeneratedNarrativeNode[]
  fateThreads: GeneratedNarrativeNode[]
  unwrittenChapter: GeneratedNarrativeNode | null
  deathlessRecord: GeneratedNarrativeNode | null
  nodes: GeneratedNarrativeNode[]
  edges: GeneratedNarrativeEdge[]
}
