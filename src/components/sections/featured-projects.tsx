import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, List, PanelsTopLeft } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { PROJECTS } from "@/lib/site";
import { ProjectMedia } from "@/components/project-media";

const stories = [
  {
    role: "Solo rebuild · 2025–26",
    summary:
      "I rebuilt our SIH-winning prototype so mining teams can search regulations, check compliance and trace answers back to the original page. Five agents share the work.",
    result: "0.958",
    measure: "Recall@5 on 12 test queries across 130 document chunks",
    tools: ["Python", "FastAPI", "pgvector", "Next.js"],
  },
  {
    role: "Paper co-author · Product developer",
    summary:
      "I turned our dropout prediction research into an advisor dashboard. It explains each student’s risk score and flags uncertain predictions for human review.",
    result: "0.789",
    measure: "Week-two ROC-AUC on synthetic student data",
    tools: ["PyTorch", "FastAPI", "Next.js", "pandas"],
  },
  {
    role: "API design & implementation",
    summary:
      "I built a router that turns plain English into validated REST calls. Short commands worked better when I removed the second ranking step.",
    result: "80%",
    measure: "First-choice accuracy across 180 live API queries",
    tools: ["FastAPI", "PostgreSQL", "Ollama", "Celery"],
  },
  {
    role: "Full-stack intern · OBG Outsourcing",
    summary:
      "I replaced spreadsheet checks with a dashboard where finance teams can reconcile account balances and trace exceptions back to the ledger.",
    result: "RBAC",
    measure: "Role-based access to private financial data",
    tools: ["Node.js", "Express", "MongoDB", "React"],
  },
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
          <span>{p.name}</span>
          <small>{stories[i].role}</small>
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

export function FeaturedProjects() {
  const [indexView, setIndexView] = useState(false);
  return (
    <section id="work" className="paper chapter" data-index={indexView}>
      <div className="row">
        <h2 className="headline">
          Selected <em>projects</em>
        </h2>
        <button
          type="button"
          className="line-link project-mode"
          onClick={() => setIndexView(!indexView)}
        >
          {indexView ? (
            <>
              Show full projects <PanelsTopLeft size={18} />
            </>
          ) : (
            <>
              Show project index <List size={18} />
            </>
          )}
        </button>
      </div>
      <ProjectIndex />
      {PROJECTS.map((p, i) => {
        const story = stories[i];
        return (
          <article key={p.slug} className="feature">
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              viewTransition
              className={"project-art art-" + i}
              data-hint="View project"
              aria-label={p.name + " case study"}
              style={{ viewTransitionName: "art-" + p.slug }}
            >
              {p.heroImage && <Engraving terrain={i === 0} />}
              <ProjectMedia project={p} />
            </Link>
            <div className="story">
              <p className="micro">
                0{i + 1} &nbsp; / &nbsp; {story.role}
              </p>
              <h3>{p.name}</h3>
              <p>{story.summary}</p>
              <div className="outcome">
                <b>{story.result}</b>
                <span>{story.measure}</span>
              </div>
              <ul className="tools">
                {story.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="row">
                <Link to="/work/$slug" params={{ slug: p.slug }} className="line-link">
                  Case study <ArrowUpRight size={16} />
                </Link>
                {p.slug === "nlpforge-tester" && (
                  <Link
                    to="/work/$slug"
                    params={{ slug: p.slug }}
                    hash="evaluation"
                    className="line-link"
                  >
                    Explore results <ArrowUpRight size={16} />
                  </Link>
                )}
                {p.demoUrl && (
                  <a className="line-link" href={p.demoUrl} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight size={16} />
                  </a>
                )}
                {p.githubUrl && (
                  <a className="line-link" href={p.githubUrl} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={16} />
                  </a>
                )}
                {p.research && (
                  <a
                    className="line-link"
                    href={p.research.paperUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Paper <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Engraving({ terrain }: { terrain: boolean }) {
  return (
    <svg
      className="engraving"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      fill="none"
      stroke="currentColor"
    >
      {Array.from({ length: 60 }, (_, i) => (
        <path
          key={i}
          strokeWidth={i % 6 ? 0.8 : 1.8}
          d={
            terrain
              ? `M-40 ${i * 13 - 250} Q100 ${420 - i * 3} 400 ${i * 13 - 135} T850 ${i * 17 - 180}`
              : `M-10 ${i * 14} H${110 + i * 6} l275 -275 H810`
          }
        />
      ))}
    </svg>
  );
}
