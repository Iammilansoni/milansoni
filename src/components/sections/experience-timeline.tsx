import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE, PROJECTS } from "@/lib/site";
import { ProjectMedia } from "@/components/project-media";
const CREDENTIALS: ReadonlyArray<{ title: string; detail: string; href?: string }> = [
  {
    title: "NASSCOM Certified Full Stack Developer",
    detail: "IT-ITeS Sector Skills Council · 2024",
  },
  {
    title: "First place — Jigyasa, GIT Jaipur",
    detail: "Blockchain, smart contracts & decentralised systems",
  },
  {
    title: "Class representative, 2 years",
    detail: "Volunteer programming tutor for junior students",
  },
];

const roles = [
  "I combined vector search with a second ranking pass so developers could find API templates by intent.",
  "I built access controls to keep each client’s ledger separate and flag anomalies before financial close.",
  "I built semantic search and lookup APIs for logistics records, using Python, FAISS and Node.js.",
  "Seven of my pull requests were merged into this open-source AI gateway. They cover routing, telemetry, provider integrations, documentation and accessibility.",
  "I managed sponsor relationships and logistics for two editions of the student hackathon.",
];
const source = "https://github.com/cheaper-inference/OmniRoute/pull/";
export function ExperienceTimeline({ standalone = false }: { standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const research = PROJECTS[1].research!;
  return (
    <section className="paper chapter" id="experience">
      <div className="row">
        <Title className="headline">Experience</Title>
        <a className="line-link" href="/Milan_Soni_Resume.pdf" download>
          Download résumé ↓
        </a>
      </div>
      {[3, 0, 1, 2, 4].map((i) => {
        const job = EXPERIENCE[i];
        return (
          <article className="job" key={job.company}>
            <div className="micro">
              {job.period}
              <br />
              {job.location}
            </div>
            <div>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
            </div>
            <div>
              <p>{roles[i]}</p>
              {i === 3 && (
                <a className="line-link" href={source + "13969"} target="_blank" rel="noreferrer">
                  Telemetry contribution <ArrowUpRight size={15} />
                </a>
              )}
              {i === 1 && (
                <a className="line-link" href="/work/finsageai360">
                  FinSageAI360 <ArrowUpRight size={15} />
                </a>
              )}
              {"href" in job && (
                <a className="line-link" href={job.href}>
                  {job.linkLabel} <ArrowUpRight size={15} />
                </a>
              )}
              <details>
                <summary>Contribution details</summary>
                <ul>
                  {job.highlights.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
                {i === 3 && (
                  <div className="pr-links">
                    {[13969, 9397, 9353, 6366, 6245, 6209, 6105, 6172, 6225].map((id) => (
                      <a href={source + id} key={id}>
                        #{id}
                      </a>
                    ))}
                  </div>
                )}
              </details>
            </div>
          </article>
        );
      })}
      <div className="credentials">
        <div>
          <p className="micro">National winner · 2023</p>
          <h3>Smart India Hackathon</h3>
          <p>
            Our team won the national final with a prototype for the Ministry of Coal. I began an
            independent rebuild in 2025.
          </p>
          <a className="line-link" href="https://www.sih.gov.in/sih2023-grand-finale-result">
            Official results ↗
          </a>
        </div>
        <div className="research">
          <p className="micro">Research · PiCET 2026</p>
          <h3>Early dropout prediction</h3>
          <p>
            I co-authored and presented a paper on temporal attention in learning management
            systems. Accepted for the IET Conference Proceedings.
          </p>
          <div className="pr-links">
            <a className="line-link" href={research.paperUrl}>
              Paper ↗
            </a>
            <a className="line-link" href={research.certificateUrl}>
              Certificate ↗
            </a>
          </div>
          <aside aria-hidden>
            <ProjectMedia project={PROJECTS[1]} />
          </aside>
        </div>
        <div>
          <p className="micro">Education · 2022–26</p>
          <h3>B.Tech, Computer Science &amp; Engineering</h3>
          <p>
            Global Institute of Technology, Jaipur
            <br />
            CGPA 7.99 · Graduated May 2026
          </p>
          <details>
            <summary>Other distinctions</summary>
            {CREDENTIALS.map((c) => (
              <p key={c.title}>
                {c.title} · {c.detail}
              </p>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
