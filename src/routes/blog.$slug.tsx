import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ArrowLeft, Twitter, Linkedin, Link as LinkIcon, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { CodeBlock } from "@/components/blog/code-block";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { ArticleArt, ArticleFlow } from "@/components/blog/article-art";
import { PROJECTS } from "@/lib/site";
import { articles, articleDate, generateId } from "@/lib/articles";
import { AiChat } from "@/components/ai-chat";
import "highlight.js/styles/atom-one-dark.css";
export const Route = createFileRoute("/blog/$slug")({
  /**
   * Articles previously emitted a <title> and nothing else — no description,
   * no canonical, no social card. Search and social both fall back to scraping
   * whatever they find, which is how good writing ends up with a blank preview
   * and no snippet. Every article now ships the full set, derived from its own
   * frontmatter, so a new markdown file needs no extra work here.
   */
  head: ({ params }) => {
    const a = articles.find((post) => post.slug === params.slug);
    if (!a) return { meta: [{ title: "Article | Milan Soni" }] };

    const url = `https://milansoni.vercel.app/blog/${a.slug}`;
    const image = a.coverImage
      ? `https://milansoni.vercel.app${a.coverImage}`
      : "https://milansoni.vercel.app/og-image.png";

    return {
      meta: [
        { title: `${a.title} | Milan Soni` },
        { name: "description", content: a.description },
        { name: "author", content: "Milan Soni" },
        { name: "keywords", content: [...a.categories, ...a.tags].join(", ") },

        { property: "og:type", content: "article" },
        { property: "og:title", content: a.title },
        { property: "og:description", content: a.description },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "article:published_time", content: a.publishedAt },
        { property: "article:author", content: "Milan Soni" },
        ...a.tags.map((t) => ({ property: "article:tag", content: t })),

        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: a.title },
        { name: "twitter:description", content: a.description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();

  // Look up from build-time embedded articles
  const article = articles.find((post) => post.slug === slug);

  const [copied, setCopied] = useState(false);
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      toast.error("Copy the page URL from your address bar.");
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!article) {
    throw notFound();
  }

  const url = encodeURIComponent("https://milansoni.vercel.app/blog/" + slug);
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  const relatedProject = article.relatedProjectSlug
    ? PROJECTS.find((p) => p.slug === article.relatedProjectSlug)
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          /* Full BlogPosting rather than a bare Article: headline + image +
             dates + publisher + mainEntityOfPage are what Google actually
             requires before an article is eligible for rich results. */
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: article.title.slice(0, 110),
              name: article.title,
              description: article.description,
              image: article.coverImage
                ? [`https://milansoni.vercel.app${article.coverImage}`]
                : ["https://milansoni.vercel.app/og-image.png"],
              datePublished: article.publishedAt,

              inLanguage: "en",
              keywords: [...article.categories, ...article.tags].join(", "),
              articleSection: article.categories[0],
              timeRequired: "PT" + parseInt(article.readingTime) + "M",
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `https://milansoni.vercel.app/blog/${article.slug}`,
              },
              author: {
                "@type": "Person",
                name: "Milan Soni",
                url: "https://milansoni.vercel.app/",
                jobTitle: "AI Engineer & Full Stack Developer",
                sameAs: [
                  "https://github.com/Iammilansoni",
                  "https://www.linkedin.com/in/sonimilan/",
                  "https://medium.com/@milansoni96946",
                ],
              },
              publisher: {
                "@type": "Person",
                name: "Milan Soni",
                url: "https://milansoni.vercel.app/",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://milansoni.vercel.app/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Blog",
                  item: "https://milansoni.vercel.app/blog",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: article.title,
                  item: `https://milansoni.vercel.app/blog/${article.slug}`,
                },
              ],
            },
          ]),
        }}
      />

      <article className="reader" key={slug}>
        <div className="folio">
          <Link className="return-link" to="/blog">
            <ArrowLeft size={16} /> All writing
          </Link>
          <header className="story-head">
            <div>
              <p className="eyebrow">{article.categories.join(" / ")}</p>
              <h1>{article.title}</h1>
              <p className="deck">{article.description}</p>
              <p className="byline">
                Milan Soni · {articleDate(article.publishedAt)} · {article.readingTime}
              </p>
            </div>
            <ArticleArt slug={slug} />
          </header>
          <div className="reading-layout">
            <aside>
              <TableOfContents markdown={article.content ?? ""} />
              <div className="share-tools">
                <a
                  href={"https://www.linkedin.com/sharing/share-offsite/?url=" + url}
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={
                    "https://twitter.com/intent/tweet?url=" +
                    url +
                    "&text=" +
                    encodeURIComponent(article.title)
                  }
                  aria-label="Share on X"
                >
                  <Twitter size={18} />
                </a>
                <button onClick={handleCopyLink} aria-label="Copy article link">
                  {copied ? <Check size={18} /> : <LinkIcon size={18} />}
                  {copied ? "Copied" : "Copy link"}
                </button>
              </div>
            </aside>
            <div className="prose-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                  h2: ({ children }) => <h2 id={generateId(String(children))}>{children}</h2>,
                  h3: ({ children }) => <h3 id={generateId(String(children))}>{children}</h3>,
                  pre: ({ children }) => <>{children}</>,
                  code: ({ children, className }) =>
                    className?.includes("language-") ? (
                      <CodeBlock className={className}>{children}</CodeBlock>
                    ) : (
                      <code>{children}</code>
                    ),
                  table: ({ children }) => (
                    <div className="table-scroll">
                      <table>{children}</table>
                    </div>
                  ),
                  hr: () => <ArticleFlow slug={slug} />,
                }}
              >
                {article.content}
              </ReactMarkdown>
              {relatedProject && (
                <Link
                  className="related-link"
                  to="/work/$slug"
                  params={{ slug: relatedProject.slug }}
                >
                  Explore the {relatedProject.name} case study →
                </Link>
              )}
            </div>
          </div>
          <nav className="end-links">
            <Link to="/blog">← All writing</Link>
            <Link to="/blog/$slug" params={{ slug: next.slug }}>
              Read next · {next.title} →
            </Link>
          </nav>
        </div>
      </article>
      <AiChat key={slug} articleContext={article.content} />
    </>
  );
}
