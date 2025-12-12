// stores/useWindowsStore.js
// import { create } from "zustand";

export const useWindowsStore = create((set, get) => ({
  windows: [],
  activeWindowId: null,
  zIndexCounter: 1000,

  openWindow: (appId, component, initialProps = {}) => {
    const id = `${appId}-${Date.now()}`;
    const newWindow = {
      id,
      appId,
      component,
      props: initialProps,
      title: initialProps.title || appId,
      minimized: false,
      maximized: false,
      position: { x: 100 + get().windows.length * 20, y: 100 },
      size: { width: 600, height: 400 },
      zIndex: get().zIndexCounter + 1,
    };

    set((state) => ({
      windows: [...state.windows, newWindow],
      activeWindowId: id,
      zIndexCounter: state.zIndexCounter + 1,
    }));
  },

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
      activeWindowId:
        state.activeWindowId === id
          ? state.windows.length > 1
            ? state.windows[state.windows.length - 2]?.id
            : null
          : state.activeWindowId,
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, minimized: true } : w
      ),
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, maximized: !w.maximized } : w
      ),
    })),

  focusWindow: (id) =>
    set((state) => ({
      activeWindowId: id,
      windows: state.windows.map((w) => ({
        ...w,
        zIndex: w.id === id ? state.zIndexCounter + 1 : w.zIndex,
      })),
      zIndexCounter: state.zIndexCounter + 1,
    })),

  updateWindowPosition: (id, position) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, position } : w)),
    })),

  updateWindowSize: (id, size) =>
    set((state) => ({
      windows: state.windows.map((w) => (w.id === id ? { ...w, size } : w)),
    })),
}));
