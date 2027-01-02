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

      <h2>Handling duplicate invoice numbers</h2>
<p>Using the exact same identifier twice creates major record-keeping issues for both you and your client. When two identical identifiers slip into your accounting, tax authorities and auditors cannot easily distinguish between separate commercial transactions. This overlap usually happens when two people create paperwork simultaneously on different devices without checking the master log.</p><p>If you discover that a duplicate reference has already been sent out, you must document the mistake immediately for internal bookkeeping. Never delete or overwrite the original document record, because maintaining an unbroken audit trail is essential. Instead, follow a structured process to fix the reference without losing history.</p><ol><li>Locate both records in your accounting ledger and flag the duplicate entry with a clear internal note explaining the collision.</li><li>Refer to guidelines on <a href="/blog/how-to-correct-an-invoice">credit notes and reissues</a> to determine whether a formal correction document is required for the client.</li><li>Mark the faulty document as void in your system while keeping all associated line items visible for future reference.</li><li>Generate a brand new identifier from your active sequence for the corrected transaction.</li></ol><p>Consider this worked example: Jane runs a design studio and accidentally assigns invoice number INV-104 to both a web development project for Acme Corp and a logo design for Beta LLC. Acme Corp receives the correct paperwork, but Beta LLC gets the duplicate. Jane keeps the original PDF associated with Acme Corp. For Beta LLC, Jane issues a new PDF featuring reference INV-109, and she writes a short internal memo in her ledger stating that INV-104 was duplicated by mistake on a specific date. This preserves total transparency for tax checks.</p>

<h2>Alphabetical and alphanumeric naming conventions</h2>
<p>Relying solely on plain numbers can make it difficult to track what a transaction is for as your business grows. Incorporating letters into your document references helps you sort records by client, project, or department at a glance. Alphanumeric systems combine text prefixes with sequential digits, giving you a structured view of your paperwork history right inside your file directory.</p><p>Service providers and freelancers often use client name initials or distinct project codes within the identifier. This method prevents confusion when you bill multiple clients on the same day. For instance, you might combine a three-letter client code, a date stamp, and a counter to build a unique string.</p><table><thead><tr><th>Naming Style</th><th>Structure</th><th>Example</th></tr></thead><tbody><tr><td>Client-Based</td><td>Client Initials + Year + Sequence</td><td>ACME-2024-001</td></tr><tr><td>Project-Based</td><td>Project Code + Sequence</td><td>WEB-SUP-042</td></tr><tr><td>Service-Based</td><td>Department + Month + Sequence</td><td>CONS-10-005</td></tr></tbody></table><p>Consider a freelance copywriter named Sam who works with two main publishing clients, North Press and Beacon Media. Instead of a single number sequence that jumps between clients, Sam sets up an alphanumeric convention. For North Press, Sam uses the prefix NP followed by a sequential digit, creating NP-001, NP-002, and so on. For Beacon Media, Sam uses BM-001 and BM-002. When Sam prepares bills using a <a href="/tools/quotation-generator">free quotation generator</a> before starting the work, matching the quote reference format to the final billing convention keeps every project clearly organized from the initial estimate through to final payment.</p>

<h2>Bulk generation for multiple simultaneous bills</h2>
<p>Managing a high volume of recurring paperwork requires a systematic approach to reference codes. When sending monthly statements to dozens of clients at once, creating identifiers manually leads to errors and overlaps. Generating a batch of sequential codes ahead of time ensures every document has a unique identifier without constant intervention.</p><p>For example, a marketing agency named Apex Media bills fifty retainer clients on the first of each month. Instead of checking previous files individually, the administrator reserves a block of codes from <strong>INV-2024-501</strong> through <strong>INV-2024-550</strong>. This batch allocation keeps the workflow steady and prevents accidental reuse.</p><p>When handling large batches, tracking which codes are actively in use versus those still unassigned is critical. A simple spreadsheet helps maintain this balance. Before issuing the paperwork, verify the starting and ending digits against your existing records. If you offer different service tiers, you might also want to establish clear <a href="/blog/invoice-payment-terms">invoice payment terms</a> for the entire batch to keep due dates organized.</p><p>Keeping a strict ledger prevents gaps in the sequence. If code <strong>INV-2024-512</strong> gets skipped because a contract was cancelled, document that gap immediately so financial audits remain transparent. Using automated tools to generate these ranges in one go saves time and reduces the risk of typographical mistakes during busy billing cycles.</p>

<h2>Exporting and saving generated sequences</h2>
<p>Preserving a permanent record of all issued codes protects your business during tax season and financial reviews. Once you create a batch of identifiers, exporting that data into standard file formats secures the information outside of your active billing software. Regular backups prevent data loss if a device fails or software credentials change.</p><p>Consider a freelance designer named Sarah who generates quarterly reference lists. She exports her assigned identifier logs as CSV files and saves them in a dedicated folder on her local drive. When she needs to issue a <a href="/tools/credit-note-generator">credit note</a> to adjust a previous bill, she quickly cross-references the original code from her saved CSV file without guessing numbers.</p><p>Importing these reference lists into mainstream spreadsheet tools or accounting applications allows for easier searching and sorting. Here is a typical workflow for saving historical numbering logs:</p><ul><li>Export the active billing log in CSV or plain text format</li><li>Store the file in a secure, backed-up cloud directory or encrypted hard drive</li><li>Import the data into your primary ledger tool to verify continuity</li><li>Perform a monthly audit comparing issued codes against unassigned backups</li></ul><p>If a customer needs proof of an older transaction, having an organized offline backup makes it easy to locate the exact reference code. You can also generate a <a href="/tools/receipt-generator">payment receipt</a> that matches the historical numbering format, ensuring your records stay consistent from initial billing to final payment.</p>
    </CalculatorToolPage>
  );
}
