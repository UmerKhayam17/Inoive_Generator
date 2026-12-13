"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TemplateCardPreview } from "@/components/invoice/TemplateCardPreview";
import {
  TEMPLATES,
  getIndustries,
  type InvoiceTemplate,
} from "@/data/templates";
import { cn } from "@/lib/utils";

const industries = getIndustries();

function TemplateCard({ t }: { t: InvoiceTemplate }) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-3 transition-shadow hover:shadow-elegant sm:p-4">
      <Link href={`/invoice-templates/${t.slug}`} className="block">
        <TemplateCardPreview slug={t.slug} />
      </Link>
      <h3 className="mt-4 text-lg font-bold leading-snug">
        <Link href={`/invoice-templates/${t.slug}`} className="hover:text-primary">
          {t.name}
        </Link>
      </h3>
      <p className="mt-1 text-sm font-medium text-primary">{t.industry} invoice template</p>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{t.tagline}</p>
      <p className="mt-3 line-clamp-2 text-xs uppercase tracking-wide text-muted-foreground">
        Best for {t.bestFor.join(", ")}
      </p>
      {/* mt-auto keeps the buttons aligned along the bottom of every card in a row */}
      <div className="mt-auto flex gap-2 pt-5">
        <Button asChild variant="outline" className="min-h-10 flex-1">
          <Link href={`/invoice-templates/${t.slug}`}>Preview</Link>
        </Button>
        <Button asChild className="min-h-10 flex-1">
          <Link href={`/invoice-generator?template=${t.slug}`}>Use template</Link>
        </Button>
      </div>
    </article>
  );
}

export function TemplatesIndustryBrowser() {
  const [selected, setSelected] = useState<string>("all");

  const filtered = useMemo(
    () =>
      selected === "all"
        ? TEMPLATES
        : TEMPLATES.filter((t) => t.industry === selected),
    [selected],
  );

  const heading =
    selected === "all"
      ? "All professional templates"
      : `${selected} invoice templates`;

  const sub =
    selected === "all"
      ? `${filtered.length} professional templates across every industry`
      : `${filtered.length} professional template${filtered.length === 1 ? "" : "s"} for ${selected.toLowerCase()} businesses`;

  return (
    <div className="mt-2 sm:mt-6">
      <nav aria-label="Browse by industry">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Browse by industry
        </h2>
        <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <li className="shrink-0">
            <button
              type="button"
              aria-pressed={selected === "all"}
              onClick={() => setSelected("all")}
              className={cn(
                "inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors",
                selected === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary hover:text-primary",
              )}
            >
              All
            </button>
          </li>
          {industries.map((industry) => {
            const active = selected === industry;
            return (
              <li key={industry} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected(industry)}
                  className={cn(
                    "inline-flex min-h-10 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary hover:text-primary",
                  )}
                >
                  {industry}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <section className="mt-10">
        <div>
          <h2 className="text-2xl font-extrabold">{heading}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((t) => (
            <TemplateCard key={t.slug} t={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
