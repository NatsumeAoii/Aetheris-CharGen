import { describe, expect, it } from 'vitest'
import { MechanicsEngine } from '../../src/logic/MechanicsEngine'
import { makeTestCharacter } from '../makeTestCharacter'

describe('MechanicsEngine', () => {
  it('only generates feats whose stat prerequisites the character satisfies', () => {
    const character = makeTestCharacter({
      level: 9999,
      stats: {
        base: { strength: 1, dexterity: 1, intelligence: 1, wisdom: 1, charisma: 1, endurance: 1 },
        resource: {},
        combat: {},
        defensive: {},
        utility: {},
      },
    })

    const mechanics = MechanicsEngine.generate(character)
    expect(mechanics.feats.map((feat) => feat.id)).not.toEqual(expect.arrayContaining([
      'great_weapon_master',
      'dual_wielder',
      'telekinetic',
      'iron_constitution',
    ]))
  })

  it('does not treat unsupported narrative prerequisites as automatically met', () => {
    const character = makeTestCharacter({ level: 9999 })
    const mechanics = MechanicsEngine.generate(character)

    expect(mechanics.feats.map((feat) => feat.id)).not.toContain('mounted_combatant')
  })
})
