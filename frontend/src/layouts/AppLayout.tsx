import { Outlet } from "react-router-dom";
import { NotesProvider } from "@/contexts/NotesContext";
import { SpeechRecognitionProvider } from "@/contexts/SpeechRecognitionContext";
import { ShortcutsProvider } from "@/contexts/ShortcutsContext";

export const AppLayout = () => {
  return (
    <SpeechRecognitionProvider>
      <NotesProvider>
        <ShortcutsProvider>
          <Outlet />
        </ShortcutsProvider>
      </NotesProvider>
    </SpeechRecognitionProvider>
  );
};
