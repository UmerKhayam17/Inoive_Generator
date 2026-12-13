import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "@/components/search/SearchPage";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const TITLE = brandTitle(`Search: Invoice Templates & Guides`);
const DESCRIPTION =
  "Search Invoice Creator for invoice templates, invoicing guides and tax explainers. Find the right template or article in seconds.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor("/search") },
  robots: { index: false, follow: true },
  ...pageSocial({
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalFor("/search"),
  }),
};

export default function Page() {
  return (
    <Suspense>
      <SearchPage />
    </Suspense>
  );
}
