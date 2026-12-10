import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { LatePaymentInterestCalculator } from "@/components/tools/LatePaymentInterestCalculator";
import { SITE } from "@/data/site";
import { EDITORIAL } from "@/data/editorial";
import { absoluteUrl, canonicalFor, pageSocial } from "@/lib/seo";

const PATH = "/tools/late-payment-interest-calculator";
const TITLE = `Late Payment Interest Calculator (UK Statutory & Contract) | ${SITE.name}`;
const DESCRIPTION =
  "Work out interest on an overdue invoice: UK statutory interest at 8% over base rate with £40–£100 compensation, or the rate in your own payment terms. Copy ready-made wording for your reminder.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS = [
  {
    q: "Can I charge interest on a late invoice?",
    a: "In the UK, businesses can claim statutory interest from other businesses and the public sector on late commercial payments, even if the contract says nothing about it, unless the contract sets its own substantial remedy. Elsewhere it usually depends on your contract or invoice terms and local law, so put your late payment terms in writing before you start the work.",
  },
  {
    q: "Which base rate do I use for UK statutory interest?",
    a: "The Bank of England base rate in force on 31 December for debts that became overdue between 1 January and 30 June, or on 30 June for debts that became overdue between 1 July and 31 December. That rate is fixed for the whole debt. The calculator shows which date applies to your due date.",
  },
  {
    q: "Is the interest calculated on the amount including VAT?",
    a: "Statutory interest is normally calculated on the full amount owed, which for a VAT-registered supplier includes the VAT on the invoice. The interest and fixed compensation themselves are not subject to VAT.",
  },
  {
    q: "Can I claim the fixed compensation on every late invoice?",
    a: "Yes. In the UK the fixed sum of £40, £70 or £100 applies to each qualifying invoice paid late, based on the size of that invoice, not once per customer.",
  },
  {
    q: "Does this apply to invoices to consumers?",
    a: "No. UK statutory interest covers business-to-business and business-to-public-sector debts. For consumers, you can only charge interest if it was clearly agreed in advance and is fair under consumer law.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Late Payment Interest Calculator",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      url: absoluteUrl(PATH),
      description: DESCRIPTION,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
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
        title="Late payment interest calculator"
        lead="Find out how much interest and compensation you can add to an overdue invoice, using UK statutory interest or the rate in your own payment terms."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Late payment interest calculator" },
        ]}
      />

      <div className="mx-auto max-w-[96rem] px-4 py-12 sm:px-6 lg:px-8">
        <LatePaymentInterestCalculator />

        <article className="prose-invoice mt-14 max-w-3xl text-muted-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Last reviewed {EDITORIAL.lastReviewed}
          </p>

          <h2 className="text-2xl font-bold text-foreground">How the calculation works</h2>
          <p>
            Late payment interest is simple interest charged for each day the invoice is overdue,
            starting the day after the due date:
          </p>
          <p>
            <strong className="text-foreground">
              Interest = amount overdue × annual rate ÷ 365 × days late
            </strong>
          </p>
          <p>
            Monthly contract rates are converted to an annual rate (1.5% a month is 18% a year)
            and then spread over 365 days, so the result is the same whatever day of the month the
            invoice fell due.
          </p>

          <h2 className="text-2xl font-bold text-foreground">Worked example (UK)</h2>
          <p>
            An invoice for £2,400 including VAT is paid 45 days late. Suppose the Bank of England
            base rate on the reference date was 4.00% (this is an example; use the real rate for
            your dates). The statutory rate is 8% + 4% = 12% a year.
          </p>
          <ul>
            <li>Interest per day: £2,400 × 12% ÷ 365 = £0.79</li>
            <li>Interest for 45 days: £35.51</li>
            <li>Fixed compensation for a debt of £1,000 to £9,999.99: £70</li>
            <li>Total you can claim on top of the invoice: £105.51</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground">UK statutory interest in brief</h2>
          <ul>
            <li>
              Applies to business-to-business and public sector payments under the Late Payment of
              Commercial Debts (Interest) Act 1998.
            </li>
            <li>Rate: 8% a year above the Bank of England reference rate.</li>
            <li>
              Fixed compensation per invoice: £40 for debts under £1,000, £70 for £1,000 to
              £9,999.99, and £100 for £10,000 or more.
            </li>
            <li>
              You can also claim reasonable recovery costs above the fixed sum if collecting the
              debt cost you more.
            </li>
          </ul>
          <p>
            Our full guide to{" "}
            <Link href="/blog/statutory-late-payment-interest">statutory late payment interest</Link>{" "}
            covers the rules in more depth, including how to claim.
          </p>

          <h2 className="text-2xl font-bold text-foreground">Outside the UK</h2>
          <p>
            EU countries apply the Late Payment Directive, which sets statutory interest of at least
            8 percentage points above the European Central Bank reference rate and a minimum €40 in
            compensation for business-to-business debts; check the national rate for your client&apos;s
            country. In the United States and many other countries there is no general statutory
            rate for business debts, so interest depends on what your contract or invoice terms say
            and on any legal limits where your client is. Use the contract mode for these cases.
          </p>

          <h2 className="text-2xl font-bold text-foreground">Before you add interest</h2>
          <p>
            A polite reminder often gets an invoice paid faster than an interest claim. Many
            businesses send a reminder first and mention that interest applies, then add it if the
            invoice stays unpaid. Put your late payment terms on every invoice in the{" "}
            <Link href="/invoice-generator">invoice generator</Link> so clients know in advance,
            and see our guide to <Link href="/blog/late-payment-fees">charging late fees</Link>.
          </p>

          <h2 className="text-2xl font-bold text-foreground">Frequently asked questions</h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </article>
      </div>
    </>
  );
}
