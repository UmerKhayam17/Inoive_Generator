import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { HourlyRateCalculator } from "@/components/tools/HourlyRateCalculator";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/hourly-rate-calculator";
const TITLE = brandTitle(`Freelance Hourly Rate Calculator + Salary to Hourly`);
const DESCRIPTION =
  "Freelance hourly rate calculator: find the hourly and day rate you need from income goal, expenses, tax and billable hours. Also converts salary to hourly.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "How do I calculate my freelance hourly rate?",
    a: "Add the take-home income you want to your yearly business expenses, gross it up for tax, add a buffer for quiet periods, then divide by the hours you can actually bill in a year. The calculator does each step and shows the formula.",
  },
  {
    q: "How many billable hours does a freelancer have per week?",
    a: "Usually 20 to 30, even when working 40 or more hours. The rest goes on finding clients, admin, invoicing, learning and unpaid revisions. Using 40 billable hours is the main reason new freelancers undercharge.",
  },
  {
    q: "How do I convert an annual salary to an hourly rate?",
    a: "Divide the yearly salary by the hours worked in a year. For 40 hours a week and 52 paid weeks that is 2,080 hours, so 52,000 a year is 25 an hour. Use the Salary to hourly tab to change the hours or weeks.",
  },
  {
    q: "Should my freelance rate be higher than an employee's hourly pay?",
    a: "Yes. As a freelancer you pay your own equipment, software, insurance and pension, get no paid holiday or sick pay, and cannot bill every hour you work. A common rule of thumb is 1.5 to 2 times the equivalent employee hourly rate, but calculate yours rather than guessing.",
  },
  {
    q: "What is a day rate?",
    a: "A fixed price for a full working day, which this calculator shows as 8 hours at your hourly rate. Many contractors quote a day rate to avoid tracking every hour; agree in writing how many hours a day includes.",
  },
  {
    q: "Is the tax rate exact?",
    a: "No. Enter an estimate of the income tax and social contributions you pay on profit. Tax rules depend on your country and circumstances; ask an accountant for an accurate figure.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="Freelance Hourly Rate Calculator"
      description={DESCRIPTION}
      heading="Freelance hourly rate calculator"
      lead="Find the minimum hourly and day rate that covers your income goal, business expenses, tax and time off, or convert a salary to hourly, daily, weekly or monthly pay."
      crumbLabel="Hourly rate calculator"
      faqs={FAQS}
      tool={<HourlyRateCalculator />}
      related={[
        {
          href: "/tools/time-card-calculator",
          label: "Time card calculator",
          text: "Add up your hours and turn them into an invoice.",
        },
        {
          href: "/tools/quotation-generator",
          label: "Quotation generator",
          text: "Quote a project using your new rate.",
        },
        {
          href: "/tools/profit-margin-calculator",
          label: "Profit margin calculator",
          text: "Price products by margin or markup.",
        },
        {
          href: "/tools/late-payment-interest-calculator",
          label: "Late payment interest calculator",
          text: "Work out what a late client owes you.",
        },
      ]}
    >
      <h2 id="tool-guide">How the freelance rate is calculated</h2>
      <ol>
        <li>
          <strong>Start with the income you want to take home</strong>, as if it were a salary.
        </li>
        <li>
          <strong>Gross it up for tax.</strong> At a 25% tax rate you need 50,000 ÷ 0.75 = 66,667 of
          profit to keep 50,000.
        </li>
        <li>
          <strong>Add business expenses</strong>: software, equipment, insurance, accountant,
          workspace.
        </li>
        <li>
          <strong>Add a buffer</strong> for gaps between projects and clients who pay late.
        </li>
        <li>
          <strong>Divide by billable hours</strong>: (52 − weeks off) × billable hours per week.
        </li>
      </ol>

      <h2>Why billable hours matter most</h2>
      <p>
        With the defaults above (50,000 income, 6,000 expenses, 25% tax, 10% buffer, 7 weeks off),
        billing 25 hours a week needs about 71 an hour. Assume 40 billable hours and the same
        income seems to need only 44 an hour, but in practice you would fall far short. Track your
        real billable hours for a month with the{" "}
        <Link href="/tools/time-card-calculator">time card calculator</Link> before setting the
        number.
      </p>

      <h2>Salary to hourly conversion</h2>
      <p>
        The second tab converts between hourly, daily, weekly, monthly and yearly pay. Monthly pay
        is yearly pay divided by 12, not weekly pay times 4, because a year has about 4.33 weeks per
        month. Use it to compare a job offer with freelance work, or to check that an hourly
        contract matches the salary you would otherwise earn.
      </p>

      <h2>From rate to invoice</h2>
      <p>
        Quote clients with the <Link href="/tools/quotation-generator">quotation generator</Link>,
        then bill the hours you worked as line items (hours as quantity, your rate as price) in the{" "}
        <Link href="/invoice-generator">invoice generator</Link>. See our guide to{" "}
        <Link href="/blog/time-and-materials-invoice">time and materials invoices</Link> for how to
        present hourly work.
      </p>
    </CalculatorToolPage>
  );
}
