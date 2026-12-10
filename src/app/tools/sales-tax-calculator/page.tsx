import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { SalesTaxCalculatorTool } from "@/components/tools/SalesTaxCalculator";
import { SITE } from "@/data/site";
import { EDITORIAL } from "@/data/editorial";
import { absoluteUrl, canonicalFor, pageSocial } from "@/lib/seo";

const TITLE = `Sales Tax & VAT Calculator: Add or Remove Tax | ${SITE.name}`;
const DESCRIPTION =
  "Add VAT or sales tax to a net price, or remove it from a total that already includes tax. Shortcuts for UK, UAE and Pakistan standard rates, with the formula shown. Free, not tax advice.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor("/tools/sales-tax-calculator") },
  ...pageSocial({
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalFor("/tools/sales-tax-calculator"),
  }),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sales Tax & VAT Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (web browser)",
  url: absoluteUrl("/tools/sales-tax-calculator"),
  description: DESCRIPTION,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        eyebrow="Free tool"
        title="Sales tax & VAT calculator"
        lead="Add VAT or sales tax to a net amount, or remove it from a price that already includes tax. Works for VAT, GST and US sales tax when you know the rate."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Sales tax & VAT calculator" },
        ]}
      />

      <div className="mx-auto max-w-[96rem] px-4 py-12 sm:px-6 lg:px-8">
        <SalesTaxCalculatorTool />

        <article className="prose-invoice mt-14 max-w-3xl text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Last reviewed {EDITORIAL.lastReviewed}
          </p>
          <h2 className="text-2xl font-bold text-foreground">Adding vs removing VAT</h2>
          <p>
            <strong className="text-foreground">Exclusive</strong> means your line items are before
            tax: the calculator adds tax on top.{" "}
            <strong className="text-foreground">Inclusive</strong> means the figure you typed already
            contains tax: the calculator splits net and tax.
          </p>
          <h2 className="text-2xl font-bold text-foreground">The common mistake when removing VAT</h2>
          <p>
            To find the VAT inside a price of 120 at a 20% rate, do not take 20% of 120 (which
            gives 24). The 120 is already 100% of the net price plus 20% VAT, so divide by 1.20:
            the net price is 100 and the VAT is 20. The calculator does this for any rate, and shows
            the formula under the result so you can check it.
          </p>
          <h2 className="text-2xl font-bold text-foreground">Important limitations</h2>
          <ul>
            <li>We do not look up live state or national rates.</li>
            <li>Some goods and services are zero-rated or exempt. This tool cannot decide that.</li>
            <li>
              Country-specific invoice rules (NTN, TRN, VAT numbers) belong on the invoice itself;
              see our <Link href="/blog/tax-invoice-guide">tax invoice guide</Link>.
            </li>
          </ul>
          <h2 className="text-2xl font-bold text-foreground">Apply it on a real invoice</h2>
          <p>
            When you know the rate, open the{" "}
            <Link href="/invoice-generator">invoice generator</Link>, set the tax percentage on the
            form, and download a PDF that matches the live preview.
          </p>
        </article>
      </div>
    </>
  );
}
