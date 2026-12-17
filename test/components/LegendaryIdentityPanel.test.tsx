import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LegendaryIdentityPanel } from '../../src/components/panels/LegendaryIdentityPanel'
import { createEmptyLegendaryIdentity } from '../../src/logic/LegendaryIdentityEngine'
import { makeTestCharacter } from '../makeTestCharacter'
import type { GeneratedLegendaryIdentity, GeneratedNarrativeNode } from '../../src/types'

function makeNode(overrides: Partial<GeneratedNarrativeNode> & { id: string }): GeneratedNarrativeNode {
  return {
    domain: 'ancestral_inheritance',
    title: `Node ${overrides.id}`,
    summary: `Summary of ${overrides.id}.`,
    details: [`Detail of ${overrides.id}.`],
    significance: 'notable',
    visibility: 'public',
    tags: ['inheritance:family_curse'],
    sourceTags: [],
    rationale: ['Selected for testing.'],
    ...overrides,
  }
}

function makeIdentity(overrides: Partial<GeneratedLegendaryIdentity>): GeneratedLegendaryIdentity {
  const empty = createEmptyLegendaryIdentity()
  const merged = { ...empty, ...overrides }
  merged.nodes = merged.nodes.length > 0
    ? merged.nodes
    : [
        ...merged.origins,
        ...merged.ancestry,
        ...merged.scars,
        ...merged.contradictions,
        ...merged.names,
        ...merged.relics,
        ...merged.reputations,
        ...merged.echoes,
        ...merged.worldPresence,
        ...merged.prices,
        ...merged.fateThreads,
        ...(merged.doctrine ? [merged.doctrine] : []),
        ...(merged.presence ? [merged.presence] : []),
        ...(merged.symbol ? [merged.symbol] : []),
        ...(merged.unwrittenChapter ? [merged.unwrittenChapter] : []),
        ...(merged.deathlessRecord ? [merged.deathlessRecord] : []),
      ]
  return merged
}

describe('LegendaryIdentityPanel', () => {
  it('renders section labels for populated groups', () => {
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({
        ancestry: [makeNode({ id: 'root_curse' })],
        doctrine: makeNode({ id: 'doc', domain: 'personal_doctrine', tags: ['doctrine:witness'] }),
      }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.getByText('Blood & Inheritance')).toBeInTheDocument()
    expect(screen.getByText('The Person Within')).toBeInTheDocument()
    expect(screen.getByText('Node root_curse')).toBeInTheDocument()
  })

  it('hides empty groups and sections entirely', () => {
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({
        doctrine: makeNode({ id: 'only_doctrine', domain: 'personal_doctrine', tags: ['doctrine:witness'] }),
      }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.queryByText('Blood & Inheritance')).not.toBeInTheDocument()
    expect(screen.queryByText('Threads Beyond Record')).not.toBeInTheDocument()
    expect(screen.getByText('The Person Within')).toBeInTheDocument()
  })

  it('renders parent/child relationships inline', () => {
    const parent = makeNode({ id: 'parent_curse', title: 'The Blood That Remembers' })
    const child = makeNode({
      id: 'child_dreams',
      title: 'Inherited Dreams',
      parentId: 'parent_curse',
    })
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({
        ancestry: [parent, child],
        edges: [{ from: 'parent_curse', to: 'child_dreams', relation: 'caused' }],
      }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.getByText(/Because of this inheritance/)).toBeInTheDocument()
    expect(screen.getAllByText(/Connected to:/).length).toBeGreaterThan(0)
  })

  it('renders secret entries behind an accessible reveal control', async () => {
    const secretNode = makeNode({
      id: 'secret_one',
      title: 'A Hidden Debt',
      visibility: 'secret',
      summary: 'This summary should start blurred.',
    })
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({ ancestry: [secretNode] }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    const revealButton = screen.getByRole('button', { name: 'Reveal secret: A Hidden Debt' })
    expect(revealButton).toBeInTheDocument()

    await userEvent.click(revealButton)
    expect(screen.getByText('This summary should start blurred.')).toBeInTheDocument()
  })

  it('marks disputed entries with a Disputed Record badge', () => {
    const disputedNode = makeNode({ id: 'disputed_one', visibility: 'disputed' })
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({ ancestry: [disputedNode] }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.getByText('Disputed Record')).toBeInTheDocument()
  })

  it('never crashes with the empty fallback', () => {
    const character = makeTestCharacter({ legendaryIdentity: createEmptyLegendaryIdentity() })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.getByText(/No legend has been inscribed/)).toBeInTheDocument()
  })

  it('does not show raw chance percentages in the UI', () => {
    const character = makeTestCharacter({
      legendaryIdentity: makeIdentity({
        ancestry: [makeNode({ id: 'chance_node', probability: 0.64 })],
      }),
    })

    render(React.createElement(LegendaryIdentityPanel, { character }))

    expect(screen.queryByText(/64%/)).not.toBeInTheDocument()
    expect(screen.queryByText(/0\.64/)).not.toBeInTheDocument()
  })
})
