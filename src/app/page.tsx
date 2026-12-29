import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  FileMinus,
  FileText,
  FolderOpen,
  Home as HomeIcon,
  Layers,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Timer,
  Users,
  Wallet,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/layout/AdSlot";
import { TemplateCardPreview } from "@/components/invoice/TemplateCardPreview";
import { TEMPLATES, TEMPLATE_COUNT } from "@/data/templates";
import { POSTS } from "@/data/blog";
import { LOCALES } from "@/data/locales";
import { HOME_FAQS } from "@/data/faqs";
import { TOOL_MENU } from "@/data/tools";
import { ContinueWorking } from "@/components/home/ContinueWorking";
import { EDITORIAL } from "@/data/editorial";
import { SITE } from "@/data/site";
import {
  absoluteUrl,
  digitalOffer,
  schemaImages,
  canonicalFor,
  siteLogoUrl,
  pageSocial,
} from "@/lib/seo";

// Brand is left out so the full keyword phrase fits in search results (~60 characters).
const TITLE = "Free Invoice Generator: Create PDF Invoices Online, No Signup";
const DESCRIPTION = `Free invoice generator: fill in a simple form, choose from ${TEMPLATE_COUNT} templates and download a professional PDF invoice. Quotes and receipts too. No signup.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor("/") },
  ...pageSocial({
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalFor("/"),
  }),
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: `${SITE.name} Invoice Generator`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      url: absoluteUrl("/invoice-generator"),
      description: DESCRIPTION,
      image: schemaImages(siteLogoUrl()),
      offers: digitalOffer({ url: absoluteUrl("/invoice-generator") }),
      isAccessibleForFree: true,
      featureList: [
        "PDF invoice download",
        "No signup",
        `${TEMPLATE_COUNT} templates`,
        "PKR and multi-currency",
        "Browser-only storage",
        "Quotes, receipts and credit notes",
        "Saved documents with paid and overdue tracking",
        "Time card, hourly rate, profit margin and GST calculators",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

const FEATURES = [
  {
    icon: Wallet,
    title: "Live totals you can trust",
    body: "Subtotal, discounts, tax, shipping and amount paid recalculate on every keystroke, so the total always matches the lines above it.",
  },
  {
    icon: Layers,
    title: `${TEMPLATE_COUNT} professional templates`,
    body: "Switch design at any time. The downloaded PDF always matches the live preview, with your logo, signature and colours.",
  },
  {
    icon: FolderOpen,
    title: "My documents, saved for you",
    body: "Every document you save or download is kept with its status: sent, paid, overdue, accepted. Reopen, duplicate or convert it in one click.",
  },
  {
    icon: Users,
    title: "Saved clients and items",
    body: "Type a client's name and their details fill in. Pick a saved product or service and its rate fills in. Numbers count up automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    body: "No account. Documents are stored in your browser on your device, never uploaded to our servers. Download a backup file whenever you like.",
  },
  {
    icon: Smartphone,
    title: "Works on any device",
    body: "Built for phones as well as desktops: switch between Edit and Preview, and download the PDF from the bottom bar.",
  },
];

/** What visitors most often come to make, shown as big buttons in the hero. */
const QUICK_START = [
  { href: "/invoice-generator", label: "Invoice", sub: "Bill a client", icon: FileText },
  { href: "/tools/quotation-generator", label: "Quote", sub: "Price a job", icon: ClipboardList },
  { href: "/tools/purchase-order-generator", label: "Purchase order", sub: "Order from vendor", icon: ClipboardList },
  { href: "/tools/receipt-generator", label: "Receipt", sub: "Confirm payment", icon: Receipt },
  { href: "/tools/credit-note-generator", label: "Credit note", sub: "Refund or correct", icon: FileMinus },
];

const QUICK_LINKS = [
  { href: "/tools/time-card-calculator", label: "Hours → invoice", icon: Timer },
  { href: "/tools/rent-receipt-generator", label: "Rent receipts", icon: HomeIcon },
  { href: "/tools/gst-calculator", label: "GST calculator", icon: Calculator },
];

/** "How to make an invoice": the most common question behind invoice searches. */
const HOW_TO = [
  {
    title: "Add your business and client details",
    body: "Your name or company, address, email and tax number (VAT, GST or NTN if registered), then the client you are billing.",
  },
  {
    title: "Set the invoice number and dates",
    body: "Use a unique, sequential number such as INV-2026-0042. Add the issue date and a due date, for example 14 or 30 days later.",
  },
  {
    title: "List what you are charging for",
    body: "One line per product or service with quantity and rate. Add tax, a discount per line or on the total, and shipping if needed.",
  },
  {
    title: "Pick a template and download the PDF",
    body: "Choose a design, check the live preview, then download the PDF and email it to your client. It is saved in My documents too.",
  },
];

/** Invoice format: what a professional invoice must show (targets "invoice format" / "invoice sample"). */
const INVOICE_FORMAT = [
  { n: 1, title: "The word “Invoice” and a unique number", body: "Clients and tax offices match payments by number, so never reuse one." },
  { n: 2, title: "Issue date and due date", body: "The due date sets payment terms, such as Net 14 or due on receipt." },
  { n: 3, title: "Your details and the client’s", body: "Legal or trading names, addresses, email, and tax numbers where required." },
  { n: 4, title: "Itemised lines", body: "Description, quantity, rate and amount for each product or service." },
  { n: 5, title: "Totals with tax shown separately", body: "Subtotal, discounts, tax rate and amount, shipping, and the total due." },
  { n: 6, title: "How to pay", body: "Bank details, payment link or wallet, plus any late-payment terms." },
];

const STATS = [
  { value: `${TEMPLATE_COUNT}`, label: "invoice templates" },
  { value: `${TOOL_MENU.reduce((n, s) => n + s.items.length, 0)}`, label: "free business tools" },
  { value: "8", label: "currencies" },
  { value: "0", label: "signups or watermarks" },
];

const JUMP_LINKS = [
  { href: "#tools", label: "All tools" },
  { href: "#how-to", label: "How to make an invoice" },
  { href: "#invoice-format", label: "Invoice format" },
  { href: "#how-it-works", label: "Quote to receipt" },
  { href: "#templates", label: "Templates" },
  { href: "#countries", label: "Countries" },
  { href: "#guides", label: "Guides" },
  { href: "#faq", label: "FAQ" },
];

const WORKFLOW = [
  {
    icon: ClipboardList,
    title: "Quote",
    body: "Send a quotation. When the client says yes, mark it accepted.",
    href: "/tools/quotation-generator",
  },
  {
    icon: FileText,
    title: "Invoice",
    body: "Convert the quote to an invoice in one click, or bill your hours straight from a time card.",
    href: "/invoice-generator",
  },
  {
    icon: CircleDollarSign,
    title: "Get paid",
    body: "Mark it sent, then paid. Overdue invoices are flagged, and the late interest calculator shows what you can claim.",
    href: "/my-documents",
  },
  {
    icon: Receipt,
    title: "Receipt",
    body: "Create a receipt for a paid invoice in one click, or a credit note if something needs correcting.",
    href: "/tools/receipt-generator",
  },
];

const TOOL_COUNT = TOOL_MENU.reduce((n, s) => n + s.items.length, 0);

const POPULAR = ["modern", "minimal", "nordic", "emerald", "bold", "lavender"];

export default function Home() {
  const latestPosts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const popular = POPULAR.map((slug) => TEMPLATES.find((t) => t.slug === slug)).filter(
    (t): t is (typeof TEMPLATES)[number] => Boolean(t),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      {/* Hero */}
      <section className="gradient-hero border-b border-border">
        <div className="mx-auto grid max-w-[96rem] items-center gap-8 px-3 py-10 sm:gap-12 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Sparkles className="size-3.5" aria-hidden="true" /> Free forever · No signup
            </p>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
              Free <span className="text-gradient">invoice generator</span>: create a
              professional PDF invoice in minutes
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              A simple online invoice maker for freelancers and small businesses. Fill in the form,
              watch the live preview, and download a print-ready invoice PDF. Quotes, receipts,
              credit notes and {TOOL_COUNT} free tools included.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/invoice-generator">
                  Create your invoice <ArrowRight className="ml-1 size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href="#tools">See all tools</a>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {["No watermark", "No email required", "Works on mobile", "Data stays on your device"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-4 text-primary" aria-hidden="true" /> {item}
                  </li>
                ),
              )}
            </ul>
            <ContinueWorking />
          </div>

          {/* Quick start launcher */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-elegant sm:p-6">
            <h2 className="text-lg font-bold">What do you want to create?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pick one to open the editor. Sample details are filled in so you can see how it works.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {QUICK_START.map(({ icon: Icon, ...q }) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elegant"
                  >
                    <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-bold">{q.label}</span>
                      <span className="block text-xs text-muted-foreground">{q.sub}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Popular shortcuts
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {QUICK_LINKS.map(({ icon: Icon, ...q }) => (
                <li key={q.href}>
                  <Link
                    href={q.href}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="size-3.5" aria-hidden="true" /> {q.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/invoice-templates"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium hover:border-primary/50 hover:text-primary"
                >
                  <Layers className="size-3.5" aria-hidden="true" /> {TEMPLATE_COUNT} templates
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* At-a-glance numbers */}
        <div className="border-t border-border/60">
          <dl className="mx-auto grid max-w-[96rem] grid-cols-2 gap-px px-3 sm:grid-cols-4 sm:px-6 lg:px-8">
            {STATS.map((s) => (
              <div key={s.label} className="px-2 py-4 text-center sm:py-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold sm:text-3xl">{s.value}</dd>
                <dd className="text-xs text-muted-foreground sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Jump links */}
        <nav aria-label="On this page" className="border-t border-border/60 bg-background/60">
          <ul className="mx-auto flex max-w-[96rem] gap-1 overflow-x-auto px-3 py-2 text-sm sm:px-6 lg:px-8">
            {JUMP_LINKS.map((l) => (
              <li key={l.href} className="shrink-0">
                <a
                  href={l.href}
                  className="inline-flex min-h-9 items-center rounded-md px-3 font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Every tool, grouped by what people want to do */}
      <section id="tools" className="mx-auto max-w-[96rem] scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Everything in one place
          </p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Free invoicing tools for every step
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {TOOL_COUNT} free tools that work together. No account, nothing to install.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TOOL_MENU.map((section) => (
            <div key={section.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h3 className="text-lg font-bold">{section.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{section.description}</p>
              <ul className="mt-4 grid gap-1">
                {section.items.map(({ icon: Icon, ...item }) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold group-hover:text-primary">
                          {item.name}
                        </span>
                        <span className="block text-xs text-muted-foreground">{item.blurb}</span>
                      </span>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
        <AdSlot id="home-below-hero" format="leaderboard" />
      </div>

      {/* How to make an invoice */}
      <section id="how-to" className="mx-auto max-w-[96rem] scroll-mt-28 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Step by step</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">How to create an invoice online</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Making an invoice takes about two minutes with the generator. You don&apos;t need Word,
              Excel or an accounting app, just these four steps.
            </p>
            <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
              <Link href="/invoice-generator">
                Make an invoice now <ArrowRight className="ml-1 size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <ol className="grid gap-4">
            {HOW_TO.map((step, i) => (
              <li key={step.title} className="flex gap-4 rounded-xl border border-border bg-card p-5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-lg font-extrabold text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Invoice format: what to include, with an annotated sample */}
      <section id="invoice-format" className="scroll-mt-28 border-y border-border bg-muted/40 py-16 lg:py-20">
        <div className="mx-auto grid max-w-[96rem] gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Invoice format</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">What to include on an invoice</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A correct invoice format gets you paid faster and stands up for tax. Every template
              here includes these six parts; the generator checks the essentials before you
              download.
            </p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {INVOICE_FORMAT.map((f) => (
                <li key={f.n} className="flex gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-primary text-xs font-bold text-primary">
                    {f.n}
                  </span>
                  <div>
                    <h3 className="font-bold leading-snug">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-sm text-muted-foreground">
              Registered for tax? See our{" "}
              <Link href="/blog/tax-invoice-guide" className="font-medium text-primary hover:underline">
                tax invoice guide
              </Link>{" "}
              and the country generators for{" "}
              <Link href="/invoice-generator/uk" className="font-medium text-primary hover:underline">UK VAT</Link>,{" "}
              <Link href="/invoice-generator/uae" className="font-medium text-primary hover:underline">UAE VAT</Link> and{" "}
              <Link href="/invoice-generator/pakistan" className="font-medium text-primary hover:underline">Pakistan</Link>.
            </p>
          </div>

          {/* Annotated invoice sample (decorative; the list on the left is the content) */}
          <figure aria-label="Annotated invoice sample" className="relative mx-auto w-full max-w-lg">
            <div className="rounded-2xl border border-border bg-white py-5 pl-10 pr-5 text-[13px] text-neutral-800 shadow-elegant sm:py-7 sm:pl-12 sm:pr-7">
              <div className="flex items-start justify-between gap-4">
                <div className="relative">
                  <Marker n={3} />
                  <p className="font-bold text-neutral-900">Northwind Studio</p>
                  <p className="text-neutral-500">12 Market Street, Austin TX</p>
                  <p className="text-neutral-500">VAT GB123456789</p>
                </div>
                <div className="relative text-right">
                  <Marker n={1} />
                  <p className="font-display text-xl font-extrabold tracking-wide text-neutral-900">INVOICE</p>
                  <p className="whitespace-nowrap text-neutral-500">No. INV-2026-0042</p>
                </div>
              </div>
              <div className="relative mt-5 grid grid-cols-2 gap-4 rounded-lg bg-neutral-50 p-3">
                <Marker n={2} />
                <div>
                  <p className="text-[11px] uppercase tracking-wide text-neutral-500">Billed to</p>
                  <p className="font-semibold text-neutral-900">Acme Retail Co.</p>
                </div>
                <div className="text-right">
                  <p className="text-neutral-500">Issued 10 Dec 2026</p>
                  <p className="font-semibold text-neutral-900">Due 24 Dec 2026</p>
                </div>
              </div>
              <div className="relative mt-5">
                <Marker n={4} />
                <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-neutral-200 pb-2 text-[11px] uppercase tracking-wide text-neutral-500">
                  <span>Description</span><span>Qty</span><span>Amount</span>
                </div>
                {[["Logo design", "1", "$1,200.00"], ["Website pages", "4", "$1,600.00"]].map(([d, q, a]) => (
                  <div key={d} className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-neutral-100 py-2">
                    <span>{d}</span><span className="text-right">{q}</span><span className="text-right tabular-nums">{a}</span>
                  </div>
                ))}
              </div>
              <div className="relative ml-auto mt-4 w-48 space-y-1">
                <Marker n={5} />
                <div className="flex justify-between text-neutral-500"><span>Subtotal</span><span>$2,800.00</span></div>
                <div className="flex justify-between text-neutral-500"><span>VAT 20%</span><span>$560.00</span></div>
                <div className="flex justify-between border-t border-neutral-300 pt-1 font-bold text-neutral-900"><span>Total due</span><span>$3,360.00</span></div>
              </div>
              <div className="relative mt-5 rounded-lg border border-dashed border-neutral-300 p-3 text-neutral-500">
                <Marker n={6} />
                Pay by bank transfer to Northwind Studio, sort code 00-00-00, account 12345678.
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* How the tools fit together */}
      <section
        id="how-it-works"
        className="scroll-mt-28 border-y border-border bg-muted/40 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              From first quote to final receipt
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Each document carries your business details, client and items to the next, so you
              type them once. Everything is kept in{" "}
              <Link href="/my-documents" className="font-medium text-primary hover:underline">
                My documents
              </Link>
              .
            </p>
          </div>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map(({ icon: Icon, ...step }, i) => (
              <li key={step.title} className="relative rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold text-muted-foreground">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                <Link
                  href={step.href}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary"
                >
                  Open <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
                {i < WORKFLOW.length - 1 ? (
                  <ArrowRight
                    className="absolute -right-5 top-1/2 hidden size-5 -translate-y-1/2 text-muted-foreground lg:block"
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Benefits</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Everything an invoice needs, nothing you have to pay for
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for freelancers and small businesses who need a clean, correct document in under
            two minutes, and want to find it again next month.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-elegant"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why this tool exists: unique value for reviewers and people */}
      <section className="mx-auto max-w-[96rem] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Why {SITE.name} exists
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            A real PDF tool, not a landing page that gates downloads
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {EDITORIAL.mission} We built {SITE.name} at {SITE.host} because most “free invoice”
            sites either force signup, watermark the PDF, or upload your client list to a server. Here
            the form, live preview, saved documents and download all run in your browser.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Maintained in public: see{" "}
            <Link href="/whats-new" className="underline">
              What’s new
            </Link>{" "}
            and our{" "}
            <Link href="/editorial-standards" className="underline">
              editorial standards
            </Link>
            . Last reviewed {EDITORIAL.lastReviewed}.
          </p>
        </div>
      </section>

      {/* Popular templates */}
      <section id="templates" className="scroll-mt-28 border-y border-border bg-muted/40 py-16 lg:py-20">
        <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Templates
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Free professional invoice templates
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Professional designs for every industry, print-tested and pixel-perfect in PDF.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/invoice-templates">See all {TEMPLATE_COUNT}</Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {popular.map((t) => (
              <Link
                key={t.slug}
                href={`/invoice-templates/${t.slug}`}
                className="group min-w-0 rounded-xl border border-border bg-card p-3 transition-shadow hover:shadow-elegant sm:p-4"
              >
                <TemplateCardPreview slug={t.slug} />
                <h3 className="mt-4 text-lg font-bold group-hover:text-primary">{t.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {t.industry} invoice template
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-muted-foreground">
                  Best for {t.bestFor.slice(0, 2).join(", ")}
                </p>
                <p className="mt-3 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Preview template →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[96rem] px-4 py-12 sm:px-6 lg:px-8">
        <AdSlot id="home-mid-content" format="leaderboard" />
      </div>

      <section id="countries" className="scroll-mt-28 border-y border-border bg-muted/40 py-16 lg:py-20">
        <div className="mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Invoices for your country</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Localized generators ship with the right currency and tax ID labels, not a US invoice
            with the country name swapped in.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOCALES.map((l) => (
              <li key={l.slug}>
                <Link
                  href={l.path}
                  className="block rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-elegant"
                >
                  <h3 className="text-lg font-bold">{l.country} invoice generator</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {l.currency} · {l.taxIdLabel}
                    {l.taxIdSecondaryLabel ? ` · ${l.taxIdSecondaryLabel}` : ""}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-primary">Open generator →</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="scroll-mt-28 mx-auto max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Guides</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Learn to invoice like a pro
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Practical, plain-English guides on payment terms, tax invoices, reminders and getting
              paid on time, written for freelancers and small businesses.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/blog">All {POSTS.length} guides</Link>
          </Button>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((p) => (
            <li key={p.slug} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold leading-snug">
                <Link href={`/blog/${p.slug}`} className="hover:text-primary">
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <p className="mt-3 text-xs text-muted-foreground">{p.readingTime} min read</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQs */}
      <section id="faq" className="scroll-mt-28 mx-auto max-w-[96rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="mt-8">
              {HOME_FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/faq">Read all FAQs</Link>
            </Button>
          </div>
          <AdSlot id="home-faq-sidebar" format="rectangle" className="h-fit" />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-border bg-ink py-16 text-ink-foreground lg:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Send a better invoice today</h2>
          <p className="mt-4 text-lg opacity-80">
            No account, no card, no watermark. Open the generator and your PDF is one click away.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/invoice-generator">
              Start invoicing free <ArrowRight className="ml-1 size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

/** Numbered dot that ties a part of the sample invoice to the "What to include" list. */
function Marker({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -left-8 top-0 z-10 grid size-6 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow ring-2 ring-white sm:-left-9"
    >
      {n}
    </span>
  );
}
