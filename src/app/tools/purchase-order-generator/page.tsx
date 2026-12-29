import type { Metadata } from "next";
import Link from "next/link";
import { DocumentToolPage, type ToolFaq } from "@/components/tools/DocumentToolPage";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/purchase-order-generator";
const TITLE = brandTitle(`Free Purchase Order Generator: Create a Vendor PO PDF`);
const DESCRIPTION =
  "Free purchase order generator: create professional vendor purchase orders with itemised quantities, delivery dates and payment terms. Download a PDF. No signup.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "What is a purchase order (PO)?",
    a: "A purchase order is a document a buyer sends to a vendor or supplier to order goods or services. It usually becomes legally binding once the vendor accepts it. It specifies the items, quantities, agreed prices, delivery date and shipping address before the vendor fulfills the order.",
  },
  {
    q: "Why use a purchase order instead of just emailing an order?",
    a: "A purchase order provides a clear paper trail, protects both buyer and seller against disputes over pricing and quantities, and matches cleanly against the vendor's eventual invoice and receiving records.",
  },
  {
    q: "When should I issue a purchase order?",
    a: "Issue a PO before ordering goods or services from a vendor, especially for recurring supplies, equipment, inventory purchases or contractor services where clear terms are required.",
  },
  {
    q: "How does a PO relate to an invoice?",
    a: "When the vendor delivers the goods, they send an invoice referencing your purchase order number. Your accounts team matches the invoice items and prices against the original PO before approving payment.",
  },
  {
    q: "Can I include tax and shipping on a purchase order?",
    a: "Yes. You can itemise products, apply sales tax or VAT, and include freight or shipping charges so the vendor has the exact expected total.",
  },
  {
    q: "Where is my purchase order saved?",
    a: "In your browser on this device. Nothing you type is uploaded to our servers. Keep a downloaded PDF copy of every purchase order you send.",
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
      lead="Create a professional purchase order for your vendors. Specify quantities, prices, delivery dates and shipping instructions, then download a PDF."
      crumbLabel="Purchase order generator"
      faqs={FAQS}
    >
      <h2 id="tool-guide">How to create a purchase order that prevents ordering mistakes</h2>
      <p>
        A well-structured purchase order ensures that your vendors deliver the correct items at the
        agreed price and schedule. Clear documentation prevents misunderstandings and simplifies
        invoice matching.
      </p>
      <ol>
        <li>
          <strong>Assign a unique PO number.</strong> A sequential number such as PO-2026-001
          allows your team and the vendor to track the transaction across shipping and invoicing.
        </li>
        <li>
          <strong>Detail buyer and vendor information.</strong> List your company details as the
          buyer and the supplier&apos;s exact legal entity as the vendor.
        </li>
        <li>
          <strong>Itemise products and quantities.</strong> Specify exact quantities, catalog descriptions
          and agreed unit prices so there is no ambiguity.
        </li>
        <li>
          <strong>Set delivery date and terms.</strong> Specify when and where goods must arrive,
          along with payment terms like Net 30.
        </li>
      </ol>

      <h2>Streamlining vendor management</h2>
      <p>
        Using structured purchase orders alongside our <Link href="/invoice-generator">invoice generator</Link> and{" "}
        <Link href="/tools/receipt-generator">receipt tool</Link> keeps your procurement and accounts payable fully aligned. Read more about managing accounts in our <Link href="/user-guide">user guide</Link>.
      </p>
    </DocumentToolPage>
  );
}
