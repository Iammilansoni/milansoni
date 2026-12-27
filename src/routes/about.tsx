import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { Portrait } from "@/components/ui/portrait";
import { SITE, EXPERIENCE, TECH_STACK } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Milan Soni | Software Engineer & Researcher" },
      {
        name: "description",
        content:
          "Learn about Milan Soni's background, education at Global Institute of Technology, and journey as a GenAI engineer and full-stack developer.",
      },
      { property: "og:title", content: "About Milan Soni | Software Engineer & Researcher" },
      {
        property: "og:description",
        content:
          "Learn about Milan Soni's background, education at Global Institute of Technology, and journey as a GenAI engineer and full-stack developer.",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/about" },
      { property: "og:image", content: "https://milansoni.vercel.app/milan-portrait.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          dateCreated: "2024-01-01T00:00:00Z",
          dateModified: "2026-12-08T00:00:00Z",
          mainEntity: {
            "@type": "Person",
            name: SITE.name,
            jobTitle: "Software Engineer & GenAI Engineer",
            image: "https://milansoni.vercel.app/milan-portrait.jpg",
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Global Institute of Technology",
            },
          },
        }),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="relative">
      <div className="aurora-bg opacity-60" />
      {/*
        The measure widened from max-w-3xl to max-w-6xl to make room for the
        portrait. The prose still sits in 7 of 12 columns, which lands it at
        roughly the same reading width it had before — the extra space is the
        photograph's, not the paragraph's.
      */}
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        {/* ── Masthead: the claim, and the face making it ── */}
        <div className="grid items-center gap-12 md:grid-cols-12 lg:gap-16">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                About
              </p>
              <h1 className="mt-4 font-display text-5xl leading-none tracking-tight md:text-7xl">
                I build software the way <span className="text-aurora">good companies do.</span>
              </h1>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Portrait
              src="/milan-portrait.jpg"
              alt="Milan Soni"
              width={1126}
              height={1397}
              className="aspect-[4/5]"
              fade="deep"
              parallax={5}
              index="01"
              priority
              caption={<>Milan Soni · {SITE.location}</>}
            />
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 lg:gap-16">
          <div className="space-y-8 text-lg leading-relaxed text-muted-foreground md:col-span-7">
            <Reveal>
              <p className="leading-relaxed">
                I'm Milan — a Computer Science graduate from Jaipur. I spent the last few years
                doing one thing on repeat: taking vague, real-world problems and turning them into
                working software that people actually use.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                In 2023, my team won <span className="text-foreground">Smart India Hackathon</span>{" "}
                as National Winners — for the Ministry of Coal problem statement — by building an AI
                document intelligence platform for the Ministry of Coal. That was the moment I knew
                I wanted to build at the intersection of{" "}
                <span className="text-foreground">full-stack engineering</span> and{" "}
                <span className="text-foreground">applied AI</span>.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Since then I've shipped production systems across three internships and independent
                builds — an internal semantic API-template search platform on FastAPI + Redis
                (nTheta Works), a multi-tenant financial intelligence SaaS on React.js +
                Node.js/Express (FinSageAI360), a LangChain-powered document workflow engine for
                logistics (Om Logistics), and standalone pgvector/RLS systems (MiningNiti and
                NLPForge). My latest work includes deploying 5 specialized AI agents across 4 AI
                providers (Groq, NVIDIA NIM, Mistral LLMs + Gemini embeddings) on pgvector rather
                than a managed vector database, with retrieval quality scored against a labelled
                golden set on every CI run.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                The pattern I keep coming back to:{" "}
                <span className="text-foreground italic">
                  most of the value isn't in the model — it's in the system around it.
                </span>{" "}
                Retrieval, evaluation, guardrails, UI, latency, auth, deploys. I'm here to build all
                of it.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-12 border-l-2 border-aurora-1 pl-6 font-display text-3xl not-italic text-foreground">
                Right now I'm looking for engineering roles where I can ship product end-to-end —
                ideally somewhere that takes AI seriously as a craft, not a buzzword.
              </p>
            </Reveal>
          </div>

          <div className="space-y-10 md:col-span-5">
            {/*
              The second frame is the quieter one — subject turned away, no
              eye contact — so it sits beside the working history rather than
              competing with the masthead. Square crop: there is far less body
              in this shot, and a tall frame would leave it swimming.
            */}
            <Portrait
              src="/milan-profile.jpg"
              alt="Milan Soni"
              width={1024}
              height={1006}
              className="aspect-square"
              parallax={3}
              index="02"
              caption="Off the clock"
            />

            <Reveal delay={0.1}>
              <div className="glass sticky top-32 rounded-3xl p-8">
                <h3 className="mb-6 flex items-center gap-2 font-display text-2xl">
                  <span className="h-2 w-2 rounded-full bg-aurora-2" /> Journey
                </h3>
                <div className="space-y-6">
                  {EXPERIENCE.map((exp, i) => (
                    <div key={i} className="relative border-l border-hairline pl-6">
                      <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full border-2 border-aurora-3 bg-background" />
                      <div className="mb-1 font-mono text-xs text-muted-foreground">
                        {exp.period}
                      </div>
                      <div className="font-medium text-foreground">{exp.role}</div>
                      <div className="text-sm text-muted-foreground">{exp.company}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-20 border-t border-hairline pt-14">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Core Stack
            </p>
            <h2 className="mt-3 font-display text-3xl text-foreground">
              Languages, frameworks &amp; infrastructure.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(TECH_STACK).map(([group, items]) => (
                <div key={group} className="rounded-2xl border border-hairline bg-card/60 p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    {group}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-hairline bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-foreground/90"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-hairline pt-10">
            <Magnetic strength={20}>
              <Link
                to="/contact"
                className="rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition hover:opacity-90"
              >
                Get in touch
              </Link>
            </Magnetic>
            <Magnetic strength={20}>
              <a
                href={SITE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-hairline px-6 py-4 text-sm transition hover:bg-secondary"
              >
                LinkedIn →
              </a>
            </Magnetic>
            <Magnetic strength={20}>
              <a
                href={SITE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-hairline px-6 py-4 text-sm transition hover:bg-secondary"
              >
                GitHub →
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
