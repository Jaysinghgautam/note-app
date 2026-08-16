import { useEffect, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import NoteCard from "../components/NoteCard.jsx";
import NoteModal from "../components/NoteModal.jsx";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/notes");
      setNotes(data);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Could not load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const openCreateModal = () => {
    setEditingNote(null);
    setModalOpen(true);
  };

  const openEditModal = (note) => {
    setEditingNote(note);
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    try {
      if (editingNote) {
        const { data } = await api.put(`/notes/${editingNote._id}`, payload);
        setNotes((prev) => prev.map((n) => (n._id === data._id ? data : n)));
      } else {
        const { data } = await api.post("/notes", payload);
        setNotes((prev) => [data, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Could not save note");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this note from the catalog? This cannot be undone.")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Could not delete note");
    }
  };

  return (
    <div className="desk">
      <header className="desk__header">
        <div>
          <p className="desk__eyebrow">Card Catalog</p>
          <h1 className="desk__title">{user?.name}'s notes</h1>
        </div>
        <div className="desk__header-actions">
          <button className="btn-primary" onClick={openCreateModal}>
            + New note
          </button>
          <button className="btn-ghost" onClick={logout}>
            Sign out
          </button>
        </div>
      </header>

      {errorMsg && <div className="auth-error desk__error">{errorMsg}</div>}

      {loading ? (
        <p className="desk__empty">Fetching your catalog…</p>
      ) : notes.length === 0 ? (
        <div className="desk__empty-state">
          <p>Your catalog is empty.</p>
          <button className="btn-primary" onClick={openCreateModal}>
            File your first note
          </button>
        </div>
      ) : (
        <div className="note-grid">
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} onEdit={openEditModal} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <NoteModal
        isOpen={modalOpen}
        initialNote={editingNote}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
};

export default Dashboard;
