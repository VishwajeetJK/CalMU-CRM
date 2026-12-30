import { STAGE_META } from '../lib/data'
import { STAGES, type Founder, type Stage } from '../lib/types'
import { FounderCard } from './FounderCard'

type BoardProps = {
  founders: Founder[]
  onOpen: (id: string) => void
  onStageChange: (id: string, stage: Stage) => void
}

export function Board({ founders, onOpen, onStageChange }: BoardProps) {
  return (
    <section className="board" aria-label="Founder pipeline board">
      {STAGES.map((stage) => {
        const column = founders.filter((founder) => founder.stage === stage)
        return (
          <div
            key={stage}
            className="board-column"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              const id = event.dataTransfer.getData('text/plain')
              if (id) onStageChange(id, stage)
            }}
          >
            <div className="column-head">
              <span>
                {STAGE_META[stage].step} · {stage}
              </span>
              <strong>{column.length}</strong>
            </div>
            <div className="board-stack">
              {column.length === 0 ? (
                <p className="empty-column">Drop a founder here</p>
              ) : (
                column.map((founder) => (
                  <FounderCard key={founder.id} founder={founder} onOpen={onOpen} onStageChange={onStageChange} />
                ))
              )}
            </div>
          </div>
        )
      })}
    </section>
  )
}
