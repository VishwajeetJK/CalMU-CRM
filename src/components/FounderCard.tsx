import { useState } from 'react'
import { STAGES, type Founder, type Stage } from '../lib/types'
import { formatDate, isFollowUpDue, safeUrl } from '../lib/storage'

type FounderCardProps = {
  founder: Founder
  onOpen: (id: string) => void
  onStageChange: (id: string, stage: Stage) => void
}

export function FounderCard({ founder, onOpen, onStageChange }: FounderCardProps) {
  const [expanded, setExpanded] = useState(false)
  const due = isFollowUpDue(founder)
  const profile = founder.profile
  const cofounders = profile?.team.filter((member) => member.name !== founder.name) ?? []
  const title = profile ? founder.company : founder.name
  const subtitle = profile
    ? [founder.name, ...cofounders.map((member) => member.name)].join(', ')
    : `${founder.company}${founder.role ? ` · ${founder.role}` : ''}`
  const bodyId = `card-body-${founder.id}`

  return (
    <article
      className={`founder-card${due ? ' is-due' : ''}${expanded ? ' is-open' : ''}`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', founder.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
    >
      <button
        type="button"
        className="card-toggle"
        aria-expanded={expanded}
        aria-controls={expanded ? bodyId : undefined}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className="card-summary">
          <strong>{title}</strong>
          <span className="card-company card-founder">{subtitle}</span>
        </span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5" />
        </svg>
      </button>
      {expanded ? (
        <div id={bodyId} className="card-body">
          <div className="card-main" onClick={() => onOpen(founder.id)}>
            <div className="card-top">
              <span className={`priority-pill priority-${founder.priority.toLowerCase()}`}>
                {founder.priority}
              </span>
              {due ? <span className="due-pill">Follow-up due</span> : null}
              {profile ? <span className="sample-pill">{founder.source}</span> : null}
            </div>
            {profile ? <p className="card-meta">{profile.description}</p> : null}
            <p className="card-meta">
              {`${founder.city || 'Location TBD'}${founder.campuses.length ? ` · ${founder.campuses.join(', ')}` : ''}`}
            </p>
            {founder.nextFollowUp || !profile ? (
              <p className="card-follow">Next follow-up {formatDate(founder.nextFollowUp)}</p>
            ) : null}
          </div>
          {profile && founder.website ? (
            <a className="card-link" href={safeUrl(founder.website)} target="_blank" rel="noreferrer">
              {founder.website.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')}
            </a>
          ) : null}
          <button type="button" className="card-open" onClick={() => onOpen(founder.id)}>
            View details
          </button>
          <label className="card-stage">
            Stage
            <select
              value={founder.stage}
              onChange={(event) => onStageChange(founder.id, event.target.value as Stage)}
            >
              {STAGES.map((stage) => (
                <option key={stage}>{stage}</option>
              ))}
            </select>
          </label>
        </div>
      ) : null}
    </article>
  )
}
