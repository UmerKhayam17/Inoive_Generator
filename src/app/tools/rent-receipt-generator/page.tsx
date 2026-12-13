import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { RentReceiptGenerator } from "@/components/tools/RentReceiptGenerator";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/rent-receipt-generator";
const TITLE = brandTitle(`Rent Receipt Generator for HRA: Free PDF, All Months`);
const DESCRIPTION =
  "Free rent receipt generator: monthly rent receipts for a whole year in one PDF, with landlord PAN, amount in words and signature line. For HRA claims.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What details should a rent receipt have?",
    a: "The tenant's and landlord's names, the rented property's address, the rent amount in figures and words, the period it covers, the payment date and mode, and the landlord's signature. For HRA claims, add the landlord's PAN when the yearly rent is over ₹1,00,000.",
  },
  {
    q: "Is the landlord's PAN required on rent receipts?",
    a: "Employers usually require the landlord's PAN when the rent you claim for HRA is more than ₹1,00,000 a year (about ₹8,333 a month). If the landlord has no PAN, a signed declaration from the landlord is commonly accepted instead. Check what your employer asks for.",
  },
  {
    q: "Do rent receipts need a revenue stamp?",
    a: "Receipts for cash payments over ₹5,000 are generally expected to carry a ₹1 revenue stamp signed by the landlord. Payments by bank transfer, UPI or cheque have a bank record, and many employers do not ask for a stamp on them. The generator adds a stamp box automatically for cash rent over ₹5,000.",
  },
  {
    q: "Can I generate rent receipts for the whole year at once?",
    a: "Yes. Choose the first and last month (the current April–March financial year is filled in) and download one PDF with a receipt for every month, three to a page. Print it, have the landlord sign each receipt, and submit it to your employer.",
  },
  {
    q: "Are rent receipts enough to claim HRA?",
    a: "They are the main proof most employers ask for, sometimes with a rent agreement. Claiming HRA for rent you did not pay is tax fraud; only make receipts for rent actually paid, and keep bank records of the payments.",
  },
  {
    q: "Is my information stored online?",
    a: "No. The form is kept in this browser so you can come back next year, and the PDF is created on your device. Nothing is uploaded to our servers.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="Rent Receipt Generator"
      description={DESCRIPTION}
      heading="Rent receipt generator"
      lead="Fill in the tenant, landlord, address and monthly rent once and download a signed-ready rent receipt for every month of the year in a single PDF."
      crumbLabel="Rent receipt generator"
      faqs={FAQS}
      tool={<RentReceiptGenerator />}
      related={[
        {
          href: "/tools/receipt-generator",
          label: "Receipt generator",
          text: "A payment receipt for any other kind of payment.",
        },
        {
          href: "/invoice-generator",
          label: "Invoice generator",
          text: "For landlords who invoice rent to a business tenant.",
        },
        {
          href: "/tools/gst-calculator",
          label: "GST calculator",
          text: "Add or remove GST, with the CGST/SGST split.",
        },
        {
          href: "/my-documents",
          label: "My documents",
          text: "Keep invoices and receipts in one place.",
        },
      ]}
    >
      <h2 id="tool-guide">How to make rent receipts</h2>
      <ol>
        <li>
          <strong>Enter the tenant and landlord names</strong> exactly as they appear on official
          records and the rent agreement.
        </li>
        <li>
          <strong>Add the full address of the rented property</strong>, not the landlord&apos;s
          address if it is different.
        </li>
        <li>
          <strong>Enter the monthly rent and the months</strong> you want receipts for. The amount
          is printed in figures and in words (for example, Rupees Fifteen Thousand Only).
        </li>
        <li>
          <strong>Choose the payment mode</strong> and the date to print on each receipt.
        </li>
        <li>
          <strong>Download, print and sign.</strong> The landlord signs every receipt, across the
          revenue stamp for cash payments over ₹5,000.
        </li>
      </ol>

      <h2>Rent receipts for HRA</h2>
      <p>
        Salaried employees in India who live in rented housing can usually claim House Rent
        Allowance (HRA) exemption under the old tax regime, and employers ask for rent receipts as
        proof, typically before the financial year ends in March. The new tax regime does not allow
        the HRA exemption, so check which regime you have chosen before collecting receipts.
      </p>

      <h2>Rent receipt format</h2>
      <p>
        Each receipt in the PDF follows the format employers expect: &quot;Received with thanks
        from [tenant] the sum of Rs. [amount] ([amount in words]) by [payment mode] towards rent of
        the property at [address] for the period [first day] to [last day of the month]&quot;,
        followed by the landlord&apos;s name, PAN and signature line.
      </p>

      <h2>For landlords</h2>
      <p>
        If you let property to a business that needs an invoice, use the{" "}
        <Link href="/invoice-generator">invoice generator</Link> instead, and read our{" "}
        <Link href="/blog/rent-invoice-template">rent invoice guide</Link>. For deposits and other
        one-off payments, the <Link href="/tools/receipt-generator">receipt generator</Link> or
        our <Link href="/blog/advance-payment-receipt">advance payment receipt guide</Link> is a
        better fit.
      </p>
    </CalculatorToolPage>
  );
}
