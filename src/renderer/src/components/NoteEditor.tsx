import { format } from 'date-fns'

type NoteEditorProps = {
  draftTitle: string
  draftContent: string
  updatedAt: number | null
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
  onSave: () => void
  onDelete: () => void
}

function NoteEditor({
  draftTitle,
  draftContent,
  updatedAt,
  onTitleChange,
  onContentChange,
  onSave,
  onDelete
}: NoteEditorProps): React.JSX.Element {
  const updatedLabel = updatedAt ? format(updatedAt, 'dd MMM, HH:mm') : 'No note selected'

  return (
    <section className="editor-panel">
      <div className="editor-meta">Last saved {updatedLabel}</div>
      <input
        value={draftTitle}
        onChange={(event) => onTitleChange(event.target.value)}
        className="title-input"
        placeholder="Note title"
      />
      <textarea
        value={draftContent}
        onChange={(event) => onContentChange(event.target.value)}
        className="content-input"
        placeholder="Write your note here..."
      />

      <div className="editor-actions">
        <button type="button" onClick={onSave}>
          Save Note
        </button>
        <button type="button" className="danger" onClick={onDelete}>
          Delete Note
        </button>
      </div>
    </section>
  )
}

export default NoteEditor
