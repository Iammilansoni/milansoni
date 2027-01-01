import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Search, ArrowUpRight, ArrowRight } from "lucide-react";
import { articles, articleDate } from "@/lib/articles";
import { ArticleArt } from "@/components/blog/article-art";
import type { Article } from "@/lib/blog";
const STATIC_ARTICLES: Article[] = [
  ...articles,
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
  {
    slug: "vibe-coding-is-dead-i-learned-this-instead-and-it-changed-everything",
    title: "Vibe Coding Is Dead. I Learned This Instead (And It Changed Everything)",
    description:
      'I stopped "vibing" through code and started engineering deliberately. Here is the mindset shift that separated my side projects from production-grade software.',
    publishedAt: "2025-12-25T12:12:21Z",
    readingTime: "5 min read",
    categories: ["web-development", "artificial-intelligence", "software-development"],
    tags: ["web-development", "artificial-intelligence", "software-development"],
    source: "medium",
    mediumUrl:
      "https://medium.com/@milansoni96946/vibe-coding-is-dead-i-learned-this-instead-and-it-changed-everything-16189bb2c5d9",
  },
  {
    slug: "complete-guide-to-building-a-production-ready-travel-booking-website-with-next-js",
    title: "Complete Guide to Building a Production-Ready Travel Booking Website with Next.js",
    description:
      "A comprehensive walkthrough of building a full-stack travel booking platform with Next.js, covering auth, payments, real-time availability, and deployment.",
    publishedAt: "2025-08-03T16:21:37Z",
    readingTime: "10 min read",
    categories: ["nextjs", "full-stack", "react", "web-development"],
    tags: ["nextjs", "full-stack", "react", "web-development"],
    source: "medium",
    mediumUrl:
      "https://medium.com/@milansoni96946/complete-guide-to-building-a-production-ready-travel-booking-website-with-next-js-5851d42f387e",
  },
];

type MediumRssItem = {
  title: string;
  link: string;
  pubDate: string;
  description?: string;
  content?: string;
  categories?: unknown;
};

function stripHtml(s: string) {
  return s
    .replace(/<figure[\s\S]*?<\/figure>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateAtWord(text: string, maxLen = 220) {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}

const TAG_CORRECTIONS: Record<string, string> = {
  artificalintelligence: "artificial-intelligence",
  "artifical-intellegence": "artificial-intelligence",
  "artificial-intellegence": "artificial-intelligence",
  startupş: "startups",
  startup: "startups",
};

function normalizeCategories(raw: unknown): string[] {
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

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Articles & Insights | Milan Soni" },
      {
        name: "description",
        content:
          "Engineering notes on search, AI agents, API design and debugging, with examples from my projects.",
      },
      { property: "og:title", content: "Articles & Insights | Milan Soni" },
      {
        property: "og:description",
        content:
          "Engineering notes on search, AI agents, API design and debugging, with examples from my projects.",
      },
      { property: "og:url", content: "https://milansoni.vercel.app/blog" },
    ],
    links: [{ rel: "canonical", href: "https://milansoni.vercel.app/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [posts, setPosts] = useState<Article[]>(STATIC_ARTICLES);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Client-side fetch — runs from the user's browser, no Vercel IP blocking
  useEffect(() => {
    setIsLoading(true);
    const controller = new AbortController();
    const deadline = setTimeout(() => controller.abort(), 5000);
    (async () => {
      try {
        const res = await fetch(
          "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@milansoni96946",
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(`RSS fetch failed: ${res.status}`);
        const json = await res.json();
        if (json.status === "ok" && json.items?.length) {
          const live: Article[] = json.items
            .filter((item: MediumRssItem) => item.link.startsWith("https://"))
            .map((item: MediumRssItem) => {
              const slug = item.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, "");
              const categories = normalizeCategories(item.categories);
              return {
                slug,
                title: item.title.replace(/&amp;/g, "&"),
                description: truncateAtWord(stripHtml(item.description || item.content || ""), 220),
                publishedAt: item.pubDate,
                readingTime: `${Math.max(1, Math.ceil(stripHtml(item.content || "").split(/\s+/).length / 200))} min read`,
                categories,
                tags: categories,
                source: "medium" as const,
                mediumUrl: item.link.split("?")[0], // strip tracking params
              };
            });
          // Keep local articles, replace Medium articles with live data

          const merged = [...articles, ...live];
          merged.sort(
            (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
          );
          setPosts(merged);
        }
        // If fetch fails or returns empty, STATIC_ARTICLES remains
      } catch {
        // silently keep static articles
      } finally {
        setIsLoading(false);
      }
    })();
    return () => {
      clearTimeout(deadline);
      controller.abort();
    };
  }, []);

  const query = searchQuery.toLowerCase().trim();
  const topics = Array.from(new Set(articles.flatMap((a) => a.categories)));
  const feature = articles.find((a) => a.slug === "hybrid-rag-pipeline-zero-cost") ?? articles[0];
  const featured = !query && !selectedCategory;
  const results = posts.filter((p) => {
    if (featured && feature.slug === p.slug) return false;
    if (selectedCategory === "Medium" && p.source !== "medium") return false;
    if (
      selectedCategory &&
      selectedCategory !== "Medium" &&
      !p.categories.some((c) => c.toLowerCase() === selectedCategory.toLowerCase())
    )
      return false;
    return [p.title, p.description, ...p.tags, ...p.categories]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
  return (
    <div className="reader">
      <div className="folio">
        <div className="journal-intro">
          <h1>
            Field <em>notes</em>
          </h1>
          <p>
            What I learned building search systems, testing AI agents and debugging APIs. Each guide
            includes a diagram and a worked example.
          </p>
        </div>
        {featured && (
          <Link to="/blog/$slug" params={{ slug: feature.slug }} className="lead-story">
            <ArticleArt slug={feature.slug} />
            <div>
              <p className="eyebrow">Featured · {feature.readingTime}</p>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
              <span>
                Read the article <ArrowRight size={19} />
              </span>
            </div>
          </Link>
        )}
        <div className="journal-tools">
          <div role="group" aria-label="Filter writing">
            {[null, ...topics, "Medium"].map((topic) => (
              <button
                key={topic ?? "all"}
                aria-pressed={selectedCategory === topic}
                onClick={() => setSelectedCategory(topic)}
              >
                {topic ?? "All"}
              </button>
            ))}
          </div>
          <label>
            <Search size={17} />
            <input
              type="search"
              placeholder="Search writing"
              aria-label="Search writing"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
        </div>
        <div aria-busy={isLoading}>
          {results.map((p) => {
            const row = (
              <>
                <div className="entry-date">
                  <span>{articleDate(p.publishedAt)}</span>
                  <span>{p.readingTime}</span>
                </div>
                <div>
                  <p className="eyebrow">
                    {p.source === "medium" ? "On Medium ↗" : p.categories.join(" / ")}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
                {p.source === "local" ? <ArticleArt slug={p.slug} /> : <ArrowUpRight size={28} />}
              </>
            );
            return p.mediumUrl ? (
              <a className="journal-entry" href={p.mediumUrl} key={p.mediumUrl}>
                {row}
              </a>
            ) : (
              <Link
                className="journal-entry"
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
              >
                {row}
              </Link>
            );
          })}
          {!results.length && (
            <p className="py-12" role="status">
              No articles match.{" "}
              <button
                className="text-link"
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery("");
                }}
              >
                Clear filters
              </button>
            </p>
          )}
        </div>
        <nav className="end-links">
          <a href="/rss.xml">Subscribe via RSS ↗</a>
          <a href="https://medium.com/@milansoni96946">More on Medium ↗</a>
        </nav>
      </div>
    </div>
  );
}
