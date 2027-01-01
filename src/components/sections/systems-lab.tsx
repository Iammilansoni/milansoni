import { WebGLBackground } from "@/components/webgl-background";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, ArrowDown } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { FlowFigure, type Flow } from "@/components/flow-figure";
const code =
  "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/";
type Stage = {
  label: string;
  path: string;
  title: string;
  description: string;
  flow: Flow;
  caption: string;
  detail: string;
  source: string;
};
const STAGES: Stage[] = [
  {
    label: "Classify",
    path: "Upload",
    title: "What kind of file is this?",
    description:
      "A reviewer uploads a regulation. MiningNiti saves the page numbers with the searchable text. A classifier then decides which document checks apply.",
    flow: ["FileText", "PDF", ["Classifier"], "Workflow", "Regulation"],
    caption: "Example upload · A regulatory document",
    detail:
      "The worker extracts tables and text, then indexes passages with their page numbers. During analysis, the coordinator waits for the classifier. A regulatory document skips the separate safety analysis. An equipment document can receive it.",
    source: "app/agents/orchestrator.py",
  },
  {
    label: "Analyse",
    path: "Upload",
    title: "Run the checks together",
    description:
      "One agent picks out names and other details while another writes a summary. A reviewer can separately request a clause-by-clause audit of a procedure.",
    flow: ["Workflow", "Regulation", ["Entities", "Summary"], "BookOpen", "Review"],
    caption: "Two tasks can run in parallel for this file",
    detail:
      "The coordinator uses asyncio.gather to collect results. For eligible categories, a safety check joins these two tasks. The compliance auditor runs on request. A failed analysis is marked so the reviewer can distinguish missing work from an empty finding.",
    source: "app/agents/orchestrator.py",
  },
  {
    label: "Question",
    path: "Ask",
    title: "Start a separate search",
    description:
      "“What does 30 CFR 75.400 say about coal dust?” A reviewer can ask this once the document is indexed. The number and the subject both matter.",
    flow: ["MessageSquare", "Question", ["75.400", "Coal dust"], "Search", "Search"],
    caption: "Illustrative question · Two clues in the same text",
    detail:
      "The chat service checks the input for attempts to override instructions and limits question length. The two clues illustrate what a reader sees. Both searches receive the question without a separate intent model.",
    source: "app/services/guardrails.py",
  },
  {
    label: "Retrieve",
    path: "Ask",
    title: "Find words and meaning",
    description:
      "Keyword search can match the clause number. Vector search can find related wording. A passage that ranks well in both lists gets a boost.",
    flow: ["Search", "Question", ["Full text", "pgvector"], "Layers", "Rank fusion"],
    caption: "Two searches · One ranked shortlist",
    detail:
      "PostgreSQL holds both indexes. Reciprocal rank fusion adds 1 / (60 + rank) for each list where a passage appears. The scores depend on position, so the two search engines can use different scales.",
    source: "app/services/hybrid_search.py",
  },
  {
    label: "Rerank",
    path: "Ask",
    title: "Read each match again",
    description:
      "A second model reads the question alongside each shortlisted passage. The five strongest matches can travel with the question to the answer model.",
    flow: ["Layers", "Up to 20", ["Cross-encoder"], "ListFilter", "Top 5"],
    caption: "Only shortlisted passages need this extra pass",
    detail:
      "The MiniLM cross-encoder scores each pair together. This is more expensive than looking up a stored vector. Limiting the input to 20 candidates keeps that work bounded.",
    source: "app/services/reranker.py",
  },
  {
    label: "Cite",
    path: "Ask",
    title: "Check the original page",
    description:
      "In the test document, page 14 says coal dust must be cleaned up. The reviewer can compare a generated answer with the wording on that page.",
    flow: ["BookOpen", "Page 14", ["Evidence"], "MessageSquare", "Answer"],
    caption: "Example source · msha_part75.pdf, page 14",
    detail:
      "The example comes from the labelled test corpus. Page numbers refer to this fixture. In the application, a server-sent event carries source information before answer text streams to the browser. A person still needs to verify the interpretation.",
    source: "tests/eval/golden_set.py",
  },
  {
    label: "Evaluate",
    path: "Build test",
    title: "Would a change break search?",
    description:
      "During a build, a test asks 12 questions with known sources. It checks how often the right passages appear in the first five results. This runs separately from a user’s chat.",
    flow: ["Database", "130 texts", ["12 queries"], "Gauge", "Recall@5"],
    caption: "Recorded recall · 95.8% against an 85% minimum",
    detail:
      "The regression test uses a local embedding model. It also verifies keyword lookup directly, because the reranker can hide a fault in one search path. Generated answers need a separate quality evaluation.",
    source: "tests/eval/test_retrieval_eval.py",
  },
];
export function SystemsLab() {
  const run = useRef<HTMLDivElement>(null);
  const [showCore, setShowCore] = useState(false);
  const [step, select] = useState(0);
  const s = STAGES[step];
  // Navigation and scrolling share one coordinate. Short screens and
  // reduced motion use the same seven buttons without the sticky runway.
  function range() {
    // Route transitions can restore scroll after React has detached the ref
    // but before the passive effect removes the window listener.
    const el = run.current;
    if (!el?.isConnected) return { start: 0, length: 0 };
    const panel = el.firstElementChild as HTMLElement;
    return {
      start: el.getBoundingClientRect().top + scrollY - 68,
      length:
        !el.hasAttribute("data-short") && getComputedStyle(panel).position === "sticky"
          ? Math.max(0, el.offsetHeight - panel.offsetHeight)
          : 0,
    };
  }
  useEffect(() => {
    const el = run.current;
    if (!el) return;
    const panel = el.firstElementChild!;
    const sync = () => {
      const { start, length } = range();
      if (length > 0)
        select(Math.min(6, Math.max(0, Math.round((6 * (window.scrollY - start)) / length))));
    };
    const measure = () => {
      el.toggleAttribute("data-short", panel.clientHeight > window.innerHeight - 67);
      sync();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(panel);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", sync);
    };
  }, []);
  function go(index: number) {
    const { start, length } = range();
    if (length > 0) window.scrollTo({ top: start + (index / 6) * length, behavior: "instant" });
    select(index);
  }
  return (
    <section className="lab" id="lab" aria-label="AI Systems Lab" ref={run}>
      <div className="lab-panel">
        <div className="row">
          <h2 className="headline">
            AI Systems <em>Lab</em>
          </h2>
          <a className="line-link" href="#evaluation">
            Skip lab <ArrowDown size={16} />
          </a>
        </div>
        <div className="stages">
          {STAGES.map((v, i) => (
            <button
              key={v.label}
              aria-label={v.label}
              aria-current={step === i ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span className="micro">0{i + 1}</span> <span>{v.label}</span>
            </button>
          ))}
        </div>
        <div className="lab-body">
          <div className="machine">
            <div className="machine-title micro">
              <p>MiningNiti &nbsp; / &nbsp; Simulation</p>
              <button
                aria-label="3D core"
                aria-pressed={showCore}
                onClick={() => setShowCore((v) => !v)}
              >
                {showCore ? "Diagram" : "3D core"}
              </button>
            </div>
            {showCore ? <WebGLBackground step={step} /> : <FlowFigure key={step} flow={s.flow} />}
            <p className="diagram-caption">{s.caption}</p>
          </div>
          <div className="lab-copy">
            <div aria-live="polite" aria-atomic="true">
              <p className="eyebrow">
                {s.path} · Stage 0{step + 1} / 07
              </p>
              <h3 key={step}>{s.title}</h3>
              <p>{s.description}</p>
            </div>
            <Dialog>
              <DialogTrigger className="line-link">
                Inspect stage <span>＋</span>
              </DialogTrigger>
              <DialogContent className="max-h-[84svh] overflow-auto bg-background">
                <DialogTitle>{s.title}</DialogTitle>
                <DialogDescription className="text-base leading-relaxed">
                  {s.detail}
                </DialogDescription>
                <a className="line-link" href={code + s.source}>
                  Inspect {s.source.split("/").pop()} ↗
                </a>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <div className="row lab-tools">
          <button disabled={!step} onClick={() => go(step - 1)} aria-label="Previous stage">
            <ArrowLeft size={18} /> Previous
          </button>
          <button onClick={() => go(0)}>
            <RotateCcw size={15} /> Replay
          </button>
          <button disabled={step === 6} onClick={() => go(step + 1)} aria-label="Next stage">
            Next <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
