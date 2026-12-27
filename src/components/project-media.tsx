import type { Project } from "@/lib/site";

export function ProjectMedia({ project: p, small = false }: { project: Project; small?: boolean }) {
  if (p.heroImage)
    return (
      <img
        width="1400"
        height="757"
        loading="lazy"
        alt={p.name + " interface"}
        src={p.heroImage}
        srcSet={
          p.heroImage.replace(".webp", "-small.webp") +
          " 670w, " +
          p.heroImage +
          (p.slug === "miningniti" ? " 1500w" : " 1014w")
        }
        sizes={small ? "360px" : "(max-width: 760px) 90vw, 60vw"}
      />
    );
  if (!p.research)
    return (
      <svg viewBox="0 0 800 450" aria-label="FinSage ledger access diagram" role="img">
        <rect width="800" height="450" fill="#142925" />
        <g fill="#c4efdd" fontSize="30" textAnchor="middle">
          <text x="400" y="99">
            FinSageAI360
          </text>
          {["JWT", "Roles", "Ledger"].map((v, i) => (
            <g transform={`translate(${i * 236 + 164} 240)`} key={v}>
              <circle r="88" fill="none" stroke="#c4efdd" />
              <text y="10">{v}</text>
              {i < 2 && <path d="M88 0h60" stroke="#c4efdd" />}
            </g>
          ))}
        </g>
      </svg>
    );
  return (
    <svg
      viewBox="0 0 800 450"
      role="img"
      aria-label="HATF temporal model. ROC-AUC on synthetic students rises from 0.789 in week two to 0.876 in week eight."
    >
      <rect width="800" height="450" fill="#132821" />
      <g fill="#d0efbc" fontSize="16" fontFamily="IBM Plex Mono">
        <text x="40" y="46">
          HATF / TEMPORAL ATTENTION
        </text>
        <text x="760" y="46" textAnchor="end">
          ROC-AUC
        </text>
        {Array.from({ length: 58 }, (_, i) => (
          <path
            key={i}
            stroke="#b8ed99"
            strokeWidth="1.1"
            fill="none"
            opacity={0.33 + i / 95}
            d={`M0 ${240 + i * 1.64} Q150 ${28 + i * 6.8} 335 ${206 + i * 2.1} T620 ${180 - i * 0.8} T880 ${175 + i * 2}`}
          />
        ))}
        <text x="40" y="370" fontSize="48" fontFamily="Inter">
          0.789
        </text>
        <text x="760" y="370" textAnchor="end" fontSize="48" fontFamily="Inter">
          0.876
        </text>
        <path d="M205 354H595m-12 -12 12 12 -12 12" stroke="currentColor" fill="none" />
        <text x="40" y="408">
          WEEK 02
        </text>
        <text x="760" y="408" textAnchor="end">
          WEEK 08
        </text>
      </g>
    </svg>
  );
}
