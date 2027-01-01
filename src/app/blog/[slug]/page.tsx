import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, User } from "lucide-react";
import { Breadcrumbs, breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { SmoothScrollButton } from "@/components/layout/SmoothScrollButton";
import { AdSlot } from "@/components/layout/AdSlot";
import { Button } from "@/components/ui/button";
import { CATEGORIES, POSTS, getPost, relatedPosts, type Post } from "@/data/blog";
import { SITE } from "@/data/site";
import {
  absoluteUrl,
  canonicalFor,
  defaultShareImage,
  pageSocial,
  publisherOrg,
  siteLogoUrl,
  brandTitle,
} from "@/lib/seo";

interface Heading {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Adds ids to every <h2> so the table of contents can link to them. */
function withAnchors(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_match, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "");
    const id = slugify(text);
    headings.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  // Wrap tables so wide ones scroll sideways inside the article on phones
  // (styled by .prose-invoice .table-wrap) instead of being cut off.
  const wrapped = out
    .replace(/<table(\s|>)/g, '<div class="table-wrap"><table$1')
    .replace(/<\/table>/g, "</table></div>");
  return { html: wrapped, headings };
}

export const revalidate = 86400;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  // Prefer a shorter SERP title when the editorial title is very long.
  const rawTitle = post?.title ?? "Article";
  const title = brandTitle(rawTitle);
  const description = post?.description ?? "Invoicing guides for small businesses.";
  const url = canonicalFor(`/blog/${slug}`);
  const shareImage = absoluteUrl(`/blog/${slug}/opengraph-image`);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...pageSocial({
      title: post?.title ?? title,
      description,
      url,
      type: "article",
      imageUrl: shareImage,
      imageAlt: post?.title ?? title,
      publishedTime: post?.date,
      modifiedTime: post?.updated ?? post?.date,
      authors: post?.author ? [post.author] : undefined,
    }),
  };
}

const BLOG_SIDEBAR_TOOLS = [
  { href: "/invoice-generator", label: "Invoice generator" },
  { href: "/tools/quotation-generator", label: "Quotation generator" },
  { href: "/tools/time-card-calculator", label: "Time card calculator" },
  { href: "/tools/profit-margin-calculator", label: "Profit margin calculator" },
  { href: "/tools/gst-calculator", label: "GST calculator" },
  { href: "/tools/rent-receipt-generator", label: "Rent receipt generator" },
];

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = relatedPosts(post);
  const { html, headings: articleHeadings } = withAnchors(post.content);
  const headings = post.faqs?.length
    ? [...articleHeadings, { id: "faq", text: "Frequently asked questions" }]
    : articleHeadings;
  const category = CATEGORIES.find((c) => c.slug === post.category);
  const published = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const modifiedIso = post.updated ?? post.date;
  const modified = new Date(modifiedIso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const isTax = post.category === "tax-compliance";

  const shareImage = absoluteUrl(`/blog/${post.slug}/opengraph-image`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: modifiedIso,
    author: { "@type": "Organization", name: post.author },
    publisher: publisherOrg(),
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalFor(`/blog/${post.slug}`) },
    image: [shareImage, siteLogoUrl(), defaultShareImage().url],
  };

  const faqLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const breadcrumbLd = breadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Blog", item: "/blog" },
    { name: post.title, item: `/blog/${slug}` },
  ]);

  return (
    <div className="mx-auto max-w-[96rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          ...(category ? [{ label: category.name, href: `/blog/category/${category.slug}` }] : []),
          { label: post.title },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article>
          {category && (
            <Link
              href={`/blog/category/${category.slug}`}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-primary"
            >
              {category.name}
            </Link>
          )}
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <User className="size-4" aria-hidden="true" /> By {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" aria-hidden="true" /> {post.readingTime} min read
            </span>
            <time dateTime={post.date}>Published: {published}</time>
            {post.updated && (
              <time dateTime={post.updated}>
                {isTax ? "Last reviewed" : "Last updated"}: {modified}
              </time>
            )}
            {post.jurisdiction && <span>Applicable jurisdiction: {post.jurisdiction}</span>}
          </div>

          {headings.length > 1 && (
            <nav
              aria-label="Table of contents"
              className="mt-8 rounded-xl border border-border bg-muted/40 p-5 lg:hidden"
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                On this page
              </h2>
              <ol className="mt-3 grid gap-2 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <SmoothScrollButton targetId={h.id} className="hover:text-primary">
                      {h.text}
                    </SmoothScrollButton>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className="prose-invoice mt-8 max-w-none text-muted-foreground"
            // Content is authored in-repo (src/data/blog.ts), never user input.
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {post.faqs && post.faqs.length > 0 && (
            <section className="prose-invoice mt-10 max-w-none text-muted-foreground">
              <h2 id="faq">Frequently asked questions</h2>
              {post.faqs.map((f) => (
                <details key={f.q} className="faq">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </section>
          )}

          <div className="mt-10">
            <AdSlot id="post-below-content" format="in-article" />
          </div>

          {/* Author box */}
          <section className="mt-10 rounded-xl border border-border bg-card p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                IC
              </span>
              <div>
                <h2 className="text-lg font-bold">{post.author}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Guides on invoicing, cash flow and small-business finance from {SITE.name},
                  operated by {SITE.operator}. Content is reviewed for accuracy against the fields
                  our own invoice generator produces.
                </p>
                <Button asChild size="sm" variant="outline" className="mt-4">
                  <Link href="/invoice-generator">Try the invoice generator</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-extrabold">Related reading</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {related.map((r: Post) => (
                  <article key={r.slug} className="rounded-xl border border-border bg-card p-5">
                    <h3 className="text-base font-bold leading-snug">
                      <Link href={`/blog/${r.slug}`} className="hover:text-primary">
                        {r.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{r.readingTime} min read</p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="grid h-fit gap-6 lg:sticky lg:top-24">
          {headings.length > 1 && (
            <nav
              aria-label="Table of contents"
              className="hidden rounded-xl border border-border bg-card p-5 lg:block"
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
                On this page
              </h2>
              <ol className="mt-3 grid gap-2 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <SmoothScrollButton
                      targetId={h.id}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {h.text}
                    </SmoothScrollButton>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Latest articles
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {POSTS.filter((p) => p.slug !== post.slug)
                .slice(0, 5)
                .map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="hover:text-primary">
                      {p.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Free tools
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {BLOG_SIDEBAR_TOOLS.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="hover:text-primary">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
