import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { GstCalculator } from "@/components/tools/GstCalculator";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/gst-calculator";
const TITLE = brandTitle(`GST Calculator: Add or Remove GST, CGST/SGST/IGST Split`);
const DESCRIPTION =
  "Free GST calculator: add or remove GST with the CGST, SGST and IGST split for India, plus GST rates for Australia, New Zealand, Singapore and Canada.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "How do I calculate GST on an amount?",
    a: "Multiply the amount before GST by the rate. GST at 18% on 10,000 is 10,000 × 0.18 = 1,800, so the total is 11,800.",
  },
  {
    q: "How do I remove GST from a GST-inclusive price?",
    a: "Divide the price by 1 plus the rate. For 11,800 including 18% GST: 11,800 ÷ 1.18 = 10,000 before GST, and the GST is 1,800. Taking 18% of 11,800 (2,124) is wrong because the 11,800 already includes the tax.",
  },
  {
    q: "What is the difference between CGST, SGST and IGST?",
    a: "In India, a sale within one state is charged CGST (to the central government) and SGST or UTGST (to the state or union territory) at half the rate each, so 18% becomes 9% + 9%. A sale to another state is charged IGST at the full rate. The total tax is the same either way.",
  },
  {
    q: "What are the GST rates in India?",
    a: "Since 22 September 2025 most goods and services fall in two main slabs, 5% and 18%, with 40% for a short list of luxury and sin goods. Many essentials are exempt, and some items have special rates such as 3% on gold. Rates for specific items change, so check the rate for your HSN or SAC code before invoicing.",
  },
  {
    q: "What is the GST rate in Australia, New Zealand, Singapore and Canada?",
    a: "Australia charges 10% GST, New Zealand 15%, Singapore 9% and Canada a 5% federal GST. Some Canadian provinces charge HST or provincial sales tax as well, so enter your combined rate as a custom rate.",
  },
  {
    q: "Is this calculator tax advice?",
    a: "No. It does the arithmetic for the rate you enter. Whether GST applies, and at which rate, depends on the goods or service and your registration; check with your tax adviser or the tax authority.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="GST Calculator"
      description={DESCRIPTION}
      heading="GST calculator"
      lead="Add GST to a net amount or remove it from a GST-inclusive price. For India, see the CGST + SGST or IGST split; rates for Australia, New Zealand, Singapore and Canada are one click away."
      crumbLabel="GST calculator"
      faqs={FAQS}
      tool={<GstCalculator />}
      related={[
        {
          href: "/invoice-generator",
          label: "Invoice generator",
          text: "Create a tax invoice with your GST number and rate.",
        },
        {
          href: "/tools/sales-tax-calculator",
          label: "Sales tax & VAT calculator",
          text: "For VAT in the UK and UAE, or US sales tax.",
        },
        {
          href: "/tools/rent-receipt-generator",
          label: "Rent receipt generator",
          text: "Monthly rent receipts for HRA claims.",
        },
        {
          href: "/tools/profit-margin-calculator",
          label: "Profit margin calculator",
          text: "Work out your price before tax.",
        },
      ]}
    >
      <h2 id="tool-guide">GST calculation formulas</h2>
      <ul>
        <li>
          <strong>Add GST:</strong> GST = net amount × rate ÷ 100. Total = net amount + GST.
        </li>
        <li>
          <strong>Remove GST:</strong> net amount = GST-inclusive price ÷ (1 + rate ÷ 100). GST =
          price − net amount.
        </li>
        <li>
          <strong>India, same state:</strong> CGST = SGST = GST ÷ 2.
        </li>
        <li>
          <strong>India, another state:</strong> IGST = full GST.
        </li>
      </ul>

      <h2>Worked example: 18% GST on ₹10,000</h2>
      <p>
        A Delhi consultant bills a Delhi client ₹10,000. GST at 18% is ₹1,800, split into CGST ₹900
        and SGST ₹900, and the invoice total is ₹11,800. If the client were in Mumbai, the invoice
        would show IGST ₹1,800 instead. The client pays ₹11,800 in both cases.
      </p>

      <h2>Reverse GST calculation</h2>
      <p>
        Prices shown to consumers usually include GST. To find the tax inside a price of ₹1,050 at
        5%, divide by 1.05: ₹1,000 before tax and ₹50 GST. Use the <strong>Remove GST</strong> tab
        for this, whatever the rate.
      </p>

      <h2>Put the result on a GST invoice</h2>
      <p>
        A tax invoice normally shows your GSTIN, the customer&apos;s GSTIN for business sales, the
        HSN or SAC code, the taxable value, and each tax (CGST, SGST or IGST) separately. Create one
        in the <Link href="/invoice-generator">invoice generator</Link>: choose the currency, add
        your tax number, and set the tax rate. Our{" "}
        <Link href="/blog/tax-id-on-invoice">guide to tax IDs on invoices</Link> and{" "}
        <Link href="/blog/zero-rated-vs-exempt-vat">zero-rated vs exempt supplies</Link> explain the
        details.
      </p>
    </CalculatorToolPage>
  );
}
