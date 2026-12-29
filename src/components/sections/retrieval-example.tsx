import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/site";

const examples = [
  {
    query: "Excess methane",
    number: "75.323",
    title: "Actions for excessive methane.",
    explanation:
      "Semantic search connects the words in the question to a passage. The citation lets you check the regulation yourself.",
  },
  {
    query: "Coal dust buildup",
    number: "75.400",
    title: "Accumulation of combustible materials.",
    explanation:
      "The rule refers to coal dust under a broader heading. Searching the full text also finds the exact words inside the clause.",
  },
];

export function RetrievalExample() {
  const [selected, setSelected] = useState(0);
  const result = examples[selected];
  const project = PROJECTS.find((p) => p.slug === "miningniti")!;
  return (
    <section className="retrieval paper" id="work" tabIndex={-1} aria-labelledby="mining-title">
      <div className="micro rail">
        <span>01 &nbsp; / &nbsp; Selected work</span>
        <span>Document intelligence</span>
      </div>
      <article className="case">
        <div>
          <h2 id="mining-title">MiningNiti</h2>
          <p>
            I rebuilt our team’s winning hackathon prototype from scratch. MiningNiti combines
            keyword and vector search, reranks 20 passages and uses the best five to answer with
            page citations.
          </p>
          <p className="metric">
            <b>0.958</b>Recall@5 across 12 labelled queries on 130 chunks
          </p>
          <Link to="/work/$slug" params={{ slug: project.slug }}>
            Case study <ArrowUpRight />
          </Link>
          <a href={project.demoUrl} target="_blank" rel="noreferrer">
            Live demo <ArrowUpRight />
          </a>
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            Source <ArrowUpRight />
          </a>
        </div>
        <figure>
          <figcaption className="micro">Try a query &nbsp; / &nbsp; Simulation</figcaption>
          <div className="switch" role="group" aria-label="Example query">
            {examples.map(({ query }, i) => (
              <button key={query} aria-pressed={i === selected} onClick={() => setSelected(i)}>
                {query}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div className="result" key={result.number}>
              <div className="micro">30 CFR § {result.number}</div>
              <h3>{result.title}</h3>
              <p>{result.explanation}</p>
              <a
                href={`https://www.law.cornell.edu/cfr/text/30/${result.number}`}
                target="_blank"
                rel="noreferrer"
              >
                Read the regulation <ArrowUpRight />
              </a>
            </div>
          </div>
        </figure>
      </article>
    </section>
  );
}
