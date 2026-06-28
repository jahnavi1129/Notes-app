function NoteItem({ note, deleteNote, editNote }) {
  return (
    <div className="note-item">
    <div className="note-content">
        <h3>{note.title}</h3>
        <p>{note.description}</p>
    </div>
    <div className="note-buttons">
        <button
          className="edit-btn"
          onClick={() => editNote(note.id)}
        >
          Edit
        </button>
        <button
          className="delete-btn"
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>
    </div>
    </div>
  );
}

export default NoteItem;