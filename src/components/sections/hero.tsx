import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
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
            <p>I build AI products and the backend systems behind them.</p>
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
        <div className="sequence" aria-hidden="true">
          <div>
            <small className="micro">MiningNiti &nbsp; / &nbsp; Retrieval simulation</small>
            <p>
              Which rule covers <em>excess methane?</em>
            </p>
          </div>
          <div className="micro" data-count>
            20 candidate passages
          </div>
        </div>
      </div>
    </section>
  );
}
