// stores/useLayoutStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useLayoutStore = create(
  persist(
    (set, get) => ({
      // Layout preferences
      dockPosition: "bottom",
      dockSize: "medium", // 'small', 'medium', 'large'
      taskbarVisible: true,
      desktopIconsVisible: true,
      iconSize: 64,
      gridSpacing: 20,

      // Window layouts (for saving/restoring layouts)
      savedLayouts: {},

      // Layout actions
      setDockPosition: (position) => set({ dockPosition: position }),
      setDockSize: (size) => set({ dockSize: size }),
      toggleTaskbar: () =>
        set((state) => ({ taskbarVisible: !state.taskbarVisible })),
      toggleDesktopIcons: () =>
        set((state) => ({ desktopIconsVisible: !state.desktopIconsVisible })),

      // Save current window layout
      saveLayout: (name) => {
        const { windows } = useWindowsStore.getState();
        const layout = windows.map((w) => ({
          id: w.id,
          appId: w.appId,
          position: w.position,
          size: w.size,
          maximized: w.maximized,
        }));

        set((state) => ({
          savedLayouts: {
            ...state.savedLayouts,
            [name]: layout,
          },
        }));
      },

      // Load saved layout
      loadLayout: (name) => {
        const layout = get().savedLayouts[name];
        if (layout) {
          // Implementation for restoring windows
        }
      },
    }),
    {
      name: "layout-store",
    }
  )
);
