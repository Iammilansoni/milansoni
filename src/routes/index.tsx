import { createFileRoute } from "@tanstack/react-router";
import {useRef, useEffect} from "react"
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects"
import { SystemsLab } from "@/components/sections/systems-lab"
import { ExperienceTimeline } from "@/components/sections/experience-timeline"
import { PortraitStage } from "@/components/sections/portrait-stage"
import { RecentArticles } from "@/components/sections/recent-articles"
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Milan Soni | AI Engineer & Backend Developer | SIH 2023 Winner" },
      {
        name: "description",
        content:
          "Portfolio of Milan Soni, a AI Engineer and Python backend developer specializing in production RAG pipelines, agentic AI workflows, and scalable enterprise applications.",
      },
      {
        property: "og:title",
        content: "Milan Soni | AI Engineer & Backend Developer | SIH 2023 Winner",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Milan Soni, a AI Engineer and Python backend developer specializing in production RAG pipelines, agentic AI workflows, and scalable enterprise applications.",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/" }],
  }),
  component: Index,
});


function Index(){
 const page=useRef<HTMLDivElement>(null)
 const progress=useRef({value:0})
 useEffect(()=>{
   let cancelled=false
   let cleanup:(()=>void)|undefined
   import("@/lib/choreography").then(({choreograph})=>{
    if(!cancelled)cleanup=choreograph(page.current!, progress.current)
   })
   return ()=>{cancelled=true;cleanup?.()}
 },[])
 return <div className="film" ref={page}>
  <Hero progress={progress.current}/>
  <div id="index" className="type-break" aria-hidden="true">
   <div>ARTIFICIAL <em>INTELLIGENCE</em> — <b>BACKEND</b> ENGINEERING —</div>
   <div><b>RETRIEVAL</b> SYSTEMS — <em>AI AGENTS</em> — SOFTWARE —</div>
  </div>
  <FeaturedProjects/>
  <SystemsLab/>
  <ExperienceTimeline/>
  <PortraitStage src="/milan-profile.jpg" alt="Milan Soni" width={1024} height={1006}/>
  <RecentArticles/>
 </div>
}
