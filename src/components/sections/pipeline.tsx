import { useState } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";

export type Stage = {
  name: string;
  icon: LucideIcon;
  title: string;
  detail: string;
};

export function Pipeline({ label, stages }: { label: string; stages: Stage[] }) {
  const [step, setStep] = useState(0);
  const selected = stages[step];
  return (
    <div className="pipeline">
      <div className="trace-caption">
        <span>{label}</span>
        <span>
          0{step + 1} / 0{stages.length}
        </span>
      </div>
      <div className="trace-path" role="group" aria-label={label}>
        {stages.map(({ name, icon: Icon }, i) => (
          <button type="button" onClick={() => setStep(i)} key={name} aria-pressed={step === i}>
            <span className="trace-node">
              <Icon size={23} strokeWidth={1.6} />
            </span>
            {name}
          </button>
        ))}
      </div>
      <div className="trace-note">
        <div aria-live="polite" aria-atomic="true">
          <div key={selected.name}>
            <strong>{selected.title}</strong>
            <p>{selected.detail}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label={step === stages.length - 1 ? "Restart walkthrough" : "Next stage"}
          onClick={() => setStep((step + 1) % stages.length)}
        >
          <ArrowRight size={19} />
        </button>
      </div>
    </div>
  );
}
