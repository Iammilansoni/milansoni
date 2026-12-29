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
  architecture?: string[];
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
      "AI-Powered Document Intelligence for the Mining Industry — transforming thousands of fragmented PDFs into an instantly queryable, citation-backed source of truth.",
    description:
      "A document-intelligence platform for coal mining: four AI agents analyse every uploaded regulation, a fifth audits compliance on demand, and a hybrid-retrieval chat answers questions with page-level citations. Retrieval quality is scored against a labelled golden set on every CI run, and the score blocks the build. Two builds, two years apart — the SIH 2023 winner was a team prototype; this is an independent, ground-up rebuild, solo since June 2025, sharing none of that code.",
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
      "Coal mining generates thousands of critical documents — MSHA regulations, equipment manuals, safety protocols, environmental impact assessments, incident investigations — scattered across PDFs and siloed systems. Finding a specific clause across 500 pages takes hours, and a missed regulation update means violations, fines, or lives.",
    solution:
      "Four agents run on every upload: a classifier whose category feeds a safety analyzer, entity extractor and summarizer running concurrently under asyncio.gather(). A fifth audits compliance on demand, cross-referencing operational documents against regulations into a per-clause Pass / Fail / Not Addressed matrix. The safety analyzer is skipped entirely for non-safety categories, so an equipment manual never pays for a hazard screen it does not need. Questions go through a measured retrieval pipeline and every answer cites its document and page.",
    architecture: [
      "The Next.js and React dashboard supports authentication, analytics and a viewer for PDFs, text and images.",
      "API: FastAPI 0.128+ (Python 3.14, uv) with 11 routers (38 endpoints) under /api/v1, Clerk JWT verification via JWKS (PyJWT) with RS256 pinned, JWKS cached and azp validation, URL validation on ingestion, slowapi rate limiting at 120 req/min per IP, Pydantic v2 validation and audit logging.",
      "Agents: Classifier (Groq gpt-oss-120b ↔ NVIDIA NIM) runs first because its category feeds the rest; Safety Analyzer (Mistral magistral-small ↔ NVIDIA NIM/Groq), Entity Extractor and Summarizer (NVIDIA NIM nemotron-3.5-super-vl-120b-a12b ↔ Groq) run concurrently; Compliance Auditor (Groq ↔ NVIDIA NIM) runs on demand.",
      "Orchestration: no agent framework. Coordination is hand-written on asyncio.gather() with per-agent error isolation, per-call quota-aware provider failover (disabling thinking tokens on NIM for fast JSON), and a content-addressed Redis cache keyed by SHA-256 + PIPELINE_VERSION. Failure is loud: a degraded section lands on Document.processing_error and metadata.degraded_sections rather than a silent empty result.",
      "Ingestion: pdfplumber for layout and tables with a Tesseract OCR fallback for pages yielding almost no extractable text (capped at 50 pages/doc at 200 DPI); chunks of ~1000 words with 200 overlap under a hard 4,000-character ceiling, embedded 100 at a time.",
      "Retrieval: Input filtering and a 1,500-character query cap → Gemini gemini-embedding-001 (768-dim) → pgvector cosine (HNSW) fused with PostgreSQL full-text ts_rank_cd over a STORED GIN tsvector via Reciprocal Rank Fusion (k=60) → over-fetch 20 → ms-marco-MiniLM-L-6-v2 cross-encoder rerank to top 5 → generation streamed over SSE with inline [Document, Page X] citations.",
      "Data: Supabase PostgreSQL 16 with pgvector HNSW + GIN, Supabase Storage for durable uploads, Upstash Redis caching completed analyses — failed or degraded runs are never cached.",
      "CI: blocking checks for backend lint (black, isort), pytest unit & PostgreSQL integration suites, deterministic retrieval regression gate, frontend ESLint + Next.js production build, and Docker image validation, with Alembic migrations running before server startup and interrupted-job recovery on restart.",
      "Evaluation & observability: retrieval and generation are scored separately, because a blended number hides which half failed. Retrieval runs in CI as a blocking gate on a local sentence-transformers model — deterministic, no API keys. Generation quality (faithfulness and relevancy, 0.70 thresholds) is Gemini-judged on demand. LangSmith traces the orchestrator, hybrid search and chat generation end to end.",
    ],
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
      "Two builds, two years apart. The Smart India Hackathon 2023 entry — a team prototype against the Ministry of Coal problem statement — won the National Finale and was recognised by Coal India Limited & CMPDI. This is not that codebase: it is an independent, ground-up rebuild started June 2025 and developed solo since, and none of the 2023 code carried over. Retrieval is scored on every CI run against a labelled golden set of 12 queries over a 130-chunk mining corpus: Hit Rate@5 1.000 (floor 0.90), MRR 1.000 (floor 0.75), Recall@5 0.958 (floor 0.85), nDCG@5 0.968 (floor 0.75) — the gate blocks the build. 91 core pytest tests (39 unit & external-boundary checks, 48 PostgreSQL integration tests, 4 retrieval metric checks — plus 6 corpus retrieval-gate checks and optional RAG evals) span 11 API routers and 38 endpoints — all on pgvector rather than a managed vector database.",
    limits: [
      "Database access is synchronous inside async endpoints, so a query blocks the event loop and throughput per worker is bounded.",
      "The background queue is an in-process asyncio.Queue: queued work does not scale across replicas (startup Postgres advisory locks recover interrupted rows on restart).",
      "Analysis agents see roughly 15K characters of head and tail rather than the whole document. Retrieval still indexes the full text — the limit applies to the agents only.",
      "The lexical arm is PostgreSQL full-text search, not true BM25. Everyone claims 'hybrid BM25 + vector'; real BM25 needs an extension like pg_search. Worth being precise about rather than rounding up.",
      "The retrieval gate runs against a 130-chunk golden corpus. At that scale the metrics are directional — they catch a regression, they are not a claim about production-scale behaviour.",
      "Lightweight Node.js frontend unit tests cover query cache/in-flight state helpers alongside TypeScript typechecking, ESLint, and a blocking Next.js production build (39 backend unit tests + 48 PostgreSQL integration tests).",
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
    tag: "📄 Scopus-Indexed Paper → Shipped Product · PiCET-2026 (IET Proceedings)",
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
      "Roughly one in three students who enrol in an online course never finish, and institutions usually notice too late to help. The problem has an awkward shape most tutorials skip: the prediction has to be early to matter, time flows one way so leakage is silent and fatal, the costs are asymmetric (a missed student is real harm, an unnecessary check-in costs five minutes), advisor time is finite, and a risk score without a reason is something no educator can act on, argue with, or overrule.",
    solution:
      "A single 59,951-parameter HATF model — multi-scale causal convolutions (kernels 1/3/7), a unidirectional LSTM, masked temporal attention, and prediction-week embeddings — serves every prediction week from one checkpoint. Causality is structural rather than conventional: convolutions are left-padded and the LSTM is unidirectional, so future weeks are physically unreachable, proved by tests that overwrite masked weeks with noise 50×. Monte Carlo Dropout over 30 stochastic passes produces a posterior that escalates uncertain cases to a human instead of guessing, and Platt scaling puts the outputs back on a scale where 0.30 means roughly a 30% chance.",
    decisions: [
      {
        title: "Why keep a model that finished last?",
        detail:
          "All 11 models fell within 0.030 ROC-AUC on just 82 test students. That gap was smaller than the uncertainty in the scores. I kept HATF because it could also show advisors how uncertain each prediction was.",
      },
      {
        title: "How many alerts can an advisor use?",
        detail:
          "Optimising the F2 score alone flagged 59% of the cohort. I capped the flag rate at 40% to limit the review queue while still giving extra weight to missed cases.",
      },
      {
        title: "Did the fairness adjustment work?",
        detail:
          "Switching off the regulariser changed the measured fairness gaps by 0.0000 on held-out synthetic data. I published the result so readers can see the limits of this experiment.",
      },
    ],
    results:
      "ROC-AUC rises from 0.789 at week 2 to 0.876 by week 8 (pooled 0.845, 95% CI 0.751–0.924) on held-out test students, with expected calibration error of 0.038 and 28.4% of predictions escalated for human review. Counterfactual invariance measures exactly 0.000000 — every sensitive attribute of every test student rewritten and the model re-run, verifying rather than asserting that demographics are excluded. 110 tests, a 240 KB checkpoint that trains on a laptop CPU, and the full API and dashboard live in production.",
    githubUrl: "https://github.com/Iammilansoni/hatf-lms-early-warning-poc",
    demoUrl: "https://hatf-lms-early-warning-poc.vercel.app/",
    research: {
      title:
        "Hybrid Attention-Based Temporal Modeling for Early Dropout Prediction in Learning Management Systems",
      authors:
        "Pradeep Jha, Manju Mathur, Abhay Purohit, Milan Soni, Avadhi Singhal, Abhilash Joshi — Department of CSE, Global Institute of Technology, Jaipur",
      venue:
        "8th Parul University International Conference on Engineering & Technology (PiCET-2026), 1–2 May 2026 · IET Conference Proceedings (Scopus indexed)",
      paperId: "PU/PiCET26/COP/327",
      status: "Accepted · in press",
      paperUrl:
        "https://drive.google.com/file/d/11DTgnEqtFGIB-PpX-SKyheMCue5xRe-_/view?usp=sharing",
      certificateUrl:
        "https://drive.google.com/file/d/1TbxYA73JiKCRnVgqTIqLMfLdVtKWDX_l/view?usp=sharing",
      relationship:
        "The paper evaluates HATF on three real LMS datasets totalling 7,935 students across 45 courses, reporting F1 94.2% and AUC 96.1%. This implementation runs on synthetic data and reports its own, independently measured numbers — the two are not comparable, and nothing here reproduces the paper's results. What it adds is the other half of the job: the explanation layer, the uncertainty escalation, the fairness audit, and an interface a non-ML educator can actually use.",
    },
  },
  {
    slug: "nlpforge-tester",
    name: "NLPForge",
    tag: "Natural-Language to Validated REST API Router",
    blurb:
      "Natural-Language to Validated API Request Router — routing plain-English requests into OpenAPI-validated endpoints across 20+ providers with PostgreSQL RLS.",
    description:
      "An async FastAPI platform that turns plain-English requests (e.g. 'refund order 8820') into schema-validated REST API calls across 20+ LLM and embedding providers using pgvector HNSW retrieval, deterministic extraction rules + local Ollama fallback, and PostgreSQL Row-Level Security.",
    metrics: [
      { value: "80% / 96.7%", label: "Top 1 / Top 3 · Live API" },
      { value: "98%", label: "Extraction precision" },
      { value: "94", label: "Pytest Tests (43 RLS Endpoints)" },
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
      "The live API selected the correct endpoint first for four out of five requests. I also tested access across 43 endpoints using different users and wrote 94 tests covering individual functions, API behaviour and PostgreSQL integration.",
    githubUrl: "https://github.com/Iammilansoni/NLPForge",
    demoNote:
      "Full stack runs locally via docker compose up (Ollama + PostgreSQL/pgvector, zero API keys required); architecture, CI gates, and 13 product screenshots are documented in the repository.",
    heroImage: "/nlpforge-ui.webp",
  },
  {
    slug: "finsageai360",
    name: "FinSageAI360",
    tag: "Enterprise Internship · Private Codebase (OBG Outsourcing)",
    blurb:
      "Real-time financial intelligence dashboard built during my Full Stack Developer Internship at OBG Outsourcing.",
    description:
      "A multi-tenant SaaS that ingests accounting feeds, normalises them, and surfaces AI-generated cashflow, risk, and anomaly insights.",
    metrics: [
      { value: "JWT + RBAC", label: "Multi-Tenant Isolation" },
      { value: "Ledger", label: "Anomaly Validation" },
      { value: "MongoDB", label: "Express.js REST API" },
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
    problem:
      "Mid-market finance teams patch reports together in spreadsheets, losing days every month and missing anomalies entirely.",
    solution:
      "Built JWT-authenticated REST APIs (Node.js/Express/MongoDB) with granular RBAC for multi-tenant ledger isolation and automated anomaly-validation checks over normalised financial feeds.",
    decisions: [
      {
        title: "Why enforce permissions in the API?",
        detail:
          "A dashboard can hide a ledger, but a user can still request its URL. I checked the authenticated user’s role and client scope on the server before returning financial records.",
      },
      {
        title: "How can a reviewer investigate a flagged entry?",
        detail:
          "A warning alone leaves the team searching for its source. I paired automated checks with audit logging so reviewers could trace a discrepancy back to the underlying feed.",
      },
    ],
    results:
      "Delivered multi-tenant RBAC ledger isolation and automated financial close validation checks replacing manual spreadsheet checks.",
    demoNote:
      "Proprietary software built during my Full Stack Developer Internship at OBG Outsourcing Pvt. Ltd. — source code and internal deployment remain private to the company.",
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
      "Built JWT-authenticated REST APIs (Node.js/Express/MongoDB) with granular RBAC for multi-tenant ledger isolation in FinSageAI360",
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
