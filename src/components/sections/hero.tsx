import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Trophy,
  BriefcaseBusiness,
  GitPullRequestArrow,
  BookOpen,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { Magnetic } from "@/components/ui/magnetic";
import { mountLens } from "@/lib/portrait-lens";

export function Hero() {
  const opening = useRef<HTMLElement>(null);
  useEffect(() => mountLens(opening.current!), []);
  return (
    <section ref={opening} className="opening" aria-labelledby="name">
      <div className="lens-frame">
        <canvas aria-hidden="true" />
        <img
          className="person"
          src="/milan-profile.jpg"
          alt=""
          fetchPriority="high"
          width="1024"
          height="1006"
        />
        <h1 id="name" className="identity">
          <span>Milan</span> <em>Soni</em>
        </h1>
        <div className="credits">
          <div className="intro">
            <h2>
              AI Engineer <em>&amp;</em> <br />
              Backend Developer
            </h2>
            <p>
              Full-time or freelance · India
              <br />
              Open to remote work and relocation
            </p>
          </div>
          <div className="actions">
            <Magnetic>
              <a className="down" href="#work">
                Selected work{" "}
                <span className="arrow">
                  <ArrowDown strokeWidth={1.4} />
                </span>
              </a>
            </Magnetic>
            <div className="links">
              <a href={SITE.socials.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight />
              </a>
              <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight />
              </a>
              <a href="/Milan_Soni_Resume.pdf" download>
                Résumé <Download />
              </a>
            </div>
          </div>
        </div>
        <div className="caption micro" aria-hidden="true">
          <i />
          Scroll
        </div>
        <div className="type-break" aria-hidden="true">
          <div>
            <span>
              ARTIFICIAL <em>INTELLIGENCE</em>
            </span>{" "}
            — <b>BACKEND</b> ENGINEERING —
          </div>
          <div>
            <span>
              <b>RETRIEVAL</b> SYSTEMS
            </span>{" "}
            — <em>AI AGENTS</em> — SOFTWARE —
          </div>
        </div>
      </div>
      <nav className="highlights" aria-label="Career highlights">
        <p className="micro">B.Tech CSE · Jaipur · Class of 2026</p>
        <h2 className="headline">
          Career <em>highlights</em>
        </h2>
        <div>
          {(
            [
              [Trophy, "National winner", "SIH 2023", "#awards"],
              [BriefcaseBusiness, "3 internships", "Software engineering", "#experience"],
              [GitPullRequestArrow, "7 merged PRs", "OmniRoute", "#open-source"],
              [BookOpen, "Research paper", "PiCET 2026", "#research"],
            ] as const
          ).map(([Icon, title, subtitle, target]) => (
            <a key={target} href={target}>
              <Icon aria-hidden strokeWidth={1.25} />
              <span>
                {title}
                <small className="micro">{subtitle}</small>
              </span>
              <ArrowDown aria-hidden strokeWidth={1.3} />
            </a>
          ))}
        </div>
        <a href="#fit" className="line-link">
          Where I fit <ArrowDown size={17} />
        </a>
      </nav>
    </section>
  );
}
