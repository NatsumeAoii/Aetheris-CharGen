import { describe, expect, it } from 'vitest'
import { ALL_NARRATIVE_DEFINITIONS } from '../../src/data/legendaryIdentity/registry'
import { generateCharacter } from '../../src/lib/generator'
import { LegendaryIdentityEngine } from '../../src/logic/LegendaryIdentityEngine'

const SWEEP_SIZE = 400

function sweep(onNodes: (nodes: readonly { id: string; domain: string }[]) => void) {
  for (let index = 0; index < SWEEP_SIZE; index += 1) {
    // generationCount % 100 === 0 forces the level 500-1000 bracket for every
    // 10th index, mixing high-level characters into the sweep so gated domains
    // get a chance to surface alongside common tiers.
    const generationCount = index % 10 === 0 ? 100 : index
    const character = generateCharacter({
      seed: `sweep-${index}`,
      name: `Sweep ${index}`,
      generationCount,
    })
    LegendaryIdentityEngine.generate(character)
    onNodes(character.legendaryIdentity.nodes)
  }
}

// deathless_record is gated by minLevel >= 100 on every entry and a 0.12
// domain chance, making it the rarest tier by design. A statistical sweep
// cannot reliably surface it, so reachability is asserted deterministically
// across high-level characters where the domain roll succeeds often enough
// that 200 attempts must produce at least one record.
function highLevelSweep(attempts: number) {
  const surfaced = new Set<string>()
  for (let index = 0; index < attempts; index += 1) {
    const character = generateCharacter({
      seed: `high-${index}`,
      name: `High ${index}`,
      generationCount: 100,
    })
    LegendaryIdentityEngine.generate(character)
    for (const node of character.legendaryIdentity.nodes) surfaced.add(node.id)
  }
  return surfaced
}

// Distribution sweep over the expanded content set. Individual low-weight
// records are not guaranteed to surface in a finite sweep, so these checks
// assert on properties that must hold for the whole registry: domain
// reachability, id uniqueness, budget caps, and that each expanded domain
// contributes records across the sweep.
describe('expanded legendary identity content sweep', () => {
  it('has grown past the pre-expansion baseline', () => {
    expect(ALL_NARRATIVE_DEFINITIONS.length).toBeGreaterThan(900)
  })

  it('surfaces a meaningful share of the expanded registry', () => {
    const surfaced = new Set<string>()
    const seenDomains = new Set<string>()
    sweep((nodes) => {
      const ids = nodes.map((node) => node.id)
      expect(new Set(ids).size, 'duplicate node ids in one graph').toBe(ids.length)
      for (const node of nodes) {
        surfaced.add(node.id)
        seenDomains.add(node.domain)
      }
    })
    // The graph is a curated sample, not an atlas: with per-graph budgets a
    // large fraction of the registry staying unselected is expected, but a
    // healthy engine should still exercise well over a hundred records.
    expect(surfaced.size).toBeGreaterThan(100)

    // Every ungated domain must contribute at least one record to the sweep.
    // deathless_record is level-gated to 100+ and rolled at 0.12, so it is
    // verified separately below.
    const gatedDomains = new Set(['deathless_record'])
    const byDomain = new Map<string, number>()
    for (const id of surfaced) {
      const definition = ALL_NARRATIVE_DEFINITIONS.find((d) => d.id === id)
      if (definition) {
        byDomain.set(definition.domain, (byDomain.get(definition.domain) ?? 0) + 1)
      }
    }
    for (const definition of ALL_NARRATIVE_DEFINITIONS) {
      if (gatedDomains.has(definition.domain)) continue
      expect(
        (byDomain.get(definition.domain) ?? 0) > 0,
        `domain ${definition.domain} contributed no records across ${SWEEP_SIZE} seeds`,
      ).toBe(true)
    }
  })

  it('keeps the level-gated deathless_record domain reachable at high level', () => {
    const surfaced = highLevelSweep(200)
    const deathlessSurfaced = [...surfaced].filter((id) => id.startsWith('deathless_record_'))
    expect(
      deathlessSurfaced.length,
      'deathless_record never surfaced across 200 high-level characters',
    ).toBeGreaterThan(0)
  })
})
