"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CURRENCIES, formatMoney, uid } from "@/lib/invoice";
import {
  minutesToHhmm,
  minutesToHours,
  timeCardTotals,
  type OvertimeRule,
  type TimeRow,
} from "@/lib/calculators";
import {
  editorPath,
  libraryAvailable,
  listDocuments,
  newDocumentFromLibrary,
  saveDocument,
} from "@/lib/library";
import { NumberField, ResultCard, ResultRow, selectClass } from "./calc-ui";

const STORAGE_KEY = "invoicecreator:timecard:v1";

interface Row extends TimeRow {
  id: string;
}

interface Saved {
  rows: Row[];
  rate: number;
  currency: string;
  rule: OvertimeRule;
  multiplier: number;
  task: string;
}

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Monday–Friday of the current week, 9:00–17:30 with a 30-minute break. */
function defaultRows(): Row[] {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  return [0, 1, 2, 3, 4].map((i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { id: uid(), date: iso(d), start: "09:00", end: "17:30", breakMinutes: 30 };
  });
}

function niceDate(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return value || "Undated";
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function TimeCardCalculator() {
  const router = useRouter();
  const [rows, setRows] = useState<Row[]>([]);
  const [rate, setRate] = useState(25);
  const [currency, setCurrency] = useState("USD");
  const [rule, setRule] = useState<OvertimeRule>("none");
  const [multiplier, setMultiplier] = useState(1.5);
  const [task, setTask] = useState("");
  const [ready, setReady] = useState(false);
  const [creating, setCreating] = useState(false);

  // Dates depend on the visitor's clock, so set them after mount (no hydration mismatch).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw) as Partial<Saved>;
        if (Array.isArray(s.rows) && s.rows.length) {
          setRows(
            s.rows.slice(0, 62).map((r) => ({
              id: typeof r.id === "string" ? r.id : uid(),
              date: String(r.date ?? ""),
              start: String(r.start ?? ""),
              end: String(r.end ?? ""),
              breakMinutes: Number(r.breakMinutes) || 0,
            })),
          );
          if (typeof s.rate === "number") setRate(s.rate);
          if (typeof s.currency === "string") setCurrency(s.currency);
          if (s.rule === "none" || s.rule === "weekly40" || s.rule === "daily8") setRule(s.rule);
          if (typeof s.multiplier === "number") setMultiplier(s.multiplier);
          if (typeof s.task === "string") setTask(s.task);
          setReady(true);
          return;
        }
      }
    } catch {
      /* ignore a broken save */
    }
    setRows(defaultRows());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      const s: Saved = { rows, rate, currency, rule, multiplier, task };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      /* storage full or blocked: the calculator still works */
    }
  }, [ready, rows, rate, currency, rule, multiplier, task]);

  const totals = useMemo(() => timeCardTotals(rows, rule), [rows, rule]);
  const regularPay = minutesToHours(totals.regular) * rate;
  const overtimePay = minutesToHours(totals.overtime) * rate * multiplier;

  const patch = (id: string, field: keyof TimeRow, value: string | number) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));

  const addRow = () =>
    setRows((prev) => {
      const last = prev[prev.length - 1];
      let date = iso(new Date());
      if (last && /^\d{4}-\d{2}-\d{2}$/.test(last.date)) {
        const [y, m, d] = last.date.split("-").map(Number) as [number, number, number];
        date = iso(new Date(y, m - 1, d + 1));
      }
      return [
        ...prev,
        {
          id: uid(),
          date,
          start: last?.start ?? "09:00",
          end: last?.end ?? "17:00",
          breakMinutes: last?.breakMinutes ?? 30,
        },
      ];
    });

  const createInvoice = async () => {
    const worked = rows.filter((_, i) => totals.perRow[i]! > 0);
    if (!worked.length) {
      toast.error("Add at least one day with hours worked.");
      return;
    }
    if (!libraryAvailable()) {
      toast.error("This browser is blocking storage, so the invoice can't be created here.");
      return;
    }
    setCreating(true);
    try {
      const docs = await listDocuments();
      const base = newDocumentFromLibrary(docs, "invoice", null);
      const label = task.trim();
      const items = worked.map((r) => {
        const minutes = totals.perRow[rows.indexOf(r)]!;
        return {
          id: uid(),
          description: `${label ? `${label}: ` : ""}${niceDate(r.date)}, ${r.start}–${r.end}${r.breakMinutes ? ` (${r.breakMinutes} min break)` : ""}`,
          quantity: minutesToHours(minutes),
          rate,
        };
      });
      if (totals.overtime > 0 && multiplier > 1) {
        const otHours = minutesToHours(totals.overtime);
        items.push({
          id: uid(),
          description: `Overtime premium: ${otHours} h at ${multiplier}× (${rule === "weekly40" ? "over 40 h a week" : "over 8 h a day"})`,
          quantity: otHours,
          rate: Math.round(rate * (multiplier - 1) * 100) / 100,
        });
      }
      const record = await saveDocument({ ...base, currency, items });
      toast.success("Invoice created from your time card", {
        description: "Check the client details, then download the PDF.",
      });
      router.push(editorPath(record));
    } catch (error) {
      toast.error("Could not create the invoice", {
        description: error instanceof Error ? error.message : "Please try again.",
      });
      setCreating(false);
    }
  };

  return (
    <div className="grid gap-8 xl:grid-cols-[1.4fr_0.6fr]">
      <div className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2 sm:col-span-3">
            <Label htmlFor="task">Work description (optional)</Label>
            <Input
              id="task"
              placeholder="e.g. Website development, Bookkeeping, Site supervision"
              value={task}
              maxLength={120}
              onChange={(e) => setTask(e.target.value)}
            />
          </div>
          <NumberField id="rate" label="Hourly rate" value={rate} onChange={setRate} />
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
                  {c.code} · {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="overtime">Overtime</Label>
            <select
              id="overtime"
              className={selectClass}
              value={rule}
              onChange={(e) => setRule(e.target.value as OvertimeRule)}
            >
              <option value="none">No overtime</option>
              <option value="weekly40">Over 40 hours a week</option>
              <option value="daily8">Over 8 hours a day</option>
            </select>
          </div>
          {rule !== "none" ? (
            <NumberField
              id="multiplier"
              label="Overtime multiplier"
              value={multiplier}
              onChange={setMultiplier}
              step="0.05"
              min={1}
              suffix="×"
              hint="1.5 is “time and a half”, 2 is “double time”."
            />
          ) : null}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-2 font-medium">Date</th>
                <th className="py-2 pr-2 font-medium">Start</th>
                <th className="py-2 pr-2 font-medium">End</th>
                <th className="py-2 pr-2 font-medium">Break (min)</th>
                <th className="py-2 pr-2 text-right font-medium">Hours</th>
                <th className="py-2">
                  <span className="sr-only">Remove</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {!ready ? (
                <tr>
                  <td colSpan={6} className="py-6 text-muted-foreground">
                    <Loader2 className="mr-2 inline size-4 animate-spin" aria-hidden="true" />
                    Loading…
                  </td>
                </tr>
              ) : null}
              {rows.map((r, i) => (
                <tr key={r.id} className="border-b border-border/60">
                  <td className="py-2 pr-2">
                    <Input
                      type="date"
                      aria-label={`Day ${i + 1} date`}
                      value={r.date}
                      onChange={(e) => patch(r.id, "date", e.target.value)}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <Input
                      type="time"
                      aria-label={`Day ${i + 1} start time`}
                      value={r.start}
                      onChange={(e) => patch(r.id, "start", e.target.value)}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <Input
                      type="time"
                      aria-label={`Day ${i + 1} end time`}
                      value={r.end}
                      onChange={(e) => patch(r.id, "end", e.target.value)}
                    />
                  </td>
                  <td className="py-2 pr-2">
                    <Input
                      type="number"
                      min={0}
                      step={5}
                      aria-label={`Day ${i + 1} unpaid break in minutes`}
                      className="w-24"
                      value={r.breakMinutes}
                      onChange={(e) => patch(r.id, "breakMinutes", Number(e.target.value) || 0)}
                    />
                  </td>
                  <td className="py-2 pr-2 text-right tabular-nums">
                    <span className="font-semibold">{minutesToHhmm(totals.perRow[i] ?? 0)}</span>
                    <span className="block text-xs text-muted-foreground">
                      {minutesToHours(totals.perRow[i] ?? 0)} h
                    </span>
                  </td>
                  <td className="py-2 text-right">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label={`Remove day ${i + 1}`}
                      onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={addRow} disabled={rows.length >= 62}>
            <Plus className="mr-1 size-4" aria-hidden="true" /> Add day
          </Button>
          <Button type="button" variant="ghost" onClick={() => setRows(defaultRows())}>
            Reset to this week
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          An end time earlier than the start time counts as an overnight shift. Your time card is
          kept in this browser only.
        </p>
      </div>

      <ResultCard title="Totals">
        <ResultRow
          label="Total hours"
          value={`${minutesToHhmm(totals.total)} (${minutesToHours(totals.total)} h)`}
          strong
        />
        {rule !== "none" ? (
          <>
            <ResultRow label="Regular hours" value={`${minutesToHours(totals.regular)} h`} />
            <ResultRow label="Overtime hours" value={`${minutesToHours(totals.overtime)} h`} />
            <ResultRow label="Regular pay" value={formatMoney(regularPay, currency)} />
            <ResultRow label={`Overtime pay (${multiplier}×)`} value={formatMoney(overtimePay, currency)} />
          </>
        ) : null}
        <ResultRow label="Total pay" value={formatMoney(regularPay + overtimePay, currency)} strong />
        <Button className="w-full" onClick={() => void createInvoice()} disabled={creating || !ready}>
          {creating ? (
            <Loader2 className="mr-2 size-4 animate-spin" aria-hidden="true" />
          ) : (
            <FileText className="mr-2 size-4" aria-hidden="true" />
          )}
          Create invoice from these hours
        </Button>
        <p className="text-xs text-muted-foreground">
          Opens the invoice generator with one line per day, your rate and the next invoice number.
          Hours are rounded to two decimals (20 minutes = 0.33 h).
        </p>
      </ResultCard>
    </div>
  );
}
