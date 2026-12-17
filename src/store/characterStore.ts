/**
 * Character Store - Zustand State Management
 * 
 * Wraps the existing generateCharacter function from lib/generator.ts
 * to provide centralized state management with URL-based seeding.
 * Character is regenerated fresh each session - no persistence.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { BackstoryEngine } from '../logic/BackstoryEngine'
import { setSeed } from '../lib/randomUtils'
import { craftInventoryRecipe, type InventoryCraftResult } from '../logic/inventory/inventoryCrafting'
import { useHistoryStore } from './historyStore'
import { usePreferencesStore } from './preferencesStore'
import { normalizeCharacterName, normalizeCharacterSeed, safeDecodeUriComponent } from '../lib/characterInput'
import {
    moveInventoryItem,
    type InventoryMoveRejectDetails,
    type InventoryMoveRejectReason,
    type InventoryMoveRequest,
    type InventoryMoveResult,
} from '../logic/inventory/InventoryMoveEngine'
import type { Character, GeneratedBestiary } from '../types'
import type { TabId } from '../components/Layout/TopTabs'
import { eventBus } from './eventBus'

type StoreInventoryMoveResult =
    | InventoryMoveResult
    | {
        status: 'rejected'
        character: null
        reason: InventoryMoveRejectReason | 'missing-character'
        details?: InventoryMoveRejectDetails
      }

interface CharacterState {
    // State
    character: Character | null
    activeTab: TabId
    isLoading: boolean
    currentSeed: string | null
    generationError: string | null
    generationCount: number
    /**
     * When set, the next generate() is a one-shot 'fresh' roll that may apply
     * generation preferences and pity count. Cleared after use.
     */
    freshGenerationCount: number | null

    // Actions
    generate: (seed: string, name?: string) => Promise<void>
    requestFreshRoll: () => void
    moveInventoryItem: (request: InventoryMoveRequest) => StoreInventoryMoveResult
    craftInventoryRecipe: (recipeId: string, roll?: number) => InventoryCraftResult | { status: 'rejected'; reason: 'missing-character' }
    setTab: (tab: TabId) => void
    updateBestiary: (updates: Partial<GeneratedBestiary>) => void
    updateName: (name: string) => void
    updateGender: (gender: Character['gender']) => void
    reset: () => void
}

/**
 * Random mysterious fallback names for anonymous characters
 */
const MYSTERIOUS_NAMES = [
    "Nameless Wanderer", "The Unknown", "Nobody Knows", "Forgotten Soul",
    "The Veiled One", "Wandering Shade", "The Faceless", "Lost Traveler",
    "The Silent One", "Fate's Orphan", "Whisper in the Wind", "Shadow Walker",
    "The Hollow", "Drifting Spirit", "Voiceless One", "The Unseen",
    "Phantom Drifter", "Dust and Echoes", "The Forgotten", "Twilight Stranger",
    "Unmarked Grave", "The Wandering Star", "Child of Ash", "The Lost Chord",
    "One Without Name", "The Shrouded", "Cipher of the Void", "The Blank Page",
    "Unwritten Fate", "The Masked", "Bearer of No Sigil", "The Unclaimed",
]

const USER_SAFE_GENERATION_ERROR = 'Character generation failed. Try another seed or reload the forge.'
const GENERATION_TIMEOUT_MS = 15_000
let generationRequestId = 0

function regenerateBackstory(character: Character, seed: string | null): Character {
    const backstorySeed = seed ? `${seed}:backstory:${character.name}:${character.gender ?? ''}` : null
    if (backstorySeed) setSeed(backstorySeed)
    try {
        return Object.freeze({ ...character, backstory: BackstoryEngine.generate(character) })
    } finally {
        if (backstorySeed) setSeed(null)
    }
}

function saveToHistory(character: Character, seed: string): void {
    const topStat = Object.entries(character.stats.base).reduce(
        (top, current) => current[1] > top[1] ? current : top,
        ['Unknown', 0] as [string, number],
    )[0].replace(/([A-Z])/g, ' $1').trim();
    const dps = character.stats.combat.dps ?? { min: 0, max: 0 };
    useHistoryStore.getState().addEntry({
        seed,
        name: character.name,
        race: character.race,
        role: character.role,
        level: character.level,
        region: character.region,
        topStat,
        dpsRange: `${dps.min}-${dps.max}`,
    });
}

function reportGenerationError(error: unknown): void {
    if (import.meta.env?.DEV && import.meta.env.MODE !== 'test') {
        console.error('[CharacterStore] Failed to generate character:', error)
    }
}

/**
 * Extract a display name from the seed if no explicit name provided.
 */
function extractNameFromSeed(seed: string): string {
    if (!seed || seed.trim().length === 0) {
        return MYSTERIOUS_NAMES[0]
    }

    const decoded = safeDecodeUriComponent(seed)

    if (decoded.includes('-')) {
        const firstPart = decoded.split('-')[0]
        if (firstPart.length >= 2 && isNaN(Number(firstPart))) {
            return firstPart
        }
    }

    // Deterministic selection based on seed hash
    const hash = decoded.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
    return MYSTERIOUS_NAMES[hash % MYSTERIOUS_NAMES.length]
}

export const useCharacterStore = create<CharacterState>()(devtools((set, get) => ({
    character: null,
    activeTab: 'overview',
    isLoading: false,
    currentSeed: null,
    generationError: null,
    generationCount: 0,
    freshGenerationCount: null,

    requestFreshRoll: () => set({ freshGenerationCount: get().generationCount + 1 }),

    generate: async (seed, name) => {
        const requestId = ++generationRequestId
        let settled = false
        const nextGenerationCount = get().generationCount + 1
        const normalizedSeed = normalizeCharacterSeed(seed)
        const finalName = normalizeCharacterName(name) || extractNameFromSeed(normalizedSeed)
        // Replay policy: URL/seed generation uses seed and name only, unless
        // the caller explicitly opts into a preference-driven 'fresh' roll
        // via freshGenerationCount.
        const rawGeneration = usePreferencesStore.getState().generation
        const generationPreferences = {
            preferredRace: typeof rawGeneration?.preferredRace === 'string' ? rawGeneration.preferredRace : null,
            preferredRole: typeof rawGeneration?.preferredRole === 'string' ? rawGeneration.preferredRole : null,
            autoSaveHistory: rawGeneration?.autoSaveHistory !== false,
            showGenerationMetrics: rawGeneration?.showGenerationMetrics === true,
        }

        set({ isLoading: true, generationError: null })

        // Timeout guard: if the dynamic import or generation hangs (e.g. CDN
        // failure, network stall), the loading spinner would spin forever.
        // After GENERATION_TIMEOUT_MS we surface a user-safe error.
        const timeoutId = setTimeout(() => {
            if (!settled && requestId === generationRequestId && useCharacterStore.getState().isLoading) {
                settled = true
                reportGenerationError(new Error(`Generation timed out after ${GENERATION_TIMEOUT_MS}ms`))
                set({
                    character: null,
                    currentSeed: null,
                    isLoading: false,
                    activeTab: 'overview',
                    generationError: USER_SAFE_GENERATION_ERROR,
                    freshGenerationCount: null,
                })
            }
        }, GENERATION_TIMEOUT_MS)

        try {
            const decodedSeed = safeDecodeUriComponent(normalizedSeed)
            const { generateCharacter } = await import('../lib/generator')

            if (settled || requestId !== generationRequestId) {
                clearTimeout(timeoutId)
                return
            }

            const freshCount = get().freshGenerationCount
            const isFreshRoll = freshCount !== null
            const newCharacter = generateCharacter({
                seed: decodedSeed,
                name: finalName,
                generationCount: isFreshRoll ? freshCount : nextGenerationCount,
                preferredRace: isFreshRoll ? generationPreferences.preferredRace : null,
                preferredRole: isFreshRoll ? generationPreferences.preferredRole : null,
                mode: isFreshRoll ? 'fresh' : 'replay',
            })

            if (settled || requestId !== generationRequestId) return
            settled = true
            clearTimeout(timeoutId)
            set({
                character: newCharacter,
                currentSeed: normalizedSeed,
                isLoading: false,
                activeTab: 'overview',
                generationError: null,
                generationCount: isFreshRoll ? freshCount : nextGenerationCount,
                freshGenerationCount: null,
            })
            if (normalizedSeed && generationPreferences.autoSaveHistory) {
                saveToHistory(newCharacter, normalizedSeed)
            }
        } catch (error) {
            clearTimeout(timeoutId)
            if (settled || requestId !== generationRequestId) {
                return
            }

            settled = true
            reportGenerationError(error)
            set({
                character: null,
                currentSeed: null,
                isLoading: false,
                activeTab: 'overview',
                generationError: USER_SAFE_GENERATION_ERROR,
            })
        }
    },

    moveInventoryItem: (request) => {
        const character = get().character
        if (!character) {
            return {
                status: 'rejected',
                character: null,
                reason: 'missing-character',
                details: undefined,
            }
        }

        // Resolve item name before the move for event reporting
        let sourceItemName: string | undefined
        const { source } = request
        if (source.type === 'equipment') {
            sourceItemName = character.inventory.equipment[source.slot]?.name
        } else {
            sourceItemName = character.inventory.backpack.find((i) => i.id === source.itemId)?.name
        }

        const result = moveInventoryItem(character, request)
        if (result.status === 'moved') {
            set({ character: Object.freeze(result.character) })
            eventBus.emit({
                type: 'inventory:itemMoved',
                itemName: sourceItemName ?? 'Unknown',
                from: request.source.type === 'equipment' ? request.source.slot : 'backpack',
                to: request.target.type === 'equipment' ? request.target.slot : 'backpack',
            })
        } else if (result.reason !== 'same-location') {
            eventBus.emit({
                type: 'inventory:moveFailed',
                reason: result.reason,
                itemName: sourceItemName,
            })
        }
        return result
    },

    craftInventoryRecipe: (recipeId, roll) => {
        const character = get().character
        if (!character) return { status: 'rejected', reason: 'missing-character' }

        const result = craftInventoryRecipe(character.inventory, character.inventoryContext.recipes, recipeId, roll)
        if (result.status === 'crafted') {
            set({ character: Object.freeze({ ...character, inventory: result.inventory }) })
        }
        return result
    },

    setTab: (tab) => set({ activeTab: tab }),

    updateBestiary: (updates) =>
        set((state) => ({
            character: state.character
                ? Object.freeze({
                    ...state.character,
                    bestiary: {
                        ...state.character.bestiary,
                        ...updates,
                    },
                })
                : null,
        })),

    // Shallow-copies the frozen Character. Nested arrays/objects (stats, inventory, etc.)
    // are shared references — do NOT mutate them on the new object.
    updateName: (name) =>
        set((state) => {
            const nextName = normalizeCharacterName(name)
            if (!state.character || !nextName || nextName === state.character.name) {
                return { character: state.character }
            }
            return {
                character: regenerateBackstory({ ...state.character, name: nextName }, state.currentSeed),
            }
        }),

    updateGender: (gender) =>
        set((state) => {
            if (!state.character || gender === state.character.gender) {
                return { character: state.character }
            }
            return { character: regenerateBackstory({ ...state.character, gender }, state.currentSeed) }
        }),

    reset: () => {
        generationRequestId += 1
        set({
            character: null,
            activeTab: 'overview',
            isLoading: false,
            currentSeed: null,
            generationError: null,
                generationCount: 0,
                freshGenerationCount: null,
            })
    },
}), { name: 'CharacterStore' }))
