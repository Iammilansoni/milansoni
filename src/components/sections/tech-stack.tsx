import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { TECH_STACK } from "@/lib/site";

export function TechStackSection() {
  const groups = Object.entries(TECH_STACK);

  return (
    <section className="section-y relative border-t border-hairline">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={6}
          kicker="Technical Stack"
          title={<>Tools shipped in production.</>}
          lead="Core languages, backend frameworks, retrieval infrastructure, and deployment tooling used across internships and shipped platforms."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(([category, items], i) => (
            <Reveal key={category} delay={i * 0.04}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-card/60 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {category}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hairline bg-secondary/50 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
