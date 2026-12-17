import type {
  NarrativeDefinition,
  NarrativeDomain,
  NarrativeRequirement,
  NarrativeSignificance,
  NarrativeVisibility,
} from '../../types/legendaryIdentity'
import type { NarrativeCombinationRule } from '../../data/legendaryIdentity/combinationRules'
import { isApprovedTag, isTagFormatValid } from '../../data/legendaryIdentity/tags'

const VALID_DOMAINS: ReadonlySet<string> = new Set<NarrativeDomain>([
  'origin_path',
  'birth_omen',
  'ancestral_inheritance',
  'first_scar',
  'personal_doctrine',
  'hidden_contradiction',
  'name_across_cultures',
  'signature_presence',
  'character_symbol',
  'personal_relic',
  'relic_resonance',
  'reputation_profile',
  'regional_reputation',
  'echo',
  'world_presence',
  'price_of_power',
  'fate_thread',
  'unwritten_chapter',
  'deathless_record',
])

const VALID_SIGNIFICANCES: ReadonlySet<string> = new Set<NarrativeSignificance>([
  'mundane',
  'notable',
  'significant',
  'legendary',
  'mythic',
])

const VALID_VISIBILITIES: ReadonlySet<string> = new Set<NarrativeVisibility>([
  'public',
  'private',
  'secret',
  'disputed',
])

const MAX_TITLE_LENGTH = 80
const MAX_SUMMARY_LENGTH = 240
const MAX_DETAIL_LENGTH = 240

function hasDuplicates(values: readonly string[]): boolean {
  return new Set(values).size !== values.length
}

function isValidChance(chance: number): boolean {
  return Number.isFinite(chance) && chance >= 0 && chance <= 1
}

function validateRequirement(
  requirement: NarrativeRequirement | undefined,
  label: string,
  errors: string[],
): void {
  if (!requirement) return

  for (const key of ['all', 'any', 'none'] as const) {
    const values = requirement[key]
    if (!values) continue
    if (hasDuplicates(values)) {
      errors.push(`${label}: requirement "${key}" contains duplicate entries.`)
    }
    for (const tag of values) {
      if (!isTagFormatValid(tag)) {
        errors.push(`${label}: requirement "${key}" contains malformed tag "${tag}".`)
      } else if (!isApprovedTag(tag)) {
        errors.push(`${label}: requirement "${key}" uses unapproved tag "${tag}".`)
      }
    }
  }

  for (const key of ['minLevel', 'maxLevel', 'minAge', 'maxAge'] as const) {
    const value = requirement[key]
    if (value === undefined) continue
    if (!Number.isFinite(value) || value < 0) {
      errors.push(`${label}: requirement "${key}" must be a finite non-negative number.`)
    }
  }

  if (
    typeof requirement.minLevel === 'number' &&
    typeof requirement.maxLevel === 'number' &&
    requirement.minLevel > requirement.maxLevel
  ) {
    errors.push(`${label}: requirement minLevel exceeds maxLevel.`)
  }
  if (
    typeof requirement.minAge === 'number' &&
    typeof requirement.maxAge === 'number' &&
    requirement.minAge > requirement.maxAge
  ) {
    errors.push(`${label}: requirement minAge exceeds maxAge.`)
  }
}

/** Validates a batch of narrative definitions and returns human-readable errors. */
export function validateNarrativeDefinitions(
  definitions: readonly NarrativeDefinition[],
  registry: ReadonlyMap<string, NarrativeDefinition>,
): string[] {
  const errors: string[] = []
  const seenIds = new Set<string>()
  const localIds = new Set(definitions.map((definition) => definition.id))

  for (const definition of definitions) {
    const label = `definition "${definition.id ?? '(missing id)'}"`

    if (!definition.id || typeof definition.id !== 'string') {
      errors.push('A definition is missing a non-empty id.')
    } else if (seenIds.has(definition.id)) {
      errors.push(`${label}: duplicate definition id.`)
    }
    seenIds.add(definition.id)

    if (!VALID_DOMAINS.has(definition.domain)) {
      errors.push(`${label}: invalid domain "${String(definition.domain)}".`)
    }
    if (!definition.title || definition.title.length > MAX_TITLE_LENGTH) {
      errors.push(`${label}: title is empty or exceeds ${MAX_TITLE_LENGTH} characters.`)
    }
    if (!definition.summary || definition.summary.length > MAX_SUMMARY_LENGTH) {
      errors.push(`${label}: summary is empty or exceeds ${MAX_SUMMARY_LENGTH} characters.`)
    }

    if (!Array.isArray(definition.details) || definition.details.length < 1 || definition.details.length > 5) {
      errors.push(`${label}: details must contain 1-5 lines.`)
    } else {
      for (const detail of definition.details) {
        if (!detail || detail.trim().length === 0) {
          errors.push(`${label}: details contain an empty line.`)
        } else if (detail.length > MAX_DETAIL_LENGTH) {
          errors.push(`${label}: a detail line exceeds ${MAX_DETAIL_LENGTH} characters.`)
        }
      }
    }

    if (!Number.isFinite(definition.weight) || definition.weight <= 0) {
      errors.push(`${label}: weight must be finite and greater than zero.`)
    }
    if (!VALID_SIGNIFICANCES.has(definition.significance)) {
      errors.push(`${label}: invalid significance "${String(definition.significance)}".`)
    }
    if (!VALID_VISIBILITIES.has(definition.visibility)) {
      errors.push(`${label}: invalid visibility "${String(definition.visibility)}".`)
    }

    if (!Array.isArray(definition.tags)) {
      errors.push(`${label}: tags must be an array.`)
    } else {
      if (hasDuplicates(definition.tags)) {
        errors.push(`${label}: duplicate tags within the definition.`)
      }
      for (const tag of definition.tags) {
        if (!isTagFormatValid(tag)) {
          errors.push(`${label}: malformed tag "${tag}".`)
        } else if (!isApprovedTag(tag)) {
          errors.push(`${label}: unapproved tag "${tag}".`)
        }
      }
    }

    validateRequirement(definition.requires, label, errors)

    if (definition.requires?.all && definition.excludes) {
      for (const tag of definition.requires.all) {
        if (definition.excludes.includes(tag)) {
          errors.push(`${label}: requires and excludes the same tag "${tag}".`)
        }
      }
    }
    if (definition.excludes) {
      if (hasDuplicates(definition.excludes)) {
        errors.push(`${label}: excludes contains duplicate entries.`)
      }
      for (const tag of definition.excludes) {
        if (!isTagFormatValid(tag)) {
          errors.push(`${label}: excludes contains malformed tag "${tag}".`)
        } else if (!isApprovedTag(tag)) {
          errors.push(`${label}: excludes uses unapproved tag "${tag}".`)
        }
      }
    }

    for (const [index, modifier] of (definition.modifiers ?? []).entries()) {
      const modifierLabel = `${label} modifier[${index}]`
      validateRequirement(modifier.when, modifierLabel, errors)
      if (modifier.add === undefined && modifier.multiply === undefined) {
        errors.push(`${modifierLabel}: must define add and/or multiply.`)
      }
      if (modifier.add !== undefined && !Number.isFinite(modifier.add)) {
        errors.push(`${modifierLabel}: add must be finite.`)
      }
      if (modifier.multiply !== undefined && (!Number.isFinite(modifier.multiply) || modifier.multiply < 0)) {
        errors.push(`${modifierLabel}: multiply must be finite and non-negative.`)
      }
    }

    for (const followUp of definition.followUps ?? []) {
      const followUpLabel = `${label} follow-up "${followUp.id}"`
      if (followUp.id === definition.id) {
        errors.push(`${followUpLabel}: self-follow-up is not allowed.`)
      }
      if (!isValidChance(followUp.chance)) {
        errors.push(`${followUpLabel}: chance must be finite from 0 through 1.`)
      }
      if (followUp.maxResults !== undefined && (!Number.isInteger(followUp.maxResults) || followUp.maxResults < 1)) {
        errors.push(`${followUpLabel}: maxResults must be a positive integer.`)
      }
      if (!registry.has(followUp.id) && !localIds.has(followUp.id)) {
        errors.push(`${followUpLabel}: referenced child id does not exist.`)
      }
      validateRequirement(followUp.requires, followUpLabel, errors)
    }
  }

  // Direct follow-up cycle detection (a -> b -> a).
  for (const definition of definitions) {
    for (const followUp of definition.followUps ?? []) {
      const child = definitions.find((candidate) => candidate.id === followUp.id)
        ?? registry.get(followUp.id)
      if (!child?.followUps) continue
      if (child.followUps.some((back) => back.id === definition.id)) {
        errors.push(`definition "${definition.id}": direct follow-up cycle with "${child.id}".`)
      }
    }
  }

  return errors
}

/** Validates combination rules against the definition registry. */
export function validateNarrativeCombinationRules(
  rules: readonly NarrativeCombinationRule[],
  registry: ReadonlyMap<string, NarrativeDefinition>,
): string[] {
  const errors: string[] = []
  const seenIds = new Set<string>()

  for (const rule of rules) {
    const label = `combination rule "${rule.id ?? '(missing id)'}"`

    if (!rule.id || typeof rule.id !== 'string') {
      errors.push('A combination rule is missing a non-empty id.')
    } else if (seenIds.has(rule.id)) {
      errors.push(`${label}: duplicate rule id.`)
    }
    seenIds.add(rule.id)

    if (!isValidChance(rule.chance)) {
      errors.push(`${label}: chance must be finite from 0 through 1.`)
    }
    if (!Number.isInteger(rule.maxResults) || rule.maxResults < 1) {
      errors.push(`${label}: maxResults must be a positive integer.`)
    }
    if (!Array.isArray(rule.candidates) || rule.candidates.length === 0) {
      errors.push(`${label}: candidates must be a non-empty array.`)
    } else {
      if (hasDuplicates(rule.candidates)) {
        errors.push(`${label}: candidates contain a repeated id.`)
      }
      for (const candidate of rule.candidates) {
        if (!registry.has(candidate)) {
          errors.push(`${label}: candidate "${candidate}" does not exist in the registry.`)
        }
      }
    }

    for (const [key, values] of [
      ['requiresAll', rule.requiresAll],
      ['requiresAny', rule.requiresAny],
      ['excludes', rule.excludes],
    ] as const) {
      if (!values) continue
      if (hasDuplicates(values)) {
        errors.push(`${label}: ${key} contains duplicate entries.`)
      }
      for (const tag of values) {
        if (!isTagFormatValid(tag)) {
          errors.push(`${label}: ${key} contains malformed tag "${tag}".`)
        } else if (!isApprovedTag(tag)) {
          errors.push(`${label}: ${key} uses unapproved tag "${tag}".`)
        }
      }
    }

    if (rule.requiresAll && rule.excludes) {
      for (const tag of rule.requiresAll) {
        if (rule.excludes.includes(tag)) {
          errors.push(`${label}: requires and excludes the same tag "${tag}".`)
        }
      }
    }
  }

  return errors
}
