import { EngineeringChecks } from "@/components/sections/engineering-checks";
import { SystemsLab } from "@/components/sections/systems-lab";
import { Benchmark } from "@/components/sections/benchmark";
import { ProjectMedia } from "@/components/project-media";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Github, ExternalLink, FileText } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/site";
import { ArchitectureGraph } from "@/components/sections/architecture-graph";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = (PROJECTS as readonly Project[]).find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return { meta: [{ title: "Case study — Milan Soni" }] };
    return {
      meta: [
        { title: `${p.name} | Engineering case study | Milan Soni` },
        { name: "description", content: p.blurb },
        { property: "og:title", content: `${p.name} | Engineering case study | Milan Soni` },
        { property: "og:description", content: p.blurb },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://milansoni.vercel.app/work/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `https://milansoni.vercel.app/work/${p.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: p.name,
              description: p.blurb,
              author: { "@type": "Person", name: "Milan Soni" },
            },
            {
              "@context": "https://schema.org",
              "@type": "SoftwareSourceCode",
              name: p.name,
              description: p.description,
              programmingLanguage: p.tech,
              codeRepository: p.githubUrl || undefined,
              author: { "@type": "Person", name: "Milan Soni" },
            },
            {
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: p.name,
              text: p.problem + " " + p.solution + " " + p.results,
              author: { "@type": "Person", name: "Milan Soni" },
            },
            ...(p.research
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "ScholarlyArticle",
                    headline: p.research.title,
                    author: p.research.authors
                      .split("—")[0]
                      .split(",")
                      .map((name) => ({ "@type": "Person", name: name.trim() })),
                    publisher: { "@type": "Organization", name: "IET Conference Proceedings" },
                    isPartOf: p.research.venue,
                    identifier: p.research.paperId,
                    creativeWorkStatus: p.research.status,
                    url: p.research.paperUrl,
                  },
                ]
              : []),
          ]),
        },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-display text-4xl">Project not found</h1>
      <Link to="/" hash="work" className="mt-6 inline-block text-aurora hover:underline">
        ← Back to work
      </Link>
    </div>
  ),
});

const cases: Record<
  string,
  { area: string; intro: string; metrics: string[][]; evidence: string }
> = {
  miningniti: {
    area: "Document intelligence",
    intro:
      "Mine safety teams can check a procedure against regulations and open the exact page behind an answer.",
    metrics: [
      ["5", "Agents for document review"],
      ["12", "Test questions across 130 passages"],
      ["95.8%", "Average recall in the top five"],
    ],
    evidence: "/blob/25eb01c056acf01999270c135c8f341b0831fe07/README.md#retrieval-quality-check",
  },
  "nlpforge-tester": {
    area: "API tooling",
    intro:
      "Developers and QA teams can describe a task in plain English and inspect a proposed API request before sending it.",
    metrics: [
      ["80%", "Correct first choice over HTTP"],
      ["96.7%", "Correct API in the top three over HTTP"],
      ["98.4%", "Field precision in a separate extraction test"],
    ],
    evidence: "/blob/ec37e8bfb31f21fa219f7ceae84802ba379cd144/evals/results/BENCHMARK.md",
  },
  "hatf-lms-early-warning": {
    area: "Machine learning research",
    intro:
      "A dashboard for academic advisors to spot students who may need support as early as week two of a course.",
    metrics: [
      ["500", "Simulated students over eight weeks"],
      ["0.789", "Week two ROC-AUC on held-out data"],
      ["28.4%", "Predictions sent for human review"],
    ],
    evidence:
      "/blob/836ddc5b17176609eeca580f7268b6a9f1a61569/artifacts/metrics/weekwise_metrics.json",
  },
};
function CaseStudy() {
  const { project: p } = Route.useLoaderData() as { project: Project };
  const c = cases[p.slug],
    mine = p.slug === "miningniti",
    paper = p.research;
  const next = PROJECTS[(PROJECTS.findIndex((item) => item.slug === p.slug) + 1) % PROJECTS.length];
  return (
    <article className="reader" data-topic={p.slug}>
      <div className="folio">
        <Link className="return-link" to="/" hash="work">
          <ArrowLeft size={17} /> All projects
        </Link>
        <header className="case-intro">
          <div>
            <p className="eyebrow">{c.area}</p>
            <h1>{p.name}</h1>
            <p className="deck">{c.intro}</p>
            <div className="actions">
              {p.demoUrl && (
                <a href={p.demoUrl} target="_blank" rel="noreferrer">
                  Open demo <ExternalLink size={16} />
                </a>
              )}
              {p.githubUrl && (
                <a href={p.githubUrl}>
                  <Github size={17} /> Source code
                </a>
              )}
              {paper && (
                <a href={paper.paperUrl}>
                  <FileText size={16} /> Paper
                </a>
              )}
            </div>
            {p.demoNote && <small>{p.demoNote}</small>}
          </div>
          <figure style={{ viewTransitionName: "art-" + p.slug }}>
            {mine ? (
              <>
                <video
                  aria-label="MiningNiti inspection walkthrough"
                  className="block aspect-video bg-black"
                  controls
                  playsInline
                  preload="none"
                  poster={p.heroImage}
                  src="/miningniti-demo.mp4"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                  <span>1 min 6 sec · Silent with captions</span>
                  <a className="underline underline-offset-4" href="/miningniti-demo.mp4" download>
                    Download MP4
                  </a>
                  <span className="w-full text-muted-foreground">
                    Choose a Prompt Library template, check a late log entry against the report and export the audit.
                    The walkthrough uses sample data and scripted API responses.
                  </span>
                </figcaption>
              </>
            ) : (
              <ProjectMedia project={p} />
            )}
          </figure>
        </header>
        <dl className="stat-line">
          {c.metrics.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <nav className="study-links" aria-label="In this case study">
          <a href="#architecture">Architecture</a>
          {mine && <a href="#lab">AI Systems Lab</a>}
          <a href="#evaluation">Evaluation</a>
          {!paper && <a href="#checks">Reliability checks</a>}
          <a href="#decisions">Decisions & limits</a>
          {paper && <a href="#research">Research paper</a>}
        </nav>
        <section className="spread">
          <div>
            <p className="eyebrow">The problem</p>
            <p>{p.problem}</p>
          </div>
          <div>
            <p className="eyebrow">My approach</p>
            <p>{p.solution}</p>
            {mine && <p className="aside-note">{p.description}</p>}
          </div>
        </section>
        <section id="architecture" className="chapter-block">
          <h2>System architecture</h2>
          <ArchitectureGraph key={p.slug} slug={p.slug} />
          <details className="stack-list">
            <summary>Technology stack</summary>
            <p>{p.tech.join(" · ")}</p>
          </details>
        </section>
      </div>
      {mine && <SystemsLab />}
      <div className="folio">
        {p.slug === "nlpforge-tester" ? (
          <Benchmark />
        ) : (
          <section id="evaluation" className="chapter-block spread">
            <div>
              <p className="eyebrow">Evaluation</p>
              <h2>
                {mine ? "Did search find the right evidence?" : "Who gets flagged in week two?"}
              </h2>
              <p>{p.results}</p>
              <a className="text-link" href={p.githubUrl + c.evidence}>
                {mine ? "See the measured scores" : "See the weekly results"} ↗
              </a>
            </div>
            {mine ? (
              <div className="score-sheet">
                <h3>How to read the score</h3>
                <p>
                  Each test question has a list of relevant passages. If two passages matter and
                  search returns one of them in its first five results, recall for that question is
                  50%.
                </p>
                <p>
                  The build checks the average across all 12 questions using local embeddings. The
                  minimum is 85%.
                </p>
              </div>
            ) : (
              <figure className="score-sheet">
                <h3>Ranking quality by week</h3>
                <div className="week-bars">
                  {[789, 804, 831, 847, 862, 875, 876].map((v, i) => (
                    <div key={i}>
                      <span>Week {i + 2}</span>
                      <i style={{ width: v / 10 + "%" }} />
                      {(v / 1000).toFixed(3)}
                    </div>
                  ))}
                </div>
                <figcaption>
                  ROC-AUC measures how often a student who leaves ranks above one who stays. A
                  random ranking scores 0.5.
                </figcaption>
              </figure>
            )}
          </section>
        )}
        <EngineeringChecks slug={p.slug} />
        <section id="decisions" className="chapter-block spread">
          <div>
            <h2>Engineering decisions</h2>
            {p.decisions.map(({ title, detail }, i) => (
              <details open={i === 0} key={title}>
                <summary>
                  <span>0{i + 1}</span>
                  {title}
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
          <div>
            <h2>Current limits</h2>
            {p.limits?.map((l) => (
              <p className="limit" key={l}>
                {l}
              </p>
            ))}
          </div>
        </section>
        {paper && (
          <section id="research" className="chapter-block">
            <p className="eyebrow">
              {paper.status} · {paper.paperId}
            </p>
            <h2>{paper.title}</h2>
            <p>{paper.relationship}</p>
            <p className="aside-note">
              {paper.authors}
              <br />
              {paper.venue}
            </p>
            <div className="actions">
              <a href={paper.paperUrl}>Read paper ↗</a>
              <a href={paper.certificateUrl}>Certificate ↗</a>
            </div>
          </section>
        )}
        <nav className="end-links" id="case-contact">
          <Link to="/contact">Contact Milan ↗</Link>
          <Link to="/work/$slug" params={{ slug: next.slug }}>
            Next project · {next.name} →
          </Link>
        </nav>
      </div>
    </article>
  );
}
