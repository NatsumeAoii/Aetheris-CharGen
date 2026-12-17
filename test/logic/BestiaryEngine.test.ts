import { describe, expect, it } from 'vitest'
import { MOUNT_BAGS, MOUNTS } from '../../src/data/bestiary'
import { setSeed } from '../../src/lib/randomUtils'
import { BestiaryEngine } from '../../src/logic/BestiaryEngine'
import { getMountGearEntries } from '../../src/logic/bestiaryCatalog'
import { makeTestCharacter } from '../makeTestCharacter'

describe('Bestiary mount bags', () => {
  it('provides a bag definition and catalog entries for every mount group', () => {
    for (const mount of MOUNTS) {
      expect(MOUNT_BAGS.some((bag) => bag.mountId === mount.id), mount.id).toBe(true)
      expect(getMountGearEntries(mount.id, 9999), mount.id).not.toHaveLength(0)
    }
  })

  it('generates a compatible mount bag for every owned mount with bag capacity', () => {
    setSeed('mount-bag-coverage')
    const bestiary = BestiaryEngine.generate(makeTestCharacter({ level: 9999, race: 'Human', role: 'Warrior' }))

    expect(bestiary.mountBags).toHaveLength(bestiary.mounts.length)
    for (const mount of bestiary.mounts) {
      expect(bestiary.mountBags).toContainEqual(expect.objectContaining({
        metadata: expect.objectContaining({ mountId: mount.metadata?.mountId }),
      }))
    }
    setSeed(null)
  })
})
