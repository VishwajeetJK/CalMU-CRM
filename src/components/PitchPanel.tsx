import { PITCH_POINTS } from '../lib/data'

type PitchPanelProps = {
  onClose: () => void
}

export function PitchPanel({ onClose }: PitchPanelProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="pitch-card" onClick={(event) => event.stopPropagation()}>
        <header>
          <p className="section-kicker">What founders can get</p>
          <h2>Moonshot Residency pitch notes</h2>
          <p>
            University-backed home in Silicon Valley, customer and investor exposure, and open
            gates to five global campuses. Details under mutual NDA. Joining takes a separate
            agreement.
          </p>
        </header>
        <div className="pitch-grid">
          {PITCH_POINTS.map((point) => (
            <article key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
        <ol className="how-it-works">
          <li>
            <span>01 · Months 1–2</span>
            <strong>Land</strong>
            <p>Sign, move in, start pilots.</p>
          </li>
          <li>
            <span>02 · Months 3–4</span>
            <strong>Prove</strong>
            <p>Prove it with LP credits.</p>
          </li>
          <li>
            <span>03 · After month 3</span>
            <strong>Go global</strong>
            <p>Five campuses open up.</p>
          </li>
          <li>
            <span>04 · Year 2</span>
            <strong>Moonshot</strong>
            <p>Raise and build hubs.</p>
          </li>
        </ol>
        <footer>
          <a className="ghost-btn" href="/moonshot-residency.pdf" target="_blank" rel="noreferrer">
            Open one-pager
          </a>
          <button type="button" className="lime-btn" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  )
}
