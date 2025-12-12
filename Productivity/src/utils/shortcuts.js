// utils/shortcuts.js
import { useWindowsStore } from "../stores/useWindowsStore";

export const useKeyboardShortcuts = () => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+N: New Note
      if (e.ctrlKey && e.key === "n") {
        e.preventDefault();
        useWindowsStore.getState().openWindow("notes", NotesApp, {
          title: "New Note",
          noteId: Date.now(),
        });
      }

      // Escape: Close focused window
      if (e.key === "Escape") {
        const { activeWindowId, closeWindow } = useWindowsStore.getState();
        if (activeWindowId) {
          closeWindow(activeWindowId);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
};
