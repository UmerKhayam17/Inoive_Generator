import { CATEGORIES, POSTS } from "@/data/blog";
import { LOCALES } from "@/data/locales";
import { SITE } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import { TOOLS } from "@/data/tools";

/**
 * Single source of truth for every sitemap: /sitemap.xml, /sitemap-index.xml
 * and the six /sitemap-*.xml group files are all generated from this module,
 * so they can never disagree or go stale.
 *
 * lastmod must be a real "content changed" date. Google ignores lastmod when
 * it changes on every fetch, so never use `new Date()` here. When you edit a
 * page, bump the matching date below.
 */
export const CONTENT_UPDATED = {
  home: "2026-12-11",
  generator: "2026-12-11",
  templates: "2026-12-11",
  tools: "2026-12-11",
  guide: "2026-12-11",
  company: "2026-10-19",
  legal: "2026-10-19",
} as const;

export const SITEMAP_GROUPS = [
  "pages",
  "invoice-generator",
  "invoice-templates",
  "tools",
  "blog-categories",
  "blog-posts",
] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

export interface SitemapEntry {
  path: string;
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}

const base = () => SITE.url.replace(/\/$/, "") || "https://nextfreeinvoicegenerator.com";
export const absolute = (path: string) => `${base()}${path === "/" ? "/" : path}`;

const isoDay = (value: string | undefined, fallback: string) =>
  value && !Number.isNaN(new Date(value).getTime()) ? value.slice(0, 10) : fallback;

/** Newest date in the list; the fallback is used only when the list is empty. */
const latest = (dates: string[], fallback: string) =>
  dates.length ? dates.reduce((max, d) => (d > max ? d : max)) : fallback;

const postDate = (p: (typeof POSTS)[number]) => isoDay(p.updated ?? p.date, CONTENT_UPDATED.home);

export function sitemapEntries(group: SitemapGroup): SitemapEntry[] {
  switch (group) {
    case "pages":
      return [
        { path: "/", lastModified: CONTENT_UPDATED.home, changeFrequency: "weekly", priority: 1 },
        { path: "/user-guide", lastModified: CONTENT_UPDATED.guide, changeFrequency: "monthly", priority: 0.7 },
        { path: "/faq", lastModified: CONTENT_UPDATED.guide, changeFrequency: "monthly", priority: 0.5 },
        { path: "/whats-new", lastModified: CONTENT_UPDATED.home, changeFrequency: "weekly", priority: 0.5 },
        { path: "/about", lastModified: CONTENT_UPDATED.company, changeFrequency: "monthly", priority: 0.5 },
        { path: "/contact", lastModified: CONTENT_UPDATED.company, changeFrequency: "yearly", priority: 0.4 },
        { path: "/editorial-standards", lastModified: CONTENT_UPDATED.company, changeFrequency: "yearly", priority: 0.4 },
        ...["/privacy-policy", "/cookie-policy", "/terms-and-conditions", "/disclaimer"].map(
          (path): SitemapEntry => ({ path, lastModified: CONTENT_UPDATED.legal, changeFrequency: "yearly", priority: 0.2 }),
        ),
      ];
    case "invoice-generator":
      return [
        { path: "/invoice-generator", lastModified: CONTENT_UPDATED.generator, changeFrequency: "weekly", priority: 0.9 },
        ...LOCALES.map(
          (l): SitemapEntry => ({ path: l.path, lastModified: CONTENT_UPDATED.generator, changeFrequency: "monthly", priority: 0.85 }),
        ),
      ];
    case "invoice-templates":
      return [
        { path: "/invoice-templates", lastModified: CONTENT_UPDATED.templates, changeFrequency: "weekly", priority: 0.9 },
        ...TEMPLATES.map(
          (t): SitemapEntry => ({
            path: `/invoice-templates/${t.slug}`,
            lastModified: CONTENT_UPDATED.templates,
            changeFrequency: "monthly",
            priority: 0.7,
          }),
        ),
      ];
    case "tools": {
      // Every live tool page from data/tools.ts, so new tools are listed automatically.
      const toolPaths = TOOLS.filter((t) => t.available && t.href.startsWith("/tools/")).map((t) => t.href);
      return [
        { path: "/tools", lastModified: CONTENT_UPDATED.tools, changeFrequency: "weekly", priority: 0.8 },
        ...[...new Set(toolPaths)].map(
          (path): SitemapEntry => ({ path, lastModified: CONTENT_UPDATED.tools, changeFrequency: "monthly", priority: 0.75 }),
        ),
      ];
    }
    case "blog-categories":
      return [
        {
          path: "/blog",
          lastModified: latest(POSTS.map(postDate), CONTENT_UPDATED.home),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...CATEGORIES.map(
          (c): SitemapEntry => ({
            path: `/blog/category/${c.slug}`,
            lastModified: latest(
              POSTS.filter((p) => p.category === c.slug).map(postDate),
              CONTENT_UPDATED.home,
            ),
            changeFrequency: "weekly",
            priority: 0.6,
          }),
        ),
      ];
    case "blog-posts":
      return POSTS.map(
        (p): SitemapEntry => ({ path: `/blog/${p.slug}`, lastModified: postDate(p), changeFrequency: "monthly", priority: 0.7 }),
      );
  }
}

export const allSitemapEntries = () => SITEMAP_GROUPS.flatMap((g) => sitemapEntries(g));

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const xmlResponse = (body: string) =>
  new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });

export function sitemapGroupResponse(group: SitemapGroup) {
  const urls = sitemapEntries(group)
    .map(
      (e) =>
        `  <url>\n    <loc>${escapeXml(absolute(e.path))}</loc>\n    <lastmod>${e.lastModified}</lastmod>\n    <changefreq>${e.changeFrequency}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");
  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}

export function sitemapIndexResponse() {
  const items = SITEMAP_GROUPS.map((g) => {
    const lastmod = latest(sitemapEntries(g).map((e) => e.lastModified), "2026-01-01");
    return `  <sitemap>\n    <loc>${absolute(`/sitemap-${g}.xml`)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
  }).join("\n");
  return xmlResponse(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`,
  );
}
