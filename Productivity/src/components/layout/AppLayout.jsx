// components/layout/AppLayout.jsx - Reusable app layouts
export const SidebarLayout = ({ sidebar, main, sidebarWidth = 240 }) => (
  <div className="sidebar-layout" style={{ display: "flex", height: "100%" }}>
    <div
      className="sidebar"
      style={{
        width: `${sidebarWidth}px`,
        borderRight: "1px solid #e5e7eb",
        overflow: "auto",
      }}
    >
      {sidebar}
    </div>
    <div className="main-content" style={{ flex: 1, overflow: "auto" }}>
      {main}
    </div>
  </div>
);

export const SplitPaneLayout = ({ left, right, initialSplit = 50 }) => {
  const [split, setSplit] = useState(initialSplit);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="split-pane" style={{ display: "flex", height: "100%" }}>
      <div style={{ width: `${split}%`, overflow: "auto" }}>{left}</div>
      <div
        className="split-handle"
        style={{
          width: "8px",
          background: "#e5e7eb",
          cursor: "col-resize",
          position: "relative",
        }}
        onMouseDown={() => setIsDragging(true)}
      />
      <div style={{ width: `${100 - split}%`, overflow: "auto" }}>{right}</div>
    </div>
  );
};

export const TabbedLayout = ({ tabs, defaultTab }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div
      className="tabbed-layout"
      style={{ height: "100%", display: "flex", flexDirection: "column" }}
    >
      <div
        className="tab-headers"
        style={{ display: "flex", borderBottom: "1px solid #e5e7eb" }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-header ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "12px 24px",
              background: activeTab === tab.id ? "#f3f4f6" : "transparent",
              border: "none",
              borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "none",
              cursor: "pointer",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-content" style={{ flex: 1, overflow: "auto" }}>
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};
