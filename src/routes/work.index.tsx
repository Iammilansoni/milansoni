import { createFileRoute } from "@tanstack/react-router";
import { FeaturedProjects } from "@/components/sections/featured-projects";
export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "AI & Full Stack Projects | Milan Soni" },
      {
        name: "description",
        content:
          "Explore production AI and full-stack platforms: MiningNiti (SIH 2023 Winner, 5 AI agents, CI-gated retrieval), NLPForge (NL-to-API router on pgvector & RLS, 20+ providers), HATF Early Warning, and FinSageAI360 built by Milan Soni.",
      },
      { property: "og:title", content: "AI & Full Stack Projects | Milan Soni" },
      {
        property: "og:description",
        content:
          "Explore production AI and full-stack platforms: MiningNiti (SIH 2023 Winner, 5 AI agents, CI-gated retrieval), NLPForge (NL-to-API router on pgvector & RLS, 20+ providers), HATF Early Warning, and FinSageAI360 built by Milan Soni.",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/work" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/work" }],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return <FeaturedProjects archive />;
}
