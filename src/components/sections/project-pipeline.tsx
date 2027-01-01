import {
  ChartNoAxesCombined,
  FileCheck2,
  Database,
  ScanSearch,
  Layers,
  Server,
  BrainCircuit,
  MessagesSquare,
} from "lucide-react";
import { Pipeline, type Stage } from "./pipeline";

const paths: Record<string, { label: string; stages: Stage[] }> = {
  "nlpforge-tester": {
    label: "API routing",
    stages: [
      {
        name: "FastAPI",
        icon: Server,
        title: "Receive a request",
        detail:
          "A user asks to “refund order 8820”. FastAPI verifies the user and scopes the search to their workspace.",
      },
      {
        name: "pgvector",
        icon: Database,
        title: "Choose an endpoint",
        detail:
          "PostgreSQL applies row-level security. I rank each visible API by its best matching example so one strong match can surface a template.",
      },
      {
        name: "Extraction",
        icon: ScanSearch,
        title: "Find the order ID",
        detail:
          "Rules pick out 8820. For harder fields I use a model and check its answers against the original text.",
      },
      {
        name: "Pydantic",
        icon: FileCheck2,
        title: "Validate the payload",
        detail:
          "Pydantic checks the extracted values against the endpoint schema. A missing required field needs input from the user before the request is ready.",
      },
    ],
  },
  "hatf-lms-early-warning": {
    label: "Student risk model",
    stages: [
      {
        name: "History",
        icon: Layers,
        title: "Build a weekly snapshot",
        detail:
          "I simulated eight weeks for 500 students. Each week’s 25 features use only activity available by that point.",
      },
      {
        name: "PyTorch",
        icon: BrainCircuit,
        title: "Learn from the sequence",
        detail:
          "A causal convolutional network and an LSTM read the student’s history. Temporal attention combines the weekly signals.",
      },
      {
        name: "Risk",
        icon: ChartNoAxesCombined,
        title: "Check uncertainty",
        detail:
          "I run 30 predictions with dropout enabled. Wide variation between runs tells advisors which scores deserve a closer look.",
      },
      {
        name: "Review",
        icon: MessagesSquare,
        title: "Leave the decision to an advisor",
        detail:
          "A FastAPI service supplies risk scores and explanations to the Next.js dashboard. An advisor decides whether to follow up.",
      },
    ],
  },
};

export function ProjectPipeline({ slug }: { slug: string }) {
  const path = paths[slug];
  return path ? <Pipeline key={slug} {...path} /> : null;
}
