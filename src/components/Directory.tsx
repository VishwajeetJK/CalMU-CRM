import type { Founder } from '../lib/types'
import { formatDate, isFollowUpDue } from '../lib/storage'

type DirectoryProps = {
  founders: Founder[]
  onOpen: (id: string) => void
}

export function Directory({ founders, onOpen }: DirectoryProps) {
  if (founders.length === 0) {
    return <p className="empty-directory">No founders match this view.</p>
  }

  return (
    <div className="directory-wrap">
      <table className="directory">
        <thead>
          <tr>
            <th>Founder</th>
            <th>Company</th>
            <th>Stage</th>
            <th>Priority</th>
            <th>Campuses</th>
            <th>Next follow-up</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {founders.map((founder) => (
            <tr key={founder.id} onClick={() => onOpen(founder.id)}>
              <td>
                <button type="button" className="link-btn">
                  <strong>{founder.name}</strong>
                </button>
                <span>
                  {founder.email ||
                    founder.phone ||
                    (founder.profile
                      ? founder.profile.team
                          .slice(1)
                          .map((member) => member.name)
                          .join(', ') || founder.role || 'No contact listed'
                      : 'No contact yet')}
                </span>
              </td>
              <td>
                {founder.company}
                {founder.profile ? <span>{founder.profile.description}</span> : null}
              </td>
              <td>
                <span className="stage-chip">{founder.stage}</span>
              </td>
              <td>{founder.priority}</td>
              <td>{founder.campuses.join(', ') || '—'}</td>
              <td className={isFollowUpDue(founder) ? 'due-text' : ''}>
                {formatDate(founder.nextFollowUp)}
              </td>
              <td>{founder.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
