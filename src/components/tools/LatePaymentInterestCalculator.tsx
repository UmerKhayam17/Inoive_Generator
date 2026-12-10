"use client";

import { useEffect, useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CURRENCIES, formatMoney } from "@/lib/invoice";

type Mode = "uk" | "contract";
type Period = "year" | "month";

const DAY_MS = 86_400_000;

/** Local YYYY-MM-DD (toISOString would use UTC). */
function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Whole days between two YYYY-MM-DD dates, ignoring time zones and DST. */
function daysBetween(from: string, to: string) {
  const [fy, fm, fd] = from.split("-").map(Number);
  const [ty, tm, td] = to.split("-").map(Number);
  if (!fy || !fm || !fd || !ty || !tm || !td) return NaN;
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / DAY_MS);
}

/**
 * UK Late Payment of Commercial Debts (Interest) Act 1998: the reference rate is
 * the Bank of England base rate on 31 December (debts overdue Jan–Jun) or 30 June
 * (debts overdue Jul–Dec), fixed for the whole debt.
 */
function ukReferenceDate(dueDate: string) {
  const [y, m, d] = dueDate.split("-").map(Number);
  if (!y || !m || !d) return null;
  const overdue = new Date(Date.UTC(y, m - 1, d) + DAY_MS); // the day after the due date
  const year = overdue.getUTCFullYear();
  return overdue.getUTCMonth() < 6 ? `31 December ${year - 1}` : `30 June ${year}`;
}

/** Fixed compensation per invoice under the 1998 Act. */
function ukCompensation(debt: number) {
  if (debt <= 0) return 0;
  if (debt < 1000) return 40;
  if (debt < 10000) return 70;
  return 100;
}

export function LatePaymentInterestCalculator() {
  const [mode, setMode] = useState<Mode>("uk");
  const [amount, setAmount] = useState(2400);
  const [currency, setCurrency] = useState("USD");
  // Dates are filled in after mount: the server's clock/time zone may differ from the visitor's.
  const [dueDate, setDueDate] = useState("");
  const [paidDate, setPaidDate] = useState("");
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() - 45);
    setDueDate(isoDate(d));
    setPaidDate(isoDate(new Date()));
  }, []);
  const [baseRate, setBaseRate] = useState("");
  const [contractRate, setContractRate] = useState(1.5);
  const [period, setPeriod] = useState<Period>("month");

  const result = useMemo(() => {
    const debt = Math.max(0, amount);
    const days = daysBetween(dueDate, paidDate);
    const late = Number.isFinite(days) && days > 0 ? days : 0;
    const base = Number(baseRate);
    const hasBase = baseRate.trim() !== "" && Number.isFinite(base) && base >= 0;
    const annualRate =
      mode === "uk"
        ? hasBase
          ? 8 + base
          : null
        : Math.max(0, contractRate) * (period === "month" ? 12 : 1);
    const daily = annualRate === null ? 0 : (debt * annualRate) / 100 / 365;
    const interest = daily * late;
    const compensation = mode === "uk" && late > 0 ? ukCompensation(debt) : 0;
    return {
      debt,
      late,
      invalidDates: !Number.isFinite(days),
      annualRate,
      daily,
      interest,
      compensation,
      total: interest + compensation,
      referenceDate: mode === "uk" ? ukReferenceDate(dueDate) : null,
    };
  }, [amount, dueDate, paidDate, baseRate, mode, contractRate, period]);

  const cur = mode === "uk" ? "GBP" : currency;
  const money = (n: number) => formatMoney(n, cur);

  const wording =
    result.late > 0 && result.annualRate !== null
      ? mode === "uk"
        ? `This invoice is ${result.late} days overdue. Under the Late Payment of Commercial Debts (Interest) Act 1998 we are claiming statutory interest of ${money(result.interest)} (${result.annualRate.toFixed(2)}% a year: 8% plus the Bank of England reference rate of ${Number(baseRate).toFixed(2)}%), accruing at ${money(result.daily)} per day, plus fixed compensation of ${money(result.compensation)}. Total now due in addition to the invoice amount: ${money(result.total)}.`
        : `This invoice is ${result.late} days overdue. Under our agreed payment terms, late payment interest of ${contractRate}% per ${period} applies, which comes to ${money(result.interest)} so far (${money(result.daily)} per day).`
      : "";

  const copyWording = async () => {
    try {
      await navigator.clipboard.writeText(wording);
      toast.success("Wording copied", { description: "Paste it into your reminder email." });
    } catch {
      toast.error("Could not copy", { description: "Select the text and copy it manually." });
    }
  };

  const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="space-y-4 rounded-xl border border-border bg-card p-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="space-y-2">
          <Label htmlFor="mode">Interest rule</Label>
          <select
            id="mode"
            className={selectClass}
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
          >
            <option value="uk">UK statutory interest (business to business)</option>
            <option value="contract">Rate agreed in my contract or invoice terms</option>
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount overdue{mode === "uk" ? " (£, incl. VAT)" : ""}</Label>
            <Input
              id="amount"
              type="number"
              min={0}
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
            />
          </div>
          {mode === "contract" ? (
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <select
                id="currency"
                className={selectClass}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}: {c.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="due-date">Invoice due date</Label>
            <Input
              id="due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="paid-date">Paid on (or today if still unpaid)</Label>
            <Input
              id="paid-date"
              type="date"
              value={paidDate}
              onChange={(e) => setPaidDate(e.target.value)}
            />
          </div>
        </div>

        {mode === "uk" ? (
          <div className="space-y-2">
            <Label htmlFor="base-rate">Bank of England base rate on the reference date (%)</Label>
            <Input
              id="base-rate"
              type="number"
              min={0}
              step="0.01"
              inputMode="decimal"
              placeholder="Look this up, e.g. on the Bank of England website"
              value={baseRate}
              onChange={(e) => setBaseRate(e.target.value)}
            />
            {result.referenceDate ? (
              <p className="text-xs text-muted-foreground">
                For this due date, use the base rate in force on{" "}
                <strong className="text-foreground">{result.referenceDate}</strong>. It stays fixed
                for the whole debt, even if the base rate changes later.
              </p>
            ) : null}
          </div>
        ) : (
          <div className="space-y-2">
            <Label htmlFor="contract-rate">Agreed late payment interest rate (%)</Label>
            <div className="flex gap-2">
              <Input
                id="contract-rate"
                type="number"
                min={0}
                step="0.01"
                value={contractRate}
                onChange={(e) => setContractRate(Number(e.target.value) || 0)}
              />
              <select
                aria-label="Rate period"
                className="h-10 rounded-md border border-input bg-background px-2 text-sm"
                value={period}
                onChange={(e) => setPeriod(e.target.value as Period)}
              >
                <option value="month">per month</option>
                <option value="year">per year</option>
              </select>
            </div>
            <p className="text-xs text-muted-foreground">
              Calculated as simple interest per day. Many places cap late payment interest, so
              check the rate is allowed where your client is.
            </p>
          </div>
        )}

        <p className="text-xs leading-relaxed text-muted-foreground">
          An estimate to help you prepare a reminder, not legal advice. Check the rules that apply
          to your contract and your client&apos;s location before you claim.
        </p>
      </form>

      <div className="rounded-xl border border-border bg-muted/30 p-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Result
        </h2>
        {result.invalidDates ? (
          <p className="mt-4 text-sm text-muted-foreground">Enter both dates to calculate.</p>
        ) : result.late === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            Not overdue: the payment date is on or before the due date, so no interest applies.
          </p>
        ) : result.annualRate === null ? (
          <p className="mt-4 text-sm text-muted-foreground">
            {result.late} days late. Enter the Bank of England base rate to calculate the interest.
          </p>
        ) : (
          <>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Days late</dt>
                <dd className="font-semibold tabular-nums">{result.late}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Annual interest rate</dt>
                <dd className="font-semibold tabular-nums">{result.annualRate.toFixed(2)}%</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Interest per day</dt>
                <dd className="font-semibold tabular-nums">{money(result.daily)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Interest to date</dt>
                <dd className="font-semibold tabular-nums">{money(result.interest)}</dd>
              </div>
              {mode === "uk" ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Fixed compensation</dt>
                  <dd className="font-semibold tabular-nums">{money(result.compensation)}</dd>
                </div>
              ) : null}
              <div className="flex justify-between gap-4 border-t border-border pt-3 text-base">
                <dt className="font-bold">You can claim</dt>
                <dd className="font-bold tabular-nums">{money(result.total)}</dd>
              </div>
              <div className="flex justify-between gap-4 text-muted-foreground">
                <dt>Plus the invoice itself</dt>
                <dd className="tabular-nums">{money(result.debt)}</dd>
              </div>
            </dl>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Wording for your reminder
              </p>
              <p className="mt-2 rounded-md border border-border bg-background p-3 text-sm">
                {wording}
              </p>
              <Button size="sm" variant="outline" className="mt-3" onClick={copyWording}>
                <Copy className="mr-1 size-3.5" aria-hidden="true" /> Copy wording
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
