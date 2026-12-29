import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function HiringGuide() {
  return (
    <section id="fit" className="guide chapter">
      <div>
        <h2 className="headline">
          Where I <em>fit</em>
        </h2>
        <p>
          I start by learning how a team works. Then I build, test and deploy software around what
          they need.
        </p>
        <nav aria-label="More about Milan">
          <a href="#education">Education &amp; certification</a>
          <a href="#skills">Technical skills</a>
          <a href="#open-source">Open source</a>
        </nav>
      </div>
      <div className="guide-paths">
        <a href="#experience">
          <span className="micro">For recruiters</span>
          <p>
            I’m a 2026 computer science graduate with three internships, open to software, backend,
            AI and forward-deployed engineering roles.
          </p>
          <span>
            Review experience <ArrowUpRight />
          </span>
        </a>
        <a href="#work">
          <span className="micro">For hiring managers</span>
          <p>
            See how I design APIs, coordinate AI agents and use evaluations to decide whether a
            change is ready to ship.
          </p>
          <span>
            Explore case studies <ArrowUpRight />
          </span>
        </a>
        <Link to="/contact">
          <span className="micro">For freelance clients</span>
          <p>
            Show me where your team loses time. I can connect your existing tools, automate a manual
            step or build a custom service.
          </p>
          <span>
            Discuss a project <ArrowUpRight />
          </span>
        </Link>
      </div>
    </section>
  );
}
