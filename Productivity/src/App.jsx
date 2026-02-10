// App.jsx - Main Layout Container
import { useKeyboardShortcuts } from "./utils/shortcuts";
import Desktop from "./components/desktop/Desktop";
import Dock from "./components/Dock/Dock";
import Taskbar from "./components/Taskbar/Taskbar";
//import ContextMenu from "./components/ui/ContextMenu";

const App = () => {
  useKeyboardShortcuts();

  return (
    <div className="desktop-environment">
      <Desktop />
      <Dock />
      <Taskbar />
      <ContextMenu />
    </div>
  );
};

export default App;
