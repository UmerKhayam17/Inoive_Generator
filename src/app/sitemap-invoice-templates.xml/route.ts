import { sitemapGroupResponse } from "@/lib/sitemap-data";

// Generated from src/lib/sitemap-data.ts (the single source for every sitemap).
export const dynamic = "force-static";

export function GET() {
  return sitemapGroupResponse("invoice-templates");
}
