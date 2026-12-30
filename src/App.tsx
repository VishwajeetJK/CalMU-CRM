import { useEffect, useMemo, useState } from 'react'
import { Board } from './components/Board'
import { Directory } from './components/Directory'
import { FounderDrawer } from './components/FounderDrawer'
import { FounderForm } from './components/FounderForm'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PipelineHero } from './components/PipelineHero'
import { PitchPanel } from './components/PitchPanel'
import { emptyDraft } from './lib/data'
import { createId, downloadCsv, saveFounders, todayISO } from './lib/storage'
import { loadPipeline } from './lib/manualImport'
import type { ActivityType, Founder, Stage, ViewMode } from './lib/types'

type Draft = ReturnType<typeof emptyDraft>

export default function App() {
  const [founders, setFounders] = useState<Founder[]>(() => loadPipeline())
  const [query, setQuery] = useState('')
  const [view, setView] = useState<ViewMode>('pipeline')
  const [stageFilter, setStageFilter] = useState<Stage | 'All'>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Founder | null>(null)
  const [pitchOpen, setPitchOpen] = useState(false)

  useEffect(() => {
    saveFounders(founders)
  }, [founders])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return founders.filter((founder) => {
      const matchesStage = stageFilter === 'All' || founder.stage === stageFilter
      const haystack = [
        founder.name,
        founder.company,
        founder.email,
        founder.city,
        founder.notes,
        founder.stage,
        founder.campuses.join(' '),
        founder.website,
        founder.source,
        founder.profile?.description,
        founder.profile?.categories,
        founder.profile?.markets,
        founder.profile?.team.map((member) => `${member.name} ${member.bio}`).join(' '),
      ]
        .join(' ')
        .toLowerCase()
      return matchesStage && (!needle || haystack.includes(needle))
    })
  }, [founders, query, stageFilter])

  const selected = founders.find((founder) => founder.id === selectedId) ?? null

  function upsertFounder(draft: Draft) {
    const now = new Date().toISOString()
    if (editing) {
      setFounders((current) =>
        current.map((founder) => {
          if (founder.id !== editing.id) return founder
          const stageChanged = founder.stage !== draft.stage
          return {
            ...founder,
            ...draft,
            isSample: founder.isSample,
            updatedAt: now,
            activities: stageChanged
              ? [
                  {
                    id: createId('act'),
                    date: now,
                    type: 'Stage change',
                    text: `Moved from ${founder.stage} to ${draft.stage}.`,
                  },
                  ...founder.activities,
                ]
              : founder.activities,
          }
        }),
      )
    } else {
      const founder: Founder = {
        ...draft,
        id: createId('founder'),
        isSample: false,
        createdAt: now,
        updatedAt: now,
        activities: [
          {
            id: createId('act'),
            date: now,
            type: 'Note',
            text: `Added to pipeline at ${draft.stage}.`,
          },
        ],
      }
      setFounders((current) => [founder, ...current])
      setSelectedId(founder.id)
    }
    setFormOpen(false)
    setEditing(null)
  }

  function changeStage(id: string, stage: Stage) {
    setFounders((current) =>
      current.map((founder) => {
        if (founder.id !== id || founder.stage === stage) return founder
        const now = new Date().toISOString()
        return {
          ...founder,
          stage,
          lastContact: todayISO(),
          updatedAt: now,
          activities: [
            {
              id: createId('act'),
              date: now,
              type: 'Stage change',
              text: `Moved from ${founder.stage} to ${stage}.`,
            },
            ...founder.activities,
          ],
        }
      }),
    )
  }

  function addActivity(id: string, type: ActivityType, text: string) {
    setFounders((current) =>
      current.map((founder) => {
        if (founder.id !== id) return founder
        const now = new Date().toISOString()
        return {
          ...founder,
          lastContact: todayISO(),
          updatedAt: now,
          activities: [{ id: createId('act'), date: now, type, text }, ...founder.activities],
        }
      }),
    )
  }

  function removeFounder(id: string) {
    const founder = founders.find((item) => item.id === id)
    if (!founder) return
    if (!window.confirm(`Remove ${founder.name} from the pipeline?`)) return
    setFounders((current) => current.filter((item) => item.id !== id))
    setSelectedId(null)
  }

  return (
    <>
    <div className="app-shell">
      <Header
        onAdd={() => {
          setEditing(null)
          setFormOpen(true)
        }}
        onExport={() => downloadCsv(founders)}
        onOpenPitch={() => setPitchOpen(true)}
      />

      <main>
        <PipelineHero
          founders={founders}
          activeStage={stageFilter}
          onStageSelect={setStageFilter}
        />


        <section className="toolbar">
          <div>
            <p className="section-kicker">Founder conversations</p>
            <h2>Pipeline</h2>
          </div>
          <div className="toolbar-controls">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search founders, companies, sectors"
            />
            <div className="view-toggle">
              <button
                type="button"
                className={view === 'pipeline' ? 'is-on' : ''}
                onClick={() => setView('pipeline')}
              >
                Board
              </button>
              <button
                type="button"
                className={view === 'directory' ? 'is-on' : ''}
                onClick={() => setView('directory')}
              >
                Directory
              </button>
            </div>
          </div>
        </section>

        {founders.length === 0 ? (
          <section className="empty-state">
            <p className="section-kicker">Start outreach</p>
            <h2>No founders in the pipeline yet.</h2>
            <p>Add the first founder at Reach Out.</p>
            <div className="empty-actions">
              <button
                type="button"
                className="lime-btn"
                onClick={() => {
                  setEditing(null)
                  setFormOpen(true)
                }}
              >
                Add founder
              </button>
            </div>
          </section>
        ) : view === 'pipeline' ? (
          <Board founders={visible} onOpen={setSelectedId} onStageChange={changeStage} />
        ) : (
          <Directory founders={visible} onOpen={setSelectedId} />
        )}
      </main>
    </div>

      <Footer />

      {selected ? (
        <FounderDrawer
          founder={selected}
          onClose={() => setSelectedId(null)}
          onEdit={() => {
            setEditing(selected)
            setFormOpen(true)
          }}
          onDelete={() => removeFounder(selected.id)}
          onStageChange={(stage) => changeStage(selected.id, stage)}
          onAddActivity={(type, text) => addActivity(selected.id, type, text)}
        />
      ) : null}

      {formOpen ? (
        <FounderForm
          founder={editing}
          onClose={() => {
            setFormOpen(false)
            setEditing(null)
          }}
          onSave={upsertFounder}
        />
      ) : null}

      {pitchOpen ? <PitchPanel onClose={() => setPitchOpen(false)} /> : null}
    </>
  )
}
