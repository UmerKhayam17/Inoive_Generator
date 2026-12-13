import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { InvoicePreview } from "@/components/invoice/InvoicePreview";
import { ResponsiveInvoiceFrame } from "@/components/invoice/ResponsiveInvoiceFrame";
import { TEMPLATES, templateLabel } from "@/data/templates";
import { getTemplateGuide } from "@/data/templateGuides";
import { getTemplateExtra } from "@/data/templateExtras";
import { EDITORIAL } from "@/data/editorial";
import { SITE } from "@/data/site";
import { createDefaultInvoice } from "@/lib/invoice";
import { absoluteUrl, digitalOffer, schemaImages, canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = TEMPLATES.find((t) => t.slug === slug);
  const title = template
    ? brandTitle(`${template.name} Invoice Template: ${template.industry}`)
    : brandTitle(`Invoice Template`);
  const description = template
    ? `Create a professional ${template.industry.toLowerCase()} invoice with our free ${template.name} Invoice Template. Customize your invoice and download it as a PDF.`
    : "Free invoice template with live preview and instant PDF download.";
  const imageUrl = absoluteUrl(`/invoice-templates/${slug}/opengraph-image`);
  const url = canonicalFor(`/invoice-templates/${slug}`);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...pageSocial({
      title,
      description,
      url,
      imageUrl,
      imageAlt: template ? `${template.name} Invoice Template` : "Invoice template",
    }),
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = TEMPLATES.find((t) => t.slug === slug);
  if (!template) notFound();

  const sample = { ...createDefaultInvoice(), templateSlug: template.slug };
  const others = TEMPLATES.filter((t) => t.slug !== template.slug).slice(0, 5);
  const description = template.description.slice(0, 155);
  const pageUrl = absoluteUrl(`/invoice-templates/${slug}`);
  const imageUrl = absoluteUrl(`/invoice-templates/${slug}/opengraph-image`);
  const guide = getTemplateGuide(template.slug);
  const extra = getTemplateExtra(template.slug);

  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${template.name} Invoice Template`,
    description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    url: pageUrl,
    image: schemaImages(imageUrl),
    brand: { "@type": "Brand", name: SITE.name },
    offers: digitalOffer({ url: pageUrl }),
    isAccessibleForFree: true,
    featureList: [
      `${template.industry} invoice layout`,
      "Live preview",
      "Instant PDF download",
      "No signup",
    ],
  };

  const breadcrumbLd = breadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Invoice templates", item: "/invoice-templates" },
    { name: templateLabel(template), item: `/invoice-templates/${slug}` },
  ]);

  return (
    <div className="mx-auto max-w-[96rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Invoice templates", href: "/invoice-templates" },
          { label: templateLabel(template) },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {template.industry}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {template.name} Invoice Template
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{template.tagline}</p>

          <div className="mt-8 overflow-x-auto">
            <ResponsiveInvoiceFrame maxScale={0.85}>
              <div style={{ boxShadow: "0 18px 40px -18px rgba(17,24,39,0.28)" }}>
                <InvoicePreview data={sample} id={`preview-${template.slug}`} />
              </div>
            </ResponsiveInvoiceFrame>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={`/invoice-generator?template=${template.slug}`}>
                Use this template <ArrowRight className="ml-1 size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/invoice-templates">Compare all templates</Link>
            </Button>
          </div>

          <div className="prose-invoice mt-10 max-w-none text-muted-foreground">
            <h2 className="text-2xl font-bold text-foreground">About this template</h2>
            <p>{template.description}</p>
            <p>
              Style: <strong className="text-foreground">{template.name}</strong>. Best fit for{" "}
              <strong className="text-foreground">{template.industry}</strong> work when you need a
              print-ready PDF that matches the live preview above.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Content reviewed {EDITORIAL.lastReviewed}
            </p>
            <h2 className="text-2xl font-bold text-foreground">Who it suits</h2>
            <ul className="mt-3 space-y-2">
              {template.bestFor.map((b: string) => (
                <li key={b} className="flex items-center gap-2">
                  <Check className="size-4 text-primary" aria-hidden="true" /> {b}
                </li>
              ))}
            </ul>
            {extra ? (
              <>
                <h2 className="mt-8 text-2xl font-bold text-foreground">
                  Real billing scenario
                </h2>
                <p>{extra.scenario}</p>
                <h2 className="mt-8 text-2xl font-bold text-foreground">
                  Example line items
                </h2>
                <ul className="mt-3 space-y-2">
                  {extra.lineItemExamples.map((line) => (
                    <li key={line} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" aria-hidden="true" /> {line}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-8 text-2xl font-bold text-foreground">
                  Fields worth including
                </h2>
                <ul className="mt-3 space-y-2">
                  {extra.fieldsToInclude.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="size-4 text-primary" aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
                <h2 className="mt-8 text-2xl font-bold text-foreground">
                  Common mistakes with this layout
                </h2>
                <ul className="mt-3 space-y-2">
                  {extra.commonMistakes.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{" "}
                      {m}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {guide ? (
              <div
                className="mt-8"
                // Guide copy is authored in-repo (src/data/templateGuides.ts), never user input.
                dangerouslySetInnerHTML={{ __html: guide }}
              />
            ) : null}
            <h2 className="mt-8 text-2xl font-bold text-foreground">How to use it</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>
                Open{" "}
                <Link
                  href={`/invoice-generator?template=${template.slug}`}
                  className="font-medium text-foreground underline"
                >
                  this template in the generator
                </Link>
                .
              </li>
              <li>Fill bill-from, bill-to, line items, tax and payment notes.</li>
              <li>Confirm the live preview, then download the matching PDF.</li>
            </ol>
            <p className="mt-4">
              Invoice data stays in your browser on {SITE.host}. No account is required to create or
              download. Need a number sequence first? Use the{" "}
              <Link
                href="/tools/invoice-number-generator"
                className="font-medium text-foreground underline"
              >
                invoice number generator
              </Link>
              .
            </p>
          </div>

        </div>

        <aside className="grid h-fit gap-6">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Other templates
            </h2>
            <ul className="mt-4 grid gap-2">
              {others.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/invoice-templates/${t.slug}`}
                    className="flex items-center gap-3 rounded-lg border border-border p-3 text-sm font-medium hover:bg-accent/10"
                  >
                    <span
                      className="size-6 rounded"
                      style={{ background: t.accent }}
                      aria-hidden="true"
                    />
                    {t.name}
                    <span className="ml-auto text-xs font-normal text-muted-foreground">
                      {t.industry}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
