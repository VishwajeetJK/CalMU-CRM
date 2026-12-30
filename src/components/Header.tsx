type HeaderProps = {
  onAdd: () => void
  onExport: () => void
  onOpenPitch: () => void
}

export function Header({ onAdd, onExport, onOpenPitch }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="brand-row">
        <img
          className="brand-lockup-image"
          src="/brand-lockup.png"
          alt="CalMU California Miramar University and S P Jain School of Global Management"
        />
        <div className="brand-meta">
          <strong>CalMU AI Incubator</strong>
          <span>505 S Market St</span>
          <span>San Jose, Silicon Valley</span>
        </div>
      </div>
      <div className="header-actions">
        <a className="ghost-btn" href="/moonshot-residency.pdf" target="_blank" rel="noreferrer">
          Open one-pager
        </a>
        <button type="button" className="ghost-btn" onClick={onOpenPitch}>
          Pitch notes
        </button>
        <button type="button" className="ghost-btn" onClick={onExport}>
          Export CSV
        </button>
        <button type="button" className="lime-btn" onClick={onAdd}>
          Add founder
        </button>
      </div>
    </header>
  )
}
