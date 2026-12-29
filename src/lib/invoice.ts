import { z } from "zod";
import { getLocale, type InvoiceLocale } from "@/data/locales";

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  /** Optional per-line discount. 0 or missing means none. */
  discount?: number;
  /** "percent" (default) takes a % off this line; "amount" takes a fixed sum off it. */
  discountType?: "percent" | "amount";
}

/** Quantity × rate, before any line discount. */
export function lineGross(item: Pick<LineItem, "quantity" | "rate">): number {
  return (Number(item.quantity) || 0) * (Number(item.rate) || 0);
}

/** How much this line's own discount takes off (never more than the line itself). */
export function lineDiscount(item: LineItem): number {
  const gross = lineGross(item);
  const value = Math.max(Number(item.discount) || 0, 0);
  if (!value || gross <= 0) return 0;
  const off = item.discountType === "amount" ? value : (gross * Math.min(value, 100)) / 100;
  return Math.min(off, gross);
}

/** The line's amount after its own discount: what the Amount column shows. */
export function lineAmount(item: LineItem): number {
  return lineGross(item) - lineDiscount(item);
}

/** True when any line has a discount, so the preview can show a Discount column. */
export const hasLineDiscounts = (items: LineItem[]) => items.some((i) => lineDiscount(i) > 0);

export interface Party {
  name: string;
  email: string;
  address: string;
  phone: string;
  taxId: string;
  /** Second tax identifier (STRN, extra VAT number, etc.) */
  taxIdSecondary: string;
}

/* -------------------------------- document types ------------------------------- */

/** The same editor, preview and PDF export power every document tool. */
export type DocumentType = "invoice" | "quote" | "receipt" | "credit-note" | "purchase-order";

export interface DocumentCopy {
  /** Heading printed on the document, e.g. "Quotation" */
  title: string;
  /** Short label next to the number, e.g. "Quote #" */
  numberLabel: string;
  /** Editor field label, e.g. "Quote number" */
  numberField: string;
  /** Section heading in the editor, e.g. "Quote details" */
  detailsHeading: string;
  issueLabel: string;
  /** Second date (due / valid until); null when the document has none. */
  dueLabel: string | null;
  dueField: string | null;
  /** Label for the free reference field stored in `poNumber`. */
  referenceLabel: string;
  referenceField: string;
  referenceRequired: boolean;
  toLabel: string;
  toField: string;
  totalLabel: string;
  /** Only invoices track deposits / amount paid / balance due. */
  tracksPayments: boolean;
  showPaymentMethod: boolean;
  termsField: string;
  /** Prefix for the default number and the PDF file name. */
  prefix: string;
  fileStem: string;
}

export const DOCUMENT_COPY: Record<DocumentType, DocumentCopy> = {
  invoice: {
    title: "Invoice",
    numberLabel: "Invoice #",
    numberField: "Invoice number",
    detailsHeading: "Invoice details",
    issueLabel: "Issued",
    dueLabel: "Due",
    dueField: "Due date",
    referenceLabel: "PO number",
    referenceField: "PO number",
    referenceRequired: false,
    toLabel: "Bill to",
    toField: "Bill to (client)",
    totalLabel: "Total",
    tracksPayments: true,
    showPaymentMethod: false,
    termsField: "Payment terms",
    prefix: "",
    fileStem: "invoice",
  },
  quote: {
    title: "Quotation",
    numberLabel: "Quote #",
    numberField: "Quote number",
    detailsHeading: "Quote details",
    issueLabel: "Date",
    dueLabel: "Valid until",
    dueField: "Valid until",
    referenceLabel: "Reference",
    referenceField: "Reference / project",
    referenceRequired: false,
    toLabel: "Prepared for",
    toField: "Prepared for (client)",
    totalLabel: "Quote total",
    tracksPayments: false,
    showPaymentMethod: false,
    termsField: "Quote terms",
    prefix: "QUO",
    fileStem: "quote",
  },
  receipt: {
    title: "Receipt",
    numberLabel: "Receipt #",
    numberField: "Receipt number",
    detailsHeading: "Receipt details",
    issueLabel: "Payment date",
    dueLabel: null,
    dueField: null,
    referenceLabel: "For invoice",
    referenceField: "Invoice number paid (optional)",
    referenceRequired: false,
    toLabel: "Received from",
    toField: "Received from (customer)",
    totalLabel: "Amount received",
    tracksPayments: false,
    showPaymentMethod: true,
    termsField: "Terms",
    prefix: "RCT",
    fileStem: "receipt",
  },
  "credit-note": {
    title: "Credit note",
    numberLabel: "Credit note #",
    numberField: "Credit note number",
    detailsHeading: "Credit note details",
    issueLabel: "Issued",
    dueLabel: null,
    dueField: null,
    referenceLabel: "Original invoice",
    referenceField: "Original invoice number",
    referenceRequired: true,
    toLabel: "Credit to",
    toField: "Credit to (client)",
    totalLabel: "Total credit",
    tracksPayments: false,
    showPaymentMethod: false,
    termsField: "Terms",
    prefix: "CN",
    fileStem: "credit-note",
  },
  "purchase-order": {
    title: "Purchase Order",
    numberLabel: "PO #",
    numberField: "PO number",
    detailsHeading: "Purchase order details",
    issueLabel: "Date",
    dueLabel: "Delivery date",
    dueField: "Delivery date",
    referenceLabel: "Requisitioner",
    referenceField: "Requisitioner / department",
    referenceRequired: false,
    toLabel: "Vendor / supplier",
    toField: "Vendor (supplier)",
    totalLabel: "PO total",
    tracksPayments: false,
    showPaymentMethod: false,
    termsField: "Purchase terms",
    prefix: "PO",
    fileStem: "purchase-order",
  },
};

export const docCopy = (type: DocumentType | undefined) =>
  DOCUMENT_COPY[type ?? "invoice"] ?? DOCUMENT_COPY.invoice;

export const isDocumentType = (v: unknown): v is DocumentType =>
  typeof v === "string" && v in DOCUMENT_COPY;

export interface InvoiceData {
  /** Which document this is. Older saved drafts have no value and are invoices. */
  documentType: DocumentType;
  /** Receipts only: how the customer paid (cash, bank transfer, card…). */
  paymentMethod: string;
  /** Id of the "My documents" record this draft is linked to; null until saved there. */
  libraryId?: string | null;
  templateSlug: string;
  /** Country preset such as "pakistan". Drives NTN/STRN labels in preview + PDF. */
  localeSlug: string | null;
  /** Overrides the template accent when set (hex, e.g. #2563eb) */
  accentColor: string | null;
  currency: string;
  logo: string | null;
  signature: string | null;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  poNumber: string;
  from: Party;
  to: Party;
  items: LineItem[];
  taxRate: number;
  discount: number;
  discountType: "percent" | "fixed";
  shipping: number;
  amountPaid: number;
  notes: string;
  terms: string;
  /** Optional overlay shown on preview + PDF when enabled */
  watermarkEnabled: boolean;
  watermarkText: string;
  watermarkOpacity: number;
  watermarkImage: string | null;
  /** Optional custom typography for preview + PDF */
  typography: InvoiceTypography;
}

export type InvoiceFontFamily =
  | "default"
  | "sans"
  | "serif"
  | "mono"
  | "classic"
  | "rounded";

export type InvoiceHeadingLevel = "h1" | "h2" | "h3";

export interface InvoiceTypography {
  /** When false, template defaults are used */
  enabled: boolean;
  fontFamily: InvoiceFontFamily;
  /** Body base size in px (11–18) */
  baseSize: number;
  /** Invoice title treated as H1 / H2 / H3 */
  titleLevel: InvoiceHeadingLevel;
  boldTitles: boolean;
  boldBody: boolean;
  italicBody: boolean;
  italicNotes: boolean;
}

export const FONT_FAMILY_OPTIONS: { id: InvoiceFontFamily; label: string; stack: string }[] = [
  {
    id: "default",
    label: "Template default",
    stack: "",
  },
  {
    id: "sans",
    label: "Sans (Helvetica)",
    stack: 'Helvetica, Arial, "Segoe UI", sans-serif',
  },
  {
    id: "serif",
    label: "Serif (Georgia)",
    stack: 'Georgia, "Iowan Old Style", "Palatino Linotype", Palatino, serif',
  },
  {
    id: "mono",
    label: "Mono (Courier)",
    stack: '"Courier New", Courier, monospace',
  },
  {
    id: "classic",
    label: "Classic (Times)",
    stack: '"Times New Roman", Times, serif',
  },
  {
    id: "rounded",
    label: "Rounded (Verdana)",
    stack: 'Verdana, Geneva, Tahoma, sans-serif',
  },
];

export const HEADING_LEVELS: {
  id: InvoiceHeadingLevel;
  label: string;
  size: number;
}[] = [
  { id: "h1", label: "H1: Large", size: 36 },
  { id: "h2", label: "H2: Medium", size: 28 },
  { id: "h3", label: "H3: Compact", size: 22 },
];

export function createDefaultTypography(): InvoiceTypography {
  return {
    enabled: false,
    fontFamily: "default",
    baseSize: 13,
    titleLevel: "h2",
    boldTitles: true,
    boldBody: false,
    italicBody: false,
    italicNotes: false,
  };
}

export function normalizeTypography(
  value: Partial<InvoiceTypography> | null | undefined,
): InvoiceTypography {
  const base = createDefaultTypography();
  if (!value || typeof value !== "object") return base;
  const familyIds = FONT_FAMILY_OPTIONS.map((f) => f.id);
  const levelIds = HEADING_LEVELS.map((h) => h.id);
  return {
    enabled: Boolean(value.enabled),
    fontFamily: familyIds.includes(value.fontFamily as InvoiceFontFamily)
      ? (value.fontFamily as InvoiceFontFamily)
      : base.fontFamily,
    baseSize: Math.min(18, Math.max(11, Number(value.baseSize) || base.baseSize)),
    titleLevel: levelIds.includes(value.titleLevel as InvoiceHeadingLevel)
      ? (value.titleLevel as InvoiceHeadingLevel)
      : base.titleLevel,
    boldTitles: value.boldTitles !== false,
    boldBody: Boolean(value.boldBody),
    italicBody: Boolean(value.italicBody),
    italicNotes: Boolean(value.italicNotes),
  };
}

/** Resolved sizes/weights for InvoicePreview + PDF */
export function resolveTypographyStyles(
  typography: InvoiceTypography,
  templateSerif: boolean,
) {
  const ty = normalizeTypography(typography);
  const serifStack = '"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif';
  const sansStack = 'Helvetica, Arial, "Segoe UI", sans-serif';
  const option = FONT_FAMILY_OPTIONS.find((f) => f.id === ty.fontFamily);
  const fontFamily =
    ty.enabled && option?.stack
      ? option.stack
      : templateSerif
        ? serifStack
        : sansStack;

  const scale = ty.enabled ? ty.baseSize / 13 : 1;
  const sz = (n: number) => Math.round(n * scale * 10) / 10;
  const titleSize = ty.enabled
    ? HEADING_LEVELS.find((h) => h.id === ty.titleLevel)?.size ?? 28
    : null;
  const titleWeight = !ty.enabled ? null : ty.boldTitles ? 800 : 500;
  const bodyWeight = !ty.enabled ? null : ty.boldBody ? 700 : 400;
  const bodyStyle: "normal" | "italic" = ty.enabled && ty.italicBody ? "italic" : "normal";
  const notesStyle: "normal" | "italic" = ty.enabled && ty.italicNotes ? "italic" : "normal";

  return {
    enabled: ty.enabled,
    fontFamily,
    scale,
    sz,
    titleSize,
    titleWeight,
    bodyWeight,
    bodyStyle,
    notesStyle,
    labelSize: sz(10),
    bodySize: sz(13),
    smallSize: sz(12),
    tableSize: sz(12.5),
    businessSize: sz(17),
    totalSize: sz(14),
    heroSize: sz(34),
  };
}

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "INR", symbol: "₹", label: "Indian Rupee" },
  { code: "AUD", symbol: "A$", label: "Australian Dollar" },
  { code: "CAD", symbol: "C$", label: "Canadian Dollar" },
  { code: "AED", symbol: "AED ", label: "UAE Dirham" },
  { code: "PKR", symbol: "₨", label: "Pakistani Rupee" },
] as const;

export const uid = () => Math.random().toString(36).slice(2, 10);

/** YYYY-MM-DD in the visitor's local calendar (toISOString would use UTC). */
const localIsoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => localIsoDate(new Date());
const inDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return localIsoDate(d);
};

function emptyParty(partial: Partial<Party> = {}): Party {
  return {
    name: "",
    email: "",
    address: "",
    phone: "",
    taxId: "",
    taxIdSecondary: "",
    ...partial,
  };
}

/** Sample content for the non-invoice documents (invoices keep the locale samples). */
const DOCUMENT_SAMPLES: Record<
  Exclude<DocumentType, "invoice">,
  {
    dueInDays: number | null;
    poNumber: string;
    paymentMethod: string;
    items: { description: string; quantity: number; rate: number }[];
    notes: string;
    terms: string;
  }
> = {
  quote: {
    dueInDays: 30,
    poNumber: "",
    paymentMethod: "",
    items: [
      { description: "Website design: discovery & wireframes", quantity: 1, rate: 1200 },
      { description: "Frontend development (estimated hours)", quantity: 18, rate: 85 },
    ],
    notes: "Thank you for the opportunity. Happy to adjust the scope before you accept.",
    terms:
      "Prices valid until the date above. 50% deposit to start, balance on completion. Work outside the listed scope is quoted separately.",
  },
  receipt: {
    dueInDays: null,
    poNumber: "",
    paymentMethod: "Bank transfer",
    items: [{ description: "Website design project: final payment", quantity: 1, rate: 1530 }],
    notes: "Payment received with thanks.",
    terms: "",
  },
  "credit-note": {
    dueInDays: null,
    poNumber: `${new Date().getFullYear()}-0001`,
    paymentMethod: "",
    items: [{ description: "Credit for 2 hours billed in error", quantity: 2, rate: 85 }],
    notes: "Reason: hours invoiced twice on the original invoice.",
    terms: "This credit will be refunded to your original payment method or applied to your next invoice.",
  },
  "purchase-order": {
    dueInDays: 14,
    poNumber: "IT-Dept",
    paymentMethod: "",
    items: [
      { description: "Office ergonomic chairs (Model X)", quantity: 5, rate: 250 },
      { description: "Wireless mechanical keyboards", quantity: 5, rate: 120 },
    ],
    notes: "Please reference PO number on all shipping documents and invoices.",
    terms: "Net 30. Delivery required to Loading Bay 2 during business hours.",
  },
};

export function createDefaultInvoice(
  localeSlug?: string | null,
  documentType: DocumentType = "invoice",
): InvoiceData {
  const locale: InvoiceLocale | undefined = getLocale(localeSlug ?? undefined);
  const base = createInvoiceDefaults(locale);
  if (documentType === "invoice") return base;

  const sample = DOCUMENT_SAMPLES[documentType];
  const copy = DOCUMENT_COPY[documentType];
  return {
    ...base,
    documentType,
    invoiceNumber: `${copy.prefix}-${new Date().getFullYear()}-0001`,
    // Documents without a second date keep it equal to the issue date so validation stays simple.
    dueDate: sample.dueInDays === null ? base.issueDate : inDays(sample.dueInDays),
    poNumber: sample.poNumber,
    paymentMethod: sample.paymentMethod,
    items: sample.items.map((item) => ({ id: uid(), ...item })),
    notes: sample.notes,
    terms: sample.terms,
  };
}

function createInvoiceDefaults(locale: InvoiceLocale | undefined): InvoiceData {
  return {
    documentType: "invoice",
    paymentMethod: "",
    templateSlug: "modern",
    localeSlug: locale?.slug ?? null,
    accentColor: null,
    currency: locale?.currency ?? "USD",
    logo: null,
    signature: null,
    invoiceNumber: `${new Date().getFullYear()}-0001`,
    issueDate: today(),
    dueDate: inDays(14),
    poNumber: "",
    from: emptyParty({
      name: "Your Business Ltd",
      email: "billing@example.com",
      address: locale?.sampleFromAddress ?? "12 Market Street\nYour city",
    }),
    to: emptyParty({
      name: "Client Company Inc",
      email: "accounts@example.com",
      address: locale?.sampleToAddress ?? "480 Harbour Road\nClient city",
    }),
    items: (locale?.sampleItems ?? [
      { description: "Website design: discovery & wireframes", quantity: 1, rate: 1200 },
      { description: "Frontend development (hours)", quantity: 18, rate: 85 },
    ]).map((item) => ({ id: uid(), ...item })),
    taxRate: locale?.defaultTaxRate ?? 0,
    discount: 0,
    discountType: "percent",
    shipping: 0,
    amountPaid: 0,
    notes: locale?.defaultNotes ?? "Thank you for your business. Payment via bank transfer or card.",
    terms: locale?.defaultTerms ?? "Net 14. Late payments incur 2% interest per month.",
    watermarkEnabled: false,
    watermarkText: "PAID",
    watermarkOpacity: 0.14,
    watermarkImage: null,
    typography: createDefaultTypography(),
  };
}

export interface Totals {
  subtotal: number;
  /** Sum of all per-line discounts (already taken off the subtotal). */
  lineDiscountTotal: number;
  discountAmount: number;
  taxAmount: number;
  shipping: number;
  total: number;
  balanceDue: number;
}

export function computeTotals(d: InvoiceData): Totals {
  // Line discounts come off each line first; the subtotal is the sum of the discounted lines.
  // The document-level discount below then applies to that subtotal.
  const lineDiscountTotal = d.items.reduce((sum, i) => sum + lineDiscount(i), 0);
  const subtotal = d.items.reduce((sum, i) => sum + lineAmount(i), 0);
  const discountAmount =
    d.discountType === "percent" ? (subtotal * (Number(d.discount) || 0)) / 100 : Number(d.discount) || 0;
  const taxable = Math.max(subtotal - discountAmount, 0);
  const taxAmount = (taxable * (Number(d.taxRate) || 0)) / 100;
  const shipping = Number(d.shipping) || 0;
  const total = taxable + taxAmount + shipping;
  // Deposits / amount paid only apply to invoices; other documents show their full total.
  const paid = docCopy(d.documentType).tracksPayments ? Number(d.amountPaid) || 0 : 0;
  return {
    subtotal,
    lineDiscountTotal,
    discountAmount,
    taxAmount,
    shipping,
    total,
    balanceDue: total - paid,
  };
}

export function formatMoney(amount: number, currency: string) {
  const entry = CURRENCIES.find((c) => c.code === currency);
  const value = (Number.isFinite(amount) ? amount : 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${entry?.symbol ?? "$"}${value}`;
}

/* ---------------------------------- validation --------------------------------- */

const partySchema = (who: string) =>
  z.object({
    name: z.string().trim().min(2, `${who} name must be at least 2 characters.`).max(120),
    email: z
      .string()
      .trim()
      .max(255)
      .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        message: `Enter a valid ${who.toLowerCase()} email address, or leave it blank.`,
      }),
    address: z.string().max(400).optional().default(""),
    phone: z.string().max(40).optional().default(""),
    taxId: z.string().max(60).optional().default(""),
    taxIdSecondary: z.string().max(60).optional().default(""),
  });

export const invoiceSchema = z
  .object({
    documentType: z.string().optional(),
    invoiceNumber: z.string().trim().max(40, "The number must be 40 characters or fewer."),
    poNumber: z.string().optional().default(""),
    issueDate: z.string().min(1, "Choose a date."),
    dueDate: z.string(),
    from: partySchema("Your business"),
    to: partySchema("Client"),
    items: z
      .array(
        z.object({
          description: z.string().trim().max(300),
          quantity: z.number().min(0, "Quantity cannot be negative."),
          rate: z.number().min(0, "Rate cannot be negative."),
          discount: z.number().min(0, "Discount cannot be negative.").optional(),
          discountType: z.enum(["percent", "amount"]).optional(),
        })
        .refine((i) => i.discountType === "amount" || !i.discount || i.discount <= 100, {
          message: "A percentage discount can't be more than 100%.",
          path: ["discount"],
        }),
      )
      .min(1, "Add at least one line item."),
    taxRate: z.number().min(0, "Tax rate cannot be negative.").max(100, "Tax rate cannot exceed 100%."),
    discount: z.number().min(0, "Discount cannot be negative."),
    shipping: z.number().min(0, "Shipping cannot be negative."),
    amountPaid: z.number().min(0, "Amount paid cannot be negative."),
  })
  .superRefine((d, ctx) => {
    const copy = docCopy(isDocumentType(d.documentType) ? d.documentType : "invoice");
    if (!d.invoiceNumber) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["invoiceNumber"],
        message: `Add a ${copy.numberField.toLowerCase()}. Accounts teams reject documents without one.`,
      });
    }
    if (copy.dueLabel) {
      if (!d.dueDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["dueDate"],
          message: `Choose a ${copy.dueField?.toLowerCase() ?? "due"} date.`,
        });
      } else if (d.issueDate && d.dueDate < d.issueDate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["dueDate"],
          message: `The ${copy.dueField?.toLowerCase() ?? "due"} date cannot be before the issue date.`,
        });
      }
    }
    if (copy.referenceRequired && !d.poNumber.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["poNumber"],
        message: "Add the number of the invoice this credit note corrects.",
      });
    }
    if (d.items.every((i) => i.description.trim() === "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["items"],
        message: "Describe at least one line item so your client knows what they are paying for.",
      });
    }
  });

/** Returns a map of dotted field path -> human readable message. */
export function validateInvoice(d: InvoiceData): Record<string, string> {
  const result = invoiceSchema.safeParse(d);
  if (result.success) return {};
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

/* ---------------------------------- persistence -------------------------------- */

export const DRAFT_KEY = "invoicecreator:draft:v1";
const LEGACY_DRAFT_KEY = "invoiceforge:draft:v1";

/**
 * One draft per document type. Invoices keep their original keys (plain or
 * per-country) so existing visitors' drafts still load.
 */
export function draftStorageKey(
  localeSlug?: string | null,
  documentType: DocumentType = "invoice",
) {
  if (documentType !== "invoice") return `${DRAFT_KEY}:${documentType}`;
  return localeSlug ? `${DRAFT_KEY}:${localeSlug}` : DRAFT_KEY;
}

export function hasDraft(localeSlug?: string | null, documentType: DocumentType = "invoice") {
  try {
    return window.localStorage.getItem(draftStorageKey(localeSlug, documentType)) !== null;
  } catch {
    return false;
  }
}

export function loadDraft(
  localeSlug?: string | null,
  documentType: DocumentType = "invoice",
): InvoiceData | null {
  if (typeof window === "undefined") return null;
  try {
    const key = draftStorageKey(localeSlug, documentType);
    const raw =
      localeSlug || documentType !== "invoice"
        ? window.localStorage.getItem(key)
        : (window.localStorage.getItem(DRAFT_KEY) ??
          window.localStorage.getItem(LEGACY_DRAFT_KEY));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<InvoiceData>;
    const base = createDefaultInvoice(localeSlug, documentType);
    return {
      ...base,
      ...parsed,
      documentType,
      paymentMethod: typeof parsed.paymentMethod === "string" ? parsed.paymentMethod : base.paymentMethod,
      libraryId: typeof parsed.libraryId === "string" ? parsed.libraryId : null,
      from: { ...base.from, ...(parsed.from ?? {}) },
      to: { ...base.to, ...(parsed.to ?? {}) },
      watermarkEnabled: Boolean(parsed.watermarkEnabled),
      watermarkText:
        typeof parsed.watermarkText === "string" && parsed.watermarkText.trim()
          ? parsed.watermarkText
          : base.watermarkText,
      watermarkOpacity:
        typeof parsed.watermarkOpacity === "number"
          ? Math.min(0.45, Math.max(0.04, parsed.watermarkOpacity))
          : base.watermarkOpacity,
      watermarkImage:
        typeof parsed.watermarkImage === "string" ? parsed.watermarkImage : null,
      accentColor:
        typeof parsed.accentColor === "string" &&
        /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(parsed.accentColor)
          ? parsed.accentColor
          : null,
      localeSlug: localeSlug ?? (typeof parsed.localeSlug === "string" ? parsed.localeSlug : null),
      typography: normalizeTypography(parsed.typography),
      items:
        Array.isArray(parsed.items) && parsed.items.length
          ? parsed.items.map((i) => ({ id: i.id ?? uid(), description: i.description ?? "", quantity: Number(i.quantity) || 0, rate: Number(i.rate) || 0, discount: Math.max(Number(i.discount) || 0, 0), discountType: i.discountType === "amount" ? "amount" : "percent" }))
          : base.items,
    };
  } catch {
    return null;
  }
}

export function saveDraft(data: InvoiceData) {
  try {
    window.localStorage.setItem(
      draftStorageKey(data.localeSlug, data.documentType ?? "invoice"),
      JSON.stringify(data),
    );
    return true;
  } catch {
    return false;
  }
}

export function clearDraft(localeSlug?: string | null, documentType: DocumentType = "invoice") {
  try {
    window.localStorage.removeItem(draftStorageKey(localeSlug, documentType));
    if (!localeSlug && documentType === "invoice") window.localStorage.removeItem(LEGACY_DRAFT_KEY);
  } catch {
    /* ignore */
  }
}
