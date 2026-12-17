import { useMemo, useState } from 'react'
import type { Character } from '../../types'
import type { GeneratedNarrativeNode } from '../../types/legendaryIdentity'
import { CategoryDisclosure } from '../ui/CategoryDisclosure'
import { PanelSearch } from '../ui/PanelSearch'
import {
  buildLegendarySections,
  buildProvenanceMap,
  filterSections,
} from './legendaryIdentityPanelPools'

interface LegendaryIdentityPanelProps {
  character: Character
}

const RELATION_LABELS: Record<string, string> = {
  caused: 'Because of this inheritance',
  unlocked: 'This consequence follows',
  complicates: 'This complicates the tale',
  contradicts: 'This stands in tension',
  resonates_with: 'This resonates with it',
  reputes: 'So the world says',
  foreshadows: 'This may yet follow',
}

function SignificanceBadge({ significance }: { significance: GeneratedNarrativeNode['significance'] }) {
  if (significance === 'mundane' || significance === 'notable') return null
  return (
    <span className="rounded border border-gold-500/25 bg-gold-900/15 px-1.5 py-0.5 font-serif text-[9px] uppercase tracking-[0.14em] text-gold-300/90">
      {significance}
    </span>
  )
}

function NodeCard({
  node,
  provenance,
  relationByChildId,
}: {
  node: GeneratedNarrativeNode
  provenance: ReadonlyMap<string, GeneratedNarrativeNode>
  relationByChildId: ReadonlyMap<string, string>
}) {
  const [revealed, setRevealed] = useState(false)
  const isSecret = node.visibility === 'secret'
  const isDisputed = node.visibility === 'disputed'
  const parent = node.parentId ? provenance.get(node.parentId) : undefined
  const relation = relationByChildId.get(node.id)
  const parentLabel = parent ? (RELATION_LABELS[relation ?? 'unlocked'] ?? 'This consequence follows') : null

  return (
    <article className="rounded-md border border-gold-900/15 bg-obsidian-900/30 p-3.5">
      <header className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h4 className="font-serif text-sm font-bold text-parchment-100">{node.title}</h4>
        <SignificanceBadge significance={node.significance} />
        {isDisputed ? (
          <span className="rounded border border-red-500/30 bg-red-900/15 px-1.5 py-0.5 font-serif text-[9px] uppercase tracking-[0.14em] text-red-300/90">
            Disputed Record
          </span>
        ) : null}
      </header>

      {parent && parentLabel ? (
        <p className="mt-1 font-serif text-[11px] italic text-gold-500/70">
          {parentLabel}: {parent.title}
        </p>
      ) : null}

      {isSecret && !revealed ? (
        <div className="mt-2">
          <p className="font-serif text-[13px] italic leading-relaxed text-parchment-200/60 blur-sm select-none" aria-hidden="true">
            {node.summary}
          </p>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            aria-label={`Reveal secret: ${node.title}`}
            className="mt-2 rounded border border-gold-500/25 bg-gold-900/15 px-2.5 py-1 font-serif text-[10px] uppercase tracking-[0.16em] text-gold-300 transition-colors hover:border-gold-500/45 hover:text-gold-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            Reveal Secret
          </button>
        </div>
      ) : (
        <>
          <p className="mt-2 font-serif text-[13px] italic leading-relaxed text-parchment-200/80">
            {node.summary}
          </p>
          {node.details.length > 0 ? (
            <ul className="mt-2 space-y-1.5">
              {node.details.map((detail) => (
                <li key={detail.slice(0, 40)} className="flex items-start gap-2.5 font-serif text-[12px] leading-relaxed text-parchment-200/65">
                  <span className="mt-1 shrink-0 text-gold-500/45" aria-hidden="true">-</span>
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}
        </>
      )}

      {node.sourceTags.length > 0 || parent ? (
        <p className="mt-2.5 border-t border-gold-900/10 pt-2 font-serif text-[10px] tracking-wide text-text-muted">
          Connected to:{' '}
          {[
            ...(parent ? [parent.title] : []),
            ...node.sourceTags.map((tag) => tag.replace(/[_:]/g, ' ')),
          ].join(', ')}
        </p>
      ) : null}
    </article>
  )
}

export function LegendaryIdentityPanel({ character }: LegendaryIdentityPanelProps) {
  const [query, setQuery] = useState('')
  const identity = character.legendaryIdentity

  const sections = useMemo(() => buildLegendarySections(identity), [identity])
  const provenance = useMemo(() => buildProvenanceMap(identity), [identity])
  const relationByChildId = useMemo(
    () => new Map(identity.edges.map((edge) => [edge.to, edge.relation] as const)),
    [identity.edges],
  )
  const filtered = useMemo(() => filterSections(sections, query), [sections, query])

  const totalNodes = sections.reduce((sum, section) => sum + section.groups.reduce((s, g) => s + g.nodes.length, 0), 0)
  const shownNodes = filtered.reduce((sum, section) => sum + section.groups.reduce((s, g) => s + g.nodes.length, 0), 0)

  if (totalNodes === 0) {
    return (
      <p className="py-8 text-center text-sm italic text-text-muted">
        No legend has been inscribed for this character yet.
      </p>
    )
  }

  return (
    <div className="space-y-5" aria-label="Legendary identity">
      <PanelSearch
        id="legacy-search"
        label="Search the legend"
        title="Search the legend"
        placeholder="Search titles, summaries, and details..."
        value={query}
        onChange={setQuery}
        shownCount={shownNodes}
        totalCount={totalNodes}
        clearLabel="Clear legend search"
      />

      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm italic text-text-muted">No legend entries match this search.</p>
      ) : (
        filtered.map((section) => (
          <section key={section.id} aria-label={section.title} className="space-y-3">
            <h3 className="border-b border-gold-900/10 pb-2 font-serif text-xs uppercase tracking-[0.18em] text-gold-500/70">
              {section.title}
            </h3>
            <div className="space-y-3">
              {section.groups.map((legendaryGroup) => (
                <CategoryDisclosure
                  key={legendaryGroup.id}
                  title={legendaryGroup.title}
                  detail={`${legendaryGroup.nodes.length} ${legendaryGroup.nodes.length === 1 ? 'record' : 'records'}`}
                  defaultOpen={legendaryGroup.nodes.length <= 3}
                >
                  <div className="space-y-3">
                    {legendaryGroup.nodes.map((node) => (
                      <NodeCard key={node.id} node={node} provenance={provenance} relationByChildId={relationByChildId} />
                    ))}
                  </div>
                </CategoryDisclosure>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
