import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { SITE } from "@/data/site";
import { canonicalFor, pageSocial } from "@/lib/seo";

const PATH = "/tools/receipt-generator";
const TITLE = `Free Receipt Generator: Make a Payment Receipt PDF | ${SITE.name}`;
const DESCRIPTION =
  "Create a payment receipt online and download it as a PDF. Add the amount received, payment date, payment method and the invoice it settles. Free, no signup, works on your phone.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is the difference between an invoice and a receipt?",
    a: "An invoice asks for payment; a receipt confirms that payment was received. You send an invoice before you are paid and a receipt after. A receipt should not ask for any further payment.",
  },
  {
    q: "What should a payment receipt include?",
    a: "Your business name and contact details, a receipt number, the payment date, who paid, what the payment was for, the amount received, the currency and how it was paid. If the payment settles an invoice, add the invoice number so both sides can match them.",
  },
  {
    q: "How do I make a receipt for a partial payment or deposit?",
    a: "Enter only the amount actually received as the line item, for example \"Deposit for kitchen fit-out, 50%\", and reference the invoice number. Issue a new receipt for each later payment rather than editing an old one.",
  },
  {
    q: "Can a receipt replace a tax invoice?",
    a: "Usually not. Where VAT or GST applies, a business customer normally needs a valid tax invoice to reclaim tax, and a receipt only proves payment. If you are registered for tax, issue the invoice as well, and check your local rules for simplified invoices on small sales.",
  },
  {
    q: "Do receipts need a signature?",
    a: "There is generally no rule that a receipt must be signed, but a signature or stamp helps for cash payments, where there is no bank record. You can upload a signature image in the Branding section.",
  },
  {
    q: "Where is my receipt saved?",
    a: "In your own browser on this device, separate from your invoice and quote drafts. Nothing is uploaded to our servers. Download the PDF and keep a copy with your records.",
  },
];

export default function ReceiptGeneratorPage() {
  return (
    <DocumentToolPage
      documentType="receipt"
      path={PATH}
      name="Receipt Generator"
      description={DESCRIPTION}
      heading="Receipt generator"
      lead="Confirm a payment you have received. Add the amount, date and payment method, link it to the invoice it settles, and download a PDF receipt."
      crumbLabel="Receipt generator"
      faqs={FAQS}
    >
      <h2 id="tool-guide">When to issue a receipt</h2>
      <p>
        Issue a receipt whenever a customer pays you and wants proof: cash sales, deposits, rent,
        tuition, repairs, or any payment a customer may need to show to an employer, landlord or
        accountant. For bank transfers the bank statement is already a record, but many customers
        still ask for a receipt that names what they paid for.
      </p>

      <h2>How to fill in this receipt</h2>
      <ol>
        <li>
          <strong>Receipt number and payment date.</strong> Use your own sequence, such as
          RCT-2026-0031, separate from your invoice numbers. The date is the day the money arrived,
          not the day the invoice was sent.
        </li>
        <li>
          <strong>Received from.</strong> The person or company that paid. For a company, use its
          legal name so the receipt matches its records.
        </li>
        <li>
          <strong>What the payment was for.</strong> One line per item or one line for the payment,
          for example &quot;Final payment for website project&quot;. The total must equal the amount
          actually received.
        </li>
        <li>
          <strong>Payment method and invoice reference.</strong> Cash, bank transfer, card, cheque
          or wallet, plus the invoice number if the payment settles one.
        </li>
      </ol>

      <h2>Receipts and invoices together</h2>
      <p>
        If you invoiced the customer first, the receipt closes the loop: the invoice shows what was
        owed and the receipt shows it was paid. For partial payments, record each payment on its
        own receipt and show the running balance on the{" "}
        <Link href="/invoice-generator">invoice</Link> using the amount paid field. Our guide to{" "}
        <Link href="/blog/invoice-vs-receipt">invoices vs receipts</Link> explains which document
        your customer needs, and the{" "}
        <Link href="/blog/payment-receipt-template">payment receipt guide</Link> covers wording for
        common cases.
      </p>
    </DocumentToolPage>
  );
}
