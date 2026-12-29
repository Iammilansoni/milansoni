import { ProjectMedia } from "@/components/project-media";
import { ArrowUpRight, Award, GraduationCap, Download } from "lucide-react";
import { EXPERIENCE, PROJECTS } from "@/lib/site";

import { Fragment } from "react";
import { InternshipStudy } from "./internship-study";
import { Contributions } from "./contributions";

const internships = [
  {
    job: EXPERIENCE[0],
    id: "ntheta",
    work: "I built the backend, search and deployment workflow for an internal platform where QA engineers test language model APIs.",
    stack: ["FastAPI", "Redis HNSW", "FlashRank", "Next.js", "Docker"],
  },
  {
    job: EXPERIENCE[1],
    id: "obg",
    work: "I implemented JWT authentication and role checks on multi-tenant REST endpoints. Each client could access only its own financial records.",
    stack: ["Node.js", "Express", "MongoDB", "React", "JWT"],
    href: "/work/finsageai360",
  },
  {
    job: EXPERIENCE[2],
    id: "om-logistics",
    work: "I built semantic search for logistics documents and automated record lookups through REST APIs so staff could find related records across different terms.",
    stack: ["Python", "LangChain", "FAISS", "Node.js"],
  },
];
export function ExperienceTimeline() {
  return (
    <>
      <section className="paper chapter employment" id="experience">
        <div className="row">
          <h2 className="headline">
            Industry <em>experience</em>
          </h2>
          <a className="line-link" href="/Milan_Soni_Resume.pdf" download>
            Download résumé <Download size={17} />
          </a>
        </div>
        <p className="micro">Internships &nbsp; / &nbsp; 03</p>
        {internships.map(({ id, job, work, stack, href }) => (
          <Fragment key={id}>
            <article id={id} className="job">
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
              </div>
            </article>
            {id === "ntheta" && <InternshipStudy />}
          </Fragment>
        ))}
        <Contributions />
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
    </section>
  );
}
