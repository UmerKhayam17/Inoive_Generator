import type { MetadataRoute } from "next";
import { assertLocalePaths } from "@/data/locales";
import { absolute, allSitemapEntries } from "@/lib/sitemap-data";

/** /sitemap.xml: every URL in one file, from the same data as /sitemap-index.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Never let a locale misconfig take down /sitemap.xml for crawlers / AdSense.
  try {
    assertLocalePaths();
  } catch (err) {
    console.error("[sitemap] locale path check failed:", err);
  }
  return allSitemapEntries().map((e) => ({
    url: absolute(e.path),
    lastModified: e.lastModified,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
