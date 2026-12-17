import { describe, expect, it } from 'vitest'
import { buildInventoryContextSatchelItems } from '../../src/logic/inventory/inventoryContextItems'
import type { GeneratedInventoryContext } from '../../src/types'

function makeContext(): GeneratedInventoryContext {
  return {
    curios: [{ id: 'duplicate', name: 'Duplicate Curio' }],
    cuisine: [{ id: 'duplicate', name: 'Duplicate Cuisine' }],
    enchantments: [],
    instruments: [],
    merchandise: [],
    recipes: [],
  }
}

describe('buildInventoryContextSatchelItems', () => {
  it('preserves duplicate definitions with unique inventory instance ids', () => {
    const items = buildInventoryContextSatchelItems(makeContext())

    expect(items.map((item) => item.id)).toEqual([
      'inventory_context_curios_duplicate_0',
      'inventory_context_cuisine_duplicate_0',
    ])
    expect(new Set(items.map((item) => item.id)).size).toBe(items.length)
  })
})
