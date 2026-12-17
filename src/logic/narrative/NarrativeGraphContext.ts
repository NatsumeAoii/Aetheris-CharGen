import { normalizeTagFragment } from '../../data/legendaryIdentity/tags'
import type { Character, Item } from '../../types'

export interface NarrativeContext {
  level: number
  age: number
  race: string
  role: string
  region: string
  guild: string
  faction: string
  rank?: string
  gender?: 'Male' | 'Female'
  allTags: ReadonlySet<string>
}

const NONE_LABELS = new Set(['none', 'n_a', 'na', ''])

function addPrefixedTag(tags: Set<string>, prefix: string, raw: unknown): void {
  if (typeof raw !== 'string') return
  const fragment = normalizeTagFragment(raw)
  if (!fragment || NONE_LABELS.has(fragment)) return
  tags.add(`${prefix}${fragment}`)
}

interface TagBearerEntry {
  id?: string
  name?: string
  category?: string
  rarity?: string
  metadata?: Record<string, string | number | boolean | null | undefined>
}

function addEntryTags(tags: Set<string>, prefix: string, entry: TagBearerEntry | null | undefined): void {
  if (!entry || typeof entry !== 'object') return
  addPrefixedTag(tags, prefix, entry.id ?? entry.name)
  addPrefixedTag(tags, prefix, entry.category)
  addPrefixedTag(tags, prefix, entry.rarity)
  if (entry.metadata) {
    for (const key of ['school', 'category', 'type', 'source']) {
      addPrefixedTag(tags, prefix, entry.metadata[key])
    }
  }
}

function addEntriesTags(tags: Set<string>, prefix: string, entries: readonly TagBearerEntry[] | null | undefined): void {
  if (!Array.isArray(entries)) return
  for (const entry of entries) {
    addEntryTags(tags, prefix, entry)
  }
}

function collectInventoryItems(character: Character): Item[] {
  const items: Item[] = []
  const inventory = character.inventory
  if (!inventory || typeof inventory !== 'object') return items

  if (inventory.equipment && typeof inventory.equipment === 'object') {
    for (const item of Object.values(inventory.equipment)) {
      if (item) items.push(item)
    }
  }
  if (Array.isArray(inventory.backpack)) {
    for (const item of inventory.backpack) {
      if (item) items.push(item)
    }
  }
  return items
}

function addInventoryTags(tags: Set<string>, character: Character): void {
  for (const item of collectInventoryItems(character)) {
    addPrefixedTag(tags, 'inventory:type:', item.type)
    addPrefixedTag(tags, 'inventory:rarity:', item.rarity)
    if (Array.isArray(item.tags)) {
      for (const tag of item.tags) {
        addPrefixedTag(tags, 'inventory:tag:', tag)
      }
    }
  }

  const enchantments = character.inventoryContext?.enchantments
  if (Array.isArray(enchantments)) {
    for (const enchantment of enchantments) {
      addPrefixedTag(tags, 'inventory:enchantment:', enchantment?.id ?? enchantment?.name)
    }
  }
}

/**
 * Builds the tag context used by the narrative graph resolver.
 *
 * Missing or partial character sections are normal and never throw.
 * Tags are derived only from generated character data — never from UI
 * state, routes, or preferences.
 */
export function buildNarrativeContext(character: Character): NarrativeContext {
  const tags = new Set<string>()

  addPrefixedTag(tags, 'race:', character.race)
  addPrefixedTag(tags, 'role:', character.role)
  addPrefixedTag(tags, 'region:', character.region)
  addPrefixedTag(tags, 'guild:', character.guild)
  addPrefixedTag(tags, 'faction:', character.faction)
  addPrefixedTag(tags, 'rank:', character.rank)

  if (character.specialPowers && typeof character.specialPowers === 'object') {
    for (const power of Object.keys(character.specialPowers)) {
      addPrefixedTag(tags, 'power:', power)
    }
  }
  if (Array.isArray(character.skills)) {
    for (const skill of character.skills) {
      addPrefixedTag(tags, 'skill:', skill?.name)
    }
  }
  if (Array.isArray(character.titles)) {
    for (const title of character.titles) {
      addPrefixedTag(tags, 'title:', title?.name)
      addPrefixedTag(tags, 'rank:', title?.rank)
    }
  }

  const identity = character.identity
  if (identity && typeof identity === 'object') {
    addEntriesTags(tags, 'identity:bond:', identity.bonds)
    addEntriesTags(tags, 'identity:quirk:', identity.quirks)
    addEntriesTags(tags, 'identity:secret:', identity.secrets)
    addEntriesTags(tags, 'identity:psychology:', identity.psychologicalTraits)
    addEntriesTags(tags, 'identity:flavour:', identity.flavour)
  }

  const world = character.world
  if (world && typeof world === 'object') {
    addEntryTags(tags, 'world:deity:', world.deity)
    addEntriesTags(tags, 'world:language:', world.languages)
    addEntriesTags(tags, 'world:custom:', world.customs)
    addEntriesTags(tags, 'world:landmark:', world.landmarks)
    addEntryTags(tags, 'world:history:', world.history)
  }

  const magic = character.magic
  if (magic && typeof magic === 'object') {
    addEntriesTags(tags, 'magic:spell:', magic.spells)
    addEntriesTags(tags, 'magic:hazard:', magic.hazards)
  }

  const mechanics = character.mechanics
  if (mechanics && typeof mechanics === 'object') {
    addEntriesTags(tags, 'mechanics:feat:', mechanics.feats)
    addEntriesTags(tags, 'mechanics:achievement:', mechanics.achievements)
    addEntriesTags(tags, 'mechanics:affliction:', mechanics.afflictions)
    addEntriesTags(tags, 'mechanics:crime:', mechanics.crimes)
    addEntriesTags(tags, 'mechanics:martial_art:', mechanics.martialArts)
  }

  const bestiary = character.bestiary
  if (bestiary && typeof bestiary === 'object') {
    addEntryTags(tags, 'bestiary:mount:', bestiary.mount)
    addEntryTags(tags, 'bestiary:pet:', bestiary.pet)
    addEntryTags(tags, 'bestiary:summon:', bestiary.summon)
    addEntryTags(tags, 'bestiary:dread_beast:', bestiary.dreadBeast)
  }

  addInventoryTags(tags, character)

  return {
    level: typeof character.level === 'number' ? character.level : 1,
    age: typeof character.age === 'number' ? character.age : 0,
    race: character.race ?? '',
    role: character.role ?? '',
    region: character.region ?? '',
    guild: character.guild ?? '',
    faction: character.faction ?? '',
    rank: character.rank,
    gender: character.gender,
    allTags: tags,
  }
}
