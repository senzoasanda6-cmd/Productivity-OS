// components/desktop/Desktop.jsx
import { useEffect } from "react";
import { useWindowsStore } from "../../stores/useWindowsStore";
import Window from "../Window/Window";
import DesktopIcons from "./DesktopIcons";
import { useSettingsStore } from "../../stores/useSettingsStore";

const Desktop = () => {
  const { windows, openWindow } = useWindowsStore();
  const { wallpaper, iconSize, showDesktopIcons } = useSettingsStore();

  return (
    <div
      className="desktop"
      style={{
        backgroundImage: `url(${wallpaper})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Desktop Icons Grid */}
      {showDesktopIcons && <DesktopIcons />}

      {/* Open Windows */}
      {windows.map((window) => (
        <Window key={window.id} window={window}>
          {window.component && <window.component {...window.props} />}
        </Window>
      ))}
    </div>
  );
};

export default Desktop;
