"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { InvoicePreview, PAGE_WIDTH } from "@/components/invoice/InvoicePreview";
import { TEMPLATES } from "@/data/templates";
import { createDefaultInvoice } from "@/lib/invoice";
import { cn } from "@/lib/utils";

type TemplateCardPreviewProps = {
  slug: string;
  className?: string;
  /**
   * How much of the A4 page to show, as height ÷ width. The frame keeps this
   * shape at every screen width, so cards look the same on phones and desktops.
   */
  ratio?: number;
};

/**
 * Compact live invoice mock used on template cards / homepage grids.
 * Scales the real InvoicePreview so users see the actual layout, not a placeholder.
 * The scaled page is absolutely positioned, so its 794px layout width never
 * stretches the card, and it only renders once the card is near the viewport.
 */
export function TemplateCardPreview({ slug, className, ratio = 0.72 }: TemplateCardPreviewProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);

  const data = useMemo(() => {
    const template = TEMPLATES.find((t) => t.slug === slug);
    return {
      ...createDefaultInvoice(),
      templateSlug: slug,
      accentColor: template?.accent ?? null,
      invoiceNumber: "2026-0041",
      from: {
        name: "Northwind Studio",
        email: "billing@example.com",
        address: "12 Market Street\nAustin, TX 78701",
        phone: "+1 555 0100",
        taxId: "TX-88421",
        taxIdSecondary: "",
      },
      to: {
        name: "Acme Retail Co.",
        email: "ap@acme.example",
        address: "480 Harbour Road\nSeattle, WA 98101",
        phone: "",
        taxId: "",
        taxIdSecondary: "",
      },
      items: [
        {
          id: "preview-1",
          description: "Brand identity package",
          quantity: 1,
          rate: 1200,
        },
        {
          id: "preview-2",
          description: "Website design (retainer)",
          quantity: 12,
          rate: 85,
        },
      ],
      taxRate: 8.25,
      notes: "Thank you for your business.",
      terms: "Net 14",
    };
  }, [slug]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const available = el.clientWidth;
      if (available > 0) setScale(Math.min(1, available / PAGE_WIDTH));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    // Render the (fairly heavy) invoice only when the card is close to the screen.
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
    } else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            io?.disconnect();
          }
        },
        { rootMargin: "400px 0px" },
      );
      io.observe(el);
    }
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "pointer-events-none relative w-full min-w-0 overflow-hidden rounded-lg border border-border bg-[#f8fafc]",
        className,
      )}
      style={{ aspectRatio: `1 / ${ratio}` }}
      aria-hidden="true"
    >
      {visible && scale > 0 ? (
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ transform: `scale(${scale})`, width: PAGE_WIDTH }}
        >
          <InvoicePreview data={data} id={`card-preview-${slug}`} />
        </div>
      ) : (
        <div className="absolute inset-0 animate-pulse bg-muted/60" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}
