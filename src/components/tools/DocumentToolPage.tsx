import type { ReactNode } from "react";
import { Suspense } from "react";
import { InvoiceGenerator } from "@/components/invoice/InvoiceGenerator";
import { SITE } from "@/data/site";
import { absoluteUrl, digitalOffer, schemaImages, siteLogoUrl } from "@/lib/seo";
import type { DocumentType } from "@/lib/invoice";

export interface ToolFaq {
  q: string;
  a: string;
}

/**
 * Shared layout for the quote, receipt and credit note generators: JSON-LD,
 * the shared editor in the chosen document mode, then a written guide + FAQ.
 * Each page supplies its own guide text so no two pages are templated copies.
 */
export function DocumentToolPage({
  documentType,
  path,
  name,
  description,
  heading,
  lead,
  crumbLabel,
  faqs,
  children,
}: {
  documentType: DocumentType;
  path: string;
  name: string;
  description: string;
  heading: string;
  lead: string;
  crumbLabel: string;
  faqs: ToolFaq[];
  children: ReactNode;
}) {
  const url = absoluteUrl(path);
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE.name} ${name}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    description,
    url,
    image: schemaImages(siteLogoUrl()),
    offers: digitalOffer({ url }),
    isAccessibleForFree: true,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Suspense
        fallback={
          <div className="mx-auto max-w-[96rem] px-4 py-16 text-sm text-muted-foreground">
            Loading {name.toLowerCase()}…
          </div>
        }
      >
        <InvoiceGenerator
          documentType={documentType}
          heading={heading}
          lead={lead}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/tools" },
            { label: crumbLabel },
          ]}
        />
      </Suspense>

      <section aria-labelledby="tool-guide" className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <article className="prose-invoice">
            {children}
            <h2 id="faq">Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
