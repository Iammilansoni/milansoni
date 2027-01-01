import { useState, useEffect } from "react";
import {
  FileText,
  Database,
  Split,
  ClipboardCheck,
  Search,
  Layers,
  MessagesSquare,
  Server,
  Pause,
  Play,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import { paths } from "./project-pipeline";
import type { Stage } from "./pipeline";

const mine: { label: string; stages: Stage[] }[] = [
  {
    label: "Process a file",
    stages: [
      {
        name: "Upload",
        icon: FileText,
        title: "Save the original",
        detail:
          "The Next.js dashboard sends a file to FastAPI. The service verifies the user, stores the file and queues the work so the browser can return before analysis finishes.",
      },
      {
        name: "Index pages",
        icon: Database,
        title: "Keep each passage tied to its page",
        detail:
          "The worker extracts text and tables, using OCR for scanned pages. PostgreSQL holds the passages, page numbers and vector embeddings used in search.",
      },
      {
        name: "Classify",
        icon: Split,
        title: "Choose the checks",
        detail:
          "The classifier identifies the kind of document. The coordinator uses that category to decide whether the safety check applies.",
      },
      {
        name: "Analyse",
        icon: ClipboardCheck,
        title: "Run independent tasks together",
        detail:
          "Entity extraction and summarisation run alongside any safety check. A separate compliance review compares a procedure with selected clauses when a reviewer requests it.",
      },
    ],
  },
  {
    label: "Ask a question",
    stages: [
      {
        name: "Question",
        icon: Server,
        title: "Check the request",
        detail:
          "FastAPI validates the question. The chat service looks for evidence in documents the user is allowed to search.",
      },
      {
        name: "Search",
        icon: Search,
        title: "Combine two searches",
        detail:
          "PostgreSQL finds matching words and clause numbers. The pgvector extension finds passages with similar meaning. Reciprocal rank fusion combines their positions in both lists.",
      },
      {
        name: "Rerank",
        icon: Layers,
        title: "Read the best matches together",
        detail:
          "A cross-encoder scores question and passage pairs. Up to five passages from the shortlist supply context to the language model.",
      },
      {
        name: "Answer",
        icon: MessagesSquare,
        title: "Send the evidence first",
        detail:
          "FastAPI streams source details, then text, then a completion event. The reviewer can open the original page and compare the answer with the clause.",
      },
    ],
  },
];
const labels: Record<string, string[][]> = {
  miningniti: [
    ["FastAPI", "PostgreSQL", "Router", "Async tasks"],
    ["FastAPI", "pgvector + text", "Cross-encoder", "SSE stream"],
  ],
  "nlpforge-tester": [["User request", "API templates", "Field rules + LLM", "Schema checks"]],
  "hatf-lms-early-warning": [
    ["Weekly features", "Temporal model", "30 passes", "Advisor dashboard"],
  ],
};
export function ArchitectureGraph({ slug }: { slug: string }) {
  const [branch, choose] = useState(0);
  const [step, select] = useState(0);
  const [playing, play] = useState(false);
  const options = slug === "miningniti" ? mine : [paths[slug]];
  const { label, stages } = options[branch];
  const current = stages[step];
  const last = step === stages.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (last) play(false);
      else select(step + 1);
    }, 4800);
    return () => clearTimeout(timer);
  }, [playing, step, last]);
  return (
    <div className="blueprint">
      <div className="plan-head">
        <div role="group" aria-label="Workflow">
          {options.length === 1 ? (
            <span>{label}</span>
          ) : (
            options.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={i === branch}
                onClick={() => {
                  choose(i);
                  select(0);
                  play(false);
                }}
              >
                {label}
              </button>
            ))
          )}
        </div>
        <button
          onClick={() => {
            if (last) select(0);
            play(!playing);
          }}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
          {playing ? "Pause" : "Simulate"}
        </button>
      </div>
      <div className="plan-flow" role="group" aria-label={label}>
        {stages.map(({ icon: Icon, name }, i) => (
          <button
            key={name}
            onClick={() => {
              select(i);
              play(false);
            }}
            aria-pressed={i === step}
            data-done={i < step}
          >
            <Icon size={26} strokeWidth={1.6} />
            <b>{name}</b>
            <small>{labels[slug][branch][i]}</small>
            {i < stages.length - 1 && <ArrowRight className="edge" aria-hidden />}
          </button>
        ))}
      </div>
      <div className="plan-note">
        <span className="eyebrow">0{step + 1} / 04</span>
        <div aria-live="polite" key={current.name}>
          <h3>{current.title}</h3>
          <p>{current.detail}</p>
        </div>
        <button
          aria-label={last ? "Restart diagram" : "Next component"}
          onClick={() => {
            play(false);
            select(last ? 0 : step + 1);
          }}
        >
          {last ? <RotateCcw /> : <ArrowRight />}
        </button>
      </div>
    </div>
  );
}
