import { ArrowUpRight } from "lucide-react";

const mining = "https://github.com/Iammilansoni/MiningNiti";
const forge = "https://github.com/Iammilansoni/NLPForge";
const miningCode = mining + "/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/";
const forgeCode = forge + "/blob/ec37e8bfb31f21fa219f7ceae84802ba379cd144/";

const records = {
  miningniti: {
    ci: mining + "/actions/runs/48099588435",
    run: 103,
    checks: [
      [
        "Search quality",
        "The build fails if Recall@5 drops below 0.85 on 12 questions over 130 passages. Separate tests catch failures in exact clause lookup.",
        miningCode + "tests/eval/test_retrieval_eval.py",
      ],
      [
        "Provider outages",
        "Tests simulate exhausted quotas and server errors to check retries, provider switching and partial results.",
        miningCode + "tests/unit/test_agents_and_external_failures.py",
      ],
      [
        "Service health",
        "The API checks whether model providers respond. Each probe has a four-second timeout and results are cached for a minute.",
        miningCode + "app/api/v1/health.py",
      ],
      [
        "Deployment",
        "GitHub Actions deployed this backend revision to Hugging Face Spaces. A sleeping instance can take up to a minute to start.",
        mining + "/actions/runs/48099588571",
      ],
    ],
  },
  "nlpforge-tester": {
    ci: forge + "/actions/runs/48083461743",
    run: 73,
    checks: [
      [
        "Routing quality",
        "CI evaluates the default routing strategy against 180 held-out queries and fails below 78% first-choice accuracy.",
        forgeCode + ".github/workflows/ci.yml#L114-L141",
      ],
      [
        "Tenant isolation",
        "Database tests run with restricted permissions and check that a reused connection cannot expose the previous user’s vectors.",
        forgeCode + "Backend/tests/integration/test_rls_isolation.py",
      ],
      [
        "Fault recovery",
        "Tests cover how the circuit breaker pauses calls after repeated failures and checks whether a provider has recovered.",
        forgeCode + "Backend/tests/unit/test_circuit_breaker.py",
      ],
      [
        "Repeatable setup",
        "CI initializes the database and runs migrations twice to check that a second startup succeeds.",
        forgeCode + ".github/workflows/ci.yml#L91-L112",
      ],
    ],
  },
} as const;

export function EngineeringChecks({ slug }: { slug: string }) {
  const record = slug === "miningniti" || slug === "nlpforge-tester" ? records[slug] : null;
  if (!record) return null;
  return (
    <section id="checks" aria-labelledby="checks-heading">
      <div className="check-heading">
        <h2 id="checks-heading" className="font-display text-4xl">
          Reliability checks
        </h2>
        <a className="line-link" href={record.ci}>
          CI run #{record.run} passed <ArrowUpRight size={15} />
        </a>
      </div>
      {record.checks.map(([name, detail, href]) => (
        <a className="check-row" key={name} href={href}>
          <strong>{name}</strong>
          <span>{detail}</span>
          <ArrowUpRight size={19} aria-hidden />
        </a>
      ))}
    </section>
  );
}
