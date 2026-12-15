import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createNote as createStoredNote,
  deleteNote as deleteStoredNote,
  getNotes as getStoredNotes,
  toggleFavorite as toggleStoredFavorite,
  updateNote as updateStoredNote,
} from '../storage/notesStorage';

const NotesContext = createContext(null);

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    getStoredNotes()
      .then((storedNotes) => {
        if (active) {
          setNotes(storedNotes);
        }
      })
      .catch((storageError) => {
        if (active) {
          setError(storageError.message || 'Notes could not be loaded.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function handleError(storageError) {
    const message = storageError?.message || 'The operation could not be completed.';
    setError(message);
    throw storageError;
  }

  async function createNote(noteData) {
    setError(null);

    try {
      const note = await createStoredNote(noteData);
      setNotes((currentNotes) => [note, ...currentNotes]);
      return note;
    } catch (storageError) {
      handleError(storageError);
    }
  }

  async function updateNote(id, changes) {
    setError(null);

    try {
      const updatedNote = await updateStoredNote(id, changes);
      setNotes((currentNotes) =>
        currentNotes.map((note) => (note.id === id ? updatedNote : note)),
      );
      return updatedNote;
    } catch (storageError) {
      handleError(storageError);
    }
  }

  async function deleteNote(id) {
    setError(null);

    try {
      await deleteStoredNote(id);
      setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id));
    } catch (storageError) {
      handleError(storageError);
    }
  }

  async function toggleFavorite(id) {
    setError(null);

    try {
      const updatedNote = await toggleStoredFavorite(id);
      setNotes((currentNotes) =>
        currentNotes.map((note) => (note.id === id ? updatedNote : note)),
      );
      return updatedNote;
    } catch (storageError) {
      handleError(storageError);
    }
  }

  async function refreshNotes() {
    setLoading(true);
    setError(null);

    try {
      const storedNotes = await getStoredNotes();
      setNotes(storedNotes);
    } catch (storageError) {
      handleError(storageError);
    } finally {
      setLoading(false);
    }
  }

  const value = {
    notes,
    loading,
    error,
    clearError: () => setError(null),
    createNote,
    updateNote,
    deleteNote,
    toggleFavorite,
    refreshNotes,
  };

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error('useNotes must be used inside NotesProvider.');
  }

  return context;
}
