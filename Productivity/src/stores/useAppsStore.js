// stores/useAppsStore.js
export const useAppsStore = create(
  persist(
    (set) => ({
      installedApps: [
        { id: "tasks", name: "Tasks", icon: "✓", component: TasksApp },
        { id: "notes", name: "Notes", icon: "📝", component: NotesApp },
        { id: "timer", name: "Timer", icon: "⏱️", component: TimerApp },
      ],
      availableApps: [
        // More apps to "install"
        {
          id: "calendar",
          name: "Calendar",
          icon: "📅",
          component: CalendarApp,
        },
        { id: "weather", name: "Weather", icon: "☀️", component: WeatherApp },
      ],

      installApp: (appId) =>
        set((state) => ({
          installedApps: [
            ...state.installedApps,
            state.availableApps.find((app) => app.id === appId),
          ].filter(Boolean),
          availableApps: state.availableApps.filter((app) => app.id !== appId),
        })),
    }),
    { name: "apps-store" }
  )
);
