import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './echoes'
export * from './regionalReputations'
export * from './reputationProfiles'
export * from './worldPresence'

import { ECHOES } from './echoes'
import { REGIONAL_REPUTATIONS } from './regionalReputations'
import { REPUTATION_PROFILES } from './reputationProfiles'
import { WORLD_PRESENCES } from './worldPresence'

export const PUBLIC_NARRATIVES: readonly NarrativeDefinition[] = [
  ...REPUTATION_PROFILES,
  ...REGIONAL_REPUTATIONS,
  ...ECHOES,
  ...WORLD_PRESENCES,
] as const
