import { Layers, Database, ScanSearch, ListOrdered } from "lucide-react";
import { Pipeline } from "./pipeline";

const search = [
  {
    name: "FastAPI",
    icon: ScanSearch,
    title: "Describe the test",
    detail:
      "A QA engineer can describe what an API should do, even if they don’t know the name of the saved template.",
  },
  {
    name: "Ollama",
    icon: Layers,
    title: "Encode the intent",
    detail:
      "I used Ollama embeddings to represent the request and the templates in the same vector space. Similar tasks can match even when their wording differs.",
  },
  {
    name: "Redis",
    icon: Database,
    title: "Find likely matches",
    detail:
      "The HNSW index in Redis finds nearby template vectors. That narrows the search before the more expensive comparison.",
  },
  {
    name: "FlashRank",
    icon: ListOrdered,
    title: "Rank the shortlist",
    detail:
      "FlashRank reads each candidate together with the original request. I used it only on the shortlist so the QA team could review the closest matches first.",
  },
];

export function InternshipStudy() {
  return (
    <section className="internship-study" aria-labelledby="qa-study">
      <div>
        <p className="micro">nTheta Works · Case study</p>
        <h4 id="qa-study">
          Finding the right <em>API test</em>
        </h4>
        <p>
          QA engineers needed to reuse tests across eight model providers. I built a Next.js
          dashboard backed by async FastAPI services, with Pydantic validating requests and Celery
          handling longer jobs.
        </p>
        <p>
          I split search into two stages. Redis finds plausible matches quickly, then FlashRank
          spends more time comparing just those templates.
        </p>
      </div>
      <Pipeline label="Template search" stages={search} />
      <div className="release-notes">
        <span className="micro">Deployment</span>
        <p>
          I configured health checks for six Docker Compose services, set up CI/CD with GitHub
          Actions and managed 18 PostgreSQL schema migrations with Alembic.
        </p>
      </div>
    </section>
  );
}
