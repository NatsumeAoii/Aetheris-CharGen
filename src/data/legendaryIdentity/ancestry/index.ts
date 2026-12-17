import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './ancestralWeapons'
export * from './bloodOaths'
export * from './curseConsequences'
export * from './familyCursesBody'
export * from './familyCursesFortune'
export * from './familyCursesMemory'
export * from './familyCursesMind'
export * from './familyCursesName'
export * from './familyCursesSoul'
export * from './familyCursesTime'
export * from './familyCursesTransformation'
export * from './historicEnemies'
export * from './inheritedDebts'
export * from './lineages'
export * from './lostEstates'
export * from './sacredDuties'
export * from './unfinishedConflicts'

import { ANCESTRAL_WEAPONS } from './ancestralWeapons'
import { BLOOD_OATHS } from './bloodOaths'
import { CURSE_CONSEQUENCES } from './curseConsequences'
import { FAMILY_CURSES_BODY } from './familyCursesBody'
import { FAMILY_CURSES_FORTUNE } from './familyCursesFortune'
import { FAMILY_CURSES_MEMORY } from './familyCursesMemory'
import { FAMILY_CURSES_MIND } from './familyCursesMind'
import { FAMILY_CURSES_NAME } from './familyCursesName'
import { FAMILY_CURSES_SOUL } from './familyCursesSoul'
import { FAMILY_CURSES_TIME } from './familyCursesTime'
import { FAMILY_CURSES_TRANSFORMATION } from './familyCursesTransformation'
import { HISTORIC_ENEMIES } from './historicEnemies'
import { INHERITED_DEBTS } from './inheritedDebts'
import { LINEAGES } from './lineages'
import { LOST_ESTATES } from './lostEstates'
import { SACRED_DUTIES } from './sacredDuties'
import { UNFINISHED_CONFLICTS } from './unfinishedConflicts'

export const ANCESTRY_NARRATIVES: readonly NarrativeDefinition[] = [
  ...BLOOD_OATHS,
  ...FAMILY_CURSES_BODY,
  ...FAMILY_CURSES_MIND,
  ...FAMILY_CURSES_SOUL,
  ...FAMILY_CURSES_NAME,
  ...FAMILY_CURSES_MEMORY,
  ...FAMILY_CURSES_FORTUNE,
  ...FAMILY_CURSES_TIME,
  ...FAMILY_CURSES_TRANSFORMATION,
  ...LOST_ESTATES,
  ...ANCESTRAL_WEAPONS,
  ...SACRED_DUTIES,
  ...HISTORIC_ENEMIES,
  ...INHERITED_DEBTS,
  ...LINEAGES,
  ...UNFINISHED_CONFLICTS,
  ...CURSE_CONSEQUENCES,
] as const
