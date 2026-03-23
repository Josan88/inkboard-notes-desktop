import { useMemo, useState } from 'react'

import NoteEditor from './components/NoteEditor'
import NotesSidebar from './components/NotesSidebar'
import type { Note } from './types/note'

function App(): React.JSX.Element {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: crypto.randomUUID(),
      title: 'Welcome Note',
      content:
        'This is your local desktop note space. Create, edit, and keep ideas here before publishing your updates.',
      updatedAt: Date.now()
    }
  ])
  const [selectedId, setSelectedId] = useState<string>(notes[0].id)
  const selectedNote = useMemo(() => notes.find((note) => note.id === selectedId), [notes, selectedId])
  const [draftTitle, setDraftTitle] = useState<string>(notes[0].title)
  const [draftContent, setDraftContent] = useState<string>(notes[0].content)

  const createNote = (): void => {
    const freshNote: Note = {
      id: crypto.randomUUID(),
      title: 'Untitled Note',
      content: '',
      updatedAt: Date.now()
    }
    setNotes((current) => [freshNote, ...current])
    setSelectedId(freshNote.id)
    setDraftTitle(freshNote.title)
    setDraftContent(freshNote.content)
  }

  const openNote = (note: Note): void => {
    setSelectedId(note.id)
    setDraftTitle(note.title)
    setDraftContent(note.content)
  }

  const saveCurrent = (): void => {
    if (!selectedNote) return

    const normalizedTitle = draftTitle.trim() || 'Untitled Note'
    setNotes((current) =>
      current
        .map((note) =>
          note.id === selectedNote.id
            ? {
              ...note,
              title: normalizedTitle,
              content: draftContent,
              updatedAt: Date.now()
            }
            : note
        )
        .sort((a, b) => b.updatedAt - a.updatedAt)
    )
    setDraftTitle(normalizedTitle)
  }

  const deleteCurrent = (): void => {
    if (!selectedNote) return

    const remaining = notes.filter((note) => note.id !== selectedNote.id)
    setNotes(remaining)

    if (remaining.length === 0) {
      const starter: Note = {
        id: crypto.randomUUID(),
        title: 'Untitled Note',
        content: '',
        updatedAt: Date.now()
      }
      setNotes([starter])
      setSelectedId(starter.id)
      setDraftTitle(starter.title)
      setDraftContent(starter.content)
      return
    }

    setSelectedId(remaining[0].id)
    setDraftTitle(remaining[0].title)
    setDraftContent(remaining[0].content)
  }

  return (
    <main className="app-shell">
      <NotesSidebar notes={notes} selectedId={selectedId} onCreate={createNote} onSelect={openNote} />
      <NoteEditor
        draftTitle={draftTitle}
        draftContent={draftContent}
        updatedAt={selectedNote?.updatedAt ?? null}
        onTitleChange={setDraftTitle}
        onContentChange={setDraftContent}
        onSave={saveCurrent}
        onDelete={deleteCurrent}
      />
    </main>
  )
}

export default App
