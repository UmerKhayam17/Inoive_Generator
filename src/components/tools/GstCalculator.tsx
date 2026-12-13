"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { gstSplit } from "@/lib/calculators";
import { Formula, money, NumberField, pct, ResultCard, ResultRow, selectClass, Tabs } from "./calc-ui";

type Region = "india" | "australia" | "new-zealand" | "singapore" | "canada" | "other";

const REGIONS: { id: Region; label: string; rates: number[]; defaultRate: number }[] = [
  { id: "india", label: "India", rates: [5, 18, 40, 3], defaultRate: 18 },
  { id: "australia", label: "Australia", rates: [10], defaultRate: 10 },
  { id: "new-zealand", label: "New Zealand", rates: [15], defaultRate: 15 },
  { id: "singapore", label: "Singapore", rates: [9], defaultRate: 9 },
  { id: "canada", label: "Canada (GST only)", rates: [5], defaultRate: 5 },
  { id: "other", label: "Other country / custom", rates: [], defaultRate: 10 },
];

export function GstCalculator() {
  const [region, setRegion] = useState<Region>("india");
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [supply, setSupply] = useState<"intra" | "inter">("intra");

  const info = REGIONS.find((r) => r.id === region)!;
  const r = useMemo(() => gstSplit(amount, rate, mode === "remove"), [amount, rate, mode]);
  const india = region === "india";

  const changeRegion = (id: Region) => {
    setRegion(id);
    setRate(REGIONS.find((x) => x.id === id)!.defaultRate);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="space-y-5 rounded-xl border border-border bg-card p-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <Tabs
          label="Add or remove GST"
          value={mode}
          onChange={setMode}
          options={[
            { id: "add", label: "Add GST (exclusive)" },
            { id: "remove", label: "Remove GST (inclusive)" },
          ]}
        />
        <div className="space-y-2">
          <Label htmlFor="region">Country</Label>
          <select
            id="region"
            className={selectClass}
            value={region}
            onChange={(e) => changeRegion(e.target.value as Region)}
          >
            {REGIONS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <NumberField
          id="amount"
          label={mode === "add" ? "Amount before GST" : "Amount including GST"}
          value={amount}
          onChange={setAmount}
        />
        <div className="space-y-2">
          <NumberField id="rate" label="GST rate" value={rate} onChange={setRate} suffix="%" />
          {info.rates.length ? (
            <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="GST rate shortcuts">
              {info.rates.map((x) => (
                <Button
                  key={x}
                  type="button"
                  size="sm"
                  variant={rate === x ? "default" : "outline"}
                  onClick={() => setRate(x)}
                >
                  {x}%{india && x === 3 ? " (gold)" : ""}
                  {india && x === 40 ? " (special)" : ""}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
        {india ? (
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Type of supply</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {(
                [
                  ["intra", "Within the same state", "CGST + SGST"],
                  ["inter", "To another state", "IGST"],
                ] as const
              ).map(([id, label, sub]) => (
                <label
                  key={id}
                  className={cn(
                    "flex cursor-pointer items-start gap-2 rounded-md border p-3 text-sm",
                    supply === id ? "border-primary bg-primary/5" : "border-border",
                  )}
                >
                  <input
                    type="radio"
                    name="supply"
                    value={id}
                    checked={supply === id}
                    onChange={() => setSupply(id)}
                    className="mt-0.5"
                  />
                  <span>
                    <span className="block font-medium">{label}</span>
                    <span className="text-muted-foreground">{sub}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
      </form>

      <ResultCard title="GST breakdown">
        <ResultRow label="Amount before GST" value={money(r.net)} />
        {india && supply === "intra" ? (
          <>
            <ResultRow label={`CGST (${pct(rate / 2)})`} value={money(r.half)} />
            <ResultRow label={`SGST / UTGST (${pct(rate / 2)})`} value={money(r.half)} />
          </>
        ) : (
          <ResultRow label={`${india ? "IGST" : "GST"} (${pct(rate)})`} value={money(r.tax)} />
        )}
        <ResultRow label="Total GST" value={money(r.tax)} />
        <ResultRow label="Total including GST" value={money(r.gross)} strong />
        <Formula>
          {mode === "add" ? (
            <>
              GST = amount × {pct(rate)} = {money(amount)} × {rate / 100}
            </>
          ) : (
            <>
              Net = amount ÷ (1 + {rate / 100}) = {money(amount)} ÷ {money(1 + rate / 100, 4)}
              <br />
              GST = amount − net
            </>
          )}
          {india && supply === "intra" ? (
            <>
              <br />
              CGST = SGST = GST ÷ 2
            </>
          ) : null}
        </Formula>
        <p className="text-sm text-muted-foreground">
          Put it on a{" "}
          <Link href="/invoice-generator" className="font-medium text-primary hover:underline">
            GST invoice
          </Link>{" "}
          with your GSTIN, or{" "}
          <Link href="/tools/sales-tax-calculator" className="font-medium text-primary hover:underline">
            calculate VAT or sales tax
          </Link>{" "}
          instead.
        </p>
      </ResultCard>
    </div>
  );
}
