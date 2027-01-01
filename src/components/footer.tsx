import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Copy } from "lucide-react";
import { toast } from "sonner";
import { SITE, NAV } from "@/lib/site";

function Signature() {
  const word = useRef<HTMLDivElement>(null);
  function spotlight(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    e.currentTarget.style.setProperty("--mx", x + "px");
    e.currentTarget.style.setProperty("--my", e.clientY - box.top + "px");
    e.currentTarget.querySelectorAll("tspan").forEach((letter, i) => {
      const distance = (x / box.width - ((i % 10) + 0.5) / 10) * 9;
      letter.style.transform = "translateY(" + -6 * Math.exp(-distance * distance) + "px)";
    });
  }
  const letters = Array.from("MILAN SONI").map((char, i) => <tspan key={i}>{char}</tspan>);
  return (
    <div
      className="signature"
      aria-hidden
      ref={word}
      onPointerMove={spotlight}
      onPointerLeave={() => {
        word.current?.querySelectorAll("tspan").forEach((el) => (el.style.transform = ""));
      }}
    >
      {[0, 1].map((n) => (
        <svg key={n} viewBox="0 0 1200 190">
          <text x="-12" y="171" textLength="1216" lengthAdjust="spacingAndGlyphs">
            {letters}
          </text>
        </svg>
      ))}
    </div>
  );
}

export function Footer() {
  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      toast.success("Email address copied");
    } catch {
      toast.error("Copy the email address directly from the page.");
    }
  }
  return (
    <footer className="ending">
      <div className="row">
        <p className="micro signal">Available for work</p>
        <button
          className="line-link"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
                ? "instant"
                : "smooth",
            });
            document.querySelector<HTMLElement>(".brand")?.focus({ preventScroll: true });
          }}
        >
          Back to top <ArrowUp size={17} />
        </button>
      </div>
      <div className="close-line">
        <h2>
          Let’s build something <em>meaningful.</em>
        </h2>
        <Link to="/contact" aria-label="Contact Milan" className="contact-go">
          <ArrowUpRight />
        </Link>
      </div>
      <div className="row">
        <div className="address">
          <a className="line-link" href={SITE.socials.email}>
            {SITE.email}
          </a>
          <button onClick={copy} data-hint="Copy" aria-label="Copy email address">
            <Copy size={17} />
          </button>
        </div>
        <div className="socials">
          <a className="line-link" href={SITE.socials.github}>
            GitHub ↗
          </a>
          <a className="line-link" href={SITE.socials.linkedin}>
            LinkedIn ↗
          </a>
          <a className="line-link" href="/Milan_Soni_Resume.pdf" download>
            Résumé ↓
          </a>
        </div>
      </div>
      <Signature />
      <div className="row foot-meta">
        <span className="micro">
          <svg viewBox="0 0 32 32" aria-hidden>
            {[8, 14, 20].map((y) => (
              <path
                key={y}
                d={`M1 ${y}l15 -6 15 6 -15 6Z`}
                stroke="currentColor"
                fill="var(--ink)"
              />
            ))}
          </svg>{" "}
          © {new Date().getFullYear()} Milan Soni
        </span>
        <nav aria-label="Footer">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              hash={n.hash}
              activeOptions={{ exact: true, includeHash: true }}
            >
              {n.label}
            </Link>
          ))}
          <a href={SITE.socials.medium}>Medium</a>
          <a href={SITE.socials.instagram}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
