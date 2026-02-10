// components/desktop/DesktopIcons.jsx
import { useState } from "react";
import { useSettingsStore } from "../../stores/useSettingsStore";
import { useWindowsStore } from "../../stores/useWindowsStore";
import { installedApps } from "../../data/apps";

const DesktopIcons = () => {
  const [icons, setIcons] = useState([
    { id: "files", name: "Files", icon: "📁", position: { x: 0, y: 0 } },
    { id: "trash", name: "Trash", icon: "🗑️", position: { x: 0, y: 1 } },
    ...installedApps.map((app, index) => ({
      ...app,
      position: { x: Math.floor(index / 4), y: index % 4 },
    })),
  ]);

  const { iconSize, gridSpacing } = useSettingsStore();
  const { openWindow } = useWindowsStore();

  return (
    <div
      className="desktop-icons"
      style={{
        "--icon-size": `${iconSize}px`,
        "--grid-spacing": `${gridSpacing}px`,
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(${
          iconSize + gridSpacing
        }px, 1fr))`,
        gap: `${gridSpacing}px`,
        padding: "20px",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
      }}
    >
      {icons.map((icon) => (
        <div
          key={icon.id}
          className="desktop-icon"
          style={{
            gridColumn: icon.position.x + 1,
            gridRow: icon.position.y + 1,
            width: `${iconSize}px`,
            height: `${iconSize}px`,
            pointerEvents: "all",
          }}
          onDoubleClick={() => {
            const app = installedApps.find((a) => a.id === icon.id);
            if (app) {
              openWindow(icon.id, app.component, { title: icon.name });
            }
          }}
        >
          <div className="icon-image">{icon.icon}</div>
          <div className="icon-label">{icon.name}</div>
        </div>
      ))}
    </div>
  );
};

export default DesktopIcons;