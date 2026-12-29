import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/estimate-generator";
const TITLE = brandTitle(`Free Estimate Generator: Create a Project Cost Estimate PDF`);
const DESCRIPTION =
  "Free estimate generator: build and send project cost estimates to clients before billing with scope of work, price breakdown, validity periods, and instant PDF download.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is the difference between an estimate and a quote?",
    a: "An estimate is an educated guess of project costs based on the initial scope of work, which may change as requirements evolve. A quote is a fixed price offer for a strictly defined set of deliverables.",
  },
  {
    q: "What details should an estimate include?",
    a: "An estimate should clearly show your business contact details, the client's information, an itemized breakdown of estimated tasks or hours, the validity period of the pricing, and any key assumptions or exclusions.",
  },
  {
    q: "How long should an estimate remain valid?",
    a: "Estimates are typically valid for 14 to 30 days. Because labor rates, material costs, and project scopes can shift, setting an explicit expiration date prevents clients from locking in outdated pricing months later.",
  },
  {
    q: "Can I convert an estimate into an invoice?",
    a: "Yes. Once the client approves the estimate and work is completed, you can easily use your records or transfer the details into our invoice generator to bill the client accurately.",
  },
  {
    q: "Do I need to sign up or create an account to download the PDF?",
    a: "No signup or account is required. The estimate generator runs entirely in your browser, allowing you to fill in the form, preview live totals, and download your print-ready PDF instantly.",
  },
  {
    q: "Where is my estimate data saved?",
    a: "Your data is securely stored in your browser's local storage on your device. We do not upload your client lists or project financials to our servers.",
  },
];

export default function EstimateGeneratorPage() {
  return (
    <DocumentToolPage
      documentType="quote"
      path={PATH}
      name="Estimate Generator"
      description={DESCRIPTION}
      heading="Estimate generator"
      lead="Build professional project cost estimates for your clients before billing. Outline the scope of work, price breakdown, and validity period, then download a print-ready PDF."
      crumbLabel="Estimate generator"
      faqs={FAQS}
    >
      <h2 id="tool-guide">How to create a professional project estimate</h2>
      <p>
        Before diving into a new project or issuing formal invoices, providing a clear project estimate helps align expectations with your clients. A well-structured estimate outlines the expected scope of work, anticipated hours or deliverables, and transparent cost calculations.
      </p>
      <ol>
        <li>
          <strong>Add your business and client details.</strong> Include your professional branding, contact info, and the client&apos;s billing address so there is no ambiguity about who is proposing and receiving the estimate.
        </li>
        <li>
          <strong>Detail the scope of work.</strong> Break down the project into discrete phases, tasks, or estimated hourly blocks so the client understands exactly what is factored into the projected cost.
        </li>
        <li>
          <strong>Set an expiration date.</strong> Project requirements and resource availability change. Specifying a validity period ensures pricing remains accurate.
        </li>
        <li>
          <strong>Review totals and terms.</strong> Check subtotal calculations, applicable taxes, and payment conditions before downloading your professional PDF.
        </li>
      </ol>

      <h2>Estimates vs. Quotations and Invoices</h2>
      <p>
        While estimates provide an informed cost projection, you can transition to <Link href="/tools/quotation-generator">quotations</Link> when locking in fixed pricing, or directly to our <Link href="/invoice-generator">invoice generator</Link> once the deliverables are completed and approved.
      </p>
    </DocumentToolPage>
  );
}
