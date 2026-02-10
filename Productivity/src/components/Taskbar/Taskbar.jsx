// components/taskbar/Taskbar.jsx
import { useWindowsStore } from "../../stores/useWindowsStore";
// import { format } from "date-fns";

const Taskbar = () => {
  const { windows, focusWindow, minimizeWindow, maximizeWindow } =
    useWindowsStore();
  const [time, setTime] = useState(new Date());
  const [systemTray, setSystemTray] = useState([
    { id: "wifi", icon: "📶", status: "connected" },
    { id: "battery", icon: "🔋", level: 85 },
    { id: "volume", icon: "🔊", level: 70 },
    { id: "settings", icon: "⚙️" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="taskbar">
      {/* Start Menu / App Launcher */}
      <button className="start-button">
        <span className="start-icon">🚀</span>
        <span className="start-text">Start</span>
      </button>

      {/* Taskbar Items - Running Windows */}
      <div className="taskbar-items">
        {windows
          .filter((w) => !w.minimized)
          .map((window) => (
            <div
              key={window.id}
              className={`taskbar-item ${
                window.id === activeWindowId ? "active" : ""
              }`}
              onClick={() => {
                if (window.id === activeWindowId) {
                  minimizeWindow(window.id);
                } else {
                  focusWindow(window.id);
                }
              }}
            >
              <span className="taskbar-icon">{window.icon || "📄"}</span>
              <span className="taskbar-title">{window.title}</span>
              {windows.filter((w) => w.appId === window.appId).length > 1 && (
                <span className="window-count">
                  {windows.filter((w) => w.appId === window.appId).length}
                </span>
              )}
            </div>
          ))}
      </div>

      {/* System Tray */}
      <div className="system-tray">
        {systemTray.map((item) => (
          <button key={item.id} className="tray-icon">
            {item.icon}
            {item.level && (
              <div className="tray-level" style={{ width: `${item.level}%` }} />
            )}
          </button>
        ))}

        {/* Clock */}
        <div className="clock">
          <div className="time">{format(time, "HH:mm")}</div>
          <div className="date">{format(time, "EEE, MMM d")}</div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;