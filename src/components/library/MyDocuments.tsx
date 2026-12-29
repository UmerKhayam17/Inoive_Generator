"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRightLeft,
  Copy,
  Download,
  FilePlus,
  Loader2,
  Receipt,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { computeTotals, docCopy, formatMoney, type DocumentType } from "@/lib/invoice";
import {
  deleteClient,
  deleteDocument,
  deleteProduct,
  duplicateData,
  editorPath,
  exportBackup,
  importBackup,
  invoiceDataForQuote,
  invoiceSummary,
  isOverdue,
  libraryAvailable,
  listClients,
  listDocuments,
  listProducts,
  newDocumentFromLibrary,
  receiptDataForInvoice,
  requestPersistentStorage,
  saveDocument,
  setDocumentStatus,
  STATUS_LABEL,
  STATUS_OPTIONS,
  updateProduct,
  type DocumentStatus,
  type SavedClient,
  type SavedDocument,
  type SavedProduct,
} from "@/lib/library";

type Tab = "documents" | "clients" | "products" | "backup";
type TypeFilter = "all" | DocumentType;
type StatusFilter = "all" | "unpaid" | "overdue" | DocumentStatus;

const TYPE_FILTERS: { id: TypeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "invoice", label: "Invoices" },
  { id: "quote", label: "Quotes" },
  { id: "purchase-order", label: "Purchase orders" },
  { id: "receipt", label: "Receipts" },
  { id: "credit-note", label: "Credit notes" },
];

const NEW_LINKS: { label: string; href: string }[] = [
  { label: "Invoice", href: "/invoice-generator" },
  { label: "Quote", href: "/tools/quotation-generator" },
  { label: "PO", href: "/tools/purchase-order-generator" },
  { label: "Receipt", href: "/tools/receipt-generator" },
  { label: "Credit note", href: "/tools/credit-note-generator" },
];

const STATUS_STYLE: Record<DocumentStatus | "overdue", string> = {
  draft: "bg-muted text-muted-foreground",
  sent: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  accepted: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  declined: "bg-muted text-muted-foreground line-through",
  issued: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  overdue: "bg-destructive/10 text-destructive",
};

const selectClass = "h-9 rounded-md border border-input bg-background px-2 text-sm";

export function MyDocuments() {
  const router = useRouter();
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [docs, setDocs] = useState<SavedDocument[]>([]);
  const [clients, setClients] = useState<SavedClient[]>([]);
  const [products, setProducts] = useState<SavedProduct[]>([]);
  const [tab, setTab] = useState<Tab>("documents");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [usage, setUsage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    if (!libraryAvailable()) {
      setState("unavailable");
      return;
    }
    try {
      const [d, c, p] = await Promise.all([listDocuments(), listClients(), listProducts()]);
      setDocs(d);
      setClients(c);
      setProducts(p);
      setState("ready");
    } catch {
      setState("unavailable");
    }
  }, []);

  useEffect(() => {
    void refresh();
    void (async () => {
      try {
        setPersisted((await navigator.storage?.persisted?.()) ?? null);
        const est = await navigator.storage?.estimate?.();
        if (est?.usage !== undefined) setUsage(`${(est.usage / 1_000_000).toFixed(1)} MB`);
      } catch {
        /* not supported */
      }
    })();
  }, [refresh]);

  /* ---------------------------------- actions ---------------------------------- */

  const act = async (key: string, fn: () => Promise<void>) => {
    setBusy(key);
    try {
      await fn();
    } catch (error) {
      toast.error("Something went wrong", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(null);
    }
  };

  const changeStatus = (doc: SavedDocument, status: DocumentStatus) =>
    act(`status-${doc.id}`, async () => {
      await setDocumentStatus(doc.id, status);
      await refresh();
      toast.success(`${docCopy(doc.documentType).title} ${doc.data.invoiceNumber}: ${STATUS_LABEL[status]}`);
    });

  const duplicate = (doc: SavedDocument) =>
    act(`dup-${doc.id}`, async () => {
      const record = await saveDocument(duplicateData(doc, docs));
      await refresh();
      toast.success(`Duplicated as ${record.data.invoiceNumber}`, {
        description: "New number and today's date.",
        action: { label: "Open", onClick: () => router.push(editorPath(record)) },
      });
    });

  const createReceipt = (doc: SavedDocument) =>
    act(`rct-${doc.id}`, async () => {
      const record = await saveDocument(receiptDataForInvoice(doc, docs));
      router.push(editorPath(record));
    });

  const convertQuote = (doc: SavedDocument) =>
    act(`conv-${doc.id}`, async () => {
      await setDocumentStatus(doc.id, "accepted");
      const record = await saveDocument(invoiceDataForQuote(doc.data, docs));
      router.push(editorPath(record));
    });

  const remove = (doc: SavedDocument) => {
    const title = `${docCopy(doc.documentType).title.toLowerCase()} ${doc.data.invoiceNumber}`;
    if (
      !window.confirm(
        `Delete ${title}? It is removed from this browser and cannot be recovered unless you have a backup.`,
      )
    ) {
      return;
    }
    void act(`del-${doc.id}`, async () => {
      await deleteDocument(doc.id);
      await refresh();
      toast.success(`Deleted ${title}`);
    });
  };

  const newInvoiceFor = (client: SavedClient) =>
    act(`new-${client.id}`, async () => {
      const data = newDocumentFromLibrary(docs, "invoice", null);
      const record = await saveDocument({
        ...data,
        to: {
          name: client.name,
          email: client.email,
          address: client.address,
          phone: client.phone,
          taxId: client.taxId,
          taxIdSecondary: client.taxIdSecondary,
        },
      });
      router.push(editorPath(record));
    });

  const removeClient = (client: SavedClient) => {
    if (!window.confirm(`Remove ${client.name} from saved clients? Their documents are kept.`)) return;
    void act(`delc-${client.id}`, async () => {
      await deleteClient(client.id);
      await refresh();
    });
  };

  const removeProduct = (product: SavedProduct) => {
    if (!window.confirm(`Remove "${product.description}" from saved items?`)) return;
    void act(`delp-${product.id}`, async () => {
      await deleteProduct(product.id);
      await refresh();
    });
  };

  const saveRate = (product: SavedProduct, value: string) => {
    const rate = Number(value);
    if (!Number.isFinite(rate) || rate < 0 || rate === product.rate) return;
    void act(`rate-${product.id}`, async () => {
      await updateProduct({ ...product, rate });
      await refresh();
      toast.success("Rate updated");
    });
  };

  const downloadBackup = () =>
    act("export", async () => {
      const backup = await exportBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `invoice-creator-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success("Backup downloaded", {
        description: `${backup.documents.length} documents, ${backup.clients.length} clients, ${backup.products.length} items.`,
      });
    });

  const restoreBackup = (file: File | undefined) => {
    if (!file) return;
    void act("import", async () => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(await file.text());
      } catch {
        throw new Error("That file is not valid JSON.");
      }
      const counts = await importBackup(parsed);
      await refresh();
      void requestPersistentStorage();
      toast.success("Backup restored", {
        description: `${counts.documents} documents, ${counts.clients} clients and ${counts.products} items added or updated${counts.skipped ? `; ${counts.skipped} invalid entries skipped` : ""}. Newer versions already here were kept.`,
      });
    });
    if (fileRef.current) fileRef.current.value = "";
  };

  /* --------------------------------- derived ----------------------------------- */

  const summary = useMemo(() => invoiceSummary(docs), [docs]);

  const visibleDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((d) => {
      if (typeFilter !== "all" && d.documentType !== typeFilter) return false;
      if (statusFilter === "overdue" && !isOverdue(d)) return false;
      if (statusFilter === "unpaid" && !(d.documentType === "invoice" && d.status === "sent")) return false;
      if (
        statusFilter !== "all" &&
        statusFilter !== "overdue" &&
        statusFilter !== "unpaid" &&
        d.status !== statusFilter
      ) {
        return false;
      }
      if (!q) return true;
      return [d.data.invoiceNumber, d.data.to.name, d.data.to.email, d.data.poNumber]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [docs, typeFilter, statusFilter, query]);

  const clientStats = useMemo(() => {
    const stats = new Map<string, number>();
    for (const d of docs) {
      const key = d.data.to.name.trim().toLowerCase();
      stats.set(key, (stats.get(key) ?? 0) + 1);
    }
    return stats;
  }, [docs]);

  /* ---------------------------------- render ----------------------------------- */

  if (state === "loading") {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Loading your documents…
      </p>
    );
  }

  if (state === "unavailable") {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">Saved documents aren&apos;t available here.</p>
        <p className="mt-2">
          This browser is blocking local storage (some private windows do). You can still create
          and download documents; keep the PDFs you send.
        </p>
      </div>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "documents", label: `Documents (${docs.length})` },
    { id: "clients", label: `Clients (${clients.length})` },
    { id: "products", label: `Items (${products.length})` },
    { id: "backup", label: "Backup" },
  ];

  return (
    <div className="space-y-6">
      {/* Invoice summary, per currency */}
      {summary.byCurrency.size ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[...summary.byCurrency.entries()].map(([currency, row]) => (
            <div key={currency} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Invoices · {currency}
              </p>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Outstanding</dt>
                  <dd className="font-bold tabular-nums">{formatMoney(row.outstanding, currency)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Overdue</dt>
                  <dd className={cn("font-bold tabular-nums", row.overdue > 0 && "text-destructive")}>
                    {formatMoney(row.overdue, currency)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Paid</dt>
                  <dd className="font-bold tabular-nums">{formatMoney(row.paid, currency)}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Library sections" className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "min-h-9 rounded-md px-3 text-sm font-medium",
                tab === t.id ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">New:</span>
          {NEW_LINKS.map((l) => (
            <Button key={l.href} asChild size="sm" variant="outline">
              <Link href={l.href}>
                <FilePlus className="mr-1 size-3.5" aria-hidden="true" /> {l.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {tab === "documents" ? (
        docs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  aria-label="Search documents"
                  placeholder="Search by number, client or reference"
                  className="pl-9"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <select
                aria-label="Document type"
                className={cn(selectClass, "h-10")}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}
              >
                {TYPE_FILTERS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
              <select
                aria-label="Status"
                className={cn(selectClass, "h-10")}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              >
                <option value="all">Any status</option>
                <option value="unpaid">Unpaid invoices</option>
                <option value="overdue">Overdue invoices</option>
                <option value="draft">Draft</option>
                <option value="sent">Sent</option>
                <option value="paid">Paid</option>
                <option value="accepted">Accepted</option>
                <option value="declined">Declined</option>
                <option value="issued">Issued</option>
              </select>
            </div>

            {visibleDocs.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                No documents match these filters.
              </p>
            ) : (
              <ul className="divide-y divide-border rounded-xl border border-border bg-card">
                {visibleDocs.map((doc) => (
                  <DocumentRow
                    key={doc.id}
                    doc={doc}
                    busy={busy}
                    onStatus={changeStatus}
                    onDuplicate={duplicate}
                    onReceipt={createReceipt}
                    onConvert={convertQuote}
                    onDelete={remove}
                  />
                ))}
              </ul>
            )}
          </div>
        )
      ) : null}

      {tab === "clients" ? (
        clients.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            Clients are added automatically when you save or download a document. Next time, start
            typing their name in the client field to fill in all their details.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {clients.map((c) => (
              <li key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {[c.email, c.phone, c.address.split("\n")[0]].filter(Boolean).join(" · ") || "No contact details"}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {clientStats.get(c.name.trim().toLowerCase()) ?? 0} documents
                </span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy === `new-${c.id}`}
                    onClick={() => void newInvoiceFor(c)}
                  >
                    <FilePlus className="mr-1 size-3.5" aria-hidden="true" /> New invoice
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Remove ${c.name}`}
                    onClick={() => removeClient(c)}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : null}

      {tab === "products" ? (
        products.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            Products and services are added automatically from the line items of documents you save.
            Pick them from the suggestions when you type a line item description.
          </p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {products.map((p) => (
              <li key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <p className="min-w-0 flex-1 truncate font-medium">{p.description}</p>
                <div className="flex items-center gap-2">
                  <Label htmlFor={`rate-${p.id}`} className="text-xs text-muted-foreground">
                    Rate
                  </Label>
                  <Input
                    id={`rate-${p.id}`}
                    type="number"
                    min={0}
                    step="0.01"
                    defaultValue={p.rate}
                    className="h-9 w-32"
                    onBlur={(e) => saveRate(p, e.target.value)}
                  />
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`Remove ${p.description}`}
                    onClick={() => removeProduct(p)}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : null}

      {tab === "backup" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-bold">Download a backup</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your documents live only in this browser. Clearing browser data, or switching device,
              loses them. Download a backup file regularly and keep it somewhere safe; it contains
              your documents, clients and items, including client details.
            </p>
            <Button className="mt-4" onClick={() => void downloadBackup()} disabled={busy === "export"}>
              <Download className="mr-1 size-4" aria-hidden="true" /> Download backup
            </Button>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-bold">Restore from a backup</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Restoring merges the file into what is already here. Where a document exists in both,
              the most recently edited version is kept, so an old backup never overwrites newer work.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              id="backup-file"
              onChange={(e) => restoreBackup(e.target.files?.[0])}
            />
            <Button asChild variant="outline" className="mt-4" disabled={busy === "import"}>
              <label htmlFor="backup-file" className="cursor-pointer">
                <Upload className="mr-1 size-4" aria-hidden="true" /> Choose backup file
              </label>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground lg:col-span-2">
            {usage ? `This site is using about ${usage} of browser storage. ` : ""}
            {persisted === true
              ? "Your browser has agreed to keep this data even when storage runs low."
              : persisted === false
                ? "Your browser may clear this data if the device runs low on storage, so keep a backup."
                : ""}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-border p-8 text-center">
      <p className="font-semibold">No saved documents yet</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        Create an invoice, quote, receipt or credit note and click Save (or download the PDF). It
        appears here, along with the client and items you used, ready to reuse next time.
      </p>
      <Button asChild className="mt-4">
        <Link href="/invoice-generator">Create an invoice</Link>
      </Button>
    </div>
  );
}

function DocumentRow({
  doc,
  busy,
  onStatus,
  onDuplicate,
  onReceipt,
  onConvert,
  onDelete,
}: {
  doc: SavedDocument;
  busy: string | null;
  onStatus: (doc: SavedDocument, status: DocumentStatus) => void;
  onDuplicate: (doc: SavedDocument) => void;
  onReceipt: (doc: SavedDocument) => void;
  onConvert: (doc: SavedDocument) => void;
  onDelete: (doc: SavedDocument) => void;
}) {
  const copy = docCopy(doc.documentType);
  const totals = computeTotals(doc.data);
  const overdue = isOverdue(doc);
  const statuses = STATUS_OPTIONS[doc.documentType];
  const badge = overdue ? "overdue" : doc.status;

  return (
    <li className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {copy.title}
          </span>
          <Link href={editorPath(doc)} className="font-semibold hover:underline">
            {doc.data.invoiceNumber || "No number"}
          </Link>
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", STATUS_STYLE[badge])}>
            {overdue ? "Overdue" : STATUS_LABEL[doc.status]}
          </span>
        </div>
        <p className="mt-1 truncate text-sm text-muted-foreground">
          {doc.data.to.name || "No client"} · {doc.data.issueDate}
          {copy.dueLabel ? ` · ${copy.dueLabel.toLowerCase()} ${doc.data.dueDate}` : ""}
          {doc.data.poNumber ? ` · ${copy.referenceLabel} ${doc.data.poNumber}` : ""}
        </p>
      </div>
      <p className="font-bold tabular-nums lg:w-36 lg:text-right">
        {formatMoney(copy.tracksPayments ? totals.balanceDue : totals.total, doc.data.currency)}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {statuses.length > 1 ? (
          <select
            aria-label={`Status of ${copy.title} ${doc.data.invoiceNumber}`}
            className={selectClass}
            value={doc.status}
            disabled={busy === `status-${doc.id}`}
            onChange={(e) => onStatus(doc, e.target.value as DocumentStatus)}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        ) : null}
        <Button asChild size="sm" variant="outline">
          <Link href={editorPath(doc)}>Open</Link>
        </Button>
        {doc.documentType === "invoice" && doc.status === "paid" ? (
          <Button size="sm" variant="outline" disabled={busy === `rct-${doc.id}`} onClick={() => onReceipt(doc)}>
            <Receipt className="mr-1 size-3.5" aria-hidden="true" /> Receipt
          </Button>
        ) : null}
        {doc.documentType === "quote" && doc.status !== "declined" ? (
          <Button size="sm" variant="outline" disabled={busy === `conv-${doc.id}`} onClick={() => onConvert(doc)}>
            <ArrowRightLeft className="mr-1 size-3.5" aria-hidden="true" /> Invoice
          </Button>
        ) : null}
        <Button
          size="icon"
          variant="ghost"
          aria-label={`Duplicate ${copy.title} ${doc.data.invoiceNumber}`}
          disabled={busy === `dup-${doc.id}`}
          onClick={() => onDuplicate(doc)}
        >
          <Copy className="size-4" aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          aria-label={`Delete ${copy.title} ${doc.data.invoiceNumber}`}
          onClick={() => onDelete(doc)}
        >
          <Trash2 className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </li>
  );
}
