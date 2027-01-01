import { createFileRoute } from "@tanstack/react-router";
import { useRef, useEffect } from "react";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { TechStackSection } from "@/components/sections/tech-stack";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { PortraitStage } from "@/components/sections/portrait-stage";
import { RecentArticles } from "@/components/sections/recent-articles";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Milan Soni | Software Engineer · Backend & AI | SIH 2023 Winner" },
      {
        name: "description",
        content:
          "Milan Soni is a software engineer in Rajasthan building Python backends and multi-agent AI systems. Explore his API design, evaluations, deployments and open-source work.",
      },
      {
        property: "og:title",
        content: "Milan Soni | Software Engineer · Backend & AI | SIH 2023 Winner",
      },
      {
        property: "og:description",
        content:
          "Milan Soni is a software engineer in Rajasthan building Python backends and multi-agent AI systems. Explore his API design, evaluations, deployments and open-source work.",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/" }],
  }),
  component: Index,
});

function Index() {
  const page = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Preserve shared links from before the lab moved into the case study.
    if (window.location.hash === "#lab") {
      window.location.replace("/work/miningniti#lab");
      return;
    }
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    // Avoid downloading the desktop scroll engine where native view timelines suffice.
    if (matchMedia("(max-width:760px)").matches && CSS.supports("animation-timeline: view()")) {
      page.current!.classList.add("native-scroll");
      return;
    }
    import("@/lib/choreography").then(({ choreograph }) => {
      if (!cancelled) cleanup = choreograph(page.current!);
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);
  return (
    <div className="film" ref={page}>
      <Hero />
      <FeaturedProjects />
      <ExperienceTimeline />
      <TechStackSection />
      <PortraitStage />
      <RecentArticles />
    </div>
  );
}
