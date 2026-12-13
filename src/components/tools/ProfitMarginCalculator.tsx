"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  fromCostAndPrice,
  marginToMarkup,
  priceFromMargin,
  priceFromMarkup,
} from "@/lib/calculators";
import { Formula, money, NumberField, pct, ResultCard, ResultRow, Tabs } from "./calc-ui";

type Mode = "price" | "margin" | "markup";

const MODES: { id: Mode; label: string }[] = [
  { id: "price", label: "Cost + price" },
  { id: "margin", label: "Price from margin" },
  { id: "markup", label: "Price from markup" },
];

const TABLE = [10, 15, 20, 25, 30, 33.33, 40, 50, 60, 75];

export function ProfitMarginCalculator() {
  const [mode, setMode] = useState<Mode>("price");
  const [cost, setCost] = useState(60);
  const [price, setPrice] = useState(100);
  const [margin, setMargin] = useState(40);
  const [markup, setMarkup] = useState(50);
  const [qty, setQty] = useState(1);

  const r = useMemo(() => {
    if (mode === "margin") return priceFromMargin(cost, margin);
    if (mode === "markup") return priceFromMarkup(cost, markup);
    return fromCostAndPrice(cost, price);
  }, [mode, cost, price, margin, markup]);

  const loss = r.profit < 0;

  return (
    <div className="space-y-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form
          className="space-y-5 rounded-xl border border-border bg-card p-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <Tabs label="What do you know?" value={mode} options={MODES} onChange={setMode} />
          <NumberField
            id="cost"
            label="Cost per unit"
            value={cost}
            onChange={setCost}
            hint="What one unit costs you: purchase price, materials, or labour for a service."
          />
          {mode === "price" ? (
            <NumberField id="price" label="Selling price per unit" value={price} onChange={setPrice} />
          ) : null}
          {mode === "margin" ? (
            <NumberField
              id="margin"
              label="Target profit margin"
              value={margin}
              onChange={setMargin}
              max={99.99}
              suffix="%"
              hint="Profit as a share of the selling price. Must be under 100%."
            />
          ) : null}
          {mode === "markup" ? (
            <NumberField
              id="markup"
              label="Markup"
              value={markup}
              onChange={setMarkup}
              suffix="%"
              hint="Profit as a share of cost. Can be over 100%."
            />
          ) : null}
          <NumberField
            id="qty"
            label="Units sold (optional)"
            value={qty}
            onChange={setQty}
            step="1"
            hint="Multiply out to see total revenue and profit for an order."
          />
        </form>

        <ResultCard>
          <ResultRow label="Selling price" value={money(r.price)} strong />
          <ResultRow
            label={loss ? "Loss per unit" : "Profit per unit"}
            value={<span className={loss ? "text-destructive" : undefined}>{money(r.profit)}</span>}
          />
          <ResultRow label="Profit margin" value={pct(r.margin)} />
          <ResultRow label="Markup" value={pct(r.markup)} />
          {qty > 1 ? (
            <>
              <ResultRow label={`Revenue for ${qty} units`} value={money(r.price * qty)} />
              <ResultRow label={`Profit for ${qty} units`} value={money(r.profit * qty)} />
            </>
          ) : null}
          {mode === "margin" && margin >= 100 ? (
            <p className="text-sm text-destructive">
              A margin of 100% or more is impossible: the price would have to be infinite.
            </p>
          ) : null}
          <Formula>
            Margin = (price − cost) ÷ price × 100
            <br />
            Markup = (price − cost) ÷ cost × 100
            {mode === "margin" ? (
              <>
                <br />
                Price = cost ÷ (1 − margin) = {money(cost)} ÷ {money(1 - margin / 100, 4)}
              </>
            ) : null}
            {mode === "markup" ? (
              <>
                <br />
                Price = cost × (1 + markup) = {money(cost)} × {money(1 + markup / 100, 4)}
              </>
            ) : null}
          </Formula>
          <p className="text-sm text-muted-foreground">
            Ready to price a job?{" "}
            <Link href="/tools/quotation-generator" className="font-medium text-primary hover:underline">
              Send a quote
            </Link>{" "}
            or{" "}
            <Link href="/invoice-generator" className="font-medium text-primary hover:underline">
              create an invoice
            </Link>
            .
          </p>
        </ResultCard>
      </div>

      <section aria-labelledby="margin-table" className="rounded-xl border border-border bg-card p-6">
        <h2 id="margin-table" className="text-lg font-bold">
          Margin to markup conversion table
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Price shown for a cost of {money(cost)}.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-4 font-medium">Margin</th>
                <th className="py-2 pr-4 font-medium">Equivalent markup</th>
                <th className="py-2 pr-4 font-medium">Selling price</th>
                <th className="py-2 font-medium">Profit</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map((m) => {
                const row = priceFromMargin(cost, m);
                return (
                  <tr key={m} className="border-b border-border/60 last:border-0">
                    <td className="py-2 pr-4 font-semibold">{pct(m)}</td>
                    <td className="py-2 pr-4 tabular-nums">{pct(marginToMarkup(m))}</td>
                    <td className="py-2 pr-4 tabular-nums">{money(row.price)}</td>
                    <td className="py-2 tabular-nums">{money(row.profit)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
