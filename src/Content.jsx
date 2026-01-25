
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Content({ week, file }) {
  const [content, setContent] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}content/${week}/${file}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to load content: ${week}/${file}`);
        return r.text();
      })
      .then((t) => {
        const trimmed = (t || "").trimStart().toLowerCase();
        // In dev, unknown static paths may return index.html (200 OK), which looks like empty content.
        if (trimmed.startsWith("<!doctype") || trimmed.startsWith("<html")) {
          throw new Error(`Content file not found: ${week}/${file}`);
        }
        setContent(t);
      })
      .catch((e) => setContent(`# Error\n\n${e.message}`));
  }, [week, file]);

  return (
    <main className="content">
      <div className="contentInner">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </div>
    </main>
  );
}
