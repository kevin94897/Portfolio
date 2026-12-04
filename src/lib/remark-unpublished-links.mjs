// remark plugin: links to blog posts that are not live yet (future pubDate or
// draft) are rendered as plain text, so a published post never points at a
// page that 404s. Once a build runs on/after the target's pubDate the link
// comes back on its own. Mirrors the filter in src/lib/blog.ts → getPosts().
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BLOG_DIR = join(process.cwd(), "src/content/blog");

function hiddenSlugs() {
  const now = Date.now();
  const hidden = new Set();
  for (const file of readdirSync(BLOG_DIR)) {
    if (!/\.mdx?$/.test(file)) continue;
    const src = readFileSync(join(BLOG_DIR, file), "utf8");
    const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const date = fm.match(/^pubDate:\s*["']?([^"'\n]+)/m)?.[1];
    const draft = /^draft:\s*true\b/m.test(fm);
    if (draft || (date && new Date(date).getTime() > now)) {
      hidden.add(file.replace(/\.mdx?$/, ""));
    }
  }
  return hidden;
}

export default function remarkUnpublishedLinks() {
  return (tree) => {
    const hidden = hiddenSlugs();
    if (!hidden.size) return;
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        const slug =
          child.type === "link" && child.url.match(/^\/blog\/([^/#?]+)\/?(?:[#?].*)?$/)?.[1];
        if (slug && hidden.has(slug)) return child.children;
        walk(child);
        return [child];
      });
    };
    walk(tree);
  };
}
