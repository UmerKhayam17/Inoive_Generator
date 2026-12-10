import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { MyDocuments } from "@/components/library/MyDocuments";
import { SITE } from "@/data/site";
import { canonicalFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `My documents | ${SITE.name}` },
  description:
    "Your saved invoices, quotes, receipts and credit notes, stored privately in this browser.",
  alternates: { canonical: canonicalFor("/my-documents") },
  // Personal workspace: its content exists only in each visitor's browser, so keep it out of search.
  robots: { index: false, follow: true },
};

export default function MyDocumentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Your workspace"
        title="My documents"
        lead="Every invoice, quote, receipt and credit note you save or download, with their clients and items. Stored only in this browser: nothing is uploaded to our servers."
        crumbs={[{ label: "Home", href: "/" }, { label: "My documents" }]}
      />
      <div className="mx-auto max-w-[96rem] px-4 py-10 sm:px-6 lg:px-8">
        <MyDocuments />
      </div>
    </>
  );
}
