// components/dock/Dock.jsx
import { useState, useRef, useEffect } from "react";
import { useWindowsStore } from "../../stores/useWindowsStore";
import { useSettingsStore } from "../../stores/useSettingsStore";
import { installedApps } from "../../data/apps";
import DockIcon from "./DockIcon";

const Dock = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const dockRef = useRef();
  const { openWindow, windows } = useWindowsStore();
  const { dockPosition, dockSize } = useSettingsStore();

  const getDockStyle = () => {
    const baseStyle = {
      position: "fixed",
      display: "flex",
      alignItems: "flex-end",
      gap: "8px",
      padding: "10px",
      background: "rgba(255, 255, 255, 0.15)",
      backdropFilter: "blur(20px)",
      borderRadius: "20px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
      zIndex: 9999,
      transition: "all 0.3s ease",
    };

    switch (dockPosition) {
      case "bottom":
        return {
          ...baseStyle,
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
        };
      case "left":
        return {
          ...baseStyle,
          left: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          flexDirection: "column",
        };
      case "right":
        return {
          ...baseStyle,
          right: "20px",
          top: "50%",
          transform: "translateY(-50%)",
          flexDirection: "column",
        };
      default:
        return baseStyle;
    }
  };

  return (
    <div
      ref={dockRef}
      className="dock"
      style={getDockStyle()}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {installedApps.map((app, index) => {
        const isOpen = windows.some((w) => w.appId === app.id && !w.minimized);
        const openWindowsForApp = windows.filter((w) => w.appId === app.id);

        return (
          <DockIcon
            key={app.id}
            app={app}
            index={index}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            isOpen={isOpen}
            onClick={() => {
              if (isOpen && openWindowsForApp.length > 0) {
                // Minimize all windows for this app
                openWindowsForApp.forEach((w) => {
                  useWindowsStore.getState().minimizeWindow(w.id);
                });
              } else {
                openWindow(app.id, app.component, { title: app.name });
              }
            }}
          />
        );
      })}

      {/* Divider for running apps */}
      <div className="dock-divider" />

      {/* Running apps indicator */}
      {windows
        .filter((w) => !w.minimized)
        .map((window) => (
          <div key={window.id} className="running-app-indicator" />
        ))}
    </div>
  );
};

export default Dock;