import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { TemplatesIndustryBrowser } from "@/components/invoice/TemplatesIndustryBrowser";
import { TEMPLATES } from "@/data/templates";
import { absoluteUrl, canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const TITLE = brandTitle(`Free Invoice Templates: ${TEMPLATES.length} Professional Designs (PDF)`);
const DESCRIPTION =
  "Free invoice templates for every industry: freelance, design, legal, construction, SaaS and more. Preview each design and download it as a PDF. No signup.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor("/invoice-templates") },
  ...pageSocial({
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalFor("/invoice-templates"),
  }),
};

const itemListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free professional invoice templates by industry",
  itemListElement: TEMPLATES.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${t.name} Invoice Template`,
    url: absoluteUrl(`/invoice-templates/${t.slug}`),
  })),
};

const breadcrumbLd = breadcrumbSchema([
  { name: "Home", item: "/" },
  { name: "Invoice templates", item: "/invoice-templates" },
]);

export default function TemplatesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHeader
        eyebrow="Templates"
        title={`${TEMPLATES.length} free professional invoice templates`}
        lead="Professional designs for every industry. Each template lists its style name and industry so you can pick by look or by the business you run. Preview with real numbers, then export the same layout to PDF."
        crumbs={[{ label: "Home", href: "/" }, { label: "Invoice templates" }]}
      >
        <Button asChild size="lg" className="mt-8">
          <Link href="/invoice-generator">
            Open the generator <ArrowRight className="ml-1 size-4" aria-hidden="true" />
          </Link>
        </Button>
      </PageHeader>

      <div className="mx-auto max-w-[96rem] px-4 py-12 sm:px-6 lg:px-8">
        <TemplatesIndustryBrowser />
      </div>
    </>
  );
}
