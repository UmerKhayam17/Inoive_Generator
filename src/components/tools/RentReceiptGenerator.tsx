"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { lastDayOfMonth, monthRange, numberToWordsIndian } from "@/lib/calculators";
import { NumberField, selectClass } from "./calc-ui";

const STORAGE_KEY = "invoicecreator:rent-receipt:v1";

interface Form {
  tenant: string;
  landlord: string;
  landlordPan: string;
  address: string;
  rent: number;
  from: string;
  to: string;
  mode: string;
  currency: string;
  dateOn: "first" | "last";
  city: string;
}

const EMPTY: Form = {
  tenant: "",
  landlord: "",
  landlordPan: "",
  address: "",
  rent: 15000,
  from: "",
  to: "",
  mode: "Bank transfer",
  currency: "Rs.",
  dateOn: "first",
  city: "",
};

const MODES = ["Bank transfer", "UPI", "Cash", "Cheque", "Online wallet"];

const fmtDate = (y: number, m: number, d: number) =>
  new Date(y, m, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const amount = (n: number) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

export interface RentReceipt {
  no: number;
  date: string;
  periodFrom: string;
  periodTo: string;
  monthLabel: string;
}

function buildReceipts(f: Form): RentReceipt[] {
  return monthRange(f.from, f.to).map(({ year, month }, i) => {
    const last = lastDayOfMonth(year, month);
    return {
      no: i + 1,
      date: fmtDate(year, month, f.dateOn === "first" ? 1 : last),
      periodFrom: fmtDate(year, month, 1),
      periodTo: fmtDate(year, month, last),
      monthLabel: new Date(year, month, 1).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
      }),
    };
  });
}

function receiptText(f: Form, r: RentReceipt) {
  const words = `${f.currency.trim().startsWith("Rs") ? "Rupees " : ""}${numberToWordsIndian(f.rent)} Only`;
  return `Received with thanks from ${f.tenant || "[tenant name]"} the sum of ${f.currency} ${amount(f.rent)} (${words}) by ${f.mode.toLowerCase()} towards rent of the property at ${f.address.replace(/\s*\n\s*/g, ", ") || "[property address]"} for the period ${r.periodFrom} to ${r.periodTo}.`;
}

export function RentReceiptGenerator() {
  const [f, setF] = useState<Form>(EMPTY);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let next = EMPTY;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) next = { ...EMPTY, ...(JSON.parse(raw) as Partial<Form>) };
    } catch {
      /* ignore */
    }
    if (!next.from || !next.to) {
      // Default to the current Indian financial year (April–March), the period HRA claims use.
      const now = new Date();
      const fyStart = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
      next = { ...next, from: `${fyStart}-04`, to: `${fyStart + 1}-03` };
    }
    setF(next);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(f));
    } catch {
      /* ignore */
    }
  }, [f, ready]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setF((p) => ({ ...p, [key]: value }));
  const receipts = useMemo(() => buildReceipts(f), [f]);
  const yearlyRent = f.rent * receipts.length;
  const needsPan = f.rent * 12 > 100000;
  const cashStamp = f.mode === "Cash" && f.rent > 5000;
  const missing = [
    !f.tenant.trim() && "tenant name",
    !f.landlord.trim() && "landlord name",
    !f.address.trim() && "property address",
    !(f.rent > 0) && "monthly rent",
    !receipts.length && "a valid period",
  ].filter(Boolean) as string[];

  const download = async () => {
    if (missing.length) {
      toast.error(`Please add the ${missing.join(", ")}.`);
      return;
    }
    setBusy(true);
    try {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ unit: "pt", format: "a4" });
      const W = pdf.internal.pageSize.getWidth();
      const M = 36;
      const BOX = 248; // three receipts per A4 page
      receipts.forEach((r, i) => {
        const slot = i % 3;
        if (i > 0 && slot === 0) pdf.addPage();
        const top = M + slot * (BOX + 14);
        pdf.setDrawColor(120);
        pdf.setLineWidth(0.8);
        pdf.rect(M, top, W - 2 * M, BOX);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(15);
        pdf.text("RENT RECEIPT", W / 2, top + 28, { align: "center" });
        pdf.setFontSize(9.5);
        pdf.setFont("helvetica", "normal");
        pdf.text(`Receipt No. ${r.no}`, M + 14, top + 48);
        pdf.text(`Date: ${r.date}`, W - M - 14, top + 48, { align: "right" });
        pdf.text(`Month: ${r.monthLabel}`, W / 2, top + 48, { align: "center" });
        // Shrink the body for very long names/addresses so it never runs into the signature area.
        let size = 11;
        let lines: string[] = [];
        do {
          pdf.setFontSize(size);
          lines = pdf.splitTextToSize(receiptText(f, r), W - 2 * M - 28) as string[];
          size -= 0.5;
        } while (lines.length > 6 && size >= 8);
        pdf.text(lines, M + 14, top + 74, { lineHeightFactor: 1.45 });
        const y = top + BOX - 62;
        pdf.setFontSize(10);
        pdf.text(`Landlord: ${f.landlord}`, M + 14, y);
        if (f.landlordPan.trim()) pdf.text(`Landlord PAN: ${f.landlordPan.toUpperCase()}`, M + 14, y + 15);
        if (f.city.trim()) pdf.text(`Place: ${f.city}`, M + 14, y + 30);
        const sx = W - M - 170;
        if (cashStamp) {
          pdf.setLineDashPattern([3, 2], 0);
          pdf.rect(sx - 70, y - 30, 56, 56);
          pdf.setFontSize(7);
          pdf.text(["Revenue", "stamp"], sx - 42, y - 2, { align: "center" });
          pdf.setLineDashPattern([], 0);
        }
        pdf.setDrawColor(80);
        pdf.line(sx, y + 24, W - M - 14, y + 24);
        pdf.setFontSize(9);
        pdf.text("Signature of landlord", W - M - 14, y + 38, { align: "right" });
      });
      const name = (f.tenant || "rent").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
      pdf.save(`rent-receipts-${name}-${f.from}-to-${f.to}.pdf`);
      toast.success(`${receipts.length} rent receipts downloaded`, {
        description: "Print, sign each one, and give them to your tenant or employer.",
      });
    } catch (error) {
      toast.error("Could not create the PDF", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <form
        className="grid h-fit gap-5 rounded-xl border border-border bg-card p-6 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void download();
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="tenant">Tenant name</Label>
          <Input id="tenant" value={f.tenant} maxLength={100} onChange={(e) => set("tenant", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="landlord">Landlord name</Label>
          <Input id="landlord" value={f.landlord} maxLength={100} onChange={(e) => set("landlord", e.target.value)} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address">Rented property address</Label>
          <Textarea
            id="address"
            rows={2}
            maxLength={300}
            value={f.address}
            onChange={(e) => set("address", e.target.value)}
          />
        </div>
        <NumberField id="rent" label="Monthly rent" value={f.rent} onChange={(n) => set("rent", n)} step="100" />
        <div className="space-y-2">
          <Label htmlFor="currency">Currency shown</Label>
          <Input
            id="currency"
            value={f.currency}
            maxLength={6}
            onChange={(e) => set("currency", e.target.value)}
          />
          <p className="text-xs text-muted-foreground">“Rs.” prints the amount in words in rupees.</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="from">From month</Label>
          <Input id="from" type="month" value={f.from} onChange={(e) => set("from", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="to">To month</Label>
          <Input id="to" type="month" value={f.to} onChange={(e) => set("to", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="mode">Payment mode</Label>
          <select id="mode" className={selectClass} value={f.mode} onChange={(e) => set("mode", e.target.value)}>
            {MODES.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="date-on">Receipt dated</Label>
          <select
            id="date-on"
            className={selectClass}
            value={f.dateOn}
            onChange={(e) => set("dateOn", e.target.value as Form["dateOn"])}
          >
            <option value="first">1st of each month</option>
            <option value="last">Last day of each month</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="pan">Landlord PAN {needsPan ? "(needed)" : "(optional)"}</Label>
          <Input
            id="pan"
            value={f.landlordPan}
            maxLength={10}
            placeholder="ABCDE1234F"
            className="uppercase"
            onChange={(e) => set("landlordPan", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">Place (optional)</Label>
          <Input id="city" value={f.city} maxLength={60} onChange={(e) => set("city", e.target.value)} />
        </div>

        <div className="space-y-2 text-sm sm:col-span-2">
          {needsPan && !f.landlordPan.trim() ? (
            <p className="rounded-md bg-amber-500/10 p-3 text-amber-800 dark:text-amber-200">
              Rent is over {f.currency} 1,00,000 a year, so employers in India usually ask for the
              landlord&apos;s PAN to accept an HRA claim.
            </p>
          ) : null}
          {cashStamp ? (
            <p className="rounded-md bg-muted p-3 text-muted-foreground">
              Cash rent over {f.currency} 5,000: a box for a revenue stamp is added. The landlord
              signs across the stamp.
            </p>
          ) : null}
        </div>

        <Button type="submit" className="sm:col-span-2" disabled={busy || !ready}>
          {busy ? (
            <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="mr-2 size-4" aria-hidden="true" />
          )}
          Download {receipts.length || ""} rent receipt{receipts.length === 1 ? "" : "s"} (PDF)
        </Button>
      </form>

      <section aria-labelledby="rent-preview" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="rent-preview" className="text-lg font-bold">
            Preview
          </h2>
          <p className="text-sm text-muted-foreground">
            {receipts.length} month{receipts.length === 1 ? "" : "s"} · total {f.currency}{" "}
            {amount(yearlyRent)}
          </p>
        </div>
        {receipts.slice(0, 2).map((r) => (
          <article key={r.no} className="rounded-xl border border-border bg-white p-6 text-sm text-neutral-900 shadow-sm">
            <p className="text-center text-base font-extrabold tracking-wide">RENT RECEIPT</p>
            <div className="mt-3 flex justify-between gap-2 text-xs text-neutral-600">
              <span>Receipt No. {r.no}</span>
              <span>Month: {r.monthLabel}</span>
              <span>Date: {r.date}</span>
            </div>
            <p className="mt-4 leading-relaxed">{receiptText(f, r)}</p>
            <div className="mt-6 flex items-end justify-between gap-4 text-xs">
              <div>
                <p>Landlord: {f.landlord || "[landlord name]"}</p>
                {f.landlordPan ? <p>Landlord PAN: {f.landlordPan.toUpperCase()}</p> : null}
                {f.city ? <p>Place: {f.city}</p> : null}
              </div>
              <div className="flex items-end gap-3">
                {cashStamp ? (
                  <span className="grid size-12 place-items-center border border-dashed border-neutral-400 text-center text-[9px] leading-tight text-neutral-500">
                    Revenue stamp
                  </span>
                ) : null}
                <span className="w-36 border-t border-neutral-500 pt-1 text-right">Signature of landlord</span>
              </div>
            </div>
          </article>
        ))}
        {receipts.length > 2 ? (
          <p className="text-center text-sm text-muted-foreground">
            …and {receipts.length - 2} more in the PDF, three to a page.
          </p>
        ) : null}
        {!receipts.length && ready ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            Choose a “to” month on or after the “from” month (up to 36 months).
          </p>
        ) : null}
      </section>
    </div>
  );
}
