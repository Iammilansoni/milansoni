import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { TECH_STACK } from "@/lib/site";

export function PortraitStage() {
  return (
    <section className="bio chapter">
      <figure>
        <img
          src="/milan-profile.jpg"
          alt="Milan Soni in profile"
          loading="lazy"
          width="1024"
          height="1006"
        />
      </figure>
      <div className="bio-copy">
        <p className="micro">About me &nbsp; / &nbsp; Rajasthan, India</p>
        <h2>
          What happens when the <em>model is wrong?</em>
        </h2>
        <p>
          That question shapes my work. In MiningNiti, it led me to page-level citations. In my
          research on student dropout, it meant giving advisors a way to see why a prediction was
          uncertain.
        </p>
        <p>
          I studied computer science in Jaipur. Today I work mostly in Python, building the APIs,
          retrieval pipelines and tests behind AI products.
        </p>
        <Link to="/about" className="line-link">
          More about me <ArrowUpRight size={18} />
        </Link>
        <details>
          <summary>Technical toolkit</summary>
          <dl>
            {Object.entries(TECH_STACK).map(([name, stack]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{stack.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
