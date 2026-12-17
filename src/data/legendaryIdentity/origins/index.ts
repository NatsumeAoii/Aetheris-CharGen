import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './birthOmens'
export * from './originPaths'

import { BIRTH_OMENS } from './birthOmens'
import { ORIGIN_PATHS } from './originPaths'

export const ORIGIN_NARRATIVES: readonly NarrativeDefinition[] = [
  ...ORIGIN_PATHS,
  ...BIRTH_OMENS,
] as const
