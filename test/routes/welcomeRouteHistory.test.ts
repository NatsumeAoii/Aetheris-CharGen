import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('welcome route history QOL', () => {
  it('wires recent souls to persisted history actions and character navigation', () => {
    const routeFile = readFileSync(resolve(process.cwd(), 'src/routes/index.tsx'), 'utf8')

    expect(routeFile).toContain("useHistoryStore")
    expect(routeFile).toContain('RecentSouls')
    expect(routeFile).toContain('toggleFavorite')
    expect(routeFile).toContain('clearHistory')
    expect(routeFile).toContain('buildCharacterDestination({ name: entry.name, seed: entry.seed })')
  })
})
