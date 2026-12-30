import { STAGE_META } from '../lib/data'
import { STAGES, type Founder, type Stage } from '../lib/types'
import { isFollowUpDue } from '../lib/storage'

type PipelineHeroProps = {
  founders: Founder[]
  activeStage: Stage | 'All'
  onStageSelect: (stage: Stage | 'All') => void
}

export function PipelineHero({ founders, activeStage, onStageSelect }: PipelineHeroProps) {
  const due = founders.filter(isFollowUpDue).length
  const nda = founders.filter((founder) => founder.stage === 'NDA signed').length
  const onboarded = founders.filter((founder) => founder.stage === 'Onboarded').length

  return (
    <section className="hero-card">
      <div className="hero-orbits" aria-hidden="true">
        <span />
        <span />
        <i />
      </div>
      <p className="kicker">
        <span /> Moonshot Residency · Founder pipeline
      </p>
      <h1>
        Build here.
        <em>Scale everywhere.</em>
      </h1>
      <p className="hero-copy">
        Track every founder conversation for the CalMU AI Incubator — from first reach-out
        through NDA, advanced terms, and onboarding.
      </p>

      <p className="section-kicker light">Five conversation stages</p>
      <div className="stage-track" role="tablist" aria-label="Conversation stages">
        {STAGES.map((stage, index) => {
          const count = founders.filter((founder) => founder.stage === stage).length
          const selected = activeStage === stage
          return (
            <button
              key={stage}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`stage-node ${selected ? 'is-active' : ''} ${index === 0 || selected ? 'is-lit' : ''}`}
              onClick={() => onStageSelect(selected ? 'All' : stage)}
            >
              <span className="stage-dot" />
              {index < STAGES.length - 1 ? <span className="stage-line" /> : null}
              <strong>{stage}</strong>
              <small>
                {STAGE_META[stage].hint} · {count}
              </small>
            </button>
          )
        })}
      </div>

      <div className="hero-stats">
        <article>
          <span>In pipeline</span>
          <strong>{founders.length}</strong>
        </article>
        <article>
          <span>Follow-ups due</span>
          <strong>{due}</strong>
        </article>
        <article>
          <span>NDA signed</span>
          <strong>{nda}</strong>
        </article>
        <article>
          <span>Onboarded</span>
          <strong>{onboarded}</strong>
        </article>
      </div>
    </section>
  )
}
