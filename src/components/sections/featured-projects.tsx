import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { PROJECTS } from "@/lib/site";
import { ProjectMedia } from "@/components/project-media";

const stories = [
  [
    "MiningNiti",
    "Document intelligence",
    "Find a safety clause across mining regulations and trace the answer to a page. I rebuilt our winning hackathon prototype from scratch in Python.",
    "0.958 recall@5 on 12 queries over 130 chunks",
  ],
  [
    "HATF LMS Early Warning",
    "Applied research",
    "Flag dropout risk as early as week two. Advisors can inspect the behaviours behind each prediction and review uncertain cases.",
    "0.789 week-two ROC-AUC on synthetic data",
  ],
  [
    "NLPForge Tester",
    "API infrastructure",
    "Turn plain English into validated API calls. Removing the reranker improved routing for short commands.",
    "Top-1 accuracy rose from 59% to 80% on 180 queries",
  ],
  [
    "FinSageAI360",
    "Financial software",
    "I built access controls and automated checks for anomalies in financial ledgers at OBG Outsourcing.",
    "JWT authentication and role-based access",
  ],
];
export function ProjectIndex() {
  const [item, setItem] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const physics = { stiffness: 320, damping: 33 };
  const left = useSpring(x, physics),
    top = useSpring(y, physics);
  const rotate = useTransform(useVelocity(left), [-1300, 0, 1300], [-3, 0, 3]);
  function show(i: number, clientX: number, clientY: number) {
    if (
      !preview.current ||
      !matchMedia("(hover:hover) and (pointer:fine) and (min-width:761px)").matches
    )
      return;
    const { offsetWidth: w, offsetHeight: h } = preview.current;
    const l = Math.max(
      innerWidth * 0.39 + Math.min(clientX * 0.12, innerWidth * 0.055),
      Math.min(
        innerWidth - w - 16,
        clientX + w + 50 < innerWidth ? clientX + 42 : clientX - w - 42,
      ),
    );
    const t = Math.max(16, Math.min(innerHeight - h - 16, clientY - h / 2));
    if (item === null) {
      left.jump(l);
      top.jump(t);
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      left.jump(innerWidth * 0.45);
      top.jump(t);
    } else {
      x.set(l);
      y.set(t);
    }
    if (i !== item) setItem(i);
  }
  return (
    <div className="project-index" onPointerLeave={() => setItem(null)}>
      {PROJECTS.map((p, i) => (
        <Link
          key={p.slug}
          className="index-link"
          to="/work/$slug"
          params={{ slug: p.slug }}
          onPointerMove={(e) => show(i, e.clientX, e.clientY)}
          onPointerEnter={(e) => show(i, e.clientX, e.clientY)}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible"))
              show(i, innerWidth * 0.49, e.currentTarget.getBoundingClientRect().top);
          }}
          onBlur={() => setItem(null)}
          onClick={() => setItem(null)}
        >
          <span className="micro">0{i + 1}</span>
          <span>{stories[i][0]}</span>
          <small>{stories[i][1]}</small>
          <ArrowUpRight />
        </Link>
      ))}
      <motion.div
        ref={preview}
        className="preview"
        aria-hidden="true"
        data-visible={item !== null}
        style={{ x: left, y: top, rotate }}
      >
        {PROJECTS.map((p, i) => (
          <div key={p.slug} data-selected={i === item}>
            <ProjectMedia project={p} small />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function FeaturedProjects({ archive = false }: { archive?: boolean }) {
  const Title = archive ? "h1" : "h2";
  return (
    <section id={archive ? "work" : "more-work"} className="paper chapter">
      <div className="row">
        <Title className="headline">
          {archive ? "All" : "More"} <em>work</em>
        </Title>
        {!archive && (
          <Link className="line-link" to="/work">
            All projects <ArrowUpRight size={18} />
          </Link>
        )}
      </div>
      <ProjectIndex />
      {PROJECTS.slice(0, archive ? 4 : 3).map((p, i) =>
        !archive && p.slug === "miningniti" ? null : (
          <article key={p.slug} className="feature">
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              viewTransition
              className={"project-art art-" + i}
              data-hint="View project"
              aria-label={p.name + " interface and case study"}
              style={{ viewTransitionName: "art-" + p.slug }}
            >
              <ProjectMedia project={p} />
            </Link>
            <div className="story">
              <p className="micro">
                0{i + 1} &nbsp; / &nbsp; {stories[i][1]}
              </p>
              <h3>{stories[i][0]}</h3>
              <p>{stories[i][2]}</p>
              <strong>{stories[i][3]}</strong>
              <div className="row">
                <Link to="/work/$slug" params={{ slug: p.slug }} className="line-link">
                  Case study <ArrowUpRight size={17} />
                </Link>
                {(p.demoUrl || p.githubUrl) && (
                  <a
                    className="line-link"
                    href={p.demoUrl || p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {p.demoUrl ? "Live demo" : "Source code"} <ArrowUpRight size={17} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ),
      )}
    </section>
  );
}
