import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

import type { Article } from "@/lib/blog";

/* ─── Static recent articles (guaranteed to render) ─── */
const STATIC_RECENT: Article[] = [
  {
    slug: "building-multi-agent-ai",
    title:
      "How I Built a Production-Grade Multi-Agent AI System That Won a National Hackathon — and What It Taught Me About Real-World GenAI",
    description:
      "I built MiningNiti — an AI document intelligence platform for India's coal mining industry — using a multi-agent architecture, RAG-powered chat, and async background processing.",
    publishedAt: "2024-03-12T00:00:00Z",
    readingTime: "25 min read",
    categories: ["AI", "GenAI", "Software Engineering"],
    tags: ["LangChain", "FastAPI", "Next.js", "RAG"],
    source: "local",
    coverImage: "/miningniti-dashboard.webp",
    relatedProjectSlug: "miningniti",
  },
  {
    slug: "i-built-and-shipped-many-ai-agents-heres-the-uncomfortable-truth-about-agentic-ai",
    title: "I Built & Shipped 10+ AI Agents. Here Is the Uncomfortable Truth About the Hype.",
    description:
      "After shipping over 10 AI agents in production, I have hard-earned lessons about what the hype gets wrong. Here is what actually matters when building real-world AI systems.",
    publishedAt: "2025-12-30T10:36:53Z",
    readingTime: "8 min read",
    categories: ["llm", "ai-agent", "software-development"],
    tags: ["llm", "ai-agent", "software-development"],
    source: "medium",
    mediumUrl:
      "https://medium.com/techtrends-digest/i-built-and-shipped-many-ai-agents-heres-the-uncomfortable-truth-about-agentic-ai-8936ca31c44e",
  },
  {
    slug: "the-ai-tools-that-will-actually-matter-in-2026-from-a-cs-student-building-real-projects",
    title:
      "The AI Tools That Will Actually Matter in 2026 (From a CS Student Building Real Projects)",
    description:
      "Not every AI tool earns a place in your workflow. As a CS student building production projects, here are the tools I keep coming back to and why they stand out.",
    publishedAt: "2025-12-25T12:50:38Z",
    readingTime: "6 min read",
    categories: ["generative-ai-tools", "software-development", "full-stack"],
    tags: ["generative-ai-tools", "software-development", "full-stack"],
    source: "medium",
    mediumUrl:
      "https://medium.com/@milansoni96946/the-ai-tools-that-will-actually-matter-in-2026-from-a-cs-student-building-real-projects-9738974469d6",
  },
];

const TAG_CORRECTIONS: Record<string, string> = {
  artificalintelligence: "artificial-intelligence",
  "artifical-intellegence": "artificial-intelligence",
  "artificial-intellegence": "artificial-intelligence",
  startupş: "startups",
  startup: "startups",
};

function cleanMediumExcerpt(raw: string, maxLen = 220) {
  const plain = raw
    .replace(/<figure[\s\S]*?<\/figure>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLen) return plain;
  const cut = plain.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}

function normalizeTags(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") continue;
    const cleaned = item.trim().toLowerCase();
    const mapped = TAG_CORRECTIONS[cleaned] ?? cleaned;
    if (mapped && !seen.has(mapped)) {
      seen.add(mapped);
      out.push(mapped);
    }
  }
  return out;
}

export function RecentArticles() {
  const [posts, setPosts] = useState<Article[]>(STATIC_RECENT);

  // Try to upgrade with live data from the user's browser
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@milansoni96946",
          { signal: controller.signal },
        );
        if (!res.ok) return;
        const json = await res.json();
        if (json.status === "ok" && json.items?.length) {
          type MediumRssItem = {
            title: string;
            link: string;
            pubDate: string;
            description?: string;
            content?: string;
            categories?: unknown;
          };
          const live: Article[] = json.items.slice(0, 2).map((item: MediumRssItem) => {
            const slug = item.title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            const categories = normalizeTags(item.categories);
            return {
              slug,
              title: item.title.replace(/&amp;/g, "&"),
              description: cleanMediumExcerpt(item.description || item.content || "", 220),
              publishedAt: item.pubDate,
              readingTime: "5 min read",
              categories,
              tags: categories,
              source: "medium" as const,
              mediumUrl: item.link.split("?")[0],
            };
          });
          // Local article first, then 2 live Medium articles
          setPosts([STATIC_RECENT[0], ...live]);
        }
      } catch {
        // keep static
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void load();
        }
      },
      { rootMargin: "700px" },
    );
    observer.observe(document.getElementById("articles")!);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <section id="articles" className="chapter paper">
      <div className="row">
        <h2 className="headline">
          Field <em>notes</em>
        </h2>
        <Link to="/blog" className="line-link">
          All writing <ArrowRight size={18} />
        </Link>
      </div>
      {posts.map((p) => (
        <a className="note-link" href={p.mediumUrl || "/blog/" + p.slug} key={p.slug}>
          <span className="micro">{p.source === "medium" ? "Medium" : "Engineering"}</span>
          <span>
            {p.slug === "building-multi-agent-ai"
              ? "Inside MiningNiti’s multi-agent architecture"
              : p.title}
          </span>
          <ArrowRight />
        </a>
      ))}
    </section>
  );
}
