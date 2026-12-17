import { beforeEach, describe, expect, it } from 'vitest'
import { useHistoryStore } from '../../src/store/historyStore'
import { usePreferencesStore } from '../../src/store/preferencesStore'
import { useCharacterStore } from '../../src/store/characterStore'

describe('generation preferences integration', () => {
  beforeEach(() => {
    useCharacterStore.getState().reset()
    useHistoryStore.setState({ entries: [], comparison: null })
    usePreferencesStore.setState({
      generation: { preferredRace: null, preferredRole: null, autoSaveHistory: true, showGenerationMetrics: false },
    })
  })

  it('applies valid preferred ancestry and role during generation', async () => {
    usePreferencesStore.getState().setGenerationPreference('preferredRace', 'Human')
    usePreferencesStore.getState().setGenerationPreference('preferredRole', 'Ranger')
    useCharacterStore.getState().requestFreshRoll()

    await useCharacterStore.getState().generate('preferred-build', 'Astra')

    expect(useCharacterStore.getState().character).toMatchObject({ race: 'Human', role: 'Ranger' })
  })

  it('replays shared seeds without applying generation preferences', async () => {
    usePreferencesStore.getState().setGenerationPreference('preferredRace', 'Human')
    usePreferencesStore.getState().setGenerationPreference('preferredRole', 'Ranger')

    await useCharacterStore.getState().generate('preferred-build', 'Astra')
    const replayed = useCharacterStore.getState().character

    expect(replayed).not.toMatchObject({ race: 'Human', role: 'Ranger' })
  })

  it('autosaves seeded generated characters only while enabled', async () => {
    await useCharacterStore.getState().generate('history-enabled', 'Astra')
    expect(useHistoryStore.getState().entries).toHaveLength(1)

    usePreferencesStore.getState().setGenerationPreference('autoSaveHistory', false)
    await useCharacterStore.getState().generate('history-disabled', 'Astra')
    expect(useHistoryStore.getState().entries).toHaveLength(1)
  })
})
