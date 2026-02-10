// components/window/Window.jsx
import { useRef, useEffect } from "react";
import { useDraggable } from "../../hooks/useDraggable";
import { useResizable } from "../../hooks/useResizable";
import WindowControls from "./WindowControls";
import WindowTitleBar from "./WindowTitleBar";

const Window = ({ window, children }) => {
  const windowRef = useRef();
  const { updateWindowPosition, updateWindowSize, focusWindow } =
    useWindowsStore();

  const { position, isDragging, handleMouseDown } = useDraggable({
    initialPosition: window.position,
    onDragEnd: (pos) => updateWindowPosition(window.id, pos),
    disabled: window.maximized,
  });

  const { size, isResizing, handleResizeStart } = useResizable({
    initialSize: window.size,
    onResizeEnd: (newSize) => updateWindowSize(window.id, newSize),
    disabled: window.maximized,
  });

  const handleFocus = () => {
    if (window.id !== useWindowsStore.getState().activeWindowId) {
      focusWindow(window.id);
    }
  };

  if (window.minimized) return null;

  return (
    <div
      ref={windowRef}
      className={`window ${window.maximized ? "maximized" : ""} ${
        isDragging ? "dragging" : ""
      }`}
      style={{
        position: "absolute",
        left: window.maximized ? 0 : position.x,
        top: window.maximized ? 0 : position.y,
        width: window.maximized ? "100vw" : size.width,
        height: window.maximized ? "100vh" : size.height,
        zIndex: window.zIndex,
      }}
      onClick={handleFocus}
      onMouseDown={handleFocus}
    >
      <WindowTitleBar
        title={window.title}
        onMouseDown={handleMouseDown}
        windowId={window.id}
      />

      <div className="window-content">{children}</div>

      {!window.maximized && (
        <div className="window-resize-handles">
          {["n", "e", "s", "w", "ne", "nw", "se", "sw"].map((dir) => (
            <div
              key={dir}
              className={`resize-handle resize-${dir}`}
              onMouseDown={(e) => handleResizeStart(e, dir)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Window;
