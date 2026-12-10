import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { SITE } from "@/data/site";
import { canonicalFor, pageSocial } from "@/lib/seo";

const PATH = "/tools/quotation-generator";
const TITLE = `Free Quotation Generator: Create a PDF Quote | ${SITE.name}`;
const DESCRIPTION =
  "Create a professional quotation or price quote online and download it as a PDF. Validity date, itemised prices, tax and terms, then convert the accepted quote into an invoice. Free, no signup.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is the difference between a quote and an estimate?",
    a: "A quote is a fixed price for a defined scope of work: if the client accepts it, that is the price you charge. An estimate is an informed guess that can change as the job goes on. If you cannot fix the price yet, call the document an estimate and say what could change it.",
  },
  {
    q: "Is a quotation legally binding?",
    a: "A quote is an offer. Once the client accepts it, it can become a binding agreement on the price and scope it describes, depending on the law where you work. That is why the validity date, the scope and the exclusions matter. For large or complex jobs, follow an accepted quote with a written contract.",
  },
  {
    q: "How long should a quote be valid?",
    a: "Thirty days is common for services. Use a shorter period when your own costs move quickly, such as materials, fuel or exchange rates, and a longer one for slow procurement processes. Always print the exact date rather than \"valid for 30 days\" so there is no argument about when it started.",
  },
  {
    q: "How do I turn an accepted quote into an invoice?",
    a: "Use Convert to invoice. It copies the client, line items, tax, discount and branding into the invoice generator, gives the invoice a new number and today's date, and adds a note referencing the quote number. The quote itself stays saved in this tool.",
  },
  {
    q: "Should a quote include tax?",
    a: "Yes, if you are registered to charge sales tax, VAT or GST, show it as a separate line so the client sees the total they will actually pay. Business clients usually budget on the amount including tax.",
  },
  {
    q: "Where is my quote saved?",
    a: "In your own browser on this device, separately from your invoice draft. Nothing you type is uploaded to our servers. Clearing your browser data removes it, so download the PDF of every quote you send.",
  },
];

export default function QuotationGeneratorPage() {
  return (
    <DocumentToolPage
      documentType="quote"
      path={PATH}
      name="Quotation Generator"
      description={DESCRIPTION}
      heading="Quotation generator"
      lead="Price the job, set how long the quote is valid and download a PDF for your client. When they accept, convert the quote into an invoice in one click."
      crumbLabel="Quotation generator"
      faqs={FAQS}
    >
      <h2 id="tool-guide">How to write a quotation that gets accepted</h2>
      <p>
        A good quotation answers the client&apos;s three questions before they ask them: what
        exactly they get, what it costs in total, and how long the price stands. Vague quotes lead
        to slow decisions and, later, to disputes about what was included.
      </p>
      <ol>
        <li>
          <strong>Give it a number and a validity date.</strong> A quote number such as QUO-2026-0012
          lets you and the client refer to the same version. The <em>valid until</em> date protects
          you if your costs rise before they decide.
        </li>
        <li>
          <strong>Break the price into lines.</strong> One line per deliverable, phase or material,
          with quantity and rate. Itemised quotes are easier to approve because the client can see
          where the money goes, and easier to adjust if they want to drop something.
        </li>
        <li>
          <strong>Show tax and the final total.</strong> If you charge tax, show it separately.
          Clients compare quotes on the total they will pay.
        </li>
        <li>
          <strong>Write the terms that matter.</strong> Deposit and payment schedule, what is not
          included, how changes are priced, and when work can start. Short, specific terms beat a
          page of boilerplate.
        </li>
        <li>
          <strong>Send the PDF and follow up.</strong> If you have heard nothing a few days before
          the validity date, a short reminder is normal and often welcome.
        </li>
      </ol>

      <h2>Quote, estimate or proforma invoice?</h2>
      <p>
        Use a <strong>quote</strong> when you can commit to a price. Use an <strong>estimate</strong>{" "}
        when the final cost depends on things you cannot know yet, such as hours on an open-ended
        task. A <strong>proforma invoice</strong> is different again: it is a preview of an invoice,
        often used for customs or for a buyer who must arrange payment in advance. For the full
        comparison, see our guide to <Link href="/blog/estimate-template">writing a job estimate</Link>.
      </p>

      <h2>After the client says yes</h2>
      <p>
        Convert the quote into an invoice so the figures carry over exactly as agreed. If you take a
        deposit, invoice it first and record it as the amount paid on the final invoice; our guide
        to <Link href="/blog/deposit-invoice">deposit invoices</Link> shows how. When the client
        pays, you can issue a <Link href="/tools/receipt-generator">receipt</Link> as proof of
        payment.
      </p>
    </DocumentToolPage>
  );
}
