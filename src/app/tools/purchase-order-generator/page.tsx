import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/purchase-order-generator";
const TITLE = brandTitle(`Free Purchase Order Generator: Create PO PDFs`);
const DESCRIPTION =
  "Free purchase order generator: create and download professional purchase order PDF documents for vendor management with itemised product lists, quantities, PO numbers and payment terms.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is a purchase order (PO)?",
    a: "A purchase order is a legally binding contract sent by a buyer to a vendor or supplier. It details the specific goods or services ordered, quantities, agreed prices, delivery dates, and payment terms.",
  },
  {
    q: "Why use a purchase order?",
    a: "Purchase orders help businesses control purchasing, track spending, manage inventory, and ensure that vendor invoices match what was actually ordered and received before accounts payable releases payment.",
  },
  {
    q: "Do I need to sign up or create an account?",
    a: "No. Our purchase order generator is 100% free with no signup required. All data is securely stored in your browser.",
  },
  {
    q: "How do I send the purchase order to my vendor?",
    a: "Once you fill in the buyer and vendor details, itemised list, and delivery instructions, click Download PDF to generate a professional, print-ready PDF file that you can email directly to your supplier.",
  },
  {
    q: "Can I include tax and shipping?",
    a: "Yes. You can add applicable sales tax or VAT rates, shipping and handling fees, and specify payment terms such as Net 30 or due upon delivery.",
  },
  {
    q: "How does a PO relate to an invoice?",
    a: "When the vendor delivers the goods or services, they issue an invoice that references your purchase order number (PO #). Your accounts team matches the invoice against the PO to approve payment.",
  },
];

export default function PurchaseOrderGeneratorPage() {
  return (
    <DocumentToolPage
      documentType="purchase-order"
      path={PATH}
      name="Purchase Order Generator"
      description={DESCRIPTION}
      heading="Purchase order generator"
      lead="Create and download professional purchase order PDF documents for vendor management. Include buyer and seller contact info, itemised lists, quantities, prices, and payment terms."
      crumbLabel="Purchase order generator"
      faqs={FAQS}
    >
      <h1 className="text-3xl font-extrabold sm:text-4xl">Purchase order generator</h1>
      <h2 id="tool-guide">How to create a professional purchase order</h2>
      <p>
        A clear purchase order prevents misunderstandings with suppliers and ensures smooth processing
        by accounts payable. Follow these steps to generate your PO:
      </p>
      <ol>
        <li>
          <strong>Buyer and vendor details.</strong> Enter your company&apos;s purchasing department
          contact information and the vendor&apos;s exact billing and shipping details.
        </li>
        <li>
          <strong>PO number and delivery date.</strong> Assign a unique PO number (e.g. PO-2026-001)
          and specify the required delivery date and department reference.
        </li>
        <li>
          <strong>Itemised product list.</strong> List each product or service with exact quantities,
          part numbers or descriptions, and agreed unit prices.
        </li>
        <li>
          <strong>Tax, shipping and payment terms.</strong> Include any applicable tax rates, shipping
          costs, and clear payment terms such as Net 30 days.
        </li>
      </ol>
      <p>
        For more information on streamlined procurement and AP workflows, read our guide on{" "}
        <Link href="/blog/ap-automation-2026">accounts payable automation and matching</Link>.
      </p>
    </DocumentToolPage>
  );
}
