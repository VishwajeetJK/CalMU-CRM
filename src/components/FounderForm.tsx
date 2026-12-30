import { useState, type FormEvent } from 'react'
import { emptyDraft } from '../lib/data'
import {
  CAMPUSES,
  OFFERS,
  PRIORITIES,
  SOURCES,
  STAGES,
  type Campus,
  type Founder,
  type Offer,
  type Priority,
  type Source,
  type Stage,
} from '../lib/types'

type Draft = ReturnType<typeof emptyDraft>

type FounderFormProps = {
  founder?: Founder | null
  onClose: () => void
  onSave: (draft: Draft) => void
}

function toDraft(founder?: Founder | null): Draft {
  if (!founder) return emptyDraft()
  return {
    name: founder.name,
    company: founder.company,
    role: founder.role,
    email: founder.email,
    phone: founder.phone,
    website: founder.website,
    city: founder.city,
    campuses: founder.campuses,
    offers: founder.offers,
    stage: founder.stage,
    source: founder.source,
    priority: founder.priority,
    lastContact: founder.lastContact,
    nextFollowUp: founder.nextFollowUp,
    notes: founder.notes,
    isSample: founder.isSample,
  }
}

export function FounderForm({ founder, onClose, onSave }: FounderFormProps) {
  const [draft, setDraft] = useState<Draft>(() => toDraft(founder))
  const [error, setError] = useState('')

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function toggleCampus(campus: Campus) {
    setDraft((current) => ({
      ...current,
      campuses: current.campuses.includes(campus)
        ? current.campuses.filter((item) => item !== campus)
        : [...current.campuses, campus],
    }))
  }

  function toggleOffer(offer: Offer) {
    setDraft((current) => ({
      ...current,
      offers: current.offers.includes(offer)
        ? current.offers.filter((item) => item !== offer)
        : [...current.offers, offer],
    }))
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!draft.name.trim() || !draft.company.trim()) {
      setError('Founder name and company are required.')
      return
    }
    onSave({
      ...draft,
      name: draft.name.trim(),
      company: draft.company.trim(),
    })
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal-card" onClick={(event) => event.stopPropagation()} onSubmit={handleSubmit}>
        <header>
          <p className="section-kicker">{founder ? 'Update record' : 'New founder'}</p>
          <h2>{founder ? founder.name : 'Add a founder'}</h2>
        </header>

        <div className="form-grid">
          <label>
            Founder name
            <input value={draft.name} onChange={(event) => update('name', event.target.value)} required />
          </label>
          <label>
            Company
            <input value={draft.company} onChange={(event) => update('company', event.target.value)} required />
          </label>
          <label>
            Role
            <input value={draft.role} onChange={(event) => update('role', event.target.value)} />
          </label>
          <label>
            Email
            <input type="email" value={draft.email} onChange={(event) => update('email', event.target.value)} />
          </label>
          <label>
            Phone
            <input value={draft.phone} onChange={(event) => update('phone', event.target.value)} />
          </label>
          <label>
            Website
            <input value={draft.website} onChange={(event) => update('website', event.target.value)} />
          </label>
          <label>
            City
            <input value={draft.city} onChange={(event) => update('city', event.target.value)} />
          </label>
          <label>
            Conversation stage
            <select value={draft.stage} onChange={(event) => update('stage', event.target.value as Stage)}>
              {STAGES.map((stage) => (
                <option key={stage}>{stage}</option>
              ))}
            </select>
          </label>
          <label>
            Source
            <select value={draft.source} onChange={(event) => update('source', event.target.value as Source)}>
              {SOURCES.map((source) => (
                <option key={source}>{source}</option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select
              value={draft.priority}
              onChange={(event) => update('priority', event.target.value as Priority)}
            >
              {PRIORITIES.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
          </label>
          <label>
            Last contact
            <input
              type="date"
              value={draft.lastContact}
              onChange={(event) => update('lastContact', event.target.value)}
            />
          </label>
          <label>
            Next follow-up
            <input
              type="date"
              value={draft.nextFollowUp}
              onChange={(event) => update('nextFollowUp', event.target.value)}
            />
          </label>
        </div>

        <fieldset>
          <legend>Campus interest</legend>
          <div className="chip-row">
            {CAMPUSES.map((campus) => (
              <button
                key={campus}
                type="button"
                className={draft.campuses.includes(campus) ? 'chip is-on' : 'chip'}
                onClick={() => toggleCampus(campus)}
              >
                {campus}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>What they can get</legend>
          <div className="chip-row">
            {OFFERS.map((offer) => (
              <button
                key={offer}
                type="button"
                className={draft.offers.includes(offer) ? 'chip is-on' : 'chip'}
                onClick={() => toggleOffer(offer)}
              >
                {offer}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="full-label">
          Notes
          <textarea
            rows={4}
            value={draft.notes}
            onChange={(event) => update('notes', event.target.value)}
            placeholder="Pitch angle, objections, next step..."
          />
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <footer>
          <button type="button" className="ghost-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="lime-btn">
            {founder ? 'Save founder' : 'Add to pipeline'}
          </button>
        </footer>
      </form>
    </div>
  )
}
