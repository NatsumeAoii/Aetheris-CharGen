import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { valibotResolver } from '@hookform/resolvers/valibot'
import * as v from 'valibot'
import { FaDiceD20 } from 'react-icons/fa'
import { ForgeHero } from '../components/Landing/ForgeHero'
import { useHistoryStore, type CharacterSnapshot } from '../store/historyStore'
import { buildCharacterDestination } from './buildCharacterDestination'

export const Route = createFileRoute('/')({
  component: WelcomeScreen,
})

const CharacterFormSchema = v.object({
  name: v.optional(v.string()),
  seed: v.optional(v.string()),
})

type FormData = v.InferInput<typeof CharacterFormSchema>

const currentYear = new Date().getFullYear()

function RecentSouls({ entries }: { entries: CharacterSnapshot[] }) {
  const navigate = useNavigate()
  const toggleFavorite = useHistoryStore((state) => state.toggleFavorite)
  const clearHistory = useHistoryStore((state) => state.clearHistory)

  if (entries.length === 0) return null

  return (
    <section className="cathedral-panel mx-auto w-full max-w-lg rounded-md p-5 md:p-6" aria-labelledby="recent-souls-heading">
      <div className="flex items-end justify-between gap-3 border-b border-gold-500/10 pb-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.28em] text-gold-500/70">Persistent archive</p>
          <h2 id="recent-souls-heading" className="mt-1 font-serif text-2xl text-parchment-100">Recent Souls</h2>
        </div>
        <button
          type="button"
          onClick={clearHistory}
          title="Clear non-favorite characters"
          className="inline-flex min-h-10 items-center rounded-md border border-gold-900/25 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] text-text-muted transition-colors hover:border-red-500/35 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        >
          Clear
        </button>
      </div>

      <ul className="mt-3 space-y-2">
        {entries.slice(0, 6).map((entry) => (
          <li key={entry.seed} className="flex items-center gap-2 rounded-md border border-gold-900/15 bg-black/12 p-2.5">
            <button
              type="button"
              onClick={() => navigate(buildCharacterDestination({ name: entry.name, seed: entry.seed }))}
              title={`Reopen ${entry.name}`}
              className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <span className="block truncate font-serif text-sm text-parchment-100">{entry.name}</span>
              <span className="mt-0.5 block truncate text-[10px] uppercase tracking-[0.14em] text-text-muted">
                Level {entry.level} {entry.role} · {entry.race} · {entry.region}
              </span>
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(entry.seed)}
              aria-label={entry.isFavorite ? `Unfavorite ${entry.name}` : `Favorite ${entry.name}`}
              aria-pressed={entry.isFavorite}
              title={entry.isFavorite ? 'Remove favorite' : 'Keep in favorites'}
              className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md border px-2.5 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${entry.isFavorite ? 'border-gold-500/35 bg-gold-500/12 text-gold-200' : 'border-gold-900/20 text-text-muted hover:border-gold-500/30 hover:text-gold-200'}`}
            >
              {entry.isFavorite ? 'Saved' : 'Save'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function WelcomeScreen() {
  const navigate = useNavigate()
  const lastSubmitRef = useRef(0)
  const recentEntries = useHistoryStore((state) => state.entries)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: valibotResolver(CharacterFormSchema),
    defaultValues: { name: '', seed: '' },
  })

  const handleRandomName = () => {
    const names = ['Eldric', 'Kaelen', 'Lyra', 'Thorne', 'Isolde', 'Vael', 'Zephyr', 'Seraphina', 'Orion', 'Calista']
    setValue('name', names[Math.floor(Math.random() * names.length)])
  }

  const onSubmit = (data: FormData) => {
    // eslint-disable-next-line react-hooks/purity -- Date.now() is called in a submit handler, not during render.
    const now = Date.now()
    if (now - lastSubmitRef.current < 300) return
    lastSubmitRef.current = now

    navigate(buildCharacterDestination(data))
  }

  return (
    <div className="flex min-h-[82vh] w-full items-center justify-center px-4 py-6">
      <div className="relative w-full max-w-2xl space-y-5 animate-fade-in">
        <ForgeHero />

        <section className="cathedral-panel group mx-auto max-w-lg overflow-hidden rounded-md p-5 md:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/45 to-transparent"
          />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="flex items-center justify-between pl-1 text-xs uppercase tracking-[0.28em] text-text-secondary"
              >
                <span>Fate's Name</span>
                <span className="text-[10px] text-gold-600/60">Optional</span>
              </label>
              <div className="flex gap-2">
                <div className={`cathedral-field flex-1 rounded-md px-4 py-2.5 ${errors.name ? 'border-red-500/60' : ''}`}>
                  <input
                    {...register('name')}
                    id="name"
                    placeholder="Optional name"
                    maxLength={100}
                    title="Optional character name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className="w-full bg-transparent text-parchment-100 placeholder:text-text-placeholder focus:shadow-none focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleRandomName}
                  className="cathedral-button-secondary flex h-11 w-11 shrink-0 items-center justify-center rounded-md px-0 text-sm"
                  aria-label="Roll Random Name"
                  title="Roll a random name"
                >
                  <FaDiceD20 aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
              {errors.name ? (
                <p id="name-error" role="status" className="animate-fade-in pl-1 text-left text-xs text-red-300">
                  Warning: {errors.name.message}
                </p>
              ) : null}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="seed"
                className="flex items-center justify-between pl-1 text-xs uppercase tracking-[0.28em] text-text-secondary"
              >
                <span>World Seed</span>
                <span className="text-[10px] text-gold-600/60">Optional</span>
              </label>
              <div className={`cathedral-field rounded-md px-4 py-2.5 ${errors.seed ? 'border-red-500/60' : ''}`}>
                <input
                  {...register('seed')}
                  id="seed"
                  placeholder="Optional seed"
                  maxLength={512}
                  title="Optional seed for repeatable generation"
                  aria-invalid={errors.seed ? true : undefined}
                  aria-describedby={errors.seed ? 'seed-error' : undefined}
                  className="w-full bg-transparent font-mono text-sm text-parchment-100 placeholder:text-text-placeholder focus:shadow-none focus:outline-none"
                />
              </div>
              {errors.seed ? (
                <p id="seed-error" role="status" className="animate-fade-in pl-1 text-left text-xs text-red-300">
                  Warning: {errors.seed.message}
                </p>
              ) : null}
              <p className="pl-1 text-left text-[11px] uppercase tracking-[0.18em] text-gold-600/70">
                Same seed always generates the exact same character.
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              title="Generate character"
              className="cathedral-button-primary shadow-accent w-full rounded-md px-6 py-3 text-sm uppercase tracking-[0.30em] disabled:cursor-not-allowed disabled:opacity-55"
            >
              {isSubmitting ? <span className="animate-pulse">Forging Soul...</span> : 'Roll The Bones'}
            </button>
          </form>
        </section>

        <RecentSouls entries={recentEntries} />

        <div className="flex items-center justify-center gap-2.5 text-center font-mono text-[11px] uppercase tracking-[0.20em] text-text-muted">
          <span>Character Fantasy Generator</span>
          <span aria-hidden="true">.</span>
          <span aria-label="copyright">&copy;</span>
          <span aria-hidden="true">.</span>
          <span>{currentYear}</span>
        </div>
      </div>
    </div>
  )
}
