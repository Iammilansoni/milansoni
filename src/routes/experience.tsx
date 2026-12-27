import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { EXPERIENCE } from "@/lib/site";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience & Internships | Milan Soni" },
      {
        name: "description",
        content:
          "Explore Milan Soni's industry experience across AI testing platforms (nTheta), financial intelligence (OBG Outsourcing), and document automation (Om Logistics).",
      },
      { property: "og:title", content: "Experience & Internships | Milan Soni" },
      {
        property: "og:description",
        content:
          "Explore Milan Soni's industry experience across AI testing platforms (nTheta), financial intelligence (OBG Outsourcing), and document automation (Om Logistics).",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/experience" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/experience" }],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return <ExperienceTimeline standalone />;
}
