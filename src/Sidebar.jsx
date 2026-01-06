
export default function Sidebar({ title, sections, activeFile, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebarHeader">
        <div className="sidebarTitle">{title}</div>
        <div className="sidebarHint">Select a section</div>
      </div>

      <nav className="nav">
        {sections.map((s) => {
          const isActive = s.file === activeFile;
          return (
            <button
              key={s.file}
              className={"navItem " + (isActive ? "active" : "")}
              onClick={() => onSelect(s.file)}
              title={s.label}
            >
              <span className="navDot" />
              <span className="navText">{s.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
