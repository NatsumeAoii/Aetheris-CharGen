import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './personalRelics'
export * from './relicResonance'

import { PERSONAL_RELICS } from './personalRelics'
import { RELIC_RESONANCES } from './relicResonance'

export const RELIC_NARRATIVES: readonly NarrativeDefinition[] = [
  ...PERSONAL_RELICS,
  ...RELIC_RESONANCES,
] as const
