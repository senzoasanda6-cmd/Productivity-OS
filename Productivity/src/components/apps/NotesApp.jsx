// components/apps/NotesApp.jsx
import { useCallback, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useNotesStore } from "../../stores/useNotesStore";

const NotesApp = ({ noteId }) => {
  const { notes, updateNote, saveNotes } = useNotesStore();
  const note = notes.find((n) => n.id === noteId) || notes[0];

  const editor = useEditor({
    extensions: [StarterKit],
    content: note?.content || "",
    onUpdate: ({ editor }) => {
      if (note) {
        updateNote(note.id, editor.getHTML());
      }
    },
  });

  // Auto-save every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      saveNotes();
    }, 1000);

    return () => clearInterval(interval);
  }, [saveNotes]);

  if (!note) return <div>No note selected</div>;

  return (
    <div className="notes-app">
      <div className="notes-toolbar">
        <button onClick={() => editor.chain().focus().toggleBold().run()}>
          Bold
        </button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()}>
          Italic
        </button>
        <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
          List
        </button>
      </div>
      <EditorContent editor={editor} className="notes-editor" />
    </div>
  );
};
