import { stampDate } from "../utils/formatDate.js";

const NoteCard = ({ note, onEdit, onDelete }) => {
  const wasEdited = note.updatedAt !== note.createdAt;

  return (
    <article className="note-card">
      <div className="note-card__hole" aria-hidden="true" />
      <h3 className="note-card__title">{note.title}</h3>
      <p className="note-card__content">{note.content || <em>No content added.</em>}</p>

      <div className="note-card__footer">
        <div className="note-card__stamp">
          <span>{wasEdited ? "EDITED" : "FILED"}</span>
          {stampDate(note.updatedAt)}
        </div>
        <div className="note-card__actions">
          <button onClick={() => onEdit(note)} className="icon-btn" aria-label="Edit note">
            Edit
          </button>
          <button onClick={() => onDelete(note._id)} className="icon-btn icon-btn--danger" aria-label="Delete note">
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default NoteCard;
