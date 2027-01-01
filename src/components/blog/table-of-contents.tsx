import { generateId } from "@/lib/articles";
import { useEffect, useMemo, useState } from "react";
type TocItem = {
  id: string;
  text: string;
  level: number;
};

function extractHeadings(markdown: string): TocItem[] {
  const headings: TocItem[] = [];
  const lines = markdown.split("\n");
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[*_`]/g, "").trim();
      headings.push({ id: generateId(text), text, level });
    }
  }

  return headings;
}

export function TableOfContents({ markdown }: { markdown: string }) {
  const headings = useMemo(() => extractHeadings(markdown), [markdown]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const nodes = headings.map((h) => document.getElementById(h.id));
    function sync() {
      let id = "";
      for (const node of nodes) if (node && node.getBoundingClientRect().top <= 150) id = node.id;
      setActive(id);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [headings]);
  return (
    <nav aria-label="In this article" className="contents">
      <p className="eyebrow">In this article</p>
      {headings.map(({ id, text }) => (
        <a key={id} href={"#" + id} aria-current={id === active ? "location" : undefined}>
          {text}
        </a>
      ))}
    </nav>
  );
}
