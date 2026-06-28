import { useState, useEffect } from "react";
import NoteItem from "./NoteItem";

function Notes() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "" || description.trim() === "") return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId
            ? { ...note, title, description }
            : note
        )
    );
setEditId(null);
} else {
    const newNote = {
    id: Date.now(),
    title,
    description,
    };
  setNotes([...notes, newNote]);
}

setTitle("");
setDescription("");
};

const deleteNote = (id) => {
setNotes(notes.filter((note) => note.id !== id));
};

const editNote = (id) => {
const note = notes.find((item) => item.id === id);
setTitle(note.title);
setDescription(note.description);
setEditId(id);
};

return (
    <div className="notes-container">
    <h1>📒 Notes App</h1>
    <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your note..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>
        <button type="submit">
          {editId ? "Update Note" : "Add Note"}
        </button>
      </form>
      <div className="notes-list">
        {notes.length === 0 ? (
          <p>No Notes Available</p>
        ) : (
          notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              deleteNote={deleteNote}
              editNote={editNote}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Notes;