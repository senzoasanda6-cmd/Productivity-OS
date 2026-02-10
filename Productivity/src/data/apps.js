// src/data/apps.js
export const installedApps = [
  {
    id: "finder",
    title: "Finder",
    icon: "📁",
    component: "Finder",
    description: "File and folder management",
    category: "utilities",
    defaultSize: { width: 800, height: 600 },
  },
  {
    id: "notes",
    title: "Notes",
    icon: "📝",
    component: "Notes",
    description: "Take notes and organize ideas",
    category: "productivity",
    defaultSize: { width: 700, height: 500 },
  },
  {
    id: "calendar",
    title: "Calendar",
    icon: "📅",
    component: "Calendar",
    description: "Schedule and events",
    category: "productivity",
    defaultSize: { width: 900, height: 600 },
  },
  {
    id: "calculator",
    title: "Calculator",
    icon: "🧮",
    component: "Calculator",
    description: "Simple calculator app",
    category: "utilities",
    defaultSize: { width: 400, height: 500 },
  },
  {
    id: "terminal",
    title: "Terminal",
    icon: "🖥️",
    component: "Terminal",
    description: "Command line interface",
    category: "development",
    defaultSize: { width: 800, height: 500 },
  },
  {
    id: "browser",
    title: "Browser",
    icon: "🌐",
    component: "Browser",
    description: "Web browser",
    category: "internet",
    defaultSize: { width: 1000, height: 700 },
  },
  {
    id: "music",
    title: "Music Player",
    icon: "🎵",
    component: "MusicPlayer",
    description: "Play music and audio",
    category: "media",
    defaultSize: { width: 600, height: 500 },
  },
  {
    id: "settings",
    title: "System Settings",
    icon: "⚙️",
    component: "Settings",
    description: "System configuration",
    category: "system",
    defaultSize: { width: 800, height: 600 },
  },
];

// You can also export helper functions if needed
export const getAppById = (id) => {
  return installedApps.find((app) => app.id === id);
};

export const getAppsByCategory = (category) => {
  return installedApps.filter((app) => app.category === category);
};

export const getAllCategories = () => {
  return [...new Set(installedApps.map((app) => app.category))];
};
