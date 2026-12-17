export const LEGENDARY_IDENTITY_CONFIG = {
  ENABLED: true,

  ROOT_CHANCE_BY_LEVEL: [
    { maxLevel: 10, chance: 0.28 },
    { maxLevel: 25, chance: 0.34 },
    { maxLevel: 50, chance: 0.42 },
    { maxLevel: 100, chance: 0.52 },
    { maxLevel: 249, chance: 0.61 },
    { maxLevel: 499, chance: 0.68 },
    { maxLevel: 999, chance: 0.75 },
    { maxLevel: Infinity, chance: 0.82 },
  ],

  LIMITS: {
    MAX_GRAPH_DEPTH: 4,
    MAX_NODES: 14,
    MAX_NODES_PER_PARENT: 3,
    MAX_ANCESTRAL_ROOTS: 2,
    MAX_RELICS: 2,
    MAX_ECHOES: 3,
    MAX_FATE_THREADS: 2,
    MAX_CONTRADICTIONS: 2,
    MAX_MYTHIC_NODES: 2,
  },

  DENSITY_COST: {
    mundane: 0,
    notable: 1,
    significant: 2,
    legendary: 3,
    mythic: 4,
  },

  SECOND_ANCESTRAL_ROOT: {
    CHANCE: 0.18,
    LEVEL_BOOST: 0.17,
    LEVEL_BOOST_MIN_LEVEL: 100,
  },

  DENSITY_BUDGET_BY_LEVEL: [
    { maxLevel: 10, budget: 4 },
    { maxLevel: 50, budget: 6 },
    { maxLevel: 100, budget: 8 },
    { maxLevel: 499, budget: 11 },
    { maxLevel: Infinity, budget: 14 },
  ],

  DOMAIN_CHANCES: {
    origin_path: 1,
    birth_omen: 0.38,
    ancestral_inheritance: 0.48,
    first_scar: 0.76,
    personal_doctrine: 1,
    hidden_contradiction: 0.34,
    name_across_cultures: 0.65,
    signature_presence: 0.84,
    character_symbol: 0.58,
    personal_relic: 0.42,
    reputation_profile: 0.72,
    regional_reputation: 0.58,
    echo: 0.56,
    world_presence: 0.44,
    price_of_power: 0.48,
    fate_thread: 0.64,
    unwritten_chapter: 0.30,
    deathless_record: 0.12,
  },
} as const
