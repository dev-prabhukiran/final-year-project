import { createContext, useContext } from "react";
import { useNotes } from "@/hooks/useNotes";

type NotesContextType = ReturnType<typeof useNotes>;

const NotesContext = createContext<NotesContextType | null>(null);

export const NotesProvider = ({ children }: { children: React.ReactNode }) => {
  const notes = useNotes();
  return (
    <NotesContext.Provider value={notes}>{children}</NotesContext.Provider>
  );
};

export const useNotesContext = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotesContext must be used inside NotesProvider");
  }
  return context;
};
