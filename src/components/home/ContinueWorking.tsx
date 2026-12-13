"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { docCopy } from "@/lib/invoice";
import { editorPath, libraryAvailable, listDocuments, type SavedDocument } from "@/lib/library";

/**
 * Shown only to returning visitors who have saved documents: a one-click way
 * back to their latest document and to My documents. Renders nothing otherwise
 * (and on the server), so first-time visitors see a clean hero.
 */
export function ContinueWorking() {
  const [docs, setDocs] = useState<SavedDocument[] | null>(null);

  useEffect(() => {
    if (!libraryAvailable()) return;
    listDocuments()
      .then(setDocs)
      .catch(() => setDocs(null));
  }, []);

  if (!docs?.length) return null;
  const latest = docs[0]!;
  const copy = docCopy(latest.documentType);

  return (
    <div className="mt-6 flex flex-col gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-2 text-sm">
        <FolderOpen className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          <strong>Welcome back.</strong> You have {docs.length} saved document
          {docs.length === 1 ? "" : "s"}.
        </span>
      </p>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link
          href={editorPath(latest)}
          className="rounded-md bg-primary px-3 py-2 font-semibold text-primary-foreground hover:opacity-90"
        >
          Continue {copy.title.toLowerCase()} {latest.data.invoiceNumber}
        </Link>
        <Link
          href="/my-documents"
          className="rounded-md border border-border bg-background px-3 py-2 font-semibold hover:bg-muted"
        >
          My documents
        </Link>
      </div>
    </div>
  );
}
