import { useState, useCallback, useEffect, useRef } from "react";
import {
  createNote as repoCreateNote,
  getNotesByUser,
  updateNote as repoUpdateNote,
  deleteNote as repoDeleteNote,
} from "@/auth/notesRepository";
import { useAuth } from "@/auth/AuthContext";

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const generateId = () => Math.random().toString(36).substring(2, 10);

export const useNotes = () => {
  const { user, isAuthenticated } = useAuth();
  const isGuest = !isAuthenticated || !user;

  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [autoSave, setAutoSave] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [saveBlocked, setSaveBlocked] = useState(false);

  const autoSaveTimerRef = useRef<NodeJS.Timeout>();

  const activeNote = notes.find((n) => n.id === activeNoteId) || null;

  useEffect(() => {
    const load = async () => {
      if (!isAuthenticated || !user) {
        if (autoSaveTimerRef.current) {
          clearTimeout(autoSaveTimerRef.current);
        }

        const guestNote: Note = {
          id: generateId(),
          title: "Note_1",
          content: "",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        setNotes([guestNote]);
        setActiveNoteId(guestNote.id);
        setLastSaved(null);
        setAutoSave(false);
        return;
      }

      const userNotes = await getNotesByUser(Number(user.id));

      if (userNotes.length > 0) {
        setNotes(userNotes);
        setActiveNoteId(userNotes[userNotes.length - 1].id);
      } else {
        const newNote: Note = {
          id: generateId(),
          title: "Note_1",
          content: "",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        await repoCreateNote(Number(user.id), newNote);
        setNotes([newNote]);
        setActiveNoteId(newNote.id);
      }
    };

    load();
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (isAuthenticated) {
      setSaveBlocked(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, []);

  const persistNote = useCallback(
    async (note: Note) => {
      if (!isAuthenticated || !user) return;

      await repoUpdateNote({
        ...note,
        userId: Number(user.id),
      } as any);

      setLastSaved(new Date());
    },
    [isAuthenticated, user],
  );

  const updateContent = useCallback(
    (updater: string | ((prev: string) => string)) => {
      setNotes((prevNotes) => {
        if (!activeNoteId) return prevNotes;

        let updatedNote: Note | null = null;

        const newNotes = prevNotes.map((note) => {
          if (note.id !== activeNoteId) return note;

          const newContent =
            typeof updater === "function" ? updater(note.content) : updater;

          updatedNote = {
            ...note,
            content: newContent,
            updatedAt: new Date().toISOString(),
          };

          return updatedNote;
        });

        if (autoSave && isAuthenticated && user && updatedNote) {
          if (autoSaveTimerRef.current) {
            clearTimeout(autoSaveTimerRef.current);
          }

          autoSaveTimerRef.current = setTimeout(() => {
            persistNote(updatedNote!);
          }, 1000);
        }

        return newNotes;
      });
    },
    [activeNoteId, autoSave, isAuthenticated, user, persistNote],
  );

  const saveNow = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setSaveBlocked(true);
      return;
    }

    if (!activeNote) return;

    await persistNote(activeNote);
  }, [isAuthenticated, user, activeNote, persistNote]);

  const createNote = useCallback(async () => {
    if (!isAuthenticated || !user) {
      setSaveBlocked(true);
      return null;
    }

    const num = notes.length + 1;

    const newNote: Note = {
      id: generateId(),
      title: `Note_${num}`,
      content: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes((prev) => [...prev, newNote]);
    setActiveNoteId(newNote.id);

    if (isAuthenticated && user) {
      await repoCreateNote(Number(user.id), newNote);
    }

    return newNote;
  }, [notes, isAuthenticated, user]);

  const deleteNote = useCallback(
    async (id: string) => {
      setNotes((prev) => {
        const updated = prev.filter((n) => n.id !== id);

        if (activeNoteId === id) {
          setActiveNoteId(
            updated.length > 0 ? updated[updated.length - 1].id : null,
          );
        }

        return updated;
      });

      if (isAuthenticated && user) {
        await repoDeleteNote(id);
      }
    },
    [activeNoteId, isAuthenticated, user],
  );

  const renameNote = useCallback(
    async (id: string, title: string) => {
      setNotes((prev) => {
        const note = prev.find((n) => n.id === id);
        if (!note) return prev;

        const updatedNote = { ...note, title };

        if (isAuthenticated) {
          persistNote(updatedNote);
        }

        return prev.map((n) => (n.id === id ? updatedNote : n));
      });
    },
    [isAuthenticated, persistNote],
  );

  const duplicateNote = useCallback(
    async (id: string) => {
      const source = notes.find((n) => n.id === id);
      if (!source) return;

      const duplicated: Note = {
        ...source,
        id: generateId(),
        title: `${source.title} (copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setNotes((prev) => [...prev, duplicated]);

      if (isAuthenticated && user) {
        await repoCreateNote(Number(user.id), duplicated);
      }
    },
    [notes, isAuthenticated, user],
  );

  const toggleAutoSave = useCallback(() => {
    setAutoSave((prev) => !prev);
  }, []);

  return {
    notes,
    activeNote,
    activeNoteId,
    setActiveNoteId,
    updateContent,
    createNote,
    deleteNote,
    renameNote,
    duplicateNote,
    saveNow,
    autoSave,
    toggleAutoSave,
    lastSaved,
    saveBlocked,
    setSaveBlocked,
    isGuest,
    canCreateNote: !isGuest,
    canAccessFiles: !isGuest,
    canAutoSave: !isGuest,
  };
};
