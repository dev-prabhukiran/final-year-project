import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import LeftToolbar from "@/components/LeftToolbar";
import Canvas from "@/components/Canvas";
import HelperPanel from "@/components/HelperPanel";
import { toast } from "sonner";
import { useNotesContext } from "@/contexts/NotesContext";
import KeyboardShortcutsScreen from "@/components/KeyboardShortcutsScreen";
import { useShortcuts } from "@/contexts/ShortcutsContext";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

const Dashboard = () => {
  const {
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
    canCreateNote,
    canAutoSave,
    canAccessFiles,
  } = useNotesContext();

  const navigate = useNavigate();
  const [showHelper, setShowHelper] = useState(true);
  const [zoom, setZoom] = useState(16);
  const { showShortcuts, closeShortcuts } = useShortcuts();

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 2, 28));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 2, 12));

  const handleNewFile = () => {
    createNote();
    toast.success("New note created");
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveNow();
        if (!saveBlocked) {
          toast.success("Saved");
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "n") {
        e.preventDefault();
        handleNewFile();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        window.print();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [saveNow]);

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />
      {showShortcuts ? (
        <div className="flex flex-1 items-center justify-center bg-background">
          <KeyboardShortcutsScreen onClose={closeShortcuts} />
        </div>
      ) : (
        <div
          className="flex flex-1 overflow-hidden"
          style={{ height: "calc(100vh - 64px)" }}
        >
          <LeftToolbar
            onNewFile={handleNewFile}
            onSave={saveNow}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            autoSave={autoSave}
            onToggleAutoSave={toggleAutoSave}
            showHelper={showHelper}
            onToggleHelper={() => setShowHelper(!showHelper)}
            canCreateNote={canCreateNote}
            canAutoSave={canAutoSave}
            canAccessFiles={canAccessFiles}
          />
          <Canvas
            note={activeNote}
            onContentChange={updateContent}
            autoSave={autoSave}
            lastSaved={lastSaved}
            zoom={zoom}
          />
          <HelperPanel visible={showHelper} />
        </div>
      )}
      <AlertDialog open={saveBlocked} onOpenChange={setSaveBlocked}>
        <AlertDialogContent className="bg-card/95 backdrop-blur-md border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Sign in required</AlertDialogTitle>
            <AlertDialogDescription>
              You must be logged in to save your notes. Your current work is
              safe, but it will not be stored permanently.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setSaveBlocked(false);
                navigate("/login");
              }}
            >
              Go to Login
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Dashboard;
