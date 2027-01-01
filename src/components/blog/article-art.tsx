import { FlowFigure, type Flow } from "@/components/flow-figure";
const illustrations: Record<
  string,
  { color: string; ink: string; mode: number; flow: Flow; caption: string }
> = {
  "hybrid-rag-pipeline-zero-cost": {
    color: "#a5f7cd",
    ink: "#073932",
    mode: 0,
    flow: ["Search", "Query", ["Keywords", "Vectors"], "Layers", "Rank fusion"],
    caption:
      "Both searches return ranked passages. Rank fusion combines the lists before reranking.",
  },
  "building-multi-agent-ai": {
    color: "#ffd697",
    ink: "#502313",
    mode: 1,
    flow: ["Workflow", "Classifier", ["Entities", "Summary", "Safety*"], "BookOpen", "Report"],
    caption:
      "After classification, the tasks can run together. The safety check only runs for eligible categories.",
  },
  "langgraph-multi-agent-state-machine": {
    color: "#cfbdff",
    ink: "#301b60",
    mode: 2,
    flow: ["Boxes", "Draft", ["Complete", "Missing fields"], "Workflow", "Decision"],
    caption:
      "A draft takes one of two paths. A complete draft proceeds to review. An incomplete draft needs input.",
  },
  "rsc-streaming-llms-nextjs": {
    color: "#ace6ff",
    ink: "#0d3860",
    mode: 3,
    flow: ["Server", "FastAPI", ["SSE stream"], "Monitor", "Browser"],
    caption:
      "One HTTP response carries successive events. The browser renders sources first, then adds text as it arrives.",
  },
  "opentelemetry-fastapi-async-tracing": {
    color: "#ffb4b9",
    ink: "#521a32",
    mode: 4,
    flow: ["Server", "FastAPI", ["Pool wait", "SQL call", "Formatting"], "Activity", "Trace"],
    caption:
      "A trace groups timed operations under one request. The start and end times show where each operation fits.",
  },
};
export function ArticleFlow({ slug }: { slug: string }) {
  const art = illustrations[slug];
  return art ? (
    <figure className="inline-figure">
      <FlowFigure flow={art.flow} />
      <figcaption>{art.caption}</figcaption>
    </figure>
  ) : null;
}
export function ArticleArt({ slug }: { slug: string }) {
  const { color, ink, mode } =
    illustrations[slug] ?? illustrations["hybrid-rag-pipeline-zero-cost"];
  return (
    <svg className="story-art" viewBox="0 0 560 350" aria-hidden="true">
      <rect width="560" height="350" fill={ink} />
      <g stroke={color} fill="none">
        {Array.from({ length: 44 }, (_, i) => {
          const d = i * 4;
          switch (mode) {
            case 0:
              return (
                <g key={i}>
                  <path
                    d={`M-10 ${40 + d} C150 ${-30 + d} 225 ${400 - d} 350 ${215 - d * 0.5} S480 ${190 + d} 590 ${22 + d}`}
                  />
                  <path
                    opacity=".55"
                    d={`M-20 ${350 - d} C190 ${310 - d} 260 ${-100 + d} 390 ${175 + d * 0.75} S490 ${160 + d} 580 ${210 + d}`}
                  />
                </g>
              );
            case 1:
              return (
                <path
                  key={i}
                  d={`M280 ${15 + d} l175 76 -175 76 -175 -76 Z`}
                  strokeWidth={i % 11 === 0 ? 3 : 1}
                  opacity={i % 11 < 7 ? 1 : 0.2}
                />
              );
            case 2:
              return (
                <ellipse
                  key={i}
                  cx="280"
                  cy="175"
                  rx="179"
                  ry="83"
                  transform={`rotate(${i * 4} 280 175)`}
                />
              );
            case 3:
              return (
                <path
                  key={i}
                  d={`M${i * 14} 0 v${88 + 65 * Math.sin(i / 7)} l-32 44 v224`}
                  strokeWidth={i % 7 === 0 ? 5 : 1}
                />
              );
            default:
              return (
                <path
                  key={i}
                  d={`M-10 ${80 + d} h120 l35 -26 50 50 72 ${-120 + i * 2} 38 136 65 -92 43 52 H570`}
                />
              );
          }
        })}
      </g>
    </svg>
  );
}
