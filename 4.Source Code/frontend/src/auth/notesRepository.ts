import { getDB, NOTES_STORE } from "./db";

export interface DBNote {
  id: string;
  userId: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export const createNote = async (
  userId: number,
  note: Omit<DBNote, "userId">,
) => {
  const db = await getDB();

  const noteToSave: DBNote = {
    ...note,
    userId,
  };

  await db.add(NOTES_STORE, noteToSave);

  return noteToSave;
};

export const getNotesByUser = async (userId: number) => {
  const db = await getDB();

  const notes = await db.getAllFromIndex(NOTES_STORE, "userId", userId);

  return notes as DBNote[];
};

export const updateNote = async (note: DBNote) => {
  const db = await getDB();

  await db.put(NOTES_STORE, note);

  return note;
};

export const deleteNote = async (noteId: string) => {
  const db = await getDB();

  await db.delete(NOTES_STORE, noteId);
};

export const deleteNotesByUser = async (userId: number) => {
  const db = await getDB();

  const notes = await db.getAllFromIndex(NOTES_STORE, "userId", userId);

  const tx = db.transaction(NOTES_STORE, "readwrite");
  const store = tx.objectStore(NOTES_STORE);

  for (const note of notes) {
    await store.delete(note.id);
  }

  await tx.done;
};
