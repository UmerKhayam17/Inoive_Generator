import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorToolPage } from "@/components/tools/CalculatorToolPage";
import type { ToolFaq } from "@/components/tools/DocumentToolPage";
import { ProfitMarginCalculator } from "@/components/tools/ProfitMarginCalculator";
import { canonicalFor, pageSocial, brandTitle } from "@/lib/seo";

const PATH = "/tools/profit-margin-calculator";
const TITLE = brandTitle(`Profit Margin & Markup Calculator (Free)`);
const DESCRIPTION =
  "Free profit margin and markup calculator: get margin and markup from cost and price, or the price for a target margin. Includes a margin vs markup table.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: canonicalFor(PATH) },
  ...pageSocial({ title: TITLE, description: DESCRIPTION, url: canonicalFor(PATH) }),
};

const FAQS: ToolFaq[] = [
  {
    q: "How do I calculate profit margin?",
    a: "Subtract the cost from the selling price to get the profit, divide the profit by the selling price, then multiply by 100. For example, an item that costs 60 and sells for 100 has a profit of 40 and a margin of 40 ÷ 100 = 40%.",
  },
  {
    q: "What is the difference between margin and markup?",
    a: "Both use the same profit, but margin divides it by the selling price while markup divides it by the cost. Selling at 100 something that costs 60 is a 40% margin but a 66.67% markup. Margin can never reach 100%; markup can be any size.",
  },
  {
    q: "How do I find the selling price from a target margin?",
    a: "Divide the cost by (1 − margin as a decimal). For a 40% margin on a cost of 60: 60 ÷ 0.6 = 100. Adding 40% to the cost (60 × 1.4 = 84) is a common mistake: it gives only a 28.6% margin.",
  },
  {
    q: "How do I convert markup to margin?",
    a: "Margin = markup ÷ (100 + markup) × 100. A 50% markup equals a 33.33% margin, and a 100% markup (doubling the cost) equals a 50% margin. The table under the calculator shows common values.",
  },
  {
    q: "What is a good profit margin?",
    a: "It depends on the industry. Grocery and fuel retailers often work on single-digit net margins, while software and professional services can have gross margins above 50%. Compare yourself with businesses like yours, and remember that gross margin must also cover rent, salaries and other overheads.",
  },
  {
    q: "Is this gross margin or net margin?",
    a: "Whatever you include in the cost. Use the direct cost of the product or service for gross margin. Add your share of overheads to the cost if you want an approximate net margin per sale.",
  },
];

export default function Page() {
  return (
    <CalculatorToolPage
      path={PATH}
      name="Profit Margin & Markup Calculator"
      description={DESCRIPTION}
      heading="Profit margin & markup calculator"
      lead="Enter your cost and selling price to see profit, margin and markup, or set a target margin or markup and get the price to charge."
      crumbLabel="Profit margin calculator"
      faqs={FAQS}
      tool={<ProfitMarginCalculator />}
      related={[
        {
          href: "/tools/quotation-generator",
          label: "Quotation generator",
          text: "Turn your price into a professional quote PDF.",
        },
        {
          href: "/tools/sales-tax-calculator",
          label: "Sales tax & VAT calculator",
          text: "Add tax on top of the price you just worked out.",
        },
        {
          href: "/tools/hourly-rate-calculator",
          label: "Hourly rate calculator",
          text: "Price services by the hour instead of per unit.",
        },
        {
          href: "/invoice-generator",
          label: "Invoice generator",
          text: "Bill the customer once the sale is made.",
        },
      ]}
    >
      <h2 id="tool-guide">Profit margin formula</h2>
      <p>
        <strong>Profit margin = (selling price − cost) ÷ selling price × 100.</strong> It tells you
        how much of every sale you keep. A 25% margin means 25 of every 100 you charge is profit
        before overheads.
      </p>

      <h2>Markup formula</h2>
      <p>
        <strong>Markup = (selling price − cost) ÷ cost × 100.</strong> It tells you how much you
        added on top of what the item cost you. Retailers and trades often price with markup
        (&quot;cost plus 30%&quot;) but report results as margin, which is why the two get
        confused.
      </p>

      <h2>Margin vs markup: a worked example</h2>
      <p>
        A furniture maker spends 300 on materials and labour for a table and wants a 40% margin.
      </p>
      <ul>
        <li>
          Correct: 300 ÷ (1 − 0.40) = <strong>500</strong>. Profit is 200, which is 40% of 500.
        </li>
        <li>
          Wrong: 300 + 40% = 420. Profit is 120, which is only a 28.6% margin.
        </li>
      </ul>
      <p>
        The 80 difference per table is the most common pricing mistake small businesses make. Use
        the <strong>Price from margin</strong> tab when you plan by margin and{" "}
        <strong>Price from markup</strong> when you plan by markup.
      </p>

      <h2>How to use your price</h2>
      <p>
        Once you know the price, put it in a{" "}
        <Link href="/tools/quotation-generator">quotation</Link> so the customer agrees before you
        start, then bill with the <Link href="/invoice-generator">invoice generator</Link>. If you
        charge VAT or sales tax, add it on top with the{" "}
        <Link href="/tools/sales-tax-calculator">sales tax calculator</Link>: tax is not part of
        your margin. Our guide to{" "}
        <Link href="/blog/quotation-format">quotation format</Link> shows how to present a price
        clearly.
      </p>
    </CalculatorToolPage>
  );
}
