import type { Article } from "@/lib/blog";
// Parse frontmatter out of the raw markdown
function parseLocalArticle(raw: string, slug: string): Article {
  // Normalise line endings first. The frontmatter pattern below anchors on
  // "\n", so a CRLF file silently failed to match and every field fell back to
  // its default — which meant the page <title> became the raw slug and the
  // meta description was empty, with nothing visibly broken on the page.
  const src = raw.replace(/\r\n/g, "\n");
  const fmMatch = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta: Partial<Article> = {};
  if (fmMatch) {
    fmMatch[1].split("\n").forEach((line) => {
      const [key, ...rest] = line.split(":");
      if (key && rest.length) {
        let val = rest.join(":").trim();
        if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
        const field = key.trim();
        if (
          (field === "categories" || field === "tags") &&
          val.startsWith("[") &&
          val.endsWith("]")
        ) {
          val = val.slice(1, -1);
          meta[field] = val.split(",").map((s) => s.trim().replace(/^"|"$/g, ""));
        } else if (
          field === "title" ||
          field === "description" ||
          field === "publishedAt" ||
          field === "coverImage" ||
          field === "relatedProjectSlug"
        ) {
          meta[field] = val;
        }
      }
    });
  }
  const content = fmMatch ? fmMatch[2] : src;
  const wordCount = content.split(/\s+/).length;
  return {
    slug,
    title: meta.title || slug,
    description: meta.description || "",
    content,
    coverImage: meta.coverImage,
    publishedAt: meta.publishedAt || "2024-03-12",
    readingTime: `${Math.ceil(wordCount / 200)} min read`,
    categories: meta.categories || [],
    tags: meta.tags || [],
    source: "local",
    relatedProjectSlug: meta.relatedProjectSlug,
  };
}

const files = import.meta.glob<string>("../content/blog/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});
export const articles = Object.entries(files)
  .map(([path, content]) => parseLocalArticle(content, path.split("/").pop()!.slice(0, -3)))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export function articleDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function generateId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/(^-|-$)/g, "");
}
