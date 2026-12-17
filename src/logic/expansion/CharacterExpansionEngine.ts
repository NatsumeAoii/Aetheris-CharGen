import type { Character, CharacterCore, CharacterExpansions } from '../../types'
import { BestiaryEngine } from '../BestiaryEngine'
import { IdentityEngine } from '../IdentityEngine'
import { InventoryExpansionEngine } from '../inventory/InventoryExpansionEngine'
import { LegendaryIdentityEngine, createEmptyLegendaryIdentity } from '../LegendaryIdentityEngine'
import { MagicEngine } from '../MagicEngine'
import { MechanicsEngine } from '../MechanicsEngine'
import { WorldEngine } from '../WorldEngine'
import { safeGenerateSection } from './ExpansionErrorHandler'

type ExpansionGenerators = {
  identity: (character: CharacterCore) => CharacterExpansions['identity']
  world: (character: CharacterCore) => CharacterExpansions['world']
  magic: (character: CharacterCore) => CharacterExpansions['magic']
  mechanics: (character: CharacterCore) => CharacterExpansions['mechanics']
  bestiary: (character: CharacterCore) => CharacterExpansions['bestiary']
  inventoryContext: (character: CharacterCore) => CharacterExpansions['inventoryContext']
  legendaryIdentity: (character: Character) => CharacterExpansions['legendaryIdentity']
}

const EXPANSION_FALLBACKS = {
  identity: () => ({ bonds: [], quirks: [], secrets: [], psychologicalTraits: [], flavour: [] }),
  world: () => ({ languages: [], deity: null, customs: [], landmarks: [], history: null }),
  magic: () => ({ spells: [], hazards: [] }),
  mechanics: () => ({ feats: [], achievements: [], afflictions: [], crimes: [], martialArts: [] }),
  bestiary: () => ({
    mounts: [],
    mountBags: [],
    pets: [],
    summons: [],
    dreadBeasts: [],
    mount: null,
    mountBag: null,
    pet: null,
    summon: null,
    dreadBeast: null,
    favoriteMount: null,
    favoritePet: null,
  }),
  inventoryContext: () => ({
    curios: [],
    cuisine: [],
    enchantments: [],
    instruments: [],
    merchandise: [],
    recipes: [],
  }),
  legendaryIdentity: createEmptyLegendaryIdentity,
} satisfies { [Key in keyof ExpansionGenerators]: () => ReturnType<ExpansionGenerators[Key]> }

export const DEFAULT_EXPANSION_GENERATORS: ExpansionGenerators = {
  identity: IdentityEngine.generate,
  world: WorldEngine.generate,
  magic: MagicEngine.generate,
  mechanics: MechanicsEngine.generate,
  bestiary: BestiaryEngine.generate,
  inventoryContext: InventoryExpansionEngine.generate,
  legendaryIdentity: LegendaryIdentityEngine.generate,
}

/**
 * Generates all optional character expansion sections with per-section fallbacks.
 *
 * Legendary Identity is staged last because its narrative graph reads the
 * generated identity/world/magic/mechanics/bestiary/inventory context.
 */
export function generateCharacterExpansions(
  character: CharacterCore,
  overrides: Partial<ExpansionGenerators> = {},
): CharacterExpansions {
  const generators = { ...DEFAULT_EXPANSION_GENERATORS, ...overrides }

  const identity = safeGenerateSection('identity', EXPANSION_FALLBACKS.identity, () => generators.identity(character))
  const world = safeGenerateSection('world', EXPANSION_FALLBACKS.world, () => generators.world(character))
  const magic = safeGenerateSection('magic', EXPANSION_FALLBACKS.magic, () => generators.magic(character))
  const mechanics = safeGenerateSection('mechanics', EXPANSION_FALLBACKS.mechanics, () => generators.mechanics(character))
  const bestiary = safeGenerateSection('bestiary', EXPANSION_FALLBACKS.bestiary, () => generators.bestiary(character))
  const inventoryContext = safeGenerateSection(
    'inventoryContext',
    EXPANSION_FALLBACKS.inventoryContext,
    () => generators.inventoryContext(character),
  )

  const expandedCharacter = {
    ...character,
    identity,
    world,
    magic,
    mechanics,
    bestiary,
    inventoryContext,
  } as Character

  const legendaryIdentity = safeGenerateSection(
    'legendaryIdentity',
    EXPANSION_FALLBACKS.legendaryIdentity,
    () => generators.legendaryIdentity(expandedCharacter),
  )

  return {
    identity,
    world,
    magic,
    mechanics,
    bestiary,
    inventoryContext,
    legendaryIdentity,
  }
}

export const CharacterExpansionEngine = {
  generate: generateCharacterExpansions,
}
