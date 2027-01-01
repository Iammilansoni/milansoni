export const SITE = {
  name: "Milan Soni",
  title: "Milan Soni — Software Engineer | Backend & AI",
  description:
    "Milan Soni is a software engineer building Python backends and multi-agent AI systems. Explore his API design, model evaluations, deployments and open-source contributions.",
  email: "milansoni96946@gmail.com",
  location: "Churu, Rajasthan · Open to Relocation & Remote",
  socials: {
    github: "https://github.com/Iammilansoni",
    linkedin: "https://www.linkedin.com/in/sonimilan/",
    medium: "https://medium.com/@milansoni96946",
    instagram: "https://www.instagram.com/iammilansoni",
    email: "mailto:milansoni96946@gmail.com",
  },
} as const;

export const NAV = [
  { to: "/", hash: "", label: "Home" },
  { to: "/", hash: "work", label: "Work" },
  { to: "/", hash: "experience", label: "Experience" },
  { to: "/", hash: "skills", label: "Skills" },
  { to: "/about", hash: "", label: "About" },
  { to: "/", hash: "articles", label: "Writing" },
  { to: "/contact", hash: "", label: "Contact" },
] as const;

export type Project = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  description: string;
  metrics: { value: string; label: string }[];
  tech: string[];
  problem: string;
  solution: string;
  decisions: { title: string; detail: string }[];
  results: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Caveat shown beside the demo link (e.g. cold-start latency). */
  demoNote?: string;
  heroImage?: string;
  /** Known constraints, stated plainly. Reads as maturity, not weakness. */
  limits?: string[];
  /** Present when the project implements a peer-reviewed publication. */
  research?: {
    title: string;
    authors: string;
    venue: string;
    paperId: string;
    status: string;
    paperUrl?: string;
    certificateUrl?: string;
    /** How the shipped product relates to the paper — stated honestly. */
    relationship: string;
  };
};

export const PROJECTS: Project[] = [
  {
    slug: "miningniti",
    name: "MiningNiti",
    tag: "🏆 SIH 2023 National Winner · Solo Rebuild (2025–26)",
    blurb:
      "A search and compliance review tool for mine safety teams. Each answer links back to the page a reviewer can check.",
    description:
      "I built this version independently from June 2025. Our original team prototype won Smart India Hackathon 2023 for the Ministry of Coal problem statement and earned recognition from Coal India and CMPDI.",
    metrics: [
      { value: "5", label: "Specialized AI Agents" },
      { value: "CI-Gated", label: "12-Query / 130-Chunk Eval" },
      { value: "pgvector", label: "No Managed Vector DB" },
    ],
    tech: [
      "Next.js 16",
      "React 19",
      "FastAPI",
      "Python 3.14",
      "uv",
      "PostgreSQL + pgvector",
      "Supabase",
      "Upstash Redis",
      "Clerk Auth",
      "NVIDIA NIM",
      "Groq",
      "Mistral",
      "Gemini",
      "Docker",
    ],
    problem:
      "Before an inspection, a mine safety officer needs the exact clause behind a checklist item. A compliance reviewer needs to see which requirements an operating procedure covers and where the evidence is missing.",
    solution:
      "I built a document pipeline that classifies uploads and runs the relevant checks in parallel. A reviewer can ask a question, open the cited page and compare a procedure with individual clauses. The audit flags gaps for a person to investigate.",
    decisions: [
      {
        title: "Why did a 400-row table disappear from search?",
        detail:
          "The splitter looked for sentence endings. A table had none, so it became a single 14,703-character passage. The embedding model silently truncated it. I added a hard limit of 4,000 characters after sentence grouping.",
      },
      {
        title: "How could a broken keyword search still pass CI?",
        detail:
          "The reranker compensated for missing keyword results on the small test corpus. I added separate checks that the index returns rows and distinguishes clauses 75.323 and 75.400.",
      },
      {
        title: "Who should retry a failed model call?",
        detail:
          "The coordinator and each agent both retried failures. One error could trigger nine attempts. I moved retries and provider fallback into the agent so each call has one retry policy.",
      },
      {
        title: "Why use pdfplumber?",
        detail:
          "I wanted a library compatible with the project’s MIT licence. In testing, pdfplumber also preserved rows that PyMuPDF flattened, which matters when a regulation puts limits in a table.",
      },
      {
        title: "What happens when a provider runs out of quota?",
        detail:
          "Each agent can switch providers independently. For example, if NVIDIA NIM hits its limit during entity extraction, that task can move to Groq while the other agents continue.",
      },
    ],
    results:
      "The independent rebuild retrieves relevant passages with 0.958 Recall@5 on a small labelled test set. The test guards against search regressions. It does not measure how often a generated answer is correct or certify compliance.",
    limits: [
      "Database access is synchronous inside async endpoints, so a query blocks the event loop and throughput per worker is bounded.",
      "Each server process has its own job queue. Restart recovery picks up interrupted work, but replicas cannot share a queue.",
      "Agents read about 15,000 characters from the start and end of long documents. Search indexes the full text, so it can find passages the agents missed.",
    ],
    githubUrl: "https://github.com/Iammilansoni/MiningNiti",
    demoUrl: "https://miningniti.vercel.app/",
    demoNote:
      "The backend runs on a free HuggingFace Space that sleeps when idle — a cold first request can take up to a minute.",
    heroImage: "/miningniti-dashboard.webp",
  },
  {
    slug: "hatf-lms-early-warning",
    name: "HATF Early Warning",
    tag: "PiCET 2026 · Accepted paper · Research prototype",
    blurb:
      "Turning a peer-reviewed research paper into a working AI product — early dropout prediction that reaches educators before students disappear.",
    description:
      "An end-to-end early-warning system built from my co-authored PiCET-2026 paper on the Hybrid Attention Temporal Framework (HATF). It predicts student dropout risk from week 2 of an 8-week course, explains every score in behaviours an advisor can independently verify, quantifies its own uncertainty, and measures its own bias. A paper ends at a results table; this delivers the paper's own stated future-work item — the dashboard that gets the prediction in front of a human in time.",
    metrics: [
      { value: "0.789", label: "ROC-AUC at Week 2 of 8" },
      { value: "28.4%", label: "Escalated to Human Review" },
      { value: "11", label: "Models Benchmarked" },
    ],
    tech: [
      "PyTorch",
      "FastAPI",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "pandas",
      "scikit-learn",
      "pytest",
      "Docker",
      "uv",
      "Render",
      "Vercel",
    ],
    problem:
      "By the end of an eight-week course, there is little time to help someone who has fallen behind. In week two an advisor has time to act, but very little evidence to go on.",
    solution:
      "I built a dashboard that lets an advisor pick a week, check which behaviours contributed to a risk score and see where the model is uncertain. I used simulated activity so anyone can explore the workflow without seeing student records.",
    decisions: [
      {
        title: "Why keep a model that finished last?",
        detail:
          "All 11 models fell within 0.030 ROC-AUC on just 82 test students. That gap was smaller than the uncertainty in the scores. I kept HATF because it could also show advisors how uncertain each prediction was.",
      },
      {
        title: "How many alerts can an advisor use?",
        detail:
          "I chose a threshold that flagged at most 40% of the validation group. In week two of the separate test group it flagged 44 of 82 students. The threshold alone cannot guarantee a manageable queue.",
      },
      {
        title: "Did the fairness adjustment work?",
        detail:
          "Switching off the regulariser changed the measured fairness gaps by 0.0000 on held-out synthetic data. I published the result so readers can see the limits of this experiment.",
      },
    ],
    results:
      "In week two, the model flagged 44 of the 82 simulated students in the test group. It caught 23 of the 28 who would leave, missed five and raised 21 false alarms. That’s why the dashboard shows the behaviour behind each alert for an advisor to check.",
    limits: [
      "The demo uses synthetic data. Its results cannot tell us whether an intervention will help real students.",
      "Only 82 students were held out for testing. The scores are too close to call a clear winner among the eleven models.",
    ],
    githubUrl: "https://github.com/Iammilansoni/hatf-lms-early-warning-poc",
    demoUrl: "https://hatf-lms-early-warning-poc.vercel.app/",
    research: {
      title:
        "Hybrid Attention-Based Temporal Modeling for Early Dropout Prediction in Learning Management Systems",
      authors:
        "Pradeep Jha, Manju Mathur, Abhay Purohit, Milan Soni, Avadhi Singhal, Abhilash Joshi — Department of CSE, Global Institute of Technology, Jaipur",
      venue:
        "8th Parul University International Conference on Engineering & Technology (PiCET-2026), 1–2 May 2026 · IET Conference Proceedings",
      paperId: "PU/PiCET26/COP/327",
      status: "Accepted · in press",
      paperUrl:
        "https://drive.google.com/file/d/11DTgnEqtFGIB-PpX-SKyheMCue5xRe-_/view?usp=sharing",
      certificateUrl:
        "https://drive.google.com/file/d/1TbxYA73JiKCRnVgqTIqLMfLdVtKWDX_l/view?usp=sharing",
      relationship:
        "The study used three learning management datasets covering 7,935 students in 45 courses. I built the dashboard separately with synthetic data. All scores on this page come from the demo.",
    },
  },
  {
    slug: "nlpforge-tester",
    name: "NLPForge",
    tag: "Natural-Language to Validated REST API Router",
    blurb:
      "Natural-Language to Validated API Request Router — routing plain-English requests into OpenAPI-validated endpoints across 20+ providers with PostgreSQL RLS.",
    description:
      "A developer testing an integration can type “refund order 8820” to find the right endpoint. A QA engineer can inspect the proposed request body, see where each value came from and catch missing fields before calling the API.",
    metrics: [
      { value: "80% / 96.7%", label: "Top 1 / Top 3 · Live API" },
      { value: "98.4%", label: "Extraction precision" },
      { value: "94", label: "pytest tests · unit, API and database" },
    ],
    tech: [
      "FastAPI",
      "PostgreSQL + pgvector",
      "PostgreSQL RLS",
      "SQLAlchemy 2.0",
      "Pydantic v2",
      "Celery",
      "Redis",
      "Next.js",
      "Ollama",
      "Docker",
      "pytest",
    ],
    problem:
      "A request to reset a password can look almost identical to one confirming the reset. Picking the wrong endpoint or guessing a missing value can turn a plausible match into a bad API call.",
    solution:
      "I separated endpoint selection from parameter extraction so I could test each failure independently. The router searches only the user’s templates and validates each extracted field against the API schema.",
    decisions: [
      {
        title: "Why leave the reranker off?",
        detail:
          "The extra model looked useful against a weak baseline. When I compared it with dense search on the same 180 requests, it pushed the correct API down the list for short commands. Removing it also saves a model call.",
      },
      {
        title: "Where should tenant isolation live?",
        detail:
          "I kept vectors and ownership rules together in PostgreSQL. Row-level security adds a second check if an application query misses its owner filter, and there’s no separate vector store to keep in sync.",
      },
      {
        title: "When does a request need a language model?",
        detail:
          "Order IDs and amounts are often explicit. I try schema rules first and call a model for harder fields. That lets 42% of the extraction benchmark skip the model entirely.",
      },
    ],
    results:
      "In an HTTP test with 180 queries, the right endpoint ranked first 80% of the time. Showing the first three options put it within reach 96.7% of the time. A shortlist gives the developer a way to catch a near miss.",
    limits: [
      "The offline test covers 20 API templates. A larger catalogue with similar operations needs its own benchmark.",
      "A request can pass a schema check and still target the wrong order. The developer needs to confirm the action and values.",
    ],
    githubUrl: "https://github.com/Iammilansoni/NLPForge",
    demoNote:
      "Run locally with Docker Compose and Ollama. Setup instructions are in the repository.",
    heroImage: "/nlpforge-ui.webp",
  },
];

export const EXPERIENCE = [
  {
    company: "nTheta Works Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    period: "Oct – Dec 2025",
    location: "Remote",
    highlights: [
      "Built an internal two-stage semantic template search pipeline (Ollama embeddings → Redis HNSW → FlashRank cross-encoder reranking) for an enterprise LLM API-testing platform",
      "Shipped async FastAPI microservices + Next.js/TypeScript dashboards integrating 8 LLM providers, Docker Compose (6 services, 18 Alembic migrations), and CI/CD pipelines",
    ],
  },
  {
    company: "OBG Outsourcing Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    period: "May – Jul 2025",
    location: "Jaipur",
    highlights: [
      "Built JWT-authenticated REST APIs (Node.js/Express/MongoDB) with granular RBAC for multi-tenant ledger isolation at OBG Outsourcing",
      "Implemented automated financial anomaly-validation checks and interactive React.js reconciliation dashboards",
    ],
  },
  {
    company: "Om Logistics Ltd.",
    role: "Software Developer Intern",
    period: "Jul – Aug 2024",
    location: "Delhi",
    highlights: [
      "Built semantic document search across enterprise logistics records using Python, LangChain, and FAISS vector embeddings",
      "Built RESTful APIs (Node.js) to automate internal logistics lookup workflows",
    ],
  },
  {
    company: "OmniRoute",
    role: "Open-Source Contributor (Part-Time)",
    period: "Jul 2026 – Present",
    location: "Remote",
    highlights: [
      "Authored 7 merged PRs in the 91k★ open-source universal AI gateway (375+ providers, 21,000+ tests), including parsing Claude-format thinking blocks into observed usage telemetry (PR #13969) and enforcing Gemini-Web reasoning/tool schemas to block malformed upstream requests (PR #9397)",
      "Fixed quota reset-window routing strategy prioritization under rate limits (PR #9353) and refactored MITM dynamic imports to eliminate Next.js Turbopack warnings (PR #6366)",
      "Built an accessible 'Configured Only' filter toggle mapping live /api/providers state (168 additions, 9/9 Vitest, PR #6245, v3.8.45) and integrated Claude 5 Sonnet into claude_web with regression coverage (PR #6209, v3.8.45)",
      "Translated technical guides and cleaned up 38 localised READMEs (PR #6105, v3.8.44), plus diagnosed a strict-provider system-message ordering regression (PR #6172) with a declarative systemMessageMustBeFirst Zod schema design later adopted by the maintainer into PR #6225",
    ],
  },
  {
    company: "CodeFiesta",
    role: "Organising Team & Sponsorship Head",
    period: "2024 – 2025",
    location: "GIT Jaipur",
    // The institute's own report on CodeFiesta 4.0: the participants list
    // runs to 200 teams, with 13 named in the final round.
    href: "https://gitjaipur.com/wp-content/uploads/2026/01/hackathon-Report_4.0.pdf",
    linkLabel: "Official event report",
    highlights: [
      "Sponsors: 18+ — outreach, partnership negotiation and sponsor relationships across editions 3.0 and 4.0",
      "2025 edition: 200 teams from 30+ colleges, 24-hour onsite build, 13 in the final round",
      "Handled logistics, scaling and technical operations across two editions of the event",
    ],
  },
] as const;

export const STATS = [
  { value: "5", label: "AI Agents in MiningNiti" },
  { value: "4", label: "AI Providers (Free Tiers)" },
  { value: "91", label: "Core Pytest Tests · MiningNiti" },
  { value: "94", label: "Pytest Tests · NLPForge" },
  { value: "91k+", label: "Stars · OmniRoute" },
  { value: "3", label: "Software Internships" },
] as const;
