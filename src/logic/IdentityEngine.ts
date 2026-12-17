import { IDENTITY_CONFIG } from '../config'
import {
  BONDS,
  FLAVOUR_CATCHPHRASES,
  FLAVOUR_FAVOURITE_DRINKS,
  FLAVOUR_FAVOURITE_FOODS,
  FLAVOUR_HATES,
  FLAVOUR_HOBBIES,
  FLAVOUR_LOVES,
  PSYCHOLOGICAL_TRAITS,
  QUIRKS,
  SECRETS,
} from '../data/identity'
import { getRandomElement, getRandomElements } from '../lib/randomUtils'
import type { CharacterCore, GeneratedIdentity, GeneratedPoolEntry } from '../types'
import { entry, pickVariant, resolveChance, resolveCount, slugify } from './expansion/ExpansionUtils'
import { PoolEngine } from './PoolEngine'

function normalizeBond(bond: (typeof BONDS)[number]): GeneratedPoolEntry {
  return entry({
    id: bond.id,
    name: bond.name,
    category: bond.target,
    description: bond.variants[0]?.desc ?? bond.name,
    mechanicalEffect: bond.mechanicalEffect,
    variant: pickVariant(bond.variants),
    metadata: { weight: bond.weight },
  })
}

function normalizeQuirk(quirk: (typeof QUIRKS)[number]): GeneratedPoolEntry {
  return entry({
    id: quirk.id,
    name: quirk.name,
    category: quirk.type,
    description: quirk.description,
    mechanicalEffect: quirk.mechanicalEffect,
    variant: pickVariant(quirk.variants),
    metadata: { weight: quirk.weight },
  })
}

function normalizeSecret(secret: (typeof SECRETS)[number]): GeneratedPoolEntry {
  return entry({
    id: secret.id,
    name: secret.name,
    category: secret.category,
    tier: secret.severity,
    description: secret.description,
    mechanicalEffect: secret.mechanicalEffect,
    variant: pickVariant(secret.variants),
    metadata: { weight: secret.weight },
  })
}

function normalizePsychology(trait: (typeof PSYCHOLOGICAL_TRAITS)[number]): GeneratedPoolEntry {
  return entry({
    id: trait.id,
    name: trait.name,
    category: trait.category,
    type: trait.type,
    description: trait.description,
    mechanicalEffect: trait.mechanicalEffect,
    variant: pickVariant(trait.variants),
    metadata: { trigger: trait.trigger, weight: trait.weight },
  })
}

export const IdentityEngine = {
  generate(character: CharacterCore): GeneratedIdentity {
    const bonds = PoolEngine
      .pickManyWeighted(BONDS, resolveCount(IDENTITY_CONFIG.BONDS.COUNT_BY_LEVEL, character.level), (bond) => bond.weight)
      .map(normalizeBond)

    const quirks = PoolEngine
      .pickManyWeighted(QUIRKS, resolveCount(IDENTITY_CONFIG.QUIRKS.COUNT_BY_LEVEL, character.level), (quirk) => quirk.weight)
      .map(normalizeQuirk)

    const secretCount = PoolEngine.rollChance(resolveChance(IDENTITY_CONFIG.SECRETS.CHANCE_BY_LEVEL, character.level))
      ? resolveCount(IDENTITY_CONFIG.SECRETS.COUNT_BY_LEVEL, character.level)
      : 0
    const secrets = PoolEngine
      .pickManyWeighted(SECRETS, secretCount, (secret) => secret.weight)
      .map(normalizeSecret)

    const psychologicalCount = PoolEngine.rollChance(resolveChance(IDENTITY_CONFIG.PSYCHOLOGY.CHANCE_BY_LEVEL, character.level))
      ? resolveCount(IDENTITY_CONFIG.PSYCHOLOGY.COUNT_BY_LEVEL, character.level)
      : 0
    const psychologicalTraits = PoolEngine
      .pickManyWeighted(PSYCHOLOGICAL_TRAITS, psychologicalCount, (trait) => trait.weight)
      .map(normalizePsychology)

    const flavourEntry = (category: string, phrase: string, index: number, description: string): GeneratedPoolEntry =>
      entry({
        id: `flavour_${slugify(category)}_${index}`,
        name: phrase,
        category,
        description,
      })

    const flavour: GeneratedPoolEntry[] = [
      flavourEntry('Hobby', getRandomElement(FLAVOUR_HOBBIES) ?? 'Collecting quiet pastimes', 0, 'A pastime pursued with stubborn enthusiasm.'),
      ...getRandomElements(FLAVOUR_LOVES, 2).map((phrase, index) =>
        flavourEntry('Loves', phrase, index, 'Things that reliably improve a bad day.')),
      ...getRandomElements(FLAVOUR_HATES, 2).map((phrase, index) =>
        flavourEntry('Hates', phrase, index, 'Things that reliably ruin one.')),
      flavourEntry('Favourite food', getRandomElement(FLAVOUR_FAVOURITE_FOODS) ?? 'A hot supper by the fire', 0, 'The meal they would walk miles for.'),
      flavourEntry('Favourite drink', getRandomElement(FLAVOUR_FAVOURITE_DRINKS) ?? 'A hot drink by the fire', 0, 'Their preferred cup, ordered without thinking.'),
      flavourEntry('Catchphrase', getRandomElement(FLAVOUR_CATCHPHRASES) ?? '"Well now."', 0, 'A saying that escapes before thinking can object.'),
    ]

    return { bonds, quirks, secrets, psychologicalTraits, flavour }
  },
}
