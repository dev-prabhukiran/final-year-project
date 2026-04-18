import { createContext, useContext, useState } from "react";

interface ShortcutsContextType {
  showShortcuts: boolean;
  openShortcuts: () => void;
  closeShortcuts: () => void;
  toggleShortcuts: () => void;
}

const ShortcutsContext = createContext<ShortcutsContextType | null>(null);

export const ShortcutsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [showShortcuts, setShowShortcuts] = useState(false);

  const openShortcuts = () => setShowShortcuts(true);
  const closeShortcuts = () => setShowShortcuts(false);
  const toggleShortcuts = () => setShowShortcuts((prev) => !prev);

  return (
    <ShortcutsContext.Provider
      value={{
        showShortcuts,
        openShortcuts,
        closeShortcuts,
        toggleShortcuts,
      }}
    >
      {children}
    </ShortcutsContext.Provider>
  );
};

export const useShortcuts = () => {
  const context = useContext(ShortcutsContext);
  if (!context) {
    throw new Error("useShortcuts must be used within ShortcutsProvider");
  }
  return context;
};
