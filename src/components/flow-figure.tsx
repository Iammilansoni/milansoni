import { useId } from "react";
import {
  FileText,
  Workflow,
  Layers,
  Search,
  Database,
  MessageSquare,
  Monitor,
  Server,
  Gauge,
  ListFilter,
  BookOpen,
  Boxes,
  Activity,
  type LucideIcon,
} from "lucide-react";
const symbols = {
  FileText,
  Workflow,
  Layers,
  Search,
  Database,
  MessageSquare,
  Monitor,
  Server,
  Gauge,
  ListFilter,
  BookOpen,
  Boxes,
  Activity,
};
export type Flow = [keyof typeof symbols, string, string[], keyof typeof symbols, string];
function Terminal({ x, Icon, label }: { x: number; Icon: LucideIcon; label: string }) {
  return (
    <g transform={`translate(${x},112)`}>
      <rect x="-51" y="-44" width="102" height="88" rx="13" fill="#112e3e" stroke="#5694a6" />
      <Icon x={-14} y={-29} width={28} height={28} color="#9eeedd" strokeWidth={1.6} />
      <text y="24">{label}</text>
    </g>
  );
}
export function FlowFigure({ flow: [start, left, lanes, end, right] }: { flow: Flow }) {
  const id = useId();
  return (
    <svg
      className="flow-figure"
      viewBox="0 0 454 224"
      role="img"
      aria-label={`${left} through ${lanes.join(", ")} to ${right}`}
    >
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".85" fill="#aad1dc" opacity=".3" />
        </pattern>
      </defs>
      <rect width="454" height="224" fill={`url(#${id})`} />
      {lanes.map((name, i) => {
        const y = 112 + (i - (lanes.length - 1) / 2) * 64;
        const d = `M111 112 C143 112 129 ${y} 157 ${y} H297 C325 ${y} 311 112 343 112`;
        return (
          <g key={name}>
            <path d={d} fill="none" stroke="#537d93" strokeWidth="1.6" />
            <path
              d={d}
              className="pulse-path"
              pathLength={100}
              strokeDasharray="5 95"
              fill="none"
              stroke="#95f7dc"
              strokeWidth="3"
              style={{ animationDelay: -i * 0.3 + "s" }}
            />
            <rect
              x="157"
              y={y - 22}
              width="140"
              height="44"
              rx="9"
              stroke="#75e6ce"
              fill="#143e42"
            />
            <text x="227" y={y + 5} fill="#aafbea">
              {name}
            </text>
          </g>
        );
      })}
      <path d="M334 106L341 112 334 118" stroke="#9af6dd" strokeWidth="2" fill="none" />
      <Terminal x={60} label={left} Icon={symbols[start]} />
      <Terminal x={394} label={right} Icon={symbols[end]} />
    </svg>
  );
}
