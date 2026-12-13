/**
 * Pure maths for the calculator tools. No React, no DOM, so it can be tested
 * in isolation. All percentages are whole numbers (25 means 25%).
 */

/* -------------------------------- margin & markup ------------------------------ */

export interface MarginResult {
  cost: number;
  price: number;
  profit: number;
  /** Profit as % of selling price. */
  margin: number;
  /** Profit as % of cost. */
  markup: number;
}

export function fromCostAndPrice(cost: number, price: number): MarginResult {
  const profit = price - cost;
  return {
    cost,
    price,
    profit,
    margin: price > 0 ? (profit / price) * 100 : NaN,
    markup: cost > 0 ? (profit / cost) * 100 : NaN,
  };
}

/** Selling price that gives a target margin. Margin must be below 100%. */
export function priceFromMargin(cost: number, marginPct: number): MarginResult {
  if (marginPct >= 100) return fromCostAndPrice(cost, NaN);
  return fromCostAndPrice(cost, cost / (1 - marginPct / 100));
}

export function priceFromMarkup(cost: number, markupPct: number): MarginResult {
  return fromCostAndPrice(cost, cost * (1 + markupPct / 100));
}

export const marginToMarkup = (m: number) => (m >= 100 ? NaN : (m / (100 - m)) * 100);
export const markupToMargin = (k: number) => (k <= -100 ? NaN : (k / (100 + k)) * 100);

/* ---------------------------------- hourly rate -------------------------------- */

export interface FreelanceRateInput {
  /** Take-home pay wanted per year, after tax and expenses. */
  targetIncome: number;
  /** Yearly business costs: software, equipment, insurance, accountant… */
  expenses: number;
  /** Estimated tax rate on profit, %. */
  taxRate: number;
  /** Weeks per year you won't bill (holidays, sickness, public holidays). */
  weeksOff: number;
  /** Hours per week you can actually bill clients for. */
  billableHoursPerWeek: number;
  /** Extra margin for quiet months and savings, %. */
  buffer: number;
}

export function freelanceRate(i: FreelanceRateInput) {
  const tax = Math.min(Math.max(i.taxRate, 0), 95) / 100;
  const preTaxProfit = i.targetIncome / (1 - tax);
  const revenueNeeded = (preTaxProfit + Math.max(i.expenses, 0)) * (1 + Math.max(i.buffer, 0) / 100);
  const billableWeeks = Math.max(52 - Math.max(i.weeksOff, 0), 0);
  const billableHours = billableWeeks * Math.max(i.billableHoursPerWeek, 0);
  const hourly = billableHours > 0 ? revenueNeeded / billableHours : NaN;
  return {
    revenueNeeded,
    billableWeeks,
    billableHours,
    hourly,
    daily: hourly * 8,
    monthlyRevenue: revenueNeeded / 12,
  };
}

export type PayPeriod = "hour" | "day" | "week" | "month" | "year";

/** Converts pay between periods given hours per week, days per week and paid weeks per year. */
export function convertPay(
  amount: number,
  from: PayPeriod,
  hoursPerWeek: number,
  daysPerWeek: number,
  weeksPerYear: number,
): Record<PayPeriod, number> {
  const hoursPerYear = hoursPerWeek * weeksPerYear;
  const perYearFactor: Record<PayPeriod, number> = {
    hour: hoursPerYear,
    day: daysPerWeek * weeksPerYear,
    week: weeksPerYear,
    month: 12,
    year: 1,
  };
  const yearly = amount * perYearFactor[from];
  const out = {} as Record<PayPeriod, number>;
  (Object.keys(perYearFactor) as PayPeriod[]).forEach((p) => {
    out[p] = perYearFactor[p] > 0 ? yearly / perYearFactor[p] : NaN;
  });
  return out;
}

/* ----------------------------------- time card --------------------------------- */

/** "09:30" → 570. Returns NaN for anything that isn't HH:MM. */
export function parseClock(value: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return NaN;
  return h * 60 + min;
}

/** Minutes worked in one shift. An end time at or before the start is treated as overnight. */
export function shiftMinutes(start: string, end: string, breakMinutes: number): number {
  const s = parseClock(start);
  const e = parseClock(end);
  if (Number.isNaN(s) || Number.isNaN(e)) return 0;
  let span = e - s;
  if (span <= 0) span += 24 * 60;
  return Math.max(span - Math.max(breakMinutes || 0, 0), 0);
}

export type OvertimeRule = "none" | "weekly40" | "daily8";

export interface TimeRow {
  date: string;
  start: string;
  end: string;
  breakMinutes: number;
}

/** Splits worked minutes into regular and overtime under the chosen rule. */
export function timeCardTotals(rows: TimeRow[], rule: OvertimeRule) {
  const perRow = rows.map((r) => shiftMinutes(r.start, r.end, r.breakMinutes));
  const total = perRow.reduce((a, b) => a + b, 0);
  let overtime = 0;
  if (rule === "daily8") {
    overtime = perRow.reduce((a, m) => a + Math.max(m - 8 * 60, 0), 0);
  } else if (rule === "weekly40") {
    // Group by ISO-style week (Monday start) so a two-week card is handled correctly.
    const weeks = new Map<string, number>();
    rows.forEach((r, i) => {
      const key = weekKey(r.date);
      weeks.set(key, (weeks.get(key) ?? 0) + perRow[i]!);
    });
    for (const m of weeks.values()) overtime += Math.max(m - 40 * 60, 0);
  }
  return { perRow, total, regular: total - overtime, overtime };
}

function weekKey(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return "undated";
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const monday = new Date(d);
  monday.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${monday.getFullYear()}-${monday.getMonth()}-${monday.getDate()}`;
}

/** 450 → "7:30" */
export const minutesToHhmm = (m: number) =>
  `${Math.floor(m / 60)}:${String(Math.round(m % 60)).padStart(2, "0")}`;

/** 450 → 7.5 (rounded to 2 decimals, the way hours appear on an invoice). */
export const minutesToHours = (m: number) => Math.round((m / 60) * 100) / 100;

/* --------------------------------------- GST ----------------------------------- */

export function gstSplit(amount: number, ratePct: number, inclusive: boolean) {
  const r = Math.max(ratePct, 0) / 100;
  const net = inclusive ? amount / (1 + r) : amount;
  const tax = net * r;
  return { net, tax, gross: net + tax, half: tax / 2 };
}

/* ------------------------------- amount in words ------------------------------- */

const ONES = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen",
  "Nineteen",
];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function belowHundred(n: number): string {
  if (n < 20) return ONES[n]!;
  return [TENS[Math.floor(n / 10)], ONES[n % 10]].filter(Boolean).join(" ");
}

function belowThousand(n: number): string {
  const h = Math.floor(n / 100);
  const rest = n % 100;
  return [h ? `${ONES[h]} Hundred` : "", rest ? belowHundred(rest) : ""].filter(Boolean).join(" ");
}

/**
 * Whole number in words using the Indian/Pakistani system (thousand, lakh, crore),
 * as written on rent receipts and cheques. 125000 → "One Lakh Twenty Five Thousand".
 */
export function numberToWordsIndian(value: number): string {
  let n = Math.floor(Math.abs(value));
  if (n === 0) return "Zero";
  const parts: string[] = [];
  const crore = Math.floor(n / 1_00_00_000);
  n %= 1_00_00_000;
  const lakh = Math.floor(n / 1_00_000);
  n %= 1_00_000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(`${numberToWordsIndian(crore)} Crore`);
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`);
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`);
  if (n) parts.push(belowThousand(n));
  return parts.join(" ");
}

/* --------------------------------- rent receipts ------------------------------- */

/** Every month from "2026-04" to "2027-03" inclusive (max 36). */
export function monthRange(from: string, to: string): { year: number; month: number }[] {
  const a = /^(\d{4})-(\d{2})$/.exec(from);
  const b = /^(\d{4})-(\d{2})$/.exec(to);
  if (!a || !b) return [];
  let y = Number(a[1]);
  let m = Number(a[2]) - 1;
  const endY = Number(b[1]);
  const endM = Number(b[2]) - 1;
  const out: { year: number; month: number }[] = [];
  while ((y < endY || (y === endY && m <= endM)) && out.length < 36) {
    out.push({ year: y, month: m });
    m += 1;
    if (m === 12) {
      m = 0;
      y += 1;
    }
  }
  return out;
}

export const lastDayOfMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
