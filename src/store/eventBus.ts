/**
 * Typed Event Bus — Cross-store communication without coupling.
 *
 * Stores emit events when significant state changes occur.
 * Other stores or UI components subscribe to react without
 * creating circular dependencies.
 */

export type CharacterEvent =
  | { type: 'character:generated'; seed: string; name: string; race: string; role: string; level: number }
  | { type: 'character:reset' }
  | { type: 'character:nameChanged'; oldName: string; newName: string }
  | { type: 'inventory:itemMoved'; itemName: string; from: string; to: string }
  | { type: 'inventory:moveFailed'; reason: string; itemName?: string }
  | { type: 'crafting:attempted'; recipe: string; success: boolean }
  | { type: 'history:favorited'; seed: string; name: string }
  | { type: 'history:unfavorited'; seed: string }
  | { type: 'export:completed'; format: 'image' | 'json' | 'clipboard' }
  | { type: 'tab:changed'; from: string; to: string }
  | { type: 'preferences:changed'; key: string; value: unknown }

type EventHandler<T extends CharacterEvent['type']> = (
  event: Extract<CharacterEvent, { type: T }>
) => void

// Internal storage uses (event: unknown) => void to avoid unsound casts
// between specific handler types. The public API remains fully typed.
type AnyHandler = (event: unknown) => void

type Unsubscribe = () => void

class EventBusImpl {
  private listeners = new Map<string, Set<AnyHandler>>()
  private history: CharacterEvent[] = []
  private maxHistory = 100

  /** Subscribe to a specific event type. Returns an unsubscribe function. */
  on<T extends CharacterEvent['type']>(type: T, handler: EventHandler<T>): Unsubscribe {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set())
    }
    const handlers = this.listeners.get(type)!
    const anyHandler = handler as AnyHandler
    handlers.add(anyHandler)

    return () => {
      handlers.delete(anyHandler)
      if (handlers.size === 0) this.listeners.delete(type)
    }
  }

  /** Subscribe to ALL events (useful for logging/debugging). */
  onAny(handler: (event: CharacterEvent) => void): Unsubscribe {
    return this.on('*' as CharacterEvent['type'], handler as EventHandler<CharacterEvent['type']>)
  }

  /** Emit an event to all subscribers of that type. */
  emit<T extends CharacterEvent['type']>(event: Extract<CharacterEvent, { type: T }>): void {
    this.history.push(event)
    if (this.history.length > this.maxHistory) {
      this.history.shift()
    }

    const handlers = this.listeners.get(event.type)
    if (handlers) {
      for (const handler of handlers) {
        try {
          handler(event)
        } catch (error) {
          if (import.meta.env?.DEV) {
            console.error(`[EventBus] Handler error for "${event.type}":`, error)
          }
        }
      }
    }

    // Notify wildcard listeners
    const wildcardHandlers = this.listeners.get('*')
    if (wildcardHandlers) {
      for (const handler of wildcardHandlers) {
        try {
          handler(event)
        } catch { /* swallow wildcard errors */ }
      }
    }
  }

  /** Get the last N events for debugging. */
  getHistory(count?: number): readonly CharacterEvent[] {
    return count ? this.history.slice(-count) : [...this.history]
  }

  /** Clear all listeners and history. Useful for testing. */
  reset(): void {
    this.listeners.clear()
    this.history = []
  }
}

/** Singleton event bus instance shared across all stores. */
export const eventBus = new EventBusImpl()
