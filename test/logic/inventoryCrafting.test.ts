import { describe, expect, it } from 'vitest'
import type { GeneratedPoolEntry, Inventory, Item } from '../../src/types'
import { buildInventoryCraftingState, craftInventoryRecipe } from '../../src/logic/inventory/inventoryCrafting'

function makeItem(overrides: Partial<Item>): Item {
  return {
    id: overrides.id ?? 'item-1',
    defId: overrides.defId ?? 'item-1',
    name: overrides.name ?? 'Item',
    type: overrides.type ?? 'CONSUMABLE',
    rarity: overrides.rarity ?? 'COMMON',
    icon: overrides.icon ?? 'GiPlainCircle',
    weight: overrides.weight ?? 1,
    tags: overrides.tags ?? [],
    ...overrides,
  }
}

function makeInventory(backpack: Item[]): Inventory {
  return {
    equipment: {},
    backpack,
    currency: { crown: 0, gold: 0, silver: 0, copper: 0, shard: 0 },
    weight: { current: backpack.reduce((sum, item) => sum + item.weight, 0), max: 100 },
  }
}

function makeRecipeEntry(overrides: Partial<GeneratedPoolEntry>): GeneratedPoolEntry {
  return {
    id: overrides.id ?? 'crude_health_potion',
    name: overrides.name ?? 'Crude Health Potion',
    category: overrides.category ?? 'Alchemy',
    type: overrides.type ?? 'Recipe',
    description: overrides.description ?? 'Recipe',
    metadata: overrides.metadata ?? {},
    ...overrides,
  }
}

describe('buildInventoryCraftingState', () => {
  it('maps known recipe ids to recipe definitions and marks fully supplied recipes as craftable', () => {
    const state = buildInventoryCraftingState(
      makeInventory([
        makeItem({ id: 'healweed-1', name: 'Healweed' }),
        makeItem({ id: 'water-1', name: 'Fresh Water' }),
        makeItem({ id: 'shard-1', name: 'Crystal Shard' }),
      ]),
      [makeRecipeEntry({ id: 'crude_health_potion' })],
    )

    expect(state).toHaveLength(1)
    expect(state[0].recipe.outputItem).toBe('Crude Health Potion')
    expect(state[0].isCraftable).toBe(true)
    expect(state[0].materials).toEqual([
      { name: 'Healweed', required: 1, available: 1, missing: 0 },
      { name: 'Fresh Water', required: 1, available: 1, missing: 0 },
      { name: 'Crystal Shard', required: 1, available: 1, missing: 0 },
    ])
  })

  it('counts duplicate ingredient requirements when a recipe needs the same material multiple times', () => {
    const state = buildInventoryCraftingState(
      makeInventory([
        makeItem({ id: 'canvas-1', name: 'Canvas Sheet' }),
        makeItem({ id: 'pine-1', name: 'Pine Board' }),
        makeItem({ id: 'hemp-1', name: 'Hemp Weave' }),
      ]),
      [makeRecipeEntry({ id: 'tent', name: 'Canvas Tent', category: 'Tool' })],
    )

    expect(state).toHaveLength(1)
    expect(state[0].isCraftable).toBe(false)
    expect(state[0].missingMaterials).toBe(1)
    expect(state[0].materials[0]).toEqual({
      name: 'Canvas Sheet',
      required: 2,
      available: 1,
      missing: 1,
    })
  })

  it('consumes materials and adds unique crafted output atomically', () => {
    const inventory = makeInventory([
      makeItem({ id: 'healweed-1', name: 'Healweed' }),
      makeItem({ id: 'water-1', name: 'Fresh Water' }),
      makeItem({ id: 'shard-1', name: 'Crystal Shard' }),
    ])

    const result = craftInventoryRecipe(inventory, [makeRecipeEntry({ id: 'crude_health_potion' })], 'crude_health_potion', 0)

    expect(result.status).toBe('crafted')
    if (result.status !== 'crafted') throw new Error('Expected crafting to succeed')
    expect(result.inventory.backpack).toHaveLength(1)
    expect(result.inventory.backpack[0]).toMatchObject({ id: 'crafted_crude_health_potion_1', name: 'Crude Health Potion' })
    expect(inventory.backpack).toHaveLength(3)
  })

  it('rejects a crafted output that exceeds the explicit weight capacity without consuming materials', () => {
    const inventory = makeInventory([
      makeItem({ id: 'healweed-1', name: 'Healweed', weight: 1 }),
      makeItem({ id: 'water-1', name: 'Fresh Water', weight: 1 }),
      makeItem({ id: 'shard-1', name: 'Crystal Shard', weight: 1 }),
    ])
    inventory.equipment = { BODY: makeItem({ id: 'heavy-armor', name: 'Heavy Armor', type: 'ARMOR', weight: 3 }) }
    inventory.weight = { current: 6, max: 3 }

    const result = craftInventoryRecipe(inventory, [makeRecipeEntry({ id: 'crude_health_potion' })], 'crude_health_potion', 0)

    expect(result).toMatchObject({ status: 'rejected', reason: 'weight-capacity' })
    expect(inventory.backpack).toHaveLength(3)
  })
})
