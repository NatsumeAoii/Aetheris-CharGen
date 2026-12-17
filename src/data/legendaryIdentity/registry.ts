import type { NarrativeDefinition } from '../../types/legendaryIdentity'
import { ANCESTRY_NARRATIVES } from './ancestry'
import { FUTURE_NARRATIVES } from './future'
import { IDENTITY_NARRATIVES } from './identity'
import { ORIGIN_NARRATIVES } from './origins'
import { PUBLIC_NARRATIVES } from './public'
import { RELIC_NARRATIVES } from './relics'

/** Every authored Legendary Identity definition, in stable domain order. */
export const ALL_NARRATIVE_DEFINITIONS: readonly NarrativeDefinition[] = [
  ...ORIGIN_NARRATIVES,
  ...ANCESTRY_NARRATIVES,
  ...IDENTITY_NARRATIVES,
  ...RELIC_NARRATIVES,
  ...PUBLIC_NARRATIVES,
  ...FUTURE_NARRATIVES,
] as const

/** Global lookup of definition by ID. Later duplicates overwrite earlier ones. */
export const NARRATIVE_REGISTRY: ReadonlyMap<string, NarrativeDefinition> = new Map(
  ALL_NARRATIVE_DEFINITIONS.map((definition) => [definition.id, definition]),
)
