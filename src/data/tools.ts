import type { LucideIcon } from "lucide-react";
import {
  FileText,
  LayoutTemplate,
  BookOpen,
  Flag,
  Building2,
  Landmark,
  MapPinned,
  Hash,
  Percent,
  ClipboardList,
  Receipt,
  FileMinus,
  CalendarClock,
  FolderOpen,
} from "lucide-react";

export interface ToolCard {
  slug: string;
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
  available: boolean;
  group: "core" | "locale" | "learn" | "helpers";
}

/** Live tools already on the site — /tools is a hub of working utilities. */
export const TOOLS: ToolCard[] = [
  {
    slug: "invoice-generator",
    name: "Invoice Generator",
    description:
      "Build a professional PDF invoice with live preview, tax, discounts, logo and payment notes. Runs in your browser, no account.",
    href: "/invoice-generator",
    icon: FileText,
    available: true,
    group: "core",
  },
  {
    slug: "invoice-templates",
    name: "Invoice Template Library",
    description:
      "Browse industry layouts, compare styles, then open any template in the generator with one click.",
    href: "/invoice-templates",
    icon: LayoutTemplate,
    available: true,
    group: "core",
  },
  {
    slug: "my-documents",
    name: "My Documents",
    description:
      "Every invoice, quote, receipt and credit note you save, with saved clients and items, paid and overdue tracking, and a backup file. Stored only in your browser.",
    href: "/my-documents",
    icon: FolderOpen,
    available: true,
    group: "core",
  },
  {
    slug: "quotation-generator",
    name: "Quotation Generator",
    description:
      "Price a job with a validity date, itemised lines, tax and terms. Download a PDF quote, then convert it to an invoice when the client accepts.",
    href: "/tools/quotation-generator",
    icon: ClipboardList,
    available: true,
    group: "core",
  },
  {
    slug: "receipt-generator",
    name: "Receipt Generator",
    description:
      "Confirm a payment you received with amount, date, payment method and the invoice it settles. Download a PDF receipt.",
    href: "/tools/receipt-generator",
    icon: Receipt,
    available: true,
    group: "core",
  },
  {
    slug: "credit-note-generator",
    name: "Credit Note Generator",
    description:
      "Correct an invoice you already sent: reference the original, credit the right amount and tax, and download a PDF credit note.",
    href: "/tools/credit-note-generator",
    icon: FileMinus,
    available: true,
    group: "core",
  },
  {
    slug: "late-payment-interest-calculator",
    name: "Late Payment Interest Calculator",
    description:
      "Work out interest on an overdue invoice: UK statutory interest with fixed compensation, or the rate in your own terms. Copy wording for your reminder.",
    href: "/tools/late-payment-interest-calculator",
    icon: CalendarClock,
    available: true,
    group: "helpers",
  },
  {
    slug: "invoice-number-generator",
    name: "Invoice Number Generator",
    description:
      "Create sequential prefixed numbers (INV-2026-0001) and copy them into your next invoice.",
    href: "/tools/invoice-number-generator",
    icon: Hash,
    available: true,
    group: "helpers",
  },
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax & VAT Calculator",
    description:
      "Add VAT or sales tax to a net price, or remove it from a total that includes tax. UK, UAE and Pakistan rate shortcuts.",
    href: "/tools/sales-tax-calculator",
    icon: Percent,
    available: true,
    group: "helpers",
  },
  {
    slug: "user-guide",
    name: "Invoice User Guide",
    description:
      "Step-by-step help for fields, taxes, numbering, PDF download and common invoicing mistakes.",
    href: "/user-guide",
    icon: BookOpen,
    available: true,
    group: "learn",
  },
  {
    slug: "invoice-generator-pakistan",
    name: "Pakistan Invoice Generator",
    description:
      "PKR defaults with NTN and STRN labels for freelancers and small businesses in Pakistan.",
    href: "/invoice-generator/pakistan",
    icon: Flag,
    available: true,
    group: "locale",
  },
  {
    slug: "invoice-generator-uae",
    name: "UAE Invoice Generator",
    description: "AED defaults with TRN fields suited to UAE VAT-registered suppliers.",
    href: "/invoice-generator/uae",
    icon: Building2,
    available: true,
    group: "locale",
  },
  {
    slug: "invoice-generator-uk",
    name: "UK Invoice Generator",
    description: "GBP defaults with VAT number fields for UK sole traders and limited companies.",
    href: "/invoice-generator/uk",
    icon: Landmark,
    available: true,
    group: "locale",
  },
  {
    slug: "invoice-generator-usa",
    name: "USA Invoice Generator",
    description: "USD defaults with EIN and state tax ID fields for US freelancers and LLCs.",
    href: "/invoice-generator/usa",
    icon: MapPinned,
    available: true,
    group: "locale",
  },
];
