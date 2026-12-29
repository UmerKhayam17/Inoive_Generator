/**
 * "My documents": a local library of saved invoices, quotes, receipts and credit
 * notes, plus an address book of clients and a list of products/services.
 *
 * Everything lives in IndexedDB in the visitor's own browser (not localStorage:
 * documents carry logo/signature images, which would exhaust its ~5 MB quota).
 * Nothing is sent to a server. Users can export/import a JSON backup.
 */
import {
  computeTotals,
  createDefaultInvoice,
  docCopy,
  isDocumentType,
  uid,
  type DocumentType,
  type InvoiceData,
  type Party,
} from "@/lib/invoice";

/* ------------------------------------ types ------------------------------------ */

export type DocumentStatus = "draft" | "sent" | "paid" | "accepted" | "declined" | "issued";

/** Statuses a user can set for each document type (first one is the default). */
export const STATUS_OPTIONS: Record<DocumentType, DocumentStatus[]> = {
  invoice: ["draft", "sent", "paid"],
  quote: ["draft", "sent", "accepted", "declined"],
  receipt: ["issued"],
  "credit-note": ["draft", "issued"],
  "purchase-order": ["draft", "sent", "accepted", "declined"],
};

export const STATUS_LABEL: Record<DocumentStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  paid: "Paid",
  accepted: "Accepted",
  declined: "Declined",
  issued: "Issued",
};

export interface SavedDocument {
  id: string;
  documentType: DocumentType;
  status: DocumentStatus;
  data: InvoiceData;
  createdAt: string;
  updatedAt: string;
  /** Set when an invoice is marked paid. */
  paidAt?: string;
}

export interface SavedClient extends Party {
  id: string;
  updatedAt: string;
}

export interface SavedProduct {
  id: string;
  description: string;
  rate: number;
  updatedAt: string;
}

export interface LibraryBackup {
  app: "invoice-creator";
  version: 1;
  exportedAt: string;
  documents: SavedDocument[];
  clients: SavedClient[];
  products: SavedProduct[];
}

/* ---------------------------------- IndexedDB ---------------------------------- */

const DB_NAME = "invoicecreator-library";
const DB_VERSION = 1;
type StoreName = "documents" | "clients" | "products";
const STORES: StoreName[] = ["documents", "clients", "products"];

let dbPromise: Promise<IDBDatabase> | null = null;

export function libraryAvailable() {
  return typeof window !== "undefined" && "indexedDB" in window;
}

function openDb(): Promise<IDBDatabase> {
  if (!libraryAvailable()) return Promise.reject(new Error("Storage is not available in this browser."));
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const name of STORES) {
        if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      // Another tab upgrading the schema: close so it can proceed, reopen next time.
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error("Could not open your saved documents."));
    };
    req.onblocked = () => reject(new Error("Close other tabs of this site and try again."));
  });
  return dbPromise;
}

async function run<T>(
  store: StoreName,
  mode: IDBTransactionMode,
  fn: (s: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(store, mode);
    const req = fn(tx.objectStore(store));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error ?? req.error ?? new Error("Storage error."));
    tx.onabort = () =>
      reject(
        tx.error?.name === "QuotaExceededError"
          ? new Error("Your browser storage is full. Delete old documents or export a backup.")
          : (tx.error ?? new Error("Storage error.")),
      );
  });
}

const getAll = <T>(store: StoreName) => run<T[]>(store, "readonly", (s) => s.getAll() as IDBRequest<T[]>);
const getOne = <T>(store: StoreName, id: string) =>
  run<T | undefined>(store, "readonly", (s) => s.get(id) as IDBRequest<T | undefined>);
const putOne = <T>(store: StoreName, value: T) => run(store, "readwrite", (s) => s.put(value));
const deleteOne = (store: StoreName, id: string) => run(store, "readwrite", (s) => s.delete(id));

/** Ask the browser not to evict the library under storage pressure (best effort). */
export async function requestPersistentStorage() {
  try {
    if (navigator.storage?.persisted && (await navigator.storage.persisted())) return true;
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}

/* ---------------------------------- documents ---------------------------------- */

const nowIso = () => new Date().toISOString();

export async function listDocuments(): Promise<SavedDocument[]> {
  const docs = await getAll<SavedDocument>("documents");
  return docs.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export const getDocument = (id: string) => getOne<SavedDocument>("documents", id);

export const deleteDocument = (id: string) => deleteOne("documents", id);

/**
 * Creates or updates the library record for `data`. Keeps status and dates of
 * an existing record; a new record gets an id, which is written back into the
 * data (`libraryId`) so later autosaves update the same record.
 */
export async function saveDocument(data: InvoiceData): Promise<SavedDocument> {
  const id = data.libraryId || `doc_${uid()}${uid()}`;
  const existing = data.libraryId ? await getDocument(id) : undefined;
  const type = data.documentType ?? "invoice";
  const record: SavedDocument = {
    id,
    documentType: type,
    status: existing?.status ?? STATUS_OPTIONS[type][0]!,
    data: { ...data, libraryId: id },
    createdAt: existing?.createdAt ?? nowIso(),
    updatedAt: nowIso(),
    ...(existing?.paidAt ? { paidAt: existing.paidAt } : {}),
  };
  await putOne("documents", record);
  return record;
}

export async function setDocumentStatus(id: string, status: DocumentStatus) {
  const doc = await getDocument(id);
  if (!doc) throw new Error("That document no longer exists.");
  const updated: SavedDocument = {
    ...doc,
    status,
    updatedAt: nowIso(),
    paidAt: status === "paid" ? (doc.paidAt ?? nowIso()) : undefined,
  };
  if (!updated.paidAt) delete updated.paidAt;
  await putOne("documents", updated);
  return updated;
}

/** Where to open a saved document for editing. */
export function editorPath(doc: Pick<SavedDocument, "id" | "documentType" | "data">) {
  const base =
    doc.documentType === "quote"
      ? "/tools/quotation-generator"
      : doc.documentType === "receipt"
        ? "/tools/receipt-generator"
        : doc.documentType === "credit-note"
          ? "/tools/credit-note-generator"
          : doc.documentType === "purchase-order"
            ? "/tools/purchase-order-generator"
            : doc.data.localeSlug
              ? `/invoice-generator/${doc.data.localeSlug}`
              : "/invoice-generator";
  return `${base}?doc=${encodeURIComponent(doc.id)}`;
}

/* -------------------------------- numbering ------------------------------------ */

/**
 * Next number after `previous`: increments the last run of digits and keeps its
 * zero padding (INV-2026-0041 → INV-2026-0042, 99 → 100). Returns null when the
 * number has no digits to increment.
 */
export function incrementNumber(previous: string): string | null {
  const match = /(\d+)(?!.*\d)/.exec(previous);
  if (!match) return null;
  const digits = match[1]!;
  const next = String(Number(digits) + 1).padStart(digits.length, "0");
  return previous.slice(0, match.index) + next + previous.slice(match.index + digits.length);
}

/** Suggests the next number for a type based on the most recently created document of that type. */
export function suggestNextNumber(docs: SavedDocument[], type: DocumentType): string | null {
  const latest = docs
    .filter((d) => d.documentType === type && d.data.invoiceNumber)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  if (!latest) return null;
  const next = incrementNumber(latest.data.invoiceNumber);
  if (!next) return null;
  // Avoid suggesting a number that already exists (e.g. after importing a backup).
  const taken = new Set(docs.filter((d) => d.documentType === type).map((d) => d.data.invoiceNumber));
  let candidate = next;
  for (let i = 0; i < 1000 && taken.has(candidate); i++) {
    candidate = incrementNumber(candidate) ?? candidate;
  }
  return candidate;
}

/* ----------------------------- new / duplicate docs ---------------------------- */

const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function shiftDays(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y!, (m ?? 1) - 1, d ?? 1);
  date.setDate(date.getDate() + days);
  return isoLocal(date);
}

function daysBetween(a: string, b: string) {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  if (!ay || !by) return 0;
  return Math.round((Date.UTC(by, (bm ?? 1) - 1, bd ?? 1) - Date.UTC(ay, (am ?? 1) - 1, ad ?? 1)) / 86_400_000);
}

/**
 * A fresh document that reuses the user's business details and branding from
 * their latest saved document, with the next number and an empty client.
 * Falls back to the sample document when the library is empty.
 */
export function newDocumentFromLibrary(
  docs: SavedDocument[],
  type: DocumentType,
  localeSlug: string | null,
): InvoiceData {
  const base = createDefaultInvoice(localeSlug, type);
  const latestAny = docs[0]; // listDocuments() is sorted newest first
  if (!latestAny) return base;
  const latestSameType = docs.find((d) => d.documentType === type);
  const brand = latestAny.data;
  return {
    ...base,
    from: { ...brand.from },
    logo: brand.logo,
    signature: brand.signature,
    templateSlug: brand.templateSlug,
    accentColor: brand.accentColor,
    typography: brand.typography,
    currency: latestSameType?.data.currency ?? brand.currency,
    taxRate: latestSameType?.data.taxRate ?? base.taxRate,
    notes: latestSameType?.data.notes ?? base.notes,
    terms: latestSameType?.data.terms ?? base.terms,
    invoiceNumber: suggestNextNumber(docs, type) ?? base.invoiceNumber,
    to: { name: "", email: "", address: "", phone: "", taxId: "", taxIdSecondary: "" },
    items: [{ id: uid(), description: "", quantity: 1, rate: 0 }],
    poNumber: type === "credit-note" ? "" : base.poNumber,
    libraryId: null,
  };
}

/** Copy of a saved document with a new number and today's dates (same payment term length). */
export function duplicateData(doc: SavedDocument, docs: SavedDocument[]): InvoiceData {
  const today = isoLocal(new Date());
  const term = Math.max(0, daysBetween(doc.data.issueDate, doc.data.dueDate));
  return {
    ...doc.data,
    libraryId: null,
    invoiceNumber: suggestNextNumber(docs, doc.documentType) ?? doc.data.invoiceNumber,
    issueDate: today,
    dueDate: docCopy(doc.documentType).dueLabel ? shiftDays(today, term) : today,
    amountPaid: 0,
    items: doc.data.items.map((i) => ({ ...i, id: uid() })),
  };
}

/** Receipt for a paid invoice: same client and branding, amount = what was paid. */
export function receiptDataForInvoice(invoice: SavedDocument, docs: SavedDocument[]): InvoiceData {
  const base = createDefaultInvoice(null, "receipt");
  const totals = computeTotals(invoice.data);
  return {
    ...invoice.data,
    documentType: "receipt",
    libraryId: null,
    localeSlug: null,
    invoiceNumber: suggestNextNumber(docs, "receipt") ?? base.invoiceNumber,
    issueDate: isoLocal(new Date()),
    dueDate: isoLocal(new Date()),
    poNumber: invoice.data.invoiceNumber,
    paymentMethod: base.paymentMethod,
    // One line for the amount received; tax is already inside the invoice total.
    items: [
      {
        id: uid(),
        description: `Payment for invoice ${invoice.data.invoiceNumber}`,
        quantity: 1,
        rate: Math.round(totals.total * 100) / 100,
      },
    ],
    taxRate: 0,
    discount: 0,
    shipping: 0,
    amountPaid: 0,
    notes: base.notes,
    terms: "",
  };
}

/** Invoice from an accepted quote: new invoice number and dates, invoice terms. */
export function invoiceDataForQuote(quote: InvoiceData, docs: SavedDocument[]): InvoiceData {
  const base = createDefaultInvoice(null, "invoice");
  return {
    ...quote,
    documentType: "invoice",
    libraryId: null,
    localeSlug: null,
    invoiceNumber: suggestNextNumber(docs, "invoice") ?? base.invoiceNumber,
    issueDate: base.issueDate,
    dueDate: base.dueDate,
    poNumber: "",
    notes: `Invoice for accepted quote ${quote.invoiceNumber}.`,
    terms: docs.find((d) => d.documentType === "invoice")?.data.terms ?? base.terms,
    amountPaid: 0,
    items: quote.items.map((i) => ({ ...i, id: uid() })),
  };
}

/* --------------------------- clients & products -------------------------------- */

const norm = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();

export async function listClients(): Promise<SavedClient[]> {
  const clients = await getAll<SavedClient>("clients");
  return clients.sort((a, b) => a.name.localeCompare(b.name));
}

export async function listProducts(): Promise<SavedProduct[]> {
  const products = await getAll<SavedProduct>("products");
  return products.sort((a, b) => a.description.localeCompare(b.description));
}

export const deleteClient = (id: string) => deleteOne("clients", id);
export const deleteProduct = (id: string) => deleteOne("products", id);

export async function updateProduct(product: SavedProduct) {
  await putOne("products", { ...product, updatedAt: nowIso() });
}

/** Adds the client (matched by name) to the address book, or refreshes its details. */
export async function rememberClient(party: Party) {
  if (party.name.trim().length < 2) return;
  const clients = await listClients();
  const existing = clients.find((c) => norm(c.name) === norm(party.name));
  const merged: SavedClient = {
    id: existing?.id ?? `cli_${uid()}${uid()}`,
    name: party.name.trim(),
    // Don't wipe stored details with blanks from a quick document.
    email: party.email || existing?.email || "",
    address: party.address || existing?.address || "",
    phone: party.phone || existing?.phone || "",
    taxId: party.taxId || existing?.taxId || "",
    taxIdSecondary: party.taxIdSecondary || existing?.taxIdSecondary || "",
    updatedAt: nowIso(),
  };
  await putOne("clients", merged);
}

/** Adds each described line item (matched by description) with its latest rate. */
export async function rememberProducts(items: InvoiceData["items"]) {
  const products = await listProducts();
  const byKey = new Map(products.map((p) => [norm(p.description), p]));
  for (const item of items) {
    const description = item.description.trim();
    if (description.length < 2 || !(Number(item.rate) > 0)) continue;
    const existing = byKey.get(norm(description));
    const product: SavedProduct = {
      id: existing?.id ?? `prd_${uid()}${uid()}`,
      description,
      rate: Number(item.rate),
      updatedAt: nowIso(),
    };
    byKey.set(norm(description), product);
    await putOne("products", product);
  }
}

/* ----------------------------------- backup ------------------------------------ */

export async function exportBackup(): Promise<LibraryBackup> {
  const [documents, clients, products] = await Promise.all([
    listDocuments(),
    listClients(),
    listProducts(),
  ]);
  return { app: "invoice-creator", version: 1, exportedAt: nowIso(), documents, clients, products };
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;

/**
 * Merges a backup into the library. Records are matched by id; the newer
 * `updatedAt` wins, so importing an old backup never overwrites newer work.
 */
export async function importBackup(raw: unknown) {
  if (!isObj(raw) || raw.app !== "invoice-creator" || raw.version !== 1) {
    throw new Error("This file is not an Invoice Creator backup.");
  }
  const counts = { documents: 0, clients: 0, products: 0, skipped: 0 };

  const docs = Array.isArray(raw.documents) ? raw.documents : [];
  const currentDocs = new Map((await listDocuments()).map((d) => [d.id, d]));
  for (const d of docs) {
    if (
      !isObj(d) ||
      typeof d.id !== "string" ||
      !isDocumentType(d.documentType) ||
      !isObj(d.data) ||
      typeof d.updatedAt !== "string"
    ) {
      counts.skipped++;
      continue;
    }
    const doc = d as unknown as SavedDocument;
    const current = currentDocs.get(doc.id);
    if (current && current.updatedAt >= doc.updatedAt) continue;
    const status = STATUS_OPTIONS[doc.documentType].includes(doc.status)
      ? doc.status
      : STATUS_OPTIONS[doc.documentType][0]!;
    // Re-normalise the stored document through the same defaults the editor uses.
    const defaults = createDefaultInvoice(null, doc.documentType);
    await putOne("documents", {
      ...doc,
      status,
      createdAt: typeof doc.createdAt === "string" ? doc.createdAt : doc.updatedAt,
      data: {
        ...defaults,
        ...doc.data,
        documentType: doc.documentType,
        libraryId: doc.id,
        from: { ...defaults.from, ...(doc.data.from ?? {}) },
        to: { ...defaults.to, ...(doc.data.to ?? {}) },
        items: Array.isArray(doc.data.items) && doc.data.items.length ? doc.data.items : defaults.items,
      },
    });
    counts.documents++;
  }

  const importSimple = async <T extends { id: string; updatedAt: string }>(
    store: StoreName,
    list: unknown,
    valid: (v: Record<string, unknown>) => boolean,
    current: T[],
    key: "clients" | "products",
  ) => {
    const byId = new Map(current.map((c) => [c.id, c]));
    for (const item of Array.isArray(list) ? list : []) {
      if (!isObj(item) || typeof item.id !== "string" || typeof item.updatedAt !== "string" || !valid(item)) {
        counts.skipped++;
        continue;
      }
      const existing = byId.get(item.id);
      if (existing && existing.updatedAt >= (item.updatedAt as string)) continue;
      await putOne(store, item);
      counts[key]++;
    }
  };
  await importSimple(
    "clients",
    raw.clients,
    (c) => typeof c.name === "string",
    await listClients(),
    "clients",
  );
  await importSimple(
    "products",
    raw.products,
    (p) => typeof p.description === "string" && typeof p.rate === "number",
    await listProducts(),
    "products",
  );
  return counts;
}

/* ---------------------------------- summaries ---------------------------------- */

export function isOverdue(doc: SavedDocument, today = isoLocal(new Date())) {
  return doc.documentType === "invoice" && doc.status === "sent" && doc.data.dueDate < today;
}

/** Outstanding / overdue / paid totals for invoices, grouped by currency. */
export function invoiceSummary(docs: SavedDocument[]) {
  const today = isoLocal(new Date());
  const byCurrency = new Map<string, { outstanding: number; overdue: number; paid: number }>();
  let overdueCount = 0;
  for (const d of docs) {
    if (d.documentType !== "invoice") continue;
    const row = byCurrency.get(d.data.currency) ?? { outstanding: 0, overdue: 0, paid: 0 };
    const totals = computeTotals(d.data);
    if (d.status === "paid") {
      row.paid += totals.total;
    } else if (d.status === "sent") {
      // Drafts haven't been sent, so they aren't owed yet.
      row.outstanding += totals.balanceDue;
      if (isOverdue(d, today)) {
        row.overdue += totals.balanceDue;
        overdueCount++;
      }
    }
    byCurrency.set(d.data.currency, row);
  }
  return { byCurrency, overdueCount };
}
