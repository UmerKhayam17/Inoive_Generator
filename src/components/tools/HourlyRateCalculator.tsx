"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { convertPay, freelanceRate, type PayPeriod } from "@/lib/calculators";
import { Formula, money, NumberField, ResultCard, ResultRow, selectClass, Tabs } from "./calc-ui";

type Mode = "freelance" | "salary";

const PERIODS: { id: PayPeriod; label: string; per: string }[] = [
  { id: "hour", label: "Hourly", per: "per hour" },
  { id: "day", label: "Daily", per: "per day" },
  { id: "week", label: "Weekly", per: "per week" },
  { id: "month", label: "Monthly", per: "per month" },
  { id: "year", label: "Yearly", per: "per year" },
];

export function HourlyRateCalculator() {
  const [mode, setMode] = useState<Mode>("freelance");

  // Freelance rate
  const [income, setIncome] = useState(50000);
  const [expenses, setExpenses] = useState(6000);
  const [tax, setTax] = useState(25);
  const [weeksOff, setWeeksOff] = useState(7);
  const [billable, setBillable] = useState(25);
  const [buffer, setBuffer] = useState(10);
  const f = useMemo(
    () =>
      freelanceRate({
        targetIncome: income,
        expenses,
        taxRate: tax,
        weeksOff,
        billableHoursPerWeek: billable,
        buffer,
      }),
    [income, expenses, tax, weeksOff, billable, buffer],
  );

  // Salary converter
  const [amount, setAmount] = useState(52000);
  const [period, setPeriod] = useState<PayPeriod>("year");
  const [hoursWeek, setHoursWeek] = useState(40);
  const [daysWeek, setDaysWeek] = useState(5);
  const [weeksYear, setWeeksYear] = useState(52);
  const pay = useMemo(
    () => convertPay(amount, period, hoursWeek, daysWeek, weeksYear),
    [amount, period, hoursWeek, daysWeek, weeksYear],
  );

  return (
    <div className="space-y-6">
      <div className="max-w-xl">
        <Tabs
          label="Calculator"
          value={mode}
          onChange={setMode}
          options={[
            { id: "freelance", label: "Freelance hourly rate" },
            { id: "salary", label: "Salary to hourly" },
          ]}
        />
      </div>

      {mode === "freelance" ? (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            className="grid gap-5 rounded-xl border border-border bg-card p-6 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <NumberField
              id="income"
              label="Take-home income you want per year"
              value={income}
              onChange={setIncome}
              step="100"
              hint="After tax and business costs, i.e. what you'd earn as a salary."
            />
            <NumberField
              id="expenses"
              label="Business expenses per year"
              value={expenses}
              onChange={setExpenses}
              step="100"
              hint="Software, laptop, internet, insurance, accountant, coworking."
            />
            <NumberField
              id="tax"
              label="Estimated tax rate"
              value={tax}
              onChange={setTax}
              max={95}
              suffix="%"
              hint="Income tax plus social contributions on your profit. An estimate is fine."
            />
            <NumberField
              id="buffer"
              label="Safety buffer"
              value={buffer}
              onChange={setBuffer}
              suffix="%"
              hint="For quiet months, late payers and savings."
            />
            <NumberField
              id="weeks-off"
              label="Weeks off per year"
              value={weeksOff}
              onChange={setWeeksOff}
              step="1"
              max={51}
              hint="Holidays, public holidays and sick days. Most freelancers use 6–8."
            />
            <NumberField
              id="billable"
              label="Billable hours per week"
              value={billable}
              onChange={setBillable}
              step="1"
              max={80}
              hint="Not hours worked: admin, sales and invoicing aren't billable. 20–30 is typical."
            />
          </form>

          <ResultCard title="Your minimum rate">
            <ResultRow label="Hourly rate" value={money(f.hourly)} strong />
            <ResultRow label="Day rate (8 hours)" value={money(f.daily)} />
            <ResultRow label="Revenue needed per year" value={money(f.revenueNeeded, 0)} />
            <ResultRow label="Revenue needed per month" value={money(f.monthlyRevenue, 0)} />
            <ResultRow
              label="Billable hours per year"
              value={`${f.billableHours.toLocaleString()} (${f.billableWeeks} weeks)`}
            />
            <Formula>
              Revenue = (income ÷ (1 − tax) + expenses) × (1 + buffer)
              <br />
              Hourly rate = revenue ÷ ((52 − weeks off) × billable hours)
            </Formula>
            <p className="text-sm text-muted-foreground">
              This is the floor, not the price. Check what clients in your field pay, then{" "}
              <Link href="/tools/quotation-generator" className="font-medium text-primary hover:underline">
                quote
              </Link>{" "}
              or{" "}
              <Link href="/tools/time-card-calculator" className="font-medium text-primary hover:underline">
                invoice your hours
              </Link>
              .
            </p>
          </ResultCard>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            className="grid gap-5 rounded-xl border border-border bg-card p-6 sm:grid-cols-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <NumberField id="pay" label="Pay" value={amount} onChange={setAmount} step="0.01" />
            <div className="space-y-2">
              <Label htmlFor="period">Paid</Label>
              <select
                id="period"
                className={selectClass}
                value={period}
                onChange={(e) => setPeriod(e.target.value as PayPeriod)}
              >
                {PERIODS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.per}
                  </option>
                ))}
              </select>
            </div>
            <NumberField
              id="hours-week"
              label="Hours per week"
              value={hoursWeek}
              onChange={setHoursWeek}
              step="0.5"
              max={168}
            />
            <NumberField
              id="days-week"
              label="Days per week"
              value={daysWeek}
              onChange={setDaysWeek}
              step="0.5"
              max={7}
            />
            <NumberField
              id="weeks-year"
              label="Paid weeks per year"
              value={weeksYear}
              onChange={setWeeksYear}
              step="1"
              max={53}
              hint="Use 52 for a salary with paid holiday. Use fewer for unpaid time off."
            />
          </form>

          <ResultCard title="Equivalent pay">
            {PERIODS.map((p) => (
              <ResultRow
                key={p.id}
                label={p.label}
                value={money(pay[p.id])}
                strong={p.id === (period === "hour" ? "year" : "hour")}
              />
            ))}
            <Formula>
              Yearly = hourly × hours per week × weeks per year
              <br />
              Monthly = yearly ÷ 12 (not weekly × 4, which misses about 4 weeks a year)
            </Formula>
          </ResultCard>
        </div>
      )}
    </div>
  );
}
