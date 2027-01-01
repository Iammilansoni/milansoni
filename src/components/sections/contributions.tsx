import { ArrowUpRight, GitMerge } from "lucide-react";
import { EXPERIENCE } from "@/lib/site";

const repo = "https://github.com/cheaper-inference/OmniRoute";
const merged = [
  [
    9353,
    "Quota routing",
    "The gateway chose an account with 26 days left on its quota when others reset within a week. I fixed how the router reads reset times from providers that group usage by model.",
  ],
  [
    9397,
    "Gemini tool validation",
    "Gemini Web could return success after silently ignoring a required tool call. I made it reject unsupported settings so callers can handle the failure.",
  ],
  [
    13969,
    "Claude usage telemetry",
    "Logs showed no reasoning activity when Claude returned structured thinking blocks. I taught the parser to recognise those blocks without inventing a token count.",
  ],
  [
    6366,
    "Next.js build and runtime",
    "The dashboard loaded a stub when users tried to start or stop AgentBridge. I changed how the server loads the manager and narrowed the imports that caused Turbopack warnings.",
  ],
  [
    6245,
    "Provider filtering",
    "I added a keyboard-accessible filter that shows only providers connected to the user’s account. It reads live configuration from the API and includes nine Vitest tests.",
  ],
  [
    6209,
    "Claude Web integration",
    "I added Claude 5 Sonnet to the model registry. The maintainer added a regression test for the entry.",
  ],
  [
    6105,
    "Documentation cleanup",
    "I translated nine Portuguese documents and the Chinese deployment guide into English, then removed stray Portuguese sections from 38 localised READMEs.",
  ],
] as const;

export function Contributions() {
  const gateway = EXPERIENCE[3];
  return (
    <article id="open-source">
      <div>
        <p className="micro">Open source · {gateway.period}</p>
        <h3>{gateway.company}</h3>
        <p>
          {gateway.role} · {gateway.location}
        </p>
        <p>
          I worked on how this AI gateway chooses a provider, handles unsupported requests and
          records model usage. Maintainers merged all seven changes shown here.
        </p>
        <a className="line-link" href={repo}>
          View repository <ArrowUpRight size={16} />
        </a>
        <figure className="review-note">
          <blockquote>
            “The 'Configured Only' filter is a nice UX addition. Verified: your filter test suite
            (9/9) is green and lint is clean.”
          </blockquote>
          <figcaption>
            <a className="line-link" href={repo + "/pull/6245#issuecomment-4885432050"}>
              Review by @diegosouzapw · #6245 <ArrowUpRight size={15} />
            </a>
          </figcaption>
        </figure>
      </div>
      <div className="contribution-list">
        <p className="micro">Merged pull requests / 0{merged.length}</p>
        {merged.map(([id, label, detail], index) => (
          <details key={id} open={index === 0}>
            <summary>
              <GitMerge size={17} />
              {label}
              <span>#{id}</span>
            </summary>
            <div>
              <p>{detail}</p>
              <a className="line-link" href={repo + "/pull/" + id}>
                Review PR #{id} <ArrowUpRight size={15} />
              </a>
            </div>
          </details>
        ))}
        <p className="diagnosis">
          I also <a href={repo + "/pull/6172"}>diagnosed a message ordering issue</a>. A maintainer
          shipped the fix in <a href={repo + "/pull/6225"}>#6225</a>.
        </p>
      </div>
    </article>
  );
}
