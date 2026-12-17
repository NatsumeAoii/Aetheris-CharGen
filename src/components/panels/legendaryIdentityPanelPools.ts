import type {
  GeneratedLegendaryIdentity,
  GeneratedNarrativeNode,
} from '../../types/legendaryIdentity'

export interface LegendarySection {
  id: string
  title: string
  groups: LegendaryGroup[]
}

export interface LegendaryGroup {
  id: string
  title: string
  nodes: GeneratedNarrativeNode[]
}

function group(id: string, title: string, nodes: readonly (GeneratedNarrativeNode | null | undefined)[]): LegendaryGroup {
  return {
    id,
    title,
    nodes: nodes.filter((node): node is GeneratedNarrativeNode => Boolean(node)),
  }
}

function byDomain(nodes: readonly GeneratedNarrativeNode[], domain: string): GeneratedNarrativeNode[] {
  return nodes.filter((node) => node.domain === domain)
}

/**
 * Partitions the generated legend into the six display sections used by the
 * Lore > Legacy panel. Empty groups are omitted entirely.
 */
export function buildLegendarySections(identity: GeneratedLegendaryIdentity): LegendarySection[] {
  const sections: LegendarySection[] = [
    {
      id: 'chronicle-anchor',
      title: 'Chronicle Anchor',
      groups: [
        group('origin-path', 'Origin Path', byDomain(identity.origins, 'origin_path')),
        group('birth-omen', 'Birth Omen', byDomain(identity.origins, 'birth_omen')),
        group('character-symbol', 'Character Symbol', [identity.symbol]),
        group('signature-presence', 'Signature Presence', [identity.presence]),
      ],
    },
    {
      id: 'blood-inheritance',
      title: 'Blood & Inheritance',
      groups: [
        group(
          'ancestral-roots',
          'Ancestral Inheritance',
          identity.ancestry.filter((node) => !node.parentId),
        ),
        group(
          'inheritance-consequences',
          'Consequences of the Blood',
          identity.ancestry.filter((node) => node.parentId),
        ),
      ],
    },
    {
      id: 'person-within',
      title: 'The Person Within',
      groups: [
        group('first-scar', 'First Scar', identity.scars),
        group('personal-doctrine', 'Personal Doctrine', [identity.doctrine]),
        group('hidden-contradictions', 'Hidden Contradictions', identity.contradictions),
        group('names-across-cultures', 'Names Across Cultures', identity.names),
      ],
    },
    {
      id: 'relics-power',
      title: 'Relics & Power',
      groups: [
        group('personal-relics', 'Personal Relics', byDomain(identity.relics, 'personal_relic')),
        group('relic-resonance', 'Relic Resonance', byDomain(identity.relics, 'relic_resonance')),
        group('price-of-power', 'Price of Power', identity.prices),
      ],
    },
    {
      id: 'eyes-of-aetheris',
      title: 'In the Eyes of Aetheris',
      groups: [
        group('reputation-profile', 'Reputation Profile', byDomain(identity.reputations, 'reputation_profile')),
        group('regional-reputation', 'Regional Reputation', byDomain(identity.reputations, 'regional_reputation')),
        group('echoes', 'Echoes', identity.echoes),
        group('world-presence', 'World Presence', identity.worldPresence),
      ],
    },
    {
      id: 'threads-beyond',
      title: 'Threads Beyond Record',
      groups: [
        group('fate-threads', 'Fate Threads', identity.fateThreads),
        group('unwritten-chapter', 'Unwritten Chapter', [identity.unwrittenChapter]),
        group('deathless-record', 'Deathless Record', [identity.deathlessRecord]),
      ],
    },
  ]

  return sections
    .map((section) => ({
      ...section,
      groups: section.groups.filter((legendaryGroup) => legendaryGroup.nodes.length > 0),
    }))
    .filter((section) => section.groups.length > 0)
}

/** Resolves parent titles used by the "Connected to" provenance disclosure. */
export function buildProvenanceMap(
  identity: GeneratedLegendaryIdentity,
): ReadonlyMap<string, GeneratedNarrativeNode> {
  return new Map(identity.nodes.map((node) => [node.id, node]))
}

export function filterSections(sections: readonly LegendarySection[], query: string): LegendarySection[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return [...sections]

  return sections
    .map((section) => ({
      ...section,
      groups: section.groups
        .map((legendaryGroup) => ({
          ...legendaryGroup,
          nodes: legendaryGroup.nodes.filter((node) =>
            `${node.title} ${node.summary} ${node.details.join(' ')}`.toLowerCase().includes(needle),
          ),
        }))
        .filter((legendaryGroup) => legendaryGroup.nodes.length > 0),
    }))
    .filter((section) => section.groups.length > 0)
}
