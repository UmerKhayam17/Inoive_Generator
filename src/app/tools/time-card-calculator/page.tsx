import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { TimeCardCalculator } from "@/components/tools/TimeCardCalculator";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/time-card-calculator";
const TITLE = brandTitle(`Time Card Calculator with Overtime → Invoice`);
const DESCRIPTION =
  "Free time card calculator: enter start and end times and breaks to total your weekly hours, overtime and pay, then turn the timesheet into an invoice in one click.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "How do I calculate hours worked?",
    a: "For each day, subtract the start time from the end time and then subtract any unpaid break. 9:00 to 17:30 with a 30-minute lunch is 8 hours. Add the days together for the weekly total.",
  },
  {
    q: "How do I convert minutes to decimal hours?",
    a: "Divide the minutes by 60. 15 minutes is 0.25 hours, 30 minutes is 0.5, 45 minutes is 0.75 and 20 minutes is 0.33. So 7 hours 45 minutes is 7.75 hours. The calculator shows both formats.",
  },
  {
    q: "How is overtime calculated?",
    a: "Choose the rule that applies to you. Under the US federal rule for non-exempt employees, hours over 40 in a workweek are paid at 1.5 times the regular rate. Some places and contracts also use a daily limit, such as over 8 hours a day. The calculator supports both and any multiplier.",
  },
  {
    q: "Does it work for night shifts?",
    a: "Yes. If the end time is earlier than the start time, for example 22:00 to 06:00, the shift is treated as crossing midnight and counts as 8 hours.",
  },
  {
    q: "How do I invoice a client for my hours?",
    a: "Click Create invoice from these hours. It opens the invoice generator with one line per day (hours as the quantity and your hourly rate as the price), an overtime line if any, and the next invoice number. Add the client's details and download the PDF.",
  },
  {
    q: "Is my time card saved?",
    a: "Yes, in this browser only, so you can add days through the week. Nothing is sent to our servers.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="Time Card Calculator"
      description={DESCRIPTION}
      heading="Time card calculator"
      lead="Enter start and end times and unpaid breaks to total your hours for the week, with overtime and pay. Then turn the time card into an invoice in one click."
      crumbLabel="Time card calculator"
      faqs={FAQS}
      tool={<TimeCardCalculator />}
      related={[
        {
          href: "/tools/hourly-rate-calculator",
          label: "Hourly rate calculator",
          text: "Find the hourly rate to charge before you bill.",
        },
        {
          href: "/invoice-generator",
          label: "Invoice generator",
          text: "Create any invoice from scratch.",
        },
        {
          href: "/my-documents",
          label: "My documents",
          text: "Find invoices created from your time cards.",
        },
        {
          href: "/tools/late-payment-interest-calculator",
          label: "Late payment interest calculator",
          text: "If the invoice is paid late.",
        },
      ]}
    >
      <h2 id="tool-guide">How to use the time card calculator</h2>
      <ol>
        <li>
          <strong>Enter each day you worked</strong>: date, start time, end time and unpaid break in
          minutes. The current week is filled in to start.
        </li>
        <li>
          <strong>Set your hourly rate and currency</strong> to see your pay.
        </li>
        <li>
          <strong>Choose an overtime rule</strong> if your contract or local law pays more after 40
          hours a week or 8 hours a day.
        </li>
        <li>
          <strong>Create the invoice</strong>, or note the totals for payroll.
        </li>
      </ol>

      <h2>Hours and minutes vs decimal hours</h2>
      <p>
        Time cards show hours and minutes (7:45) but pay and invoices use decimal hours (7.75). Mixing
        them up is a common payroll error: 7:45 is not 7.45 hours. Each row shows both, and the
        invoice uses decimal hours rounded to two places.
      </p>

      <h2>Overtime example</h2>
      <p>
        Five days of 8:00 to 18:00 with a one-hour lunch is 45 hours. At 20 an hour with overtime
        after 40 hours at 1.5×: 40 × 20 = 800 regular pay, plus 5 × 30 = 150 overtime, so 950 in
        total. On the invoice this appears as 45 hours at 20 plus an overtime premium of 5 hours at
        10, which comes to the same 950 and shows the client exactly how it was worked out.
      </p>

      <h2>Timesheets for contractors and freelancers</h2>
      <p>
        Clients who pay by the hour often ask for a timesheet with the invoice. Keep the time card
        as your record, and use our{" "}
        <Link href="/blog/timesheet-template">timesheet template guide</Link> if a client wants a
        signed sheet. For mixed hourly and materials work, see{" "}
        <Link href="/blog/time-and-materials-invoice">time and materials invoices</Link>.
      </p>
      <p>
        This calculator is a helper, not payroll software. Overtime rules differ by country, state
        and contract, and some workers are exempt; check the rules that apply to you.
      </p>
    </CalculatorToolPage>
  );
}
