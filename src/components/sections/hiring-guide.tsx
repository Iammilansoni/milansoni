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
          I build search tools, AI agents and the Python APIs that connect them to real workflows.
        </p>
        <nav aria-label="More about Milan">
          <a href="#education">Education &amp; certification</a>
          <a href="#skills">Technical skills</a>
        </nav>
      </div>
      <div className="guide-paths">
        <a href="#experience">
          <span className="micro">For recruiters</span>
          <p>
            2026 computer science graduate with three internships. I’m looking for AI engineering,
            backend and full-stack roles.
          </p>
          <span>
            Review experience <ArrowUpRight />
          </span>
        </a>
        <a href="#work">
          <span className="micro">For hiring managers</span>
          <p>
            See how I test retrieval quality, handle uncertain predictions and choose between
            competing API designs.
          </p>
          <span>
            Explore case studies <ArrowUpRight />
          </span>
        </a>
        <Link to="/contact">
          <span className="micro">For freelance clients</span>
          <p>
            I can turn your documents into a searchable library, connect your existing APIs or build
            an internal dashboard.
          </p>
          <span>
            Discuss a project <ArrowUpRight />
          </span>
        </Link>
      </div>
    </section>
  );
}
