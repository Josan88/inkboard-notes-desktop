import { formatDistanceToNow } from 'date-fns'

import type { Note } from '../types/note'

type NotesSidebarProps = {
  notes: Note[]
  selectedId: string
  onCreate: () => void
  onSelect: (note: Note) => void
}

function NotesSidebar({ notes, selectedId, onCreate, onSelect }: NotesSidebarProps): React.JSX.Element {
  return (
    <aside className="notes-panel">
      <header className="notes-header">
        <div>
          <h1>Inkboard Notes</h1>
          <p>{notes.length} local notes</p>
          <p className="version-chip">v1.1.0: Quick Capture mode added</p>
        </div>
        <button type="button" onClick={onCreate}>
          New
        </button>
      </header>

      <ul className="note-list">
        {notes.map((note) => (
          <li key={note.id}>
            <button
              type="button"
              className={note.id === selectedId ? 'note-item active' : 'note-item'}
              onClick={() => onSelect(note)}
            >
              <strong>{note.title}</strong>
              <span>{formatDistanceToNow(note.updatedAt, { addSuffix: true })}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default NotesSidebar
