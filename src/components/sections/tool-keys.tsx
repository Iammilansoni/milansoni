import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  SiPython,
  SiFastapi,
  SiPydantic,
  SiSqlalchemy,
  SiPostgresql,
  SiRedis,
  SiCelery,
  SiLangchain,
  SiPytorch,
  SiPytest,
  SiDocker,
  SiGithubactions,
} from "react-icons/si";

const tools = [
  {
    name: "Python",
    icon: SiPython,
    color: "#326d9a",
    source: "MiningNiti",
    href: "/work/miningniti",
    example: "I used asyncio to run independent AI agents in parallel and isolate failures.",
  },
  {
    name: "FastAPI",
    icon: SiFastapi,
    color: "#008575",
    source: "MiningNiti",
    href: "/work/miningniti",
    example: "I built 38 REST endpoints with JWT checks, rate limits and streamed responses.",
  },
  {
    name: "Pydantic v2",
    icon: SiPydantic,
    color: "#c12f61",
    source: "NLPForge",
    href: "/work/nlpforge-tester",
    example:
      "I validated extracted values against typed schemas before returning a proposed API request.",
  },
  {
    name: "SQLAlchemy 2.0",
    icon: SiSqlalchemy,
    color: "#a22d28",
    source: "nTheta Works",
    href: "#ntheta",
    example:
      "I modelled PostgreSQL data for async services and managed 18 migrations with Alembic.",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#34648b",
    source: "MiningNiti",
    href: "/work/miningniti",
    example:
      "I combined full-text and vector indexes so exact terms and related phrases both count.",
  },
  {
    name: "Redis",
    icon: SiRedis,
    color: "#bb382a",
    source: "nTheta Works",
    href: "#ntheta",
    example:
      "I used a Redis vector index to find API test templates by meaning, then reranked the matches.",
  },
  {
    name: "Celery",
    icon: SiCelery,
    color: "#558327",
    source: "nTheta Works",
    href: "#ntheta",
    example:
      "I moved long-running work into background workers so API requests could return promptly.",
  },
  {
    name: "LangChain",
    icon: SiLangchain,
    color: "#205a53",
    source: "Om Logistics",
    href: "#om-logistics",
    example:
      "I paired LangChain with FAISS to help staff find related records across logistics documents.",
  },
  {
    name: "PyTorch",
    icon: SiPytorch,
    color: "#d74521",
    source: "HATF Early Warning",
    href: "/work/hatf-lms-early-warning",
    example:
      "I ran repeated predictions with dropout enabled to estimate how uncertain each score was.",
  },
  {
    name: "pytest",
    icon: SiPytest,
    color: "#1479ac",
    source: "NLPForge",
    href: "/work/nlpforge-tester",
    example:
      "I wrote 94 tests covering individual functions, API behaviour and PostgreSQL integration.",
  },
  {
    name: "Docker",
    icon: SiDocker,
    color: "#126bd6",
    source: "nTheta Works",
    href: "#ntheta",
    example: "I configured six services in Docker Compose with health checks for each container.",
  },
  {
    name: "GitHub Actions",
    icon: SiGithubactions,
    color: "#3157ad",
    source: "MiningNiti",
    href: "/work/miningniti",
    example: "I added a retrieval check to CI so a drop in search quality can stop a release.",
  },
] as const;

export function ToolKeys() {
  const [active, setActive] = useState(0);
  const current = tools[active];
  return (
    <div className="tool-keys">
      <div
        className="key-grid"
        role="group"
        aria-label="Select a technology to see where I used it"
      >
        {tools.map(({ name, icon: Icon, color }, index) => (
          <button
            type="button"
            key={name}
            aria-controls="tool-evidence"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <span className="key-face">
              <Icon aria-hidden color={color} />
              {name}
            </span>
          </button>
        ))}
      </div>
      <div id="tool-evidence" aria-live="polite" aria-atomic="true">
        <span className="micro">In practice</span>
        <p key={current.name}>
          <strong>{current.name}</strong> {current.example}
        </p>
        <a className="line-link" href={current.href}>
          {current.source}
          <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  );
}
