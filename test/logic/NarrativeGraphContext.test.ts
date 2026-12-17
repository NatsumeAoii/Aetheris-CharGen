import { describe, expect, it } from 'vitest'
import { buildNarrativeContext } from '../../src/logic/narrative/NarrativeGraphContext'
import { makeTestCharacter } from '../makeTestCharacter'
import type { Character } from '../../src/types'

describe('buildNarrativeContext', () => {
  it('derives core tags from race, role, region, guild, and faction', () => {
    const character = makeTestCharacter()
    const context = buildNarrativeContext(character)

    expect(context.level).toBe(character.level)
    expect(context.age).toBe(character.age)
    expect(context.allTags.has(`race:${character.race.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`)).toBe(true)
    expect(context.allTags.has(`role:${character.role.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`)).toBe(true)
  })

  it('derives tags from identity, world, magic, and mechanics sections', () => {
    const character = makeTestCharacter()
    const context = buildNarrativeContext(character)

    const bondId = character.identity.bonds[0]?.id
    if (bondId) {
      expect(context.allTags.has(`identity:bond:${bondId}`)).toBe(true)
    }
    const secretId = character.identity.secrets[0]?.id
    if (secretId) {
      expect(context.allTags.has(`identity:secret:${secretId}`)).toBe(true)
    }

    const hasMagicTag = [...context.allTags].some((tag) => tag.startsWith('magic:spell:') || tag.startsWith('magic:hazard:'))
    expect(hasMagicTag).toBe(character.magic.spells.length > 0 || character.magic.hazards.length > 0)

    const afflictionIds = character.mechanics.afflictions.map((entry) => entry.id)
    for (const id of afflictionIds) {
      expect(context.allTags.has(`mechanics:affliction:${id}`)).toBe(true)
    }
  })

  it('derives inventory rarity and type tags', () => {
    const character = makeTestCharacter()
    const context = buildNarrativeContext(character)

    const equipment = Object.values(character.inventory.equipment).filter(Boolean)
    expect(equipment.length).toBeGreaterThan(0)
    for (const item of equipment) {
      expect(context.allTags.has(`inventory:type:${item!.type.toLowerCase()}`)).toBe(true)
    }
  })

  it('normalizes multi-word strings into canonical tag fragments', () => {
    const character = makeTestCharacter({ race: 'High Elf', role: 'Spell Blade' })
    const context = buildNarrativeContext(character)

    expect(context.allTags.has('race:high_elf')).toBe(true)
    expect(context.allTags.has('role:spell_blade')).toBe(true)
  })

  it('never throws on missing optional sections', () => {
    const character = makeTestCharacter()
    const stripped = {
      ...character,
      identity: undefined,
      world: undefined,
      magic: undefined,
      mechanics: undefined,
      bestiary: undefined,
      inventoryContext: undefined,
    } as unknown as Character

    expect(() => buildNarrativeContext(stripped)).not.toThrow()
    const context = buildNarrativeContext(stripped)
    expect(context.allTags.size).toBeGreaterThan(0)
  })

  it('skips "None" affiliations instead of tagging them', () => {
    const character = makeTestCharacter({ guild: 'None', faction: 'None' })
    const context = buildNarrativeContext(character)

    expect(context.allTags.has('guild:none')).toBe(false)
    expect(context.allTags.has('faction:none')).toBe(false)
  })

  it('tags skills as skill: and never as power:', () => {
    const character = makeTestCharacter({
      skills: [{ name: 'Test Rapid Shot', rank: 'Journeyman' }],
    })
    const context = buildNarrativeContext(character)

    expect(context.allTags.has('skill:test_rapid_shot')).toBe(true)
    expect(context.allTags.has('power:test_rapid_shot')).toBe(false)
  })
})
