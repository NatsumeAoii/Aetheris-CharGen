import type { NarrativeDefinition } from '../../../types/legendaryIdentity'

export * from './deathlessRecords'
export * from './fateThreads'
export * from './pricesOfPower'
export * from './unwrittenChapters'

import { DEATHLESS_RECORDS } from './deathlessRecords'
import { FATE_THREADS } from './fateThreads'
import { PRICES_OF_POWER } from './pricesOfPower'
import { UNWRITTEN_CHAPTERS } from './unwrittenChapters'

export const FUTURE_NARRATIVES: readonly NarrativeDefinition[] = [
  ...PRICES_OF_POWER,
  ...FATE_THREADS,
  ...UNWRITTEN_CHAPTERS,
  ...DEATHLESS_RECORDS,
] as const
