import { ToolKeys } from "./tool-keys";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Database,
  Layers3,
  Monitor,
  Server,
  Workflow,
} from "lucide-react";

const skills = [
  {
    name: "Backend & APIs",
    icon: Server,
    tools: ["REST APIs", "OpenAPI", "asyncio", "Node.js"],
    layers: ["User request", "Schema validation", "Validated payload"],
    title: "Checking every API call",
    detail:
      "I used schema rules and a local model to extract API parameters. In testing, invented values fell from 55 to 1 per 100 requests.",
    project: "NLPForge",
    slug: "nlpforge-tester",
  },
  {
    name: "Multi-agent AI",
    icon: Layers3,
    tools: ["Hybrid RAG", "LangGraph", "LangSmith", "FAISS"],
    layers: ["Document upload", "Parallel agents", "Compliance audit"],
    title: "Coordinating five agents",
    detail:
      "A classifier chooses which checks to run. Three agents handle safety, entities and summaries in parallel. A fifth compares documents with regulations on request.",
    project: "MiningNiti",
    slug: "miningniti",
  },
  {
    name: "ML & evaluation",
    icon: BrainCircuit,
    tools: ["pandas", "scikit-learn", "ROC-AUC", "Recall@5"],
    layers: ["Course activity", "Risk estimate", "Advisor review"],
    title: "When to ask an advisor",
    detail:
      "I ran the dropout model 30 times per prediction to measure uncertainty. On synthetic data, that check sent 28.4% of cases to an advisor for review.",
    project: "HATF Early Warning",
    slug: "hatf-lms-early-warning",
  },
  {
    name: "Data & security",
    icon: Database,
    tools: ["SQL", "pgvector", "MongoDB", "JWT", "RBAC"],
    layers: ["User identity", "Row policy", "Permitted records"],
    title: "Keeping client data separate",
    detail:
      "I put tenant checks in PostgreSQL using row-level security. In NLPForge, I tested that users could only reach their own data across 43 endpoints.",
    project: "NLPForge",
    slug: "nlpforge-tester",
  },
  {
    name: "Product interfaces",
    icon: Monitor,
    tools: ["React", "Next.js"],
    layers: ["Risk score", "Contributing signals", "Student profile"],
    title: "Explaining a risk score",
    detail:
      "I built a Next.js dashboard where advisors can trace a prediction to a student’s activity and see which scores need human review. The demo uses synthetic data.",
    project: "HATF Early Warning",
    slug: "hatf-lms-early-warning",
  },
  {
    name: "Testing & deployment",
    icon: Workflow,
    tools: ["CI/CD", "AWS", "Vitest", "Vercel", "Linux"],
    layers: ["Labelled queries", "Recall check", "Build decision"],
    title: "Catching search regressions",
    detail:
      "I made retrieval quality part of the MiningNiti build. If Recall@5 falls below 0.85 on the labelled test set, the pipeline blocks the change.",
    project: "MiningNiti",
    slug: "miningniti",
  },
] as const;

type Skill = (typeof skills)[number];

function StackDiagram({ layers }: Pick<Skill, "layers">) {
  return (
    <svg viewBox="0 0 540 260" className="stack-diagram" aria-hidden>
      <defs>
        <linearGradient id="plate" x2="1" y2="1">
          <stop stopColor="#1e464b" />
          <stop offset=".5" stopColor="#143239" />
          <stop offset="1" stopColor="#091518" />
        </linearGradient>
        <pattern id="mesh" width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 8 16 0 32 8 16 16Z" stroke="#88cbd0" strokeWidth=".52" fill="none" />
        </pattern>
      </defs>
      <g stroke="#9fced0" strokeDasharray="3 5" opacity=".46">
        {[37, 149, 261].map((x) => (
          <path key={x} d={`M${x} 16v225`} />
        ))}
      </g>
      {layers.map((label, i) => (
        <g key={label} transform={`translate(149 ${190 - i * 60})`}>
          <g className="stack-plate" style={{ animationDelay: i * 80 + "ms" }}>
            <path d="M-112 0 0 56 112 0v6L0 62 -112 6Z" fill="#12292d" stroke="#76b7bd" />
            <path d="M-112 0 0 -56 112 0 0 56Z" stroke="#95e9ed" fill="url(#plate)" />
            <path d="M-112 0 0 -56 112 0 0 56Z" fill="url(#mesh)" />
            <path
              d="M-40 0 0 -20 40 0 0 20Z"
              fill="#90eaf0"
              fillOpacity={0.14 + i * 0.26}
              stroke="#a9f6fc"
            />
            <path d="M-15 0 0 -7 15 0 0 7Z" fill="#deffff" />
            <path d="M112 0h54" stroke="#95e9ed" />
            <circle cx="112" r="3" fill="#beffff" />
            <text x="180" y="6" fill="#e5eeee" fontSize="18" letterSpacing="-.5">
              {label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export function TechStackSection() {
  const [selected, setSelected] = useState(0);
  const skill = skills[selected];
  return (
    <section id="skills" className="chapter paper skills" aria-labelledby="skills-heading">
      <div className="row">
        <h2 className="headline" id="skills-heading">
          Technical <em>skills</em>
        </h2>
        <a className="line-link" href="/work/miningniti#lab">
          Explore the AI lab <ArrowRight size={17} />
        </a>
      </div>
      <ToolKeys />
      <div className="skill-browser">
        <div role="group" aria-label="Choose a skill to see an example" className="skill-list">
          {skills.map(({ name, icon: Icon, tools }, i) => (
            <button
              key={name}
              type="button"
              onClick={() => setSelected(i)}
              aria-pressed={selected === i}
              aria-controls="skill-example"
            >
              <Icon strokeWidth={1.5} aria-hidden />
              <span>
                {name}
                <small>{tools.join(" · ")}</small>
              </span>
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </button>
          ))}
        </div>
        <div id="skill-example" aria-live="polite" aria-atomic="true">
          <article key={skill.name}>
            <div className="micro">
              <span>{skill.project}</span>{" "}
              <span>
                0{selected + 1} / 0{skills.length}
              </span>
            </div>
            <StackDiagram layers={skill.layers} />
            <h3>{skill.title}</h3>
            <p>{skill.detail}</p>
            <Link className="line-link" to="/work/$slug" params={{ slug: skill.slug }}>
              Read case study <ArrowUpRight size={17} />
            </Link>
          </article>
        </div>
      </div>
      <div className="other-tools">
        <dl>
          <div>
            <dt>API design</dt>
            <dd>Express.js, Uvicorn, dependency injection, streaming APIs (SSE), rate limiting</dd>
          </div>
          <div>
            <dt>Database operations</dt>
            <dd>
              Alembic migrations, full-text search, indexing, row-level security, transactions,
              connection pooling, Supabase
            </dd>
          </div>
          <div>
            <dt>LLM APIs</dt>
            <dd>OpenAI, Anthropic, Gemini, Groq, NVIDIA NIM, Ollama</dd>
          </div>
          <div>
            <dt>Retrieval &amp; quality</dt>
            <dd>
              Vector search, reranking with FlashRank, retrieval evaluation, unit and integration
              testing
            </dd>
          </div>
          <div>
            <dt>Operations</dt>
            <dd>Docker Compose, structured logging, Git, Hugging Face Spaces</dd>
          </div>
          <div>
            <dt>Additional languages</dt>
            <dd>TypeScript, JavaScript</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
