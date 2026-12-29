import { PortraitSpotlight } from "@/components/ui/portrait-spotlight";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function PortraitStage() {
  return (
    <section className="bio chapter" id="about">
      <figure>
        <img src="/milan-portrait.jpg" alt="Milan Soni" loading="lazy" width="1126" height="1397" />
        <PortraitSpotlight />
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
      </div>
    </section>
  );
}
