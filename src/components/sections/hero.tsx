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
              Software Engineer <br />
              <span>
                Backend <em>&amp;</em> AI
              </span>
            </h2>
            <div className="hero-proof">
              <a href="#awards">SIH 2023 winner</a>
              <span>·</span>
              <a href="#experience">3 internships</a>
              <span>·</span>
              <a href="#open-source">7 merged PRs</a>
            </div>
            <p>India · Remote or relocation · Full-time or freelance</p>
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
          Scroll for highlights
        </div>
        <div className="type-break" aria-hidden="true">
          <div>
            I build backends and <em>multi-agent AI.</em>
          </div>
          <div>
            I evaluate, deploy and <em>refine them.</em>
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
              [Trophy, "Ministry of Coal", "SIH 2023 · Team win", "#awards"],
              [BriefcaseBusiness, "Industry work", "QA · Finance · Logistics", "#experience"],
              [GitPullRequestArrow, "OmniRoute", "Routing · Telemetry", "#open-source"],
              [BookOpen, "Student dropout", "PiCET 2026 · Co-author", "#research"],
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
        <a href="#work" className="line-link">
          Explore projects <ArrowDown size={17} />
        </a>
      </nav>
    </section>
  );
}
