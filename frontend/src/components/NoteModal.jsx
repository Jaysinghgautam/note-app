import { useState, useEffect } from "react";

const NoteModal = ({ isOpen, initialNote, onClose, onSave }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTitle(initialNote?.title || "");
      setContent(initialNote?.content || "");
    }
  }, [isOpen, initialNote]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), content });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__stamp">{initialNote ? "REVISE ENTRY" : "NEW ENTRY"}</div>
        <form onSubmit={handleSubmit}>
          <label>
            Title
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give this note a title"
              autoFocus
              required
            />
          </label>
          <label>
            Content
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write what you need to remember…"
              rows={8}
            />
          </label>
          <div className="modal__actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {initialNote ? "Save changes" : "File note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
