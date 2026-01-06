
import { useEffect, useMemo, useState } from "react";
import { courseMap } from "./courseMap";
import Sidebar from "./Sidebar";
import Content from "./Content";

export default function App() {
  const [week, setWeek] = useState("week1");
  const [activeFile, setActiveFile] = useState(courseMap.week1.sections[0].file);

  const sections = useMemo(() => courseMap[week].sections, [week]);

  useEffect(() => {
    // reset to first section whenever week changes
    setActiveFile(courseMap[week].sections[0].file);
  }, [week]);

  return (
    <div className="appShell">
      <header className="topbar">
        <div className="topbarLeft">
          <div className="brand">
            <div className="brandDot" />
            <div>
              <div className="brandTitle">Data Engineering Course</div>
              <div className="brandSub">Week-by-week interactive notes</div>
            </div>
          </div>
        </div>

        <div className="topbarRight">
          <label className="selectLabel">
            Week
            <select
              className="select"
              value={week}
              onChange={(e) => setWeek(e.target.value)}
            >
              {Object.entries(courseMap).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="layout">
        <Sidebar
          title={courseMap[week].label}
          sections={sections}
          activeFile={activeFile}
          onSelect={setActiveFile}
        />
        <Content week={week} file={activeFile} />
      </div>
    </div>
  );
}
