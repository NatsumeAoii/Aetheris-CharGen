/**
 * Approved tag taxonomy for the Legendary Identity graph.
 *
 * Rules:
 * - Tags are lowercase, colon-separated, and stable.
 * - Prefixes establish meaning; dynamic prefixes (race:, role:, ...) are
 *   normalized at runtime with normalizeTagFragment, so only the *prefix*
 *   needs approval here.
 * - Authored data may only use dynamic-prefix tags or tags listed in
 *   APPROVED_STATIC_TAGS.
 */

export const NARRATIVE_DYNAMIC_TAG_PREFIXES = [
  'race:',
  'role:',
  'region:',
  'guild:',
  'faction:',
  'rank:',
  'power:',
  'title:',
  'identity:bond:',
  'identity:quirk:',
  'identity:secret:',
  'identity:psychology:',
  'world:deity:',
  'world:language:',
  'world:custom:',
  'world:landmark:',
  'world:history:',
  'magic:spell:',
  'magic:hazard:',
  'mechanics:feat:',
  'mechanics:achievement:',
  'mechanics:affliction:',
  'mechanics:crime:',
  'mechanics:martial_art:',
  'bestiary:mount:',
  'bestiary:pet:',
  'bestiary:summon:',
  'inventory:type:',
  'inventory:rarity:',
  'inventory:tag:',
  'inventory:enchantment:',
  'skill:',
  'origin:',
  'scar:',
  'doctrine:',
  'symbol:',
  'relic:',
  'resonance:',
  'trigger:',
  'consequence:',
  'enemy:',
  'lineage:',
  'presence:',
  'price:',
  'fate:',
  'chapter:',
  'record:',
  'omen:',
  'estate:',
  'debt:',
  'conflict:',
  'duty:',
  'oath:',
  'curse_severity:',
] as const

export const APPROVED_STATIC_TAGS = [
  'magic:school:necromancy',
  'inheritance:blood_oath',
  'inheritance:family_curse',
  'inheritance:lost_estate',
  'inheritance:ancestral_weapon',
  'inheritance:sacred_duty',
  'inheritance:historic_enemy',
  'inheritance:inherited_debt',
  'inheritance:royal_lineage',
  'inheritance:criminal_lineage',
  'inheritance:divine_lineage',
  'inheritance:forbidden_lineage',
  'inheritance:unfinished_conflict',
  'curse:body',
  'curse:mind',
  'curse:soul',
  'curse:name',
  'curse:memory',
  'curse:fortune',
  'curse:time',
  'curse:transformation',
  'lineage:disputed',
  'reputation:feared',
  'reputation:beloved',
  'reputation:mocked',
  'reputation:trusted',
  'reputation:watched',
  'reputation:disputed_scholarly',
  'reputation:disputed_temple',
  'reputation:disputed_local',
  'presence:uneasy',
  'presence:inspiring',
  'presence:unnoticed',
  'power:divine',
  'power:forbidden',
] as const

const APPROVED_STATIC_TAG_SET: ReadonlySet<string> = new Set(APPROVED_STATIC_TAGS)

/** Canonicalizes a free-form string into a safe lowercase tag fragment. */
export function normalizeTagFragment(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

const TAG_FORMAT_PATTERN = /^[a-z][a-z0-9_]*(:[a-z0-9]+(_[a-z0-9]+)*)+$/

/** True when the tag has a valid lowercase namespaced shape. */
export function isTagFormatValid(tag: string): boolean {
  return TAG_FORMAT_PATTERN.test(tag)
}

/** True when the tag is an approved static tag or uses an approved dynamic prefix. */
export function isApprovedTag(tag: string): boolean {
  if (APPROVED_STATIC_TAG_SET.has(tag)) return true
  return NARRATIVE_DYNAMIC_TAG_PREFIXES.some((prefix) => tag.startsWith(prefix))
}
