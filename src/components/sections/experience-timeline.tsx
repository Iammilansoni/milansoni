import { ProjectMedia } from "@/components/project-media";
import { ArrowUpRight, Award, GitMerge, GraduationCap, Download } from "lucide-react";
import { EXPERIENCE, PROJECTS, TECH_STACK } from "@/lib/site";

const internships = [
  {
    job: EXPERIENCE[0],
    work: "I built semantic search for API test templates using Redis and FlashRank. I also connected eight LLM providers to FastAPI services and Next.js dashboards.",
    stack: ["FastAPI", "Redis HNSW", "FlashRank", "Next.js", "Docker"],
  },
  {
    job: EXPERIENCE[1],
    work: "I built role-based APIs that kept each client’s ledger separate. My reconciliation dashboard flagged anomalies in financial records for review.",
    stack: ["Node.js", "Express", "MongoDB", "React", "JWT"],
    href: "/work/finsageai360",
  },
  {
    job: EXPERIENCE[2],
    work: "I built semantic search for logistics documents and automated record lookups through REST APIs so staff could find related records across different terms.",
    stack: ["Python", "LangChain", "FAISS", "Node.js"],
  },
];
const merged = [
  [13969, "Claude usage telemetry"],
  [9397, "Gemini tool validation"],
  [9353, "Quota reset routing"],
  [6366, "Turbopack imports"],
  [6245, "Accessible provider filter"],
  [6209, "Claude model integration"],
  [6105, "Docs across 42 locales"],
] as const;
const repo = "https://github.com/cheaper-inference/OmniRoute";

export function ExperienceTimeline({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const gateway = EXPERIENCE[3];
  return (
    <>
      <section className="paper chapter employment" id="experience">
        <div className="row">
          <Title className="headline">
            {standalone ? (
              "Experience"
            ) : (
              <>
                Industry <em>experience</em>
              </>
            )}
          </Title>
          <a className="line-link" href="/Milan_Soni_Resume.pdf" download>
            Download résumé <Download size={17} />
          </a>
        </div>
        <p className="micro">Internships &nbsp; / &nbsp; 03</p>
        {internships.map(({ job, work, stack, href }) => (
          <article className="job" key={job.company}>
            <div className="micro">
              {job.period}
              <span>{job.location}</span>
            </div>
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
            </div>
            <div>
              <p>{work}</p>
              <ul className="tools">
                {stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {href && (
                <a href={href} className="line-link">
                  FinSageAI360 case study <ArrowUpRight size={16} />
                </a>
              )}
              {standalone && (
                <details>
                  <summary>Technical details</summary>
                  <ul>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          </article>
        ))}
        <article id="open-source">
          <div>
            <p className="micro">Open source · {gateway.period}</p>
            <h3>{gateway.company}</h3>
            <p>
              {gateway.role} · {gateway.location}
            </p>
            <p>
              Seven of my pull requests have been merged into this AI gateway. I worked on how it
              handles provider limits, validates requests and reports model usage.
            </p>
            <a className="line-link" href={repo}>
              View repository <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <p className="micro">Merged pull requests</p>
            {merged.map(([id, label]) => (
              <a key={id} href={repo + "/pull/" + id}>
                <GitMerge size={17} />
                {label}
                <span>#{id}</span>
                <ArrowUpRight size={16} />
              </a>
            ))}
            {standalone && (
              <p className="diagnosis">
                I also <a href={repo + "/pull/6172"}>diagnosed a message ordering issue</a>. The
                maintainer adopted my proposed schema in <a href={repo + "/pull/6225"}>#6225</a>.
              </p>
            )}
          </div>
        </article>
      </section>
      <Achievements />
      <Foundation />
    </>
  );
}

function Laurel() {
  return (
    <svg viewBox="0 0 320 240" className="laurel" aria-hidden>
      {[1, -1].map((d) => (
        <g key={d} transform={`translate(160 112) scale(${d} 1)`} fill="currentColor">
          <path
            d="M-13 110 Q-6 110 0 110 A110 110 0 0 0 96 -54"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`rotate(${-i * 11 - 4}) translate(0 110)`}>
              <path d="M0 0Q5 -15 21 -20Q16 -6 0 0M0 1Q13 -2 26 13Q12 14 0 1" />
            </g>
          ))}
        </g>
      ))}
      <path d="m160 36 4 11 12 1-9 7 3 12-10-7-10 7 3-12-9-7 12-1Z" fill="currentColor" />
      <text
        x="160"
        y="148"
        textAnchor="middle"
        fontFamily="Instrument Serif"
        fontSize="86"
        fill="currentColor"
      >
        SIH
      </text>
      <text
        x="160"
        y="180"
        textAnchor="middle"
        fontFamily="IBM Plex Mono"
        fontSize="16"
        letterSpacing="4"
        fill="currentColor"
      >
        2023
      </text>
    </svg>
  );
}

function Achievements() {
  const paper = PROJECTS[1].research!;
  return (
    <section id="awards" className="chapter distinctions">
      <h2 className="headline">
        Achievements <em>&amp; research</em>
      </h2>
      <div className="honours">
        <article className="winner">
          <Laurel />
          <p className="micro">National winner · Ministry of Coal</p>
          <h3>Smart India Hackathon</h3>
          <p>
            Our team won the 2023 national final with the first MiningNiti prototype, recognised by
            Coal India and CMPDI. In 2025, I began a solo rebuild.
          </p>
          <div className="pr-links">
            <a className="line-link" href="https://www.sih.gov.in/sih2023-grand-finale-result">
              Official results <ArrowUpRight size={16} />
            </a>
            <a className="line-link" href="/work/miningniti">
              Solo rebuild <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
        <div>
          <article id="research">
            <p className="micro">PiCET 2026 · Co-author &amp; presenter</p>
            <h3>Predicting student dropout</h3>
            <p>
              We studied learning activity across 45 courses and 7,935 students to identify early
              signs of dropout. I built the advisor dashboard that explains the model’s predictions.
            </p>
            <p className="paper-title">{paper.title}</p>
            <p>IET Conference Proceedings · {paper.status}</p>
            <div className="pr-links">
              <a className="line-link" href={paper.paperUrl}>
                Read paper <ArrowUpRight size={16} />
              </a>
              <a className="line-link" href={paper.certificateUrl}>
                Certificate <ArrowUpRight size={16} />
              </a>
              <a className="line-link" href={PROJECTS[1].demoUrl}>
                Live demo <ArrowUpRight size={16} />
                <span className="paper-preview" aria-hidden>
                  <ProjectMedia project={PROJECTS[1]} />
                </span>
              </a>
            </div>
          </article>
          <article>
            <p className="micro">First place · GIT Jaipur</p>
            <h3>Jigyasa</h3>
            <p>
              I won first place for my technical presentation on blockchain, smart contracts and
              decentralised systems.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Foundation() {
  const event = EXPERIENCE[4];
  return (
    <section className="chapter paper foundation" id="education">
      <h2 className="headline">
        Education <em>&amp; certification</em>
      </h2>
      <div className="credentials">
        <article>
          <GraduationCap />
          <p className="micro">Oct 2022 – May 2026</p>
          <h3>B.Tech in Computer Science &amp; Engineering</h3>
          <p>Global Institute of Technology, Jaipur</p>
          <strong>7.99 / 10 CGPA</strong>
        </article>
        <article>
          <Award />
          <p className="micro">Professional certification · 2024</p>
          <h3>NASSCOM Certified Full Stack Developer</h3>
          <p>IT-ITeS Sector Skills Council</p>
        </article>
      </div>
      <div className="leadership">
        <div>
          <p className="micro">Leadership · {event.period}</p>
          <h3>{event.company}</h3>
          <p>{event.role}</p>
        </div>
        <div>
          <p>
            I managed 18+ sponsor relationships and event logistics across two editions. The 2025
            hackathon brought together 200 teams from over 30 colleges.
          </p>
          <a href={event.href} className="line-link">
            {event.linkLabel} <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          <p className="micro">Campus community</p>
          <p>
            I served as class representative for two years and volunteered to tutor junior students
            in programming.
          </p>
        </div>
      </div>
      <div className="skill-set" id="skills">
        <h2 className="headline">
          Technical <em>skills</em>
        </h2>
        <dl>
          {Object.entries(TECH_STACK).map(([name, stack]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                {stack.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
