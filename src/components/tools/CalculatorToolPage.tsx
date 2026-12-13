import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { SITE } from "@/data/site";
import { EDITORIAL } from "@/data/editorial";
import { absoluteUrl, digitalOffer, schemaImages, siteLogoUrl } from "@/lib/seo";
import type { ToolFaq } from "./DocumentToolPage";

export interface RelatedLink {
  href: string;
  label: string;
  text: string;
}

/**
 * Shared layout for the calculator-style tools: WebApplication + FAQPage +
 * BreadcrumbList JSON-LD, the tool itself, a written guide and a visible FAQ
 * (FAQ schema must match text users can see), then links to related tools.
 */
export function CalculatorToolPage({
  path,
  name,
  description,
  heading,
  lead,
  crumbLabel,
  faqs,
  related,
  tool,
  children,
}: {
  path: string;
  name: string;
  description: string;
  heading: string;
  lead: string;
  crumbLabel: string;
  faqs: ToolFaq[];
  related: RelatedLink[];
  tool: ReactNode;
  children: ReactNode;
}) {
  const url = absoluteUrl(path);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript",
      description,
      url,
      image: schemaImages(siteLogoUrl()),
      offers: digitalOffer({ url }),
      isAccessibleForFree: true,
      publisher: { "@type": "Organization", name: SITE.name, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Tools", item: "/tools" },
      { name: crumbLabel, item: path },
    ]),
  ];

  return (
    <>
      {ld.map((item, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <PageHeader
        eyebrow="Free tool"
        title={heading}
        lead={lead}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: crumbLabel },
        ]}
      />

      <div className="mx-auto max-w-[96rem] px-4 py-10 sm:px-6 lg:px-8">{tool}</div>

      <section aria-labelledby="tool-guide" className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <article className="prose-invoice">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Last reviewed {EDITORIAL.lastReviewed}
            </p>
            {children}
            <h2 id="faq">Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </article>

          <nav aria-labelledby="related-tools" className="mt-12">
            <h2 id="related-tools" className="text-xl font-extrabold">
              Related free tools
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.href} className="rounded-xl border border-border bg-card p-4">
                  <Link href={r.href} className="font-semibold hover:text-primary">
                    {r.label}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}

