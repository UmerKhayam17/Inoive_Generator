import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { SITE } from "@/data/site";
import { canonicalFor, pageSocial } from "@/lib/seo";

const PATH = "/tools/credit-note-generator";
const TITLE = `Free Credit Note Generator: Correct an Invoice | ${SITE.name}`;
const DESCRIPTION =
  "Create a credit note that references the original invoice, shows what is credited and reverses the tax. Download a PDF for returns, overcharges, cancellations or discounts. Free, no signup.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is a credit note?",
    a: "A credit note is a document that reduces the amount a customer owes on an invoice you have already issued. It is used for returns, overcharges, cancelled work, or a discount agreed after invoicing.",
  },
  {
    q: "Why not just edit or delete the original invoice?",
    a: "Once an invoice has been sent, both you and your customer may have recorded it in your accounts, and tax authorities generally expect issued invoices to stay unchanged. A credit note corrects the amount while keeping a clear audit trail of what happened.",
  },
  {
    q: "Does a credit note need its own number?",
    a: "Yes. Give every credit note a unique number, often from its own sequence such as CN-2026-0004, and always quote the original invoice number so the two can be matched.",
  },
  {
    q: "How do I handle VAT or GST on a credit note?",
    a: "Credit the tax at the same rate used on the original invoice, so the tax you charged is reversed by the right amount. Tax authorities have their own rules for what a credit note must show, so check them if you are registered.",
  },
  {
    q: "What happens after I issue a credit note?",
    a: "Agree with the customer whether the credit is refunded, deducted from an unpaid balance, or applied to their next invoice, and say so in the terms. Record the credit note in your books on the date you issue it.",
  },
  {
    q: "What is the difference between a credit note and a debit note?",
    a: "A credit note reduces what the customer owes you. A debit note is typically issued by a buyer to a supplier to request a credit, for example after returning goods, or by a seller to increase an amount already invoiced.",
  },
];

export default function CreditNoteGeneratorPage() {
  return (
    <DocumentToolPage
      documentType="credit-note"
      path={PATH}
      name="Credit Note Generator"
      description={DESCRIPTION}
      heading="Credit note generator"
      lead="Correct an invoice you have already sent. Reference the original invoice, list what you are crediting, and download a PDF credit note."
      crumbLabel="Credit note generator"
      faqs={FAQS}
    >
      <h2 id="tool-guide">When you need a credit note</h2>
      <ul>
        <li>
          <strong>Overcharge or mistake:</strong> hours billed twice, a wrong rate, or a line that
          should not have been there.
        </li>
        <li>
          <strong>Returned goods:</strong> the customer sends back part or all of an order.
        </li>
        <li>
          <strong>Cancelled work:</strong> a project stops after you invoiced for it in advance.
        </li>
        <li>
          <strong>Discount after invoicing:</strong> a goodwill reduction or a settlement agreed
          later.
        </li>
      </ul>
      <p>
        If the whole invoice was wrong, the cleanest fix is often a credit note for the full amount
        followed by a new, correct invoice. Our guide on{" "}
        <Link href="/blog/how-to-correct-an-invoice">correcting invoice mistakes</Link>{" "}
        walks through the options.
      </p>

      <h2>How to fill in this credit note</h2>
      <ol>
        <li>
          <strong>Credit note number and date.</strong> Use a unique number and the date you issue
          the credit.
        </li>
        <li>
          <strong>Original invoice number.</strong> Required here, because a credit note without it
          is hard for the customer&apos;s accounts team to process.
        </li>
        <li>
          <strong>What you are crediting.</strong> List the items or amounts being credited, not
          the whole original invoice. Use the same tax rate as the original invoice.
        </li>
        <li>
          <strong>Reason and next step.</strong> Put the reason in the notes and say in the terms
          whether the credit will be refunded or applied to the next invoice.
        </li>
      </ol>
      <p>
        For more detail on wording and record-keeping, read{" "}
        <Link href="/blog/credit-note-guide">what a credit note is and when to issue one</Link>.
      </p>
    </DocumentToolPage>
  );
}
