import { describe, expect, it } from 'vitest'
import { optimizeEquipment } from '../../src/logic/analysis/equipmentOptimizer'
import { makeTestCharacter } from '../makeTestCharacter'
import type { Inventory, Item } from '../../src/types'

function weapon(id: string, tags: string[], value: number): Item {
  return { id, defId: id, name: id, type: 'WEAPON', rarity: 'RARE', icon: 'GiBroadsword', weight: 1, tags, value }
}

describe('optimizeEquipment', () => {
  it('does not aggregate a two-handed main-hand upgrade with an off-hand upgrade', () => {
    const inventory: Inventory = {
      equipment: {},
      backpack: [weapon('greatsword', ['2H'], 1_000), weapon('dagger', ['1H'], 900)],
      currency: { crown: 0, gold: 0, silver: 0, copper: 0, shard: 0 },
      weight: { current: 2, max: 100 },
    }
    const result = optimizeEquipment(makeTestCharacter({ inventory }))

    expect(result.suggestions.map((suggestion) => suggestion.targetSlot)).not.toEqual(expect.arrayContaining(['MAIN_HAND', 'OFF_HAND']))
  })
})
