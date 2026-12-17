import { afterEach, describe, expect, it } from 'vitest'
import { generateCharacter } from '../../src/lib/generator'
import { setSeed } from '../../src/lib/randomUtils'
import {
  EMPTY_LEGENDARY_IDENTITY,
  LegendaryIdentityEngine,
  createEmptyLegendaryIdentity,
} from '../../src/logic/LegendaryIdentityEngine'
import { makeTestCharacter } from '../makeTestCharacter'

afterEach(() => {
  setSeed(null)
})

describe('LegendaryIdentityEngine', () => {
  it('empty fallback has the full display shape with fresh arrays', () => {
    const first = createEmptyLegendaryIdentity()
    const second = createEmptyLegendaryIdentity()

    expect(first).toEqual(EMPTY_LEGENDARY_IDENTITY)
    expect(first.nodes).not.toBe(second.nodes)
    expect(first.ancestry).not.toBe(second.ancestry)
    first.nodes.push({} as never)
    expect(second.nodes).toHaveLength(0)
  })

  it('generates a deterministic legend for the same seeded character', () => {
    const first = generateCharacter({ seed: 'legend-determinism', name: 'Vessa' })
    const second = generateCharacter({ seed: 'legend-determinism', name: 'Vessa' })

    expect(first.legendaryIdentity.nodes.map((node) => node.id)).toEqual(
      second.legendaryIdentity.nodes.map((node) => node.id),
    )
    expect(first.legendaryIdentity.edges).toEqual(second.legendaryIdentity.edges)
  })

  it('always produces an origin path and a personal doctrine when data exists', () => {
    const character = generateCharacter({ seed: 'legend-core-seed', name: 'Corvin' })

    expect(character.legendaryIdentity.origins.length).toBeGreaterThan(0)
    expect(character.legendaryIdentity.doctrine).not.toBeNull()
  })

  it('partitions nodes into the correct display buckets', () => {
    const character = generateCharacter({ seed: 'legend-buckets', name: 'Mira' })
    const identity = character.legendaryIdentity

    for (const node of identity.ancestry) {
      expect(node.domain).toBe('ancestral_inheritance')
    }
    for (const node of identity.echoes) {
      expect(node.domain).toBe('echo')
    }
    for (const node of identity.fateThreads) {
      expect(node.domain).toBe('fate_thread')
    }
    const bucketed = new Set([
      ...identity.origins,
      ...identity.ancestry,
      ...identity.scars,
      ...identity.contradictions,
      ...identity.names,
      ...identity.relics,
      ...identity.reputations,
      ...identity.echoes,
      ...identity.worldPresence,
      ...identity.prices,
      ...identity.fateThreads,
      ...(identity.doctrine ? [identity.doctrine] : []),
      ...(identity.presence ? [identity.presence] : []),
      ...(identity.symbol ? [identity.symbol] : []),
      ...(identity.unwrittenChapter ? [identity.unwrittenChapter] : []),
      ...(identity.deathlessRecord ? [identity.deathlessRecord] : []),
    ])
    expect(bucketed.size).toBe(identity.nodes.length)
  })

  it('respects hard caps on nodes, mythic entries, echoes, and fate threads', () => {
    const character = generateCharacter({ seed: 'legend-caps', name: 'Aster' })
    const identity = character.legendaryIdentity

    expect(identity.nodes.length).toBeLessThanOrEqual(14)
    expect(identity.nodes.filter((node) => node.significance === 'mythic').length).toBeLessThanOrEqual(2)
    expect(identity.echoes.length).toBeLessThanOrEqual(3)
    expect(identity.fateThreads.length).toBeLessThanOrEqual(2)
  })

  it('low-level ordinary characters do not receive gated deathless records', () => {
    const character = makeTestCharacter({ level: 5, age: 19 })
    const identity = LegendaryIdentityEngine.generate(character)

    expect(identity.deathlessRecord).toBeNull()
  })

  it('builds parent-child edges that reference real nodes', () => {
    const character = generateCharacter({ seed: 'legend-edges', name: 'Sable' })
    const identity = character.legendaryIdentity
    const ids = new Set(identity.nodes.map((node) => node.id))

    for (const edge of identity.edges) {
      expect(ids.has(edge.from)).toBe(true)
      expect(ids.has(edge.to)).toBe(true)
      expect(edge.from).not.toBe(edge.to)
    }
    for (const node of identity.nodes) {
      if (node.parentId) {
        expect(ids.has(node.parentId)).toBe(true)
      }
    }
  })

  it('every selected node carries provenance rationale', () => {
    const character = generateCharacter({ seed: 'legend-provenance', name: 'Nyra' })

    for (const node of character.legendaryIdentity.nodes) {
      expect(node.rationale.length).toBeGreaterThan(0)
    }
  })
})
