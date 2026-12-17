import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './characterSymbols'
export * from './contradictions'
export * from './doctrines'
export * from './firstScars'
export * from './namesAcrossCultures'
export * from './signaturePresence'

import { CHARACTER_SYMBOLS } from './characterSymbols'
import { HIDDEN_CONTRADICTIONS } from './contradictions'
import { PERSONAL_DOCTRINES } from './doctrines'
import { FIRST_SCARS } from './firstScars'
import { NAMES_ACROSS_CULTURES } from './namesAcrossCultures'
import { SIGNATURE_PRESENCES } from './signaturePresence'

export const IDENTITY_NARRATIVES: readonly NarrativeDefinition[] = [
  ...FIRST_SCARS,
  ...PERSONAL_DOCTRINES,
  ...HIDDEN_CONTRADICTIONS,
  ...NAMES_ACROSS_CULTURES,
  ...SIGNATURE_PRESENCES,
  ...CHARACTER_SYMBOLS,
] as const
