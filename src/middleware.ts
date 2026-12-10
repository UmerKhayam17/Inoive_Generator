import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { REMOVED_POST_CATEGORY } from "@/data/removedPosts";

/**
 * Force HTTPS in production (behind proxies that set x-forwarded-proto).
 * Localhost / LAN hosts are left alone for development.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const isLocal =
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("192.168.") ||
    host.startsWith("10.") ||
    host.endsWith(".local");

  if (!isLocal) {
    const proto = request.headers.get("x-forwarded-proto");
    if (proto === "http") {
      const url = request.nextUrl.clone();
      url.protocol = "https:";
      return NextResponse.redirect(url, 308);
    }
  }

  // Retired blog posts permanently redirect to their former category.
  const removed = /^\/blog\/([a-z0-9-]+)\/?$/.exec(request.nextUrl.pathname);
  const category = removed ? REMOVED_POST_CATEGORY[removed[1]!] : undefined;
  if (category) {
    const url = request.nextUrl.clone();
    url.pathname = `/blog/category/${category}`;
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
