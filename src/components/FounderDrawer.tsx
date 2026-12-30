import { useState, type FormEvent } from 'react'
import { OFFER_BLURBS, STAGE_META } from '../lib/data'
import { formatActivityDate, formatDate, isFollowUpDue, safeUrl } from '../lib/storage'
import { ACTIVITY_TYPES, STAGES, type ActivityType, type Founder, type Stage } from '../lib/types'

type FounderDrawerProps = {
  founder: Founder
  onClose: () => void
  onEdit: () => void
  onDelete: () => void
  onStageChange: (stage: Stage) => void
  onAddActivity: (type: ActivityType, text: string) => void
}

export function FounderDrawer({
  founder,
  onClose,
  onEdit,
  onDelete,
  onStageChange,
  onAddActivity,
}: FounderDrawerProps) {
  const [activityType, setActivityType] = useState<ActivityType>('Note')
  const [activityText, setActivityText] = useState('')

  function submitActivity(event: FormEvent) {
    event.preventDefault()
    if (!activityText.trim()) return
    onAddActivity(activityType, activityText.trim())
    setActivityText('')
  }

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(event) => event.stopPropagation()}>
        <header className="drawer-hero">
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close">
            ×
          </button>
          <p className="kicker">
            <span /> {STAGE_META[founder.stage].step} · {founder.stage}
          </p>
          <h2>{founder.name}</h2>
          <p>
            {founder.company}
            {founder.role ? ` · ${founder.role}` : ''}
          </p>
        </header>

        <div className="drawer-body">
          <div className="drawer-actions">
            <button type="button" className="lime-btn" onClick={onEdit}>
              Edit record
            </button>
            <button type="button" className="ghost-btn danger" onClick={onDelete}>
              Remove
            </button>
          </div>

          <label className="full-label">
            Conversation stage
            <select value={founder.stage} onChange={(event) => onStageChange(event.target.value as Stage)}>
              {STAGES.map((stage) => (
                <option key={stage}>{stage}</option>
              ))}
            </select>
          </label>

          {isFollowUpDue(founder) ? <p className="due-banner">Follow-up is due.</p> : null}

          <dl className="detail-grid">
            <div>
              <dt>Email</dt>
              <dd>{founder.email || '—'}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{founder.phone || '—'}</dd>
            </div>
            <div>
              <dt>City</dt>
              <dd>{founder.city || '—'}</dd>
            </div>
            <div>
              <dt>Source</dt>
              <dd>{founder.source}</dd>
            </div>
            <div>
              <dt>Last contact</dt>
              <dd>{formatDate(founder.lastContact)}</dd>
            </div>
            <div>
              <dt>Next follow-up</dt>
              <dd>{formatDate(founder.nextFollowUp)}</dd>
            </div>
            <div>
              <dt>Priority</dt>
              <dd>{founder.priority}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                {founder.website ? (
                  <a href={safeUrl(founder.website)} target="_blank" rel="noreferrer">
                    {founder.website}
                  </a>
                ) : (
                  '—'
                )}
              </dd>
            </div>
          </dl>

          {founder.profile ? (
            <>
              <section>
                <p className="section-kicker">Company</p>
                <p className="profile-desc">{founder.profile.description}</p>
                <p className="card-meta">
                  {[
                    founder.profile.categories,
                    founder.profile.teamSize ? `Team of ${founder.profile.teamSize}` : '',
                    founder.profile.markets ? `Markets: ${founder.profile.markets}` : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                {founder.profile.ycUrl ? (
                  <a className="card-link" href={founder.profile.ycUrl} target="_blank" rel="noreferrer">
                    View on Y Combinator
                  </a>
                ) : null}
              </section>
              <section>
                <p className="section-kicker">
                  {founder.profile.categories.startsWith('Investor') ? 'Team' : 'Founders'}
                </p>
                {founder.profile.team.length ? (
                  <ul className="offer-list">
                    {founder.profile.team.map((member, index) => (
                      <li key={`${member.name}-${index}`}>
                        <strong>{member.name}</strong> · {member.role}
                        {member.bio ? <span className="founder-bio">{member.bio}</span> : null}
                        <div className="founder-links">
                          {member.linkedin ? (
                            <a href={safeUrl(member.linkedin)} target="_blank" rel="noreferrer">
                              LinkedIn
                            </a>
                          ) : null}
                          {member.twitter ? (
                            <a href={safeUrl(member.twitter)} target="_blank" rel="noreferrer">
                              X
                            </a>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">No founders listed on the public YC profile.</p>
                )}
              </section>
            </>
          ) : null}

          <section>
            <p className="section-kicker">Campus interest</p>
            <div className="chip-row">
              {founder.campuses.length ? (
                founder.campuses.map((campus) => (
                  <span key={campus} className="chip is-on">
                    {campus}
                  </span>
                ))
              ) : (
                <span className="muted">None tagged</span>
              )}
            </div>
          </section>

          <section>
            <p className="section-kicker">What founders can get</p>
            {founder.offers.length ? (
              <ul className="offer-list">
                {founder.offers.map((offer) => (
                  <li key={offer}>
                    <strong>{offer}</strong>
                    <span>{OFFER_BLURBS[offer]}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No offers tagged yet.</p>
            )}
          </section>

          <section>
            <p className="section-kicker">Notes</p>
            <p className="notes-block">{founder.notes || 'No notes yet.'}</p>
          </section>

          <section>
            <p className="section-kicker">Conversation log</p>
            <form className="activity-form" onSubmit={submitActivity}>
              <select
                value={activityType}
                onChange={(event) => setActivityType(event.target.value as ActivityType)}
              >
                {ACTIVITY_TYPES.filter((type) => type !== 'Stage change').map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
              <input
                value={activityText}
                onChange={(event) => setActivityText(event.target.value)}
                placeholder="Log a call, email, or meeting"
              />
              <button type="submit" className="navy-btn">
                Log
              </button>
            </form>
            <ol className="activity-log">
              {founder.activities.length === 0 ? (
                <li className="muted">No activity logged yet.</li>
              ) : (
                founder.activities.map((activity) => (
                  <li key={activity.id}>
                    <span>
                      {activity.type} · {formatActivityDate(activity.date)}
                    </span>
                    <p>{activity.text}</p>
                  </li>
                ))
              )}
            </ol>
          </section>
        </div>
      </aside>
    </div>
  )
}
