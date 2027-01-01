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

type Stage = {
  id: string;
  kicker: string;
  label: string;
  title: string;
  blurb: string;
  points: string[];
  /** The uncomfortable part. Included deliberately. */
  note?: string;
  metrics?: { value: string; label: string }[];
  tech: string[];
  source: { label: string; href: string };
};

const STAGES: Stage[] = [
  {
    id: "understanding",
    kicker: "01",
    label: "Query Understanding",
    title: "Bound the input before it reaches anything expensive",
    blurb:
      "The cheapest place to stop a bad request is before it touches a model. Everything here runs ahead of retrieval.",
    points: [
      "Prompt-injection input filtering — instruction override, role-play, and system-prompt extraction attempts are rejected up front.",
      "A hard 1,500-character query cap. Anything longer returns a 422 before it reaches retrieval, rather than quietly costing tokens.",
      "Rate limiting at 120 requests/minute per IP via slowapi, applied as a default limit rather than per-route opt-in.",
    ],
    tech: ["FastAPI", "Pydantic v2", "slowapi"],
    source: {
      label: "input validation",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/guardrails.py",
    },
  },
  {
    id: "retrieval",
    kicker: "02",
    label: "Hybrid Retrieval",
    title: "Two independent signals, fused — because vectors alone miss clause numbers",
    blurb:
      "Semantic search finds related language. Full-text search catches exact phrases and clause numbers. The pipeline combines both sets of results.",
    points: [
      "Embeddings: Gemini gemini-embedding-001 at 768 dimensions, into pgvector with an HNSW index for cosine similarity.",
      "Lexical arm: PostgreSQL full-text search — ts_rank_cd over a GIN tsvector.",
      "Fusion: Reciprocal Rank Fusion at k=60, which merges two ranked lists without needing their scores to be on a comparable scale.",
      "Over-fetch 20 candidates here, so the reranker downstream has something to actually choose between.",
    ],
    note: "Short questions scored poorly against long passages with trigram similarity. I switched to full-text search so exact terms still carry weight when the passage contains hundreds of other words.",
    tech: ["pgvector", "HNSW", "GIN tsvector", "RRF k=60"],
    source: {
      label: "search implementation",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/hybrid_search.py",
    },
  },
  {
    id: "reranking",
    kicker: "03",
    label: "Cross-Encoder Rerank",
    title: "Re-score the shortlist with a model that reads query and passage together",
    blurb:
      "Bi-encoders embed the query and the document separately and compare vectors. A cross-encoder reads both at once. Slower per pair, materially more accurate — which is why it only runs on 20 candidates, not the corpus.",
    points: [
      "ms-marco-MiniLM-L-6-v2 through sentence-transformers, narrowing 20 candidates to the top 5.",
      "Runs on CPU. No GPU in the deployment, and none needed at this corpus size.",
    ],
    note: "Reranking is also the single best way to hide a broken retriever. Disabling the lexical arm entirely left every aggregate retrieval metric unchanged — the cross-encoder simply compensated. A green dashboard could not tell working hybrid search from half-dead hybrid search.",
    tech: ["sentence-transformers", "ms-marco-MiniLM-L-6-v2"],
    source: {
      label: "reranking code",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/reranker.py",
    },
  },
  {
    id: "router",
    kicker: "04",
    label: "Agent Router",
    title: "One classification decides which agents run at all",
    blurb:
      "Routing is not a formality here — the classifier's output is load-bearing. It runs first and alone, because everything downstream branches on it.",
    points: [
      "Classifier on Groq gpt-oss-120b, sorting documents into safety, regulatory, equipment, or geological.",
      "The category gates execution: a document classified equipment skips the hazard screen entirely, so it never pays for an analysis it does not need.",
      "The taxonomy was deliberately collapsed from nine categories to four. A finer label that nothing downstream branches on is just a more expensive label.",
    ],
    tech: ["Groq", "gpt-oss-120b", "asyncio"],
    source: {
      label: "classifier",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/agents/classifier.py",
    },
  },
  {
    id: "agents",
    kicker: "05",
    label: "Specialized Agents",
    title: "Five agents, four providers, one coordinator that is not an agent",
    blurb:
      "Four run on upload; the fifth runs only when asked. Splitting the work by cognitive task gives each step its own prompt, its own model, and its own failure boundary.",
    points: [
      "Safety Analyzer (Mistral magistral-small), Entity Extractor and Summarizer (NVIDIA NIM nemotron-3.5-super-vl-120b-a12b with thinking disabled for fast JSON) run concurrently under asyncio.gather() once the classifier returns.",
      "Compliance Auditor (Groq) runs on demand and returns a per-clause Pass / Fail / Not Addressed matrix — a shape someone can act on, not a paragraph to re-read.",
      "Per-call quota failover: Entity Extractor and Summarizer fail over from NVIDIA NIM to Groq; Classifier, Safety Analyzer, and Compliance Auditor automatically fail over to NVIDIA NIM / Groq when free-tier rate or quota limits hit.",
      "Each agent catches its own exceptions and records degraded sections explicitly rather than swallowing failures.",
    ],
    note: "Retry logic originally existed in both the orchestrator and the agent base class. Composed, they reached nine attempts and minutes of sleep per agent on a single failure. It now lives in exactly one place.",
    metrics: [
      { value: "5", label: "Agents" },
      { value: "4", label: "Providers" },
      { value: "$0/mo", label: "Free-Tier Infra" },
    ],
    tech: ["NVIDIA NIM", "Groq", "Mistral", "asyncio"],
    source: {
      label: "agent orchestration",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/agents/orchestrator.py",
    },
  },
  {
    id: "reasoning",
    kicker: "06",
    label: "Grounded Generation",
    title: "Answers that cite their source, and refuse when the source isn't there",
    blurb:
      "Generation is constrained to the retrieved context. The interesting behaviour is what happens when the context does not contain the answer.",
    points: [
      "Streamed over SSE with inline [Document, Page X] citations, so a claim can be checked against a page rather than trusted.",
      "The system prompt forbids answering beyond retrieved context.",
    ],
    note: "In the demo, asking about a manager's duties gets a model that says those duties are not in the retrieved context and offers the owner's duties instead — with citations. That looks like a miss and is actually the guardrail working: a near-miss is reported as a near-miss rather than confabulated into an answer.",
    tech: ["SSE streaming", "Citation grounding"],
    source: {
      label: "answer generation",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/chat_service.py",
    },
  },
  {
    id: "evaluation",
    kicker: "07",
    label: "Evaluation Gate",
    title: "The stage most portfolios skip — and the one that blocks the build",
    blurb:
      "RAG fails in two distinct ways: retrieval brings back the wrong thing, or generation mishandles the right thing. A single end-to-end score hides which. So they are measured separately, and retrieval is gated in CI.",
    points: [
      "12 labelled queries over a 130-chunk corpus, scored on every CI run with a local sentence-transformers model — no API keys, deterministic.",
      "Direct guards that the lexical index returns rows and can distinguish 30 CFR 75.323 from 75.400. Those are the tests that fail when it actually breaks.",
      "Generation quality (faithfulness, answer relevancy) is LLM-judged and run on demand rather than in CI, because it needs a key.",
    ],
    note: "A 130-chunk corpus is small, and perfect scores mean the gate is working, not that retrieval is solved. Its job is to fail loudly on a regression.",
    metrics: [
      { value: "1.000", label: "Hit Rate@5 · floor 0.90" },
      { value: "0.958", label: "Recall@5 · floor 0.85" },
      { value: "0.968", label: "nDCG@5 · floor 0.75" },
    ],
    tech: ["pytest", "GitHub Actions", "pgvector"],
    source: {
      label: "retrieval tests",
      href: "https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/tests/eval/test_retrieval_eval.py",
    },
  },
];

const walkthrough = [
  [
    "Find the safety inspection checklist.",
    "The pipeline checks the question before it spends time on retrieval.",
    ["Subject", "Inspections"],
    ["Intent", "Find checklist"],
  ],
  [
    "Find the right passages",
    "Vector search finds related language. Full-text search catches precise clause numbers.",
    ["Semantic", "768 dimensions"],
    ["Lexical", "Inspection checklist"],
  ],
  [
    "Read the shortlist again",
    "A cross-encoder reads the question alongside each candidate. Only the five most relevant passages move forward.",
    ["Candidates", "20 passages"],
    ["Context", "5 passages"],
  ],
  [
    "Choose a path",
    "At upload, a classifier identifies the document type. A safety regulation takes a different path from an equipment manual.",
    ["Classification", "Safety"],
    ["Route", "Hazard review"],
  ],
  [
    "Run independent checks",
    "The safety, entity and summary agents work in parallel. A separate auditor compares clauses on request.",
    ["Parallel", "3 analyses"],
    ["On demand", "Compliance"],
  ],
  [
    "Keep the source in view",
    "The answer must point back to a document and page. If the passage lacks the requested evidence, the system says so.",
    ["Evidence", "Inspection checklist"],
    ["Output", "Cited passage"],
  ],
  [
    "Test retrieval separately",
    "A regression on the labelled set blocks the build. Generation quality gets its own evaluation.",
    ["Recall@5", "0.958 / floor 0.85"],
    ["CI retrieval", "Pass · 12 queries"],
  ],
] as const;

function Diagram({ step }: { step: number }) {
  const ranked = step === 2;
  return (
    <svg className="diagram" aria-hidden viewBox="0 0 480 220" fill="none">
      <g stroke="currentColor" opacity=".3">
        <path d="M30 110H450M240 10V210" strokeDasharray="2 6" />
        {[50, 100, 146].map((r) => (
          <ellipse key={r} cx="240" cy="110" rx={r * 1.25} ry={r * 0.61} />
        ))}
      </g>
      {Array.from({ length: 50 }, (_, i) => {
        const a = i * 2.4,
          r = 48 + Math.sqrt(i) * 17;
        const near = step === 1 && i % 3 === 0;
        return (
          <circle
            key={i}
            cx={(240 + Math.cos(a) * r * 1.26).toFixed(3)}
            cy={(110 + Math.sin(a) * r * 0.62).toFixed(3)}
            r={near ? 2.7 : 1.3}
            fill={near ? "var(--accent)" : "currentColor"}
            opacity={near ? 1 : 0.48}
            style={{ transform: near ? "scale(.67)" : "none" }}
          />
        );
      })}
      {Array.from({ length: 7 }, (_, i) => {
        const shift = i - 3,
          order = ranked ? [3, 0, 4, 1, 6, 2, 5][i] : i;
        const spread = step >= 3;
        const x = spread ? 240 + shift * 58 : 240;
        const y = spread ? 110 + Math.sin((i * Math.PI) / 3) * 17 : 110 + (order - 3) * 19;
        const active = step === 4 ? i >= 2 && i <= 4 : step === i;
        return (
          <g key={i} style={{ transform: `translate(${x}px,${y}px) scale(${spread ? 0.38 : 1})` }}>
            <path
              d="M-75 0 0-26 75 0v7L0 33-75 7Z"
              fill="var(--background)"
              stroke={active ? "var(--accent)" : "#82898c"}
            />
            <path
              d="M-75 0 0-26 75 0 0 26Z"
              fill={active ? "var(--accent)" : "var(--secondary)"}
              stroke={active ? "var(--accent)" : "#a6a9ac"}
            />
            <path d="M-25 0 0-9 25 0 0 9Z" stroke={active ? "var(--background)" : "currentColor"} />
          </g>
        );
      })}
      {step === 6 && <path d="m392 61 13 13 28-31" stroke="var(--accent)" strokeWidth="3" />}
    </svg>
  );
}

export function SystemsLab() {
  const run = useRef<HTMLDivElement>(null);
  const [showCore, setShowCore] = useState(false);
  const [step, select] = useState(0);
  const s = STAGES[step],
    [heading, description, input, output] = walkthrough[step];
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
          <a className="line-link" href="#case-contact">
            Skip lab <ArrowDown size={16} />
          </a>
        </div>
        <div className="stages">
          {STAGES.map((v, i) => (
            <button
              key={v.id}
              aria-label={v.label}
              aria-current={step === i ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span className="micro">{v.kicker}</span> <span>{v.label}</span>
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
            {showCore ? <WebGLBackground step={step} /> : <Diagram step={step} />}
            <div className="io">
              {[input, output].map(([label, value]) => (
                <div key={label}>
                  <small className="micro">{label}</small>
                  {value}
                </div>
              ))}
            </div>
          </div>
          <div className="lab-copy">
            <p className="micro">
              {s.kicker} &nbsp; / &nbsp; {s.label}
            </p>
            <h3 key={step}>{heading}</h3>
            <p>{description}</p>
            <Dialog>
              <DialogTrigger className="line-link">
                Inspect stage <span>＋</span>
              </DialogTrigger>
              <DialogContent className="max-h-[84svh] overflow-auto bg-background">
                <DialogTitle>{s.label}</DialogTitle>
                <DialogDescription>{s.tech.join(" · ")}</DialogDescription>
                <ul className="list-disc pl-5 space-y-3 text-sm leading-relaxed">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {s.note && <p className="text-sm text-muted-foreground">{s.note}</p>}
                {s.metrics?.map((m) => (
                  <p key={m.label}>
                    {m.value} · {m.label}
                  </p>
                ))}
                <a href={s.source.href} className="line-link">
                  Read {s.source.label} ↗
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
