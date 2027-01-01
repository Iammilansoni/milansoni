import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const measures = [
  {
    name: "Top 1",
    unit: "%",
    label: "Correct first choice",
    sample: "180 queries · Offline routing",
    rows: [
      ["Original heuristic", 58.9],
      ["Cross-encoder", 73.9],
      ["Hybrid search", 80.6],
      ["Dense search", 82.2],
    ],
    highlight: "Dense search",
    headline: "+23.3 pts",
    insight:
      "Dense search beat the original heuristic by 23.3 percentage points. Adding a cross-encoder cost 8.3 points, so I left it off.",
  },
  {
    name: "Top 3",
    unit: "%",
    label: "Correct API in the first three",
    sample: "180 queries · Offline routing",
    rows: [
      ["Original heuristic", 82.8],
      ["Cross-encoder", 94.4],
      ["Hybrid search", 95.6],
      ["Dense search", 98.3],
    ],
    highlight: "Dense search",
    headline: "98.3%",
    insight:
      "Dense search usually puts the right endpoint in the shortlist. Choosing just one result is harder, so CI checks first-choice accuracy against a 78% minimum.",
  },
  {
    name: "Extraction",
    unit: "",
    label: "Invented values per 100 requests",
    sample: "100 labelled requests · Lower is better",
    rows: [
      ["Model only", 55],
      ["Rules only", 0],
      ["Rules + model", 1],
    ],
    highlight: "Rules + model",
    headline: "55 → 1",
    insight:
      "Rules alone invented nothing but found just 68.5% of expected values. With a model fallback and a check against the request, recall reached 96.2%.",
  },
] as const;

export function Benchmark() {
  const [metric, setMetric] = useState(0);
  const current = measures[metric];
  return (
    <section id="evaluation" className="evaluation" aria-labelledby="benchmark-title">
      <div className="trace-caption">
        <span>NLPForge / Evaluation</span>
        <a href="https://github.com/Iammilansoni/NLPForge/blob/ec37e8bfb31f21fa219f7ceae84802ba379cd144/evals/README.md">
          Methodology <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="benchmark-heading">
        <h2 id="benchmark-title">
          What changed <em>in testing?</em>
        </h2>
        <div role="group" aria-label="Benchmark metric">
          {measures.map(({ name }, i) => (
            <button
              type="button"
              aria-pressed={metric === i}
              onClick={() => setMetric(i)}
              key={name}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="benchmark-content" aria-live="polite" aria-atomic="true">
        <div>
          <h3>{current.label}</h3>
          <p>{current.sample}</p>
          {current.rows.map(([name, value]) => (
            <div key={name} className="benchmark-row" data-selected={name === current.highlight}>
              <span>{name}</span>
              <span aria-hidden="true">
                <i style={{ width: value + "%" }} />
              </span>
              <span>
                {value}
                {current.unit}
              </span>
            </div>
          ))}
        </div>
        <div key={current.name} className="finding">
          <strong>{current.headline}</strong>
          <p>{current.insight}</p>
        </div>
      </div>
      <div className="timings">
        <a
          className="line-link"
          href="https://github.com/Iammilansoni/NLPForge/blob/ec37e8bfb31f21fa219f7ceae84802ba379cd144/evals/results/BENCHMARK.md"
        >
          Offline routing time <ArrowUpRight size={15} />
        </a>
        <dl>
          <div>
            <dt>Median</dt>
            <dd>174.9 ms</dd>
          </div>
          <div>
            <dt>95th percentile</dt>
            <dd>296.4 ms</dd>
          </div>
        </dl>
        <p>
          Dense search with BGE-small across 20 API templates. These timings exclude the HTTP
          request and parameter extraction.
        </p>
      </div>
      <p className="live-result">
        <strong>Live API</strong>With a different embedding model and the full HTTP request path,
        the correct API ranked first for 80% of the 180 queries and in the top three for 96.7%.
      </p>
    </section>
  );
}
