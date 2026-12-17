import { describe, expect, it } from 'vitest'
import { LEGENDARY_IDENTITY_CONFIG } from '../../src/config/legendaryIdentityConfig'
import { generateCharacter } from '../../src/lib/generator'
import { LegendaryIdentityEngine } from '../../src/logic/LegendaryIdentityEngine'

const SWEEP_SIZE = 300

describe('legendary identity distribution (seed sweep)', () => {
  it(
    `keeps ${SWEEP_SIZE} seeded graphs within all caps and free of duplicates`,
    () => {
      let noAncestryCount = 0
      let lowLevelCount = 0
      const nodeCounts: number[] = []
      const generationTimes: number[] = []

      for (let index = 0; index < SWEEP_SIZE; index += 1) {
        const character = generateCharacter({ seed: `sweep-${index}`, name: `Sweep ${index}` })
        const start = performance.now()
        LegendaryIdentityEngine.generate(character)
        generationTimes.push(performance.now() - start)

        const identity = character.legendaryIdentity
        const ids = identity.nodes.map((node) => node.id)

        expect(new Set(ids).size, `seed sweep-${index} has duplicate node ids`).toBe(ids.length)
        expect(identity.nodes.length).toBeLessThanOrEqual(LEGENDARY_IDENTITY_CONFIG.LIMITS.MAX_NODES)
        expect(
          identity.nodes.filter((node) => node.significance === 'mythic').length,
        ).toBeLessThanOrEqual(LEGENDARY_IDENTITY_CONFIG.LIMITS.MAX_MYTHIC_NODES)

        // Edges reference real, distinct nodes.
        const idSet = new Set(ids)
        for (const edge of identity.edges) {
          expect(idSet.has(edge.from)).toBe(true)
          expect(idSet.has(edge.to)).toBe(true)
          expect(edge.from).not.toBe(edge.to)
        }

        if (character.level <= 10) {
          lowLevelCount += 1
          if (identity.ancestry.length === 0) noAncestryCount += 1
        }
        nodeCounts.push(identity.nodes.length)
      }

      // Low-level characters sometimes have no ancestral root at all.
      if (lowLevelCount > 0) {
        expect(noAncestryCount, 'no low-level character lacked an ancestral root').toBeGreaterThan(0)
      }

      // 95th percentile stays under the graph limit.
      const sorted = [...nodeCounts].sort((a, b) => a - b)
      const p95 = sorted[Math.floor(sorted.length * 0.95)]
      expect(p95).toBeLessThan(LEGENDARY_IDENTITY_CONFIG.LIMITS.MAX_NODES)

      // Added generation work stays well under the 20ms target on average.
      const average = generationTimes.reduce((sum, value) => sum + value, 0) / generationTimes.length
      expect(average).toBeLessThan(20)
    },
    120_000,
  )

  it('reproduces the same legend for the same seed across the sweep boundary', () => {
    for (const seed of ['sweep-0', 'sweep-150', 'sweep-299']) {
      const first = generateCharacter({ seed, name: 'Replay Check' })
      const second = generateCharacter({ seed, name: 'Replay Check' })

      expect(first.legendaryIdentity.nodes.map((node) => node.id)).toEqual(
        second.legendaryIdentity.nodes.map((node) => node.id),
      )
      expect(first.legendaryIdentity.edges).toEqual(second.legendaryIdentity.edges)
    }
  })
})
