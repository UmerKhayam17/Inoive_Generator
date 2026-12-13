import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { InvoiceNumberGeneratorTool } from "@/components/tools/InvoiceNumberGenerator";
import { brandTitle, canonicalFor, pageSocial } from "@/lib/seo";

const PATH = "/tools/invoice-number-generator";
const TITLE = brandTitle("Invoice Number Generator: Formats & Examples");
const DESCRIPTION =
  "Free invoice number generator: create sequential, prefixed invoice numbers such as INV-2026-0001, with format examples and the rules that keep numbering unique.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is an invoice number?",
    a: "A unique reference printed on each invoice so you, your client and your accountant can find it and match it to a payment. Most tax authorities expect invoice numbers to be unique and to follow a sequence.",
  },
  {
    q: "How do I number my first invoice?",
    a: "Pick a format and start at 1, for example INV-2026-0001. You don't have to start at 0001: starting at 0100 or 1001 is fine and common, as long as each new number is higher than the last and never repeats.",
  },
  {
    q: "Do invoice numbers have to be sequential?",
    a: "In many countries, including the UK and EU member states under VAT rules, numbers must be unique and follow a sequence; gaps should be explainable. Even where it isn't a legal rule, sequential numbers make missing or duplicate invoices easy to spot.",
  },
  {
    q: "Can I restart invoice numbers every year?",
    a: "Yes, if the year is part of the number, for example INV-2026-0001 and then INV-2027-0001. The year keeps every number unique. Without the year in the number, keep counting up instead of restarting.",
  },
  {
    q: "What do I do with the number of a cancelled invoice?",
    a: "Don't reuse it and don't delete the invoice. If it was sent, issue a credit note that refers to it; if it was never sent, mark it void and keep it in your records so the sequence has no unexplained gap.",
  },
  {
    q: "Can different clients have their own invoice numbers?",
    a: "You can add a client code, such as INV-ACME-0007, but the number must still be unique across your whole business. Many accountants prefer one global sequence with the client code as an extra part, not a separate count per client.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="Invoice Number Generator"
      description={DESCRIPTION}
      heading="Invoice number generator"
      lead="Build a clear numbering scheme (prefix, year and padded sequence), generate the next numbers, and copy them into your invoice. Nothing is uploaded."
      crumbLabel="Invoice number generator"
      faqs={FAQS}
      tool={<InvoiceNumberGeneratorTool />}
      related={[
        {
          href: "/invoice-generator",
          label: "Invoice generator",
          text: "Paste the number into a new invoice and download the PDF.",
        },
        {
          href: "/my-documents",
          label: "My documents",
          text: "Saved invoices number themselves: New picks the next one automatically.",
        },
        {
          href: "/tools/credit-note-generator",
          label: "Credit note generator",
          text: "Cancel or correct an invoice without reusing its number.",
        },
        {
          href: "/tools/quotation-generator",
          label: "Quotation generator",
          text: "Quotes use their own sequence, such as QUO-2026-0001.",
        },
      ]}
    >
      <h2 id="tool-guide">Invoice number format examples</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Format</th>
              <th>Example</th>
              <th>Good for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Simple sequence</td>
              <td>
                <code>0001, 0002, 0003</code>
              </td>
              <td>Freelancers with a handful of invoices a month</td>
            </tr>
            <tr>
              <td>Prefix + sequence</td>
              <td>
                <code>INV-0042</code>
              </td>
              <td>Telling invoices apart from quotes (QUO) and credit notes (CN)</td>
            </tr>
            <tr>
              <td>Prefix + year + sequence</td>
              <td>
                <code>INV-2026-0042</code>
              </td>
              <td>Most small businesses; restarts cleanly each year</td>
            </tr>
            <tr>
              <td>Year + month + sequence</td>
              <td>
                <code>2026-12-007</code>
              </td>
              <td>High volume, sorting by month</td>
            </tr>
            <tr>
              <td>Client code + sequence</td>
              <td>
                <code>INV-ACME-0007</code>
              </td>
              <td>Agencies with a few large clients (keep it unique overall)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Rules for invoice numbering</h2>
      <ol>
        <li>
          <strong>Every number is unique.</strong> Never send two invoices with the same number,
          even to different clients.
        </li>
        <li>
          <strong>Numbers go up in order.</strong> Each new invoice gets a higher number than the
          last, so a missing one stands out.
        </li>
        <li>
          <strong>Pad with zeros.</strong> INV-0009 and INV-0010 sort correctly in folders and
          spreadsheets; INV-9 and INV-10 do not.
        </li>
        <li>
          <strong>Don&apos;t delete or reuse numbers.</strong> Void or credit a wrong invoice
          instead, so your records stay complete.
        </li>
        <li>
          <strong>Use separate prefixes for other documents.</strong> Quotes, receipts and credit
          notes each get their own sequence.
        </li>
      </ol>

      <h2>Automatic numbering in the invoice generator</h2>
      <p>
        If you save invoices in <Link href="/my-documents">My documents</Link>, you don&apos;t need
        to track numbers by hand: clicking <strong>New</strong> in the{" "}
        <Link href="/invoice-generator">invoice generator</Link> fills in the next number after
        your latest invoice, keeping your prefix and zero padding, and skips any number already
        used. Quotes, receipts and credit notes keep their own sequences. For the background, read
        our <Link href="/blog/invoice-numbering-system">invoice numbering guide</Link>.
      </p>
    </CalculatorToolPage>
  );
}
