import type { PostDraft } from "../blog";

export const INVOICE_BASICS_2026_C_POSTS: PostDraft[] = [
  {
    slug: "how-to-calculate-invoice-total",
    title: "How to Calculate Invoice Totals: Subtotal, Tax, Discount",
    description:
      "How to calculate an invoice total step by step: line totals, subtotal, discounts, shipping, tax and balance due, with a worked example and Excel formulas.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-rounding-rules", "discount-on-invoice", "how-to-calculate-sales-tax"],
    faqs: [
      {
        q: "What is the correct order to calculate an invoice total?",
        a: "Work from the lines down. Multiply quantity by unit price for each line, add the lines to get the subtotal, subtract any discount, add taxable extras such as shipping, calculate tax on the resulting taxable amount, then add the tax to get the invoice total. Finally subtract any deposits or payments already received to show the balance due. Doing the steps in this order keeps the tax figure correct and easy to audit.",
      },
      {
        q: "Is tax calculated before or after a discount?",
        a: "For an ordinary trade discount that the customer receives on the invoice, tax is normally calculated after the discount, on the reduced price the customer actually pays. Some discounts are treated differently, for example manufacturer coupons in certain US states or settlement discounts that depend on paying early. If you are unsure how your tax authority treats a particular discount, check its guidance or ask an accountant.",
      },
      {
        q: "What is the difference between subtotal and total on an invoice?",
        a: "The subtotal is the sum of all line items before discounts, shipping and tax are applied. The total is the final amount the customer owes for the invoice after those adjustments. If the customer has already paid a deposit, many invoices add a third figure, the balance due, which is the total minus payments received. Keeping all three visible helps the customer check your math quickly.",
      },
      {
        q: "Should shipping be included in the taxable amount?",
        a: "It depends on the jurisdiction. In the UK, delivery that is part of the contract follows the VAT treatment of the goods, so it is usually taxed at the same rate. In the US, some states tax shipping charges and others do not, and the answer can change if shipping is bundled with handling. Show shipping as its own line so you can apply the right rule and the customer can see it clearly.",
      },
      {
        q: "How do I calculate an invoice total in Excel?",
        a: "Put quantity in column C and unit price in column D, then use =C2*D2 for each line total. Use =SUM(E2:E10) for the subtotal, =E11*10% for a 10 percent discount, =E11-E12+E13 for the taxable amount including shipping, =ROUND(E14*8%,2) for 8 percent tax and =E14+E15 for the total. Wrapping tax in ROUND avoids hidden decimals that make totals look one cent off.",
      },
      {
        q: "Why does my invoice total look one cent off?",
        a: "Usually because of rounding. If you round tax on each line and then add the lines, the result can differ by a cent from calculating tax once on the subtotal. Spreadsheets can also hide extra decimals behind a two-decimal display. Choose one method, apply it consistently, and round the tax amount to two decimals before adding it to the total so the printed figures always add up.",
      },
    ],
    content: `
<p>An invoice total is built in a fixed order: line totals, then the subtotal, then discounts, then extra charges such as shipping, then tax, and finally any deposit deducted to reach the balance due. If you follow that sequence, you can calculate invoice totals that your customer, their accounts payable team and your tax return will all agree with. This guide walks through each step with a fully worked example and the spreadsheet formulas behind it.</p>

<h2>The invoice total formula at a glance</h2>
<p>Every invoice, whether it bills one hour of consulting or 400 parts, uses the same arithmetic:</p>
<ol>
  <li><strong>Line total</strong> = quantity &times; unit price</li>
  <li><strong>Subtotal</strong> = sum of all line totals</li>
  <li><strong>Net after discount</strong> = subtotal &minus; discount</li>
  <li><strong>Taxable amount</strong> = net after discount + taxable extras (shipping, handling, materials surcharges)</li>
  <li><strong>Tax</strong> = taxable amount &times; tax rate (rounded to two decimals)</li>
  <li><strong>Invoice total</strong> = taxable amount + tax + any non-taxable charges</li>
  <li><strong>Balance due</strong> = invoice total &minus; deposits or payments already received</li>
</ol>
<p>The order matters because tax is calculated on what the customer actually pays for the taxable supply. Apply the discount after tax and you will overcharge tax; add shipping after tax when it should be taxed and you will undercharge it.</p>

<h2>Worked example: calculating an invoice total step by step</h2>
<p>A small design studio bills a client for a logo, business cards and five website pages. It gives the client a 10% loyalty discount, charges $15.00 to ship the printed cards, applies an 8% sales tax to the whole taxable amount (assume shipping is taxable in this state) and has already received a $300.00 deposit.</p>

<h3>Step 1: Calculate each line total</h3>
<table>
  <thead>
    <tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Line total</th></tr>
  </thead>
  <tbody>
    <tr><td>Logo design, 3 concepts + 2 revision rounds</td><td>1</td><td>$450.00</td><td>$450.00</td></tr>
    <tr><td>Business cards, 350gsm matte, double-sided</td><td>500</td><td>$0.18</td><td>$90.00</td></tr>
    <tr><td>Website page design (Home, About, Services, Contact, Blog)</td><td>5</td><td>$120.00</td><td>$600.00</td></tr>
  </tbody>
</table>
<p>The math: 1 &times; 450.00 = 450.00; 500 &times; 0.18 = 90.00; 5 &times; 120.00 = 600.00. If you are unsure how to label quantities like "500 cards" versus "1 box", our guide to <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a> explains how to keep quantity and unit price consistent.</p>

<h3>Step 2: Add the lines to get the subtotal</h3>
<p>450.00 + 90.00 + 600.00 = <strong>$1,140.00</strong>.</p>

<h3>Step 3: Apply the discount</h3>
<p>10% of 1,140.00 = 114.00, so the net after discount is 1,140.00 &minus; 114.00 = <strong>$1,026.00</strong>. Show the discount as a negative line or a separate row under the subtotal so the customer sees exactly what they saved. Our article on <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a> covers percentage, fixed and line-level discounts.</p>

<h3>Step 4: Add taxable extras</h3>
<p>Add the $15.00 shipping charge: 1,026.00 + 15.00 = <strong>$1,041.00</strong> taxable amount. Whether shipping is taxable depends on where you sell, so treat it as its own line. The details are in our guide to <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on invoices</a>.</p>

<h3>Step 5: Calculate tax</h3>
<p>1,041.00 &times; 8% = 83.28. Tax = <strong>$83.28</strong>. Here the result happens to land on whole cents; when it does not, round to two decimals using a consistent rule. Our article on <a href="/blog/invoice-rounding-rules">invoice rounding rules</a> explains line-level versus total-level rounding.</p>

<h3>Step 6: Calculate the invoice total</h3>
<p>1,041.00 + 83.28 = <strong>$1,124.28</strong>.</p>

<h3>Step 7: Deduct payments already received</h3>
<p>1,124.28 &minus; 300.00 deposit = <strong>$824.28 balance due</strong>.</p>

<p>The bottom of the finished invoice looks like this:</p>
<table>
  <tbody>
    <tr><td>Subtotal</td><td>$1,140.00</td></tr>
    <tr><td>Discount (10%)</td><td>&minus;$114.00</td></tr>
    <tr><td>Shipping</td><td>$15.00</td></tr>
    <tr><td>Taxable amount</td><td>$1,041.00</td></tr>
    <tr><td>Sales tax (8%)</td><td>$83.28</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>$1,124.28</strong></td></tr>
    <tr><td>Less deposit received 2 Nov 2026</td><td>&minus;$300.00</td></tr>
    <tr><td><strong>Balance due</strong></td><td><strong>$824.28</strong></td></tr>
  </tbody>
</table>
<p>Labelling the deposit with its date is a small detail that prevents a lot of "did you get my payment?" emails. If customers regularly pay in instalments, see how to lay out a <a href="/blog/partial-payment-invoice">partial payment invoice with amount paid and balance due</a>.</p>

<h2>Tax-exclusive vs tax-inclusive pricing</h2>
<p>The example above uses <strong>tax-exclusive</strong> prices: you quote a price and add tax on top. That is the norm in business-to-business invoicing and in the US.</p>
<p>Many retailers and consumer-facing businesses in the UK, EU, Australia, New Zealand and India quote <strong>tax-inclusive</strong> prices instead. In that case the total is already known and you work backwards to find the tax:</p>
<ul>
  <li><strong>Tax</strong> = inclusive price &times; rate &divide; (100 + rate)</li>
  <li><strong>Net price</strong> = inclusive price &divide; (1 + rate/100)</li>
</ul>
<p>Example at 20% VAT: a $240.00 inclusive price contains 240 &times; 20 &divide; 120 = $40.00 VAT, and the net price is 240 &divide; 1.2 = $200.00. Do not take 20% of 240 (that gives 48.00, which is wrong). The same back-calculation applies to GST, explained with country examples in our guide on <a href="/blog/how-to-calculate-gst">how to calculate GST and remove it from a price</a>.</p>

<h2>Discounts: which ones reduce the taxable amount?</h2>
<p>Not every discount is treated the same way, which is why the invoice total calculation sometimes trips people up.</p>
<ul>
  <li><strong>Trade or volume discounts</strong> given on the invoice normally reduce the taxable amount. Tax is charged on the discounted price.</li>
  <li><strong>Line-level discounts</strong> (for example 15% off one product) work the same way, but apply only to that line before the subtotal.</li>
  <li><strong>Early payment (settlement) discounts</strong> depend on whether the customer pays early, so they are usually shown as a term rather than deducted up front. How tax is handled varies by country; the mechanics are explained in our guide to <a href="/blog/early-payment-discount">early payment discounts like 2/10 Net 30</a>.</li>
  <li><strong>Coupons</strong> in US retail can differ by state: a store's own discount usually reduces the taxable price, while some states tax the pre-coupon price when a manufacturer reimburses the store.</li>
</ul>

<h2>How to calculate invoice totals in Excel or Google Sheets</h2>
<p>If you build your own invoice in a spreadsheet, set up the formulas once and lock them. Assuming quantities in column C, unit prices in column D and line totals in column E (rows 2 to 10):</p>
<table>
  <thead><tr><th>Cell</th><th>Purpose</th><th>Formula</th></tr></thead>
  <tbody>
    <tr><td>E2</td><td>Line total</td><td>=C2*D2 (copy down to E10)</td></tr>
    <tr><td>E11</td><td>Subtotal</td><td>=SUM(E2:E10)</td></tr>
    <tr><td>E12</td><td>Discount 10%</td><td>=ROUND(E11*10%,2)</td></tr>
    <tr><td>E13</td><td>Shipping</td><td>15.00 (typed)</td></tr>
    <tr><td>E14</td><td>Taxable amount</td><td>=E11-E12+E13</td></tr>
    <tr><td>E15</td><td>Tax 8%</td><td>=ROUND(E14*8%,2)</td></tr>
    <tr><td>E16</td><td>Total</td><td>=E14+E15</td></tr>
    <tr><td>E17</td><td>Deposit received</td><td>300.00 (typed)</td></tr>
    <tr><td>E18</td><td>Balance due</td><td>=E16-E17</td></tr>
  </tbody>
</table>
<p>The ROUND functions matter. Without them, the sheet may store 83.2800001 or 0.555 behind a two-decimal display, and the printed figures stop adding up. For a full template build, see <a href="/blog/how-to-make-an-invoice-in-excel">how to make an invoice in Excel with formulas</a>. If you only need the tax figure, the <a href="/tools/sales-tax-calculator">sales tax calculator</a> gives it instantly.</p>

<h2>Invoices with more than one tax rate</h2>
<p>Some invoices mix items taxed at different rates, for example standard-rated goods and zero-rated books, or Indian goods at 5% and 18% GST. In that case:</p>
<ol>
  <li>Group the lines by tax rate.</li>
  <li>Calculate a subtotal for each group (after any discount allocated to that group).</li>
  <li>Calculate tax separately for each group.</li>
  <li>Show each rate and its tax amount in the totals block, then add everything for the grand total.</li>
</ol>
<p>Example: $500.00 of items at 20% and $200.00 at 0%. Tax = 500 &times; 20% = 100.00 plus 200 &times; 0% = 0.00. Total = 500 + 200 + 100 = <strong>$800.00</strong>. Spreading an invoice-wide discount across groups is done in proportion to each group's value: a $70 discount on that invoice would reduce the 20% group by $50 and the 0% group by $20.</p>

<h2>Common mistakes when calculating an invoice total</h2>
<ul>
  <li><strong>Discounting after tax.</strong> Taking 10% off the tax-inclusive total also discounts the tax, so the tax line no longer matches the taxable amount.</li>
  <li><strong>Taxing non-taxable items.</strong> Exempt services, reimbursed expenses passed through at cost, or zero-rated exports should not be in the taxable amount.</li>
  <li><strong>Mixing inclusive and exclusive prices</strong> on the same invoice. Pick one basis and state it, for example "All prices exclude VAT".</li>
  <li><strong>Forgetting the deposit.</strong> If the customer paid 30% up front and the invoice still shows the full amount as due, you invite an overpayment or a dispute.</li>
  <li><strong>Unit price and quantity that do not multiply.</strong> A line showing 3 &times; $33.33 = $100.00 will be queried. Use 3 &times; $33.33 = $99.99, or bill 1 &times; $100.00 as a package.</li>
  <li><strong>Currency confusion.</strong> State the currency next to the total, especially when invoicing internationally.</li>
</ul>
<p>The UK government's guidance on <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what an invoice must include</a> lists the amounts charged, any VAT and the total amount owed as separate items, which is a good rule of thumb anywhere: show the building blocks, not just the final figure.</p>

<h2>Quick checklist before you send</h2>
<ul>
  <li>Every line total equals quantity &times; unit price.</li>
  <li>The subtotal equals the sum of the lines.</li>
  <li>Discount and extra charges are labelled and shown separately.</li>
  <li>Tax is calculated on the correct taxable amount and the rate is printed.</li>
  <li>Deposits are deducted with their date, and the balance due is clear.</li>
  <li>The currency and due date appear next to the amount owed.</li>
</ul>
<p>If you would rather not build formulas at all, our <a href="/invoice-generator">free invoice generator</a> calculates line totals, discounts, tax and the balance due automatically as you type. There is no sign-up, and you can download the finished invoice as a PDF in a couple of minutes.</p>
`,
  },
  {
    slug: "how-to-calculate-gst",
    title: "How to Calculate GST: Add and Remove GST Formula",
    description:
      "How to calculate GST: formulas to add GST to a price and remove it from an inclusive total, with worked examples for India, Australia, NZ, Canada and Singapore.",
    category: "tax-compliance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["how-to-calculate-invoice-total", "gst-invoice-guide", "how-to-calculate-vat"],
    faqs: [
      {
        q: "What is the formula to calculate GST?",
        a: "To add GST to a price, multiply the price by the rate: GST = price x rate / 100, and the GST-inclusive total = price x (1 + rate / 100). To remove GST from an inclusive price, use GST = inclusive price x rate / (100 + rate). For example, at 18 percent, GST on 10,000 is 1,800, and the GST contained in 11,800 is 11,800 x 18 / 118 = 1,800.",
      },
      {
        q: "How do I remove 10% GST from a price in Australia?",
        a: "Divide the GST-inclusive price by 11 to find the GST, because 10 / (100 + 10) equals 1/11. For a 550 dollar price, GST is 550 / 11 = 50 dollars and the GST-exclusive price is 500 dollars. A common mistake is to take 10 percent of the inclusive price, which gives 55 dollars and overstates the GST. Dividing by 1.1 gives the exclusive price directly.",
      },
      {
        q: "How is GST split into CGST and SGST?",
        a: "In India, a sale within the same state attracts CGST and SGST, each at half of the total rate. On a 10,000 rupee sale at 18 percent, the invoice shows CGST at 9 percent (900) and SGST at 9 percent (900), totalling 1,800. A sale to another state attracts IGST at the full 18 percent instead, so the invoice shows a single IGST line of 1,800.",
      },
      {
        q: "What is the GST fraction for 15% GST in New Zealand?",
        a: "The GST fraction for New Zealand's 15 percent rate is 3/23, because 15 / 115 simplifies to 3/23. Multiply a GST-inclusive price by 3 and divide by 23 to find the GST. For example, a 230 dollar inclusive price contains 30 dollars of GST, and the exclusive price is 200 dollars. Dividing the inclusive price by 1.15 gives the same exclusive figure.",
      },
      {
        q: "How do I calculate GST in Excel?",
        a: "If the GST-exclusive price is in A2 and the rate is 18 percent, use =ROUND(A2*18%,2) for the GST and =A2+B2 for the total. If A2 holds a GST-inclusive price, use =ROUND(A2*18/118,2) for the GST and =A2-B2 for the exclusive price. Store the rate in its own cell, such as $F$1, so you can change it once for every row.",
      },
      {
        q: "Should GST be calculated on each line or on the invoice total?",
        a: "Both approaches are common, and they can differ by a cent or a rupee because of rounding. Australia's tax office, for example, describes a total invoice rule and a taxable supply rule for invoices with several sales. India allows tax amounts to be rounded to the nearest rupee. Pick the method your accounting software uses and apply it consistently so your records reconcile.",
      },
    ],
    content: `
<p>To calculate GST on a price that excludes tax, multiply the price by the GST rate: at 18%, GST on 10,000 is 10,000 &times; 0.18 = 1,800, so the total is 11,800. To remove GST from a price that already includes it, multiply by rate &divide; (100 + rate): the GST inside 11,800 is 11,800 &times; 18 &divide; 118 = 1,800. Those two formulas cover almost every GST calculation you will make on an invoice, in any country that uses a goods and services tax.</p>
<p>Below you will find both formulas, ready-made fractions for common rates, worked examples for India, Australia, New Zealand, Canada and Singapore, and the spreadsheet formulas to automate them. This is general information to help you check your numbers, not tax advice for your business.</p>

<h2>The two GST formulas</h2>
<h3>Adding GST (price excludes GST)</h3>
<ul>
  <li><strong>GST amount</strong> = net price &times; rate &divide; 100</li>
  <li><strong>Gross price</strong> = net price &times; (1 + rate &divide; 100)</li>
</ul>
<h3>Removing GST (price includes GST)</h3>
<ul>
  <li><strong>GST amount</strong> = gross price &times; rate &divide; (100 + rate)</li>
  <li><strong>Net price</strong> = gross price &divide; (1 + rate &divide; 100)</li>
</ul>
<p>The most common error is to remove GST by taking the rate as a straight percentage of the inclusive price. At 18%, 18% of 11,800 is 2,124, which overstates the tax by 324. The tax was calculated on the net price, so you must divide by 1.18 to get back to it.</p>

<h2>GST fractions and multipliers for common rates</h2>
<p>Use this table as a shortcut. The "GST fraction" extracts GST from an inclusive price; the "divide by" figure gives the net price.</p>
<table>
  <thead>
    <tr><th>GST rate</th><th>Where you will see it</th><th>Add GST: multiply net by</th><th>GST fraction (from gross)</th><th>Net = gross divided by</th></tr>
  </thead>
  <tbody>
    <tr><td>5%</td><td>India, Canada (federal GST)</td><td>1.05</td><td>5/105 = 1/21</td><td>1.05</td></tr>
    <tr><td>9%</td><td>Singapore</td><td>1.09</td><td>9/109</td><td>1.09</td></tr>
    <tr><td>10%</td><td>Australia</td><td>1.10</td><td>10/110 = 1/11</td><td>1.10</td></tr>
    <tr><td>13%</td><td>Canada (Ontario HST)</td><td>1.13</td><td>13/113</td><td>1.13</td></tr>
    <tr><td>15%</td><td>New Zealand; some Canadian HST provinces</td><td>1.15</td><td>15/115 = 3/23</td><td>1.15</td></tr>
    <tr><td>18%</td><td>India (standard rate for most goods and services)</td><td>1.18</td><td>18/118 = 9/59</td><td>1.18</td></tr>
  </tbody>
</table>
<p>Rates change, so confirm the current rate for your product before you invoice. Our overview of <a href="/blog/sales-tax-vs-vat-vs-gst">how GST differs from VAT and sales tax</a> explains why the same formulas work for all three.</p>

<h2>How to calculate GST in India (CGST, SGST and IGST)</h2>
<p>Since the rate rationalisation that took effect on 22 September 2025, most goods and services in India fall into two main GST slabs, 5% and 18%, with a 40% rate for specified luxury and "sin" goods and a few special rates for items such as precious metals. Our explainer on <a href="/blog/gst-2-0-new-gst-rates">GST 2.0 and the new GST rates</a> covers which items moved where, and the GST Council has published <a href="https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf" target="_blank" rel="noopener noreferrer">FAQs on the rate changes</a>.</p>
<p>The calculation itself is the same as anywhere else; the split depends on where the supply goes:</p>
<ul>
  <li><strong>Intra-state supply</strong> (supplier and place of supply in the same state): half the rate as CGST, half as SGST (or UTGST in a union territory).</li>
  <li><strong>Inter-state supply</strong>: the full rate as IGST.</li>
</ul>
<h3>Worked example: adding 18% GST</h3>
<table>
  <thead><tr><th>Item</th><th>Intra-state (Pune to Mumbai)</th><th>Inter-state (Pune to Bengaluru)</th></tr></thead>
  <tbody>
    <tr><td>Taxable value</td><td>&#8377;10,000.00</td><td>&#8377;10,000.00</td></tr>
    <tr><td>CGST 9%</td><td>&#8377;900.00</td><td>&ndash;</td></tr>
    <tr><td>SGST 9%</td><td>&#8377;900.00</td><td>&ndash;</td></tr>
    <tr><td>IGST 18%</td><td>&ndash;</td><td>&#8377;1,800.00</td></tr>
    <tr><td><strong>Invoice total</strong></td><td><strong>&#8377;11,800.00</strong></td><td><strong>&#8377;11,800.00</strong></td></tr>
  </tbody>
</table>
<h3>Worked example: removing 18% GST from an MRP-style price</h3>
<p>A shop sells an item for &#8377;5,000 including 18% GST. GST = 5,000 &times; 18 &divide; 118 = &#8377;762.71. Taxable value = 5,000 &minus; 762.71 = &#8377;4,237.29. Intra-state, that is CGST &#8377;381.36 and SGST &#8377;381.35 (or &#8377;381.36 each with a one-paisa round-off).</p>
<h3>Worked example: removing 5% GST</h3>
<p>A price of &#8377;2,100 including 5% GST contains 2,100 &times; 5 &divide; 105 = &#8377;100 of GST, so the taxable value is &#8377;2,000.</p>
<p>A GST tax invoice in India also needs your GSTIN, the buyer's GSTIN for B2B supplies, the place of supply and the HSN or SAC code. The full field list is in our <a href="/blog/gst-invoice-guide">GST invoice guide</a>.</p>

<h2>How to calculate GST in Australia (10%)</h2>
<p>Australia's GST rate is 10%, which makes the arithmetic easy:</p>
<ul>
  <li><strong>Add GST:</strong> $1,200 &times; 10% = $120 GST; total $1,320.</li>
  <li><strong>Remove GST:</strong> divide the inclusive price by 11. $550 &divide; 11 = $50 GST; net price $500.</li>
</ul>
<p>For invoices with several taxable sales, the Australian Taxation Office describes two acceptable rounding approaches on its <a href="https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices" target="_blank" rel="noopener noreferrer">tax invoices page</a>: round GST once on the invoice total, or work it out per sale and round the sum, rounding half a cent up.</p>

<h2>How to calculate GST in New Zealand (15%)</h2>
<p>New Zealand uses 15%, and the GST fraction is 3/23.</p>
<ul>
  <li><strong>Add GST:</strong> $800 &times; 15% = $120; total $920.</li>
  <li><strong>Remove GST:</strong> $230 &times; 3 &divide; 23 = $30 GST; net $200.</li>
</ul>

<h2>How to calculate GST and HST in Canada</h2>
<p>Canada charges 5% federal GST in provinces without harmonisation, and a single harmonised sales tax (HST) in participating provinces. The Canada Revenue Agency publishes the current <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html" target="_blank" rel="noopener noreferrer">GST/HST rates by province</a>; at the time of writing Ontario is 13% and Nova Scotia 14% (reduced from 15% on 1 April 2025).</p>
<ul>
  <li><strong>GST only (5%):</strong> $800 &times; 5% = $40; total $840.</li>
  <li><strong>Ontario HST (13%):</strong> $800 &times; 13% = $104; total $904.</li>
  <li><strong>Remove 13% HST:</strong> $1,130 &times; 13 &divide; 113 = $130; net $1,000.</li>
</ul>
<p>Provincial sales taxes such as British Columbia's PST are separate taxes and are calculated on their own line. The rate you charge generally follows the place of supply, not where your business is based.</p>

<h2>How to calculate GST in Singapore (9%)</h2>
<ul>
  <li><strong>Add GST:</strong> S$2,500 &times; 9% = S$225; total S$2,725.</li>
  <li><strong>Remove GST:</strong> S$1,090 &times; 9 &divide; 109 = S$90; net S$1,000.</li>
</ul>

<h2>GST formulas in Excel and Google Sheets</h2>
<p>Put the rate in a single cell (say F1 = 18%) so you can reuse it.</p>
<table>
  <thead><tr><th>Task</th><th>Formula (amount in A2)</th></tr></thead>
  <tbody>
    <tr><td>GST on a net price</td><td>=ROUND(A2*$F$1,2)</td></tr>
    <tr><td>Gross price from net</td><td>=A2*(1+$F$1)</td></tr>
    <tr><td>GST inside a gross price</td><td>=ROUND(A2*$F$1/(1+$F$1),2)</td></tr>
    <tr><td>Net price from gross</td><td>=A2/(1+$F$1)</td></tr>
    <tr><td>CGST or SGST (half of GST)</td><td>=ROUND(A2*$F$1/2,2)</td></tr>
  </tbody>
</table>
<p>For a quick one-off calculation you can also use our <a href="/tools/sales-tax-calculator">tax calculator</a>, which works for GST, VAT and sales tax rates. The method is identical to the one in our guide on <a href="/blog/how-to-calculate-vat">how to add and remove VAT</a>.</p>

<h2>Calculating GST on a full invoice</h2>
<p>On a multi-line invoice, calculate GST after discounts and on any taxable extras. A worked example of the full sequence (line totals, subtotal, discount, shipping, tax, deposit) is in our guide to <a href="/blog/how-to-calculate-invoice-total">calculating invoice totals</a>. If you sell items at different GST rates, group them by rate and show the GST for each rate separately.</p>
<p>Rounding is where most small differences come from. India allows tax amounts to be rounded to the nearest rupee, and many Indian invoices add a "Round off" line to reach a whole-rupee total. Our article on <a href="/blog/invoice-rounding-rules">invoice rounding rules</a> compares the approaches used in India, Australia and the UK.</p>

<h2>GST on discounts, freight and deposits</h2>
<p>A few everyday situations change the amount GST is calculated on, even though the formula stays the same.</p>
<h3>Discounts shown on the invoice</h3>
<p>A discount that is agreed up front and shown on the invoice normally reduces the taxable value. Example at 18%: list price &#8377;20,000, 10% trade discount = &#8377;2,000, taxable value &#8377;18,000, GST &#8377;3,240, total &#8377;21,240. Calculating GST on the full &#8377;20,000 would overcharge &#8377;360 of tax.</p>
<h3>Freight and packing charged by the seller</h3>
<p>When you deliver the goods yourself and charge for it on the same invoice, that charge is usually taxed at the same rate as the goods. Add it to the taxable value before you calculate GST. Our guide to <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on invoices</a> covers how this differs by country.</p>
<h3>Advance payments and deposits</h3>
<p>Depending on the country and on whether you sell goods or services, GST may be due when you receive an advance, not only when you issue the final invoice. On the final invoice, deduct the advance and any GST already accounted for so that tax is not charged twice.</p>
<h3>Reverse charge</h3>
<p>For some supplies the buyer, not the seller, accounts for GST. The invoice then shows the taxable value and a statement that reverse charge applies, without charging GST. Check your local rules before using it.</p>

<h2>Quick reference: GST calculations side by side</h2>
<table>
  <thead><tr><th>Country and rate</th><th>Net price</th><th>GST added</th><th>Gross price</th><th>GST inside the gross price</th></tr></thead>
  <tbody>
    <tr><td>India 18%</td><td>10,000.00</td><td>1,800.00</td><td>11,800.00</td><td>11,800 &times; 18/118 = 1,800.00</td></tr>
    <tr><td>India 5%</td><td>2,000.00</td><td>100.00</td><td>2,100.00</td><td>2,100 &times; 5/105 = 100.00</td></tr>
    <tr><td>Australia 10%</td><td>500.00</td><td>50.00</td><td>550.00</td><td>550 &divide; 11 = 50.00</td></tr>
    <tr><td>New Zealand 15%</td><td>200.00</td><td>30.00</td><td>230.00</td><td>230 &times; 3/23 = 30.00</td></tr>
    <tr><td>Canada (Ontario) 13%</td><td>1,000.00</td><td>130.00</td><td>1,130.00</td><td>1,130 &times; 13/113 = 130.00</td></tr>
    <tr><td>Singapore 9%</td><td>1,000.00</td><td>90.00</td><td>1,090.00</td><td>1,090 &times; 9/109 = 90.00</td></tr>
  </tbody>
</table>

<h2>Common GST calculation mistakes</h2>
<ul>
  <li><strong>Taking the rate of the gross price.</strong> Always use rate &divide; (100 + rate) when removing GST.</li>
  <li><strong>Charging IGST on a local sale (or CGST/SGST on an inter-state one).</strong> The place of supply decides which applies, and the wrong type has to be corrected.</li>
  <li><strong>Using an old rate.</strong> After rate changes, update price lists and invoice templates on the effective date.</li>
  <li><strong>Charging GST when you are not registered.</strong> Unregistered businesses generally cannot charge GST; check the threshold for your country.</li>
  <li><strong>Mixing inclusive and exclusive prices</strong> on the same invoice without saying which is which.</li>
</ul>
<p>Once your numbers are right, you can create a GST invoice in our <a href="/invoice-generator">free invoice generator</a>: enter your rate, and it adds the tax line and total for you. No account is needed, and the invoice downloads as a PDF.</p>
`,
  },
  {
    slug: "invoice-checklist",
    title: "Invoice Checklist: 15 Things Every Invoice Needs",
    description:
      "Use this invoice checklist of 15 things every invoice needs, from invoice number to payment details, plus country extras for UK VAT, India GST and Australia.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-line-item-descriptions", "common-invoice-mistakes", "how-to-write-an-invoice"],
    faqs: [
      {
        q: "What are the essential elements of an invoice?",
        a: "At minimum, an invoice needs the word invoice, a unique invoice number, the invoice date, your business name and contact details, the customer's name and address, a description of what you supplied, quantities and prices, the total amount due, and payment terms with a due date. Tax-registered businesses also need their tax ID and the tax rate and amount. Most rejected invoices are missing one of these items.",
      },
      {
        q: "Does an invoice need to be signed?",
        a: "In most countries, including the UK, US, Australia and India for ordinary electronic invoices, a handwritten signature is not required for an invoice to be valid. Some customers or industries ask for a signature or company stamp, and certain paper tax invoices in some countries require a signature by an authorised person. If a client's accounts payable policy asks for one, add it to avoid delays.",
      },
      {
        q: "Is a PO number required on an invoice?",
        a: "It is not a legal requirement, but if the customer issued a purchase order, their accounts payable team usually needs the PO number to match your invoice to an approved order. Invoices without it are often put on hold or returned. Ask for the PO number before you start the work and put it in a clearly labelled field near the top of the invoice.",
      },
      {
        q: "Should I include the supply date as well as the invoice date?",
        a: "Yes, if they are different. The supply date, also called the delivery date or tax point, shows when the goods were delivered or the service was performed. UK guidance lists it as a required item, and VAT and GST rules often use it to decide which period the tax belongs to. If you invoice on the same day you deliver, one date is usually enough, but you can state that explicitly.",
      },
      {
        q: "What should I check before sending an invoice?",
        a: "Check that the invoice number is next in your sequence, the client's legal name and address are correct, each line multiplies correctly, tax is calculated on the right amount, the due date matches the agreed terms, and the bank details are current. Then save it as a PDF with a clear file name, attach any required timesheet or proof of delivery, and send it to the accounts payable contact.",
      },
    ],
    content: `
<p>A client's accounts team will usually pay an invoice quickly if they can match it, approve it and pay it without asking you anything. Missing a single detail, such as a PO number, a tax ID or a due date, is one of the most common reasons an invoice sits unpaid. This invoice checklist lists the 15 things every invoice needs, explains why each one matters, and adds the extra fields required in the UK, India and Australia.</p>

<h2>The 15-point invoice checklist</h2>
<p>Use this as a pre-send check. Items 1 to 12 belong on practically every invoice; items 13 to 15 cover tax and payment, which is where most rejections happen.</p>

<h3>Header and identification</h3>
<ol>
  <li><strong>The word "Invoice" (or "Tax Invoice").</strong> It sounds obvious, but a document titled "Statement" or with no title can be filed in the wrong place. Some tax systems, including Australia and India, require the words "Tax Invoice" for GST invoices.</li>
  <li><strong>A unique invoice number.</strong> Each invoice needs its own number, ideally sequential (INV-2026-0147). Duplicate or missing numbers confuse both your books and the client's. See our guide to <a href="/blog/invoice-numbering-system">building an invoice numbering system</a>.</li>
  <li><strong>The invoice date.</strong> The date you issue the invoice starts the payment clock for terms like Net 30.</li>
  <li><strong>The supply or delivery date.</strong> When the goods were delivered or the work was done. If you bill monthly, give the period, for example "Services 1&ndash;31 October 2026".</li>
</ol>

<h3>Who is billing whom</h3>
<ol start="5">
  <li><strong>Your business name, address and contact details.</strong> Use your legal or registered business name, plus the trading name if different, a postal address, email and phone.</li>
  <li><strong>Your business registration details where required.</strong> Limited companies often need their registered company name, and many countries require a tax ID when you are registered for VAT, GST or sales tax. Our guide to <a href="/blog/tax-id-on-invoice">tax IDs on invoices</a> covers EIN, VAT, TRN and NTN.</li>
  <li><strong>The customer's legal name and billing address.</strong> Use the name of the entity that will pay, not just your contact's name. For companies, a person's name can go on an "Attn:" line.</li>
  <li><strong>The customer's reference or PO number.</strong> Not legally required in most places, but essential for many businesses. Without it, accounts payable cannot match your invoice to an approved order; more on that in our article about <a href="/blog/po-number-on-invoice">PO numbers on invoices</a>.</li>
</ol>

<h3>What you are charging for</h3>
<ol start="9">
  <li><strong>A clear description of each item.</strong> Specific enough that someone who was not involved can tell what they are paying for. "Website work" invites questions; "Homepage redesign, 2 revision rounds, delivered 4 Nov" does not. Our list of <a href="/blog/invoice-line-item-descriptions">40 invoice line item description examples</a> has wording for most industries.</li>
  <li><strong>Quantity, unit and unit price.</strong> Hours, days, pieces, kilograms or square metres. Pick a unit that matches how you priced the job, following our guide to <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a>.</li>
  <li><strong>Line totals and a subtotal.</strong> Each line should multiply correctly (quantity &times; unit price), and the subtotal should be the sum of the lines.</li>
  <li><strong>Discounts and extra charges shown separately.</strong> Discounts, shipping, handling, travel or materials surcharges each get their own clearly labelled line.</li>
</ol>

<h3>Tax and payment</h3>
<ol start="13">
  <li><strong>Tax rate and tax amount.</strong> If you charge VAT, GST or sales tax, show the rate and the amount for each rate. If you do not charge tax, a short note avoids questions (for example "Not VAT registered" or "Reverse charge applies").</li>
  <li><strong>The total amount due, with currency.</strong> The figure the client should pay, clearly labelled. If a deposit was paid, show it and the balance due. Add the currency code (USD, GBP, INR, AUD) when there is any chance of confusion.</li>
  <li><strong>Payment terms, due date and how to pay.</strong> State the terms (Net 30, Due on receipt) and the actual due date, plus bank details, a payment link or other accepted methods. A due date written as a calendar date removes any argument about when Net 30 started.</li>
</ol>

<h2>Sample invoice with every checklist item</h2>
<table>
  <thead><tr><th>Field</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Title</td><td>INVOICE</td></tr>
    <tr><td>Invoice number</td><td>INV-2026-0147</td></tr>
    <tr><td>Invoice date</td><td>12 November 2026</td></tr>
    <tr><td>Supply period</td><td>1&ndash;31 October 2026</td></tr>
    <tr><td>From</td><td>Northlight Studio Ltd, 14 Mill Lane, Leeds LS1 4AB, hello@northlight.example, VAT No. GB123456789</td></tr>
    <tr><td>Bill to</td><td>Harbour Foods Ltd, Attn: Accounts Payable, 2 Quay Street, Hull HU1 1AA</td></tr>
    <tr><td>PO number</td><td>PO-88213</td></tr>
    <tr><td>Line 1</td><td>Monthly social media management, October 2026 &ndash; 1 month &times; &pound;900.00 = &pound;900.00</td></tr>
    <tr><td>Line 2</td><td>Product photography, 24 edited images &ndash; 24 images &times; &pound;25.00 = &pound;600.00</td></tr>
    <tr><td>Subtotal</td><td>&pound;1,500.00</td></tr>
    <tr><td>VAT 20%</td><td>&pound;300.00</td></tr>
    <tr><td>Total due</td><td>&pound;1,800.00 GBP</td></tr>
    <tr><td>Terms</td><td>Net 30 &ndash; due 12 December 2026</td></tr>
    <tr><td>Pay to</td><td>Bank transfer: account name, sort code and account number</td></tr>
  </tbody>
</table>
<p>The company name, address and VAT number above are illustrative examples only.</p>

<h2>Country-specific additions</h2>
<p>The 15 items form a solid base, but tax-registered businesses usually need a few more fields. Our guide to <a href="/blog/invoice-requirements-by-country">invoice requirements by country</a> goes deeper; here are the common ones.</p>

<h3>United Kingdom</h3>
<p>GOV.UK's list of <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what invoices must include</a> covers a unique identification number, your and the customer's names and addresses, a clear description, the supply date, the invoice date, the amounts charged, VAT if applicable and the total owed. Limited companies must use the full registered company name, and if any directors are named, all of them must be. A full VAT invoice also needs your VAT registration number and the VAT rate and amount per item or rate.</p>

<h3>India (GST)</h3>
<p>A GST tax invoice adds your GSTIN, the recipient's GSTIN for registered buyers, the place of supply, HSN or SAC codes, and the CGST/SGST or IGST rate and amount for each item.</p>

<h3>Australia (GST)</h3>
<p>The Australian Taxation Office's <a href="https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices" target="_blank" rel="noopener noreferrer">tax invoice guidance</a> requires your identity and ABN, the issue date, a description of what was sold, the GST amount (or a statement that the price includes GST) and, for sales of $1,000 or more, the buyer's identity or ABN.</p>

<h3>United States</h3>
<p>There is no federal invoice format, but if you collect sales tax, show it separately and keep invoices consistent with your state filings. Many corporate clients also require a completed W-9 on file before paying a new vendor.</p>

<h2>The pre-send check: five minutes that save weeks</h2>
<ul>
  <li><strong>Math:</strong> each line multiplies, the subtotal adds up, tax is on the right base.</li>
  <li><strong>Names:</strong> the client's legal entity name matches their PO or contract.</li>
  <li><strong>Dates:</strong> the due date matches the agreed terms and falls on a real calendar date.</li>
  <li><strong>Bank details:</strong> current, and identical to what the client has on file. Changed details should be confirmed by phone, as they are a common fraud signal for buyers.</li>
  <li><strong>Attachments:</strong> timesheet, delivery note or signed acceptance if the client requires it.</li>
  <li><strong>File:</strong> PDF, named clearly, such as "INV-2026-0147 Northlight Studio.pdf".</li>
  <li><strong>Recipient:</strong> the accounts payable inbox, not only your project contact. A short covering note helps; see our <a href="/blog/please-find-attached-invoice">"please find attached invoice" email examples</a>.</li>
</ul>

<h2>Optional extras worth adding</h2>
<p>These are not on the core checklist, but they often speed up payment or prevent disputes:</p>
<ul>
  <li><strong>Late payment terms.</strong> A short line such as "Interest may be charged on overdue invoices" sets expectations. Check what local law allows; in the UK, for example, statutory interest applies to business-to-business debts.</li>
  <li><strong>Deposit or payment history.</strong> If part was paid already, show the payment, its date and the balance due.</li>
  <li><strong>Project or job reference.</strong> Useful for clients who run several projects with you at once.</li>
  <li><strong>Contact for invoice queries.</strong> A named person and email for questions shortens the back-and-forth.</li>
  <li><strong>A thank-you note.</strong> One line at the bottom costs nothing and keeps the tone friendly.</li>
  <li><strong>Logo and consistent branding.</strong> It makes your invoice easy to spot in a pile of supplier documents.</li>
</ul>

<h2>Printable version of the checklist</h2>
<table>
  <thead><tr><th>#</th><th>Item</th><th>Done?</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Title: Invoice / Tax Invoice</td><td>&#9744;</td></tr>
    <tr><td>2</td><td>Unique, sequential invoice number</td><td>&#9744;</td></tr>
    <tr><td>3</td><td>Invoice date</td><td>&#9744;</td></tr>
    <tr><td>4</td><td>Supply date or period</td><td>&#9744;</td></tr>
    <tr><td>5</td><td>Your name, address, contact details</td><td>&#9744;</td></tr>
    <tr><td>6</td><td>Registration and tax ID (if applicable)</td><td>&#9744;</td></tr>
    <tr><td>7</td><td>Customer's legal name and billing address</td><td>&#9744;</td></tr>
    <tr><td>8</td><td>PO or customer reference</td><td>&#9744;</td></tr>
    <tr><td>9</td><td>Clear line descriptions</td><td>&#9744;</td></tr>
    <tr><td>10</td><td>Quantity, unit and unit price</td><td>&#9744;</td></tr>
    <tr><td>11</td><td>Line totals and subtotal</td><td>&#9744;</td></tr>
    <tr><td>12</td><td>Discounts and extra charges</td><td>&#9744;</td></tr>
    <tr><td>13</td><td>Tax rate and tax amount</td><td>&#9744;</td></tr>
    <tr><td>14</td><td>Total due with currency</td><td>&#9744;</td></tr>
    <tr><td>15</td><td>Terms, due date and payment details</td><td>&#9744;</td></tr>
  </tbody>
</table>

<h2>Common invoice mistakes this checklist prevents</h2>
<ul>
  <li>Re-using an invoice number after editing a cancelled invoice.</li>
  <li>Billing a contact person instead of the company that owes the money.</li>
  <li>Vague descriptions that need a phone call before approval.</li>
  <li>No due date, so the invoice sits in a queue with no urgency.</li>
  <li>Tax charged without a tax ID, or a tax ID shown with no tax line.</li>
</ul>
<p>For a longer list of errors and how to fix them, read <a href="/blog/common-invoice-mistakes">12 common invoice mistakes that delay payment</a>.</p>
<p>Our <a href="/invoice-generator">invoice generator</a> has a field for every item on this checklist, so nothing gets left off. It is free with no sign-up, and you can download each invoice as a print-ready PDF.</p>
`,
  },
  {
    slug: "quotation-validity-period",
    title: "Quotation Validity Period: How Long a Quote Should Last",
    description:
      "How long should a quotation be valid? Typical quotation validity periods by industry, how to word the validity clause, and what to do when a quote expires.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-terms-and-conditions", "quotation-format", "quote-follow-up-email"],
    faqs: [
      {
        q: "How long is a quotation normally valid for?",
        a: "Thirty days is the most common quotation validity period for general goods and services. Businesses with volatile costs such as fuel, metals or freight often use 7 to 14 days, while large projects and formal tenders may use 60 to 90 days because the buyer needs time to approve budgets. The right period is the shortest one that still gives your customer a realistic time to decide.",
      },
      {
        q: "Is a quotation legally binding after it expires?",
        a: "Generally no. A quotation is usually treated as an offer, and once the stated validity period passes, the offer lapses and the customer can no longer accept it at that price. You can still choose to honour it. If there is no stated period, an offer usually lapses after a reasonable time, which is open to argument, so stating an expiry date is safer for both sides.",
      },
      {
        q: "Can I withdraw a quote before the validity period ends?",
        a: "In many legal systems an offer can be withdrawn before it is accepted, even if it mentions a validity period, unless the customer paid for the option to keep it open. There are exceptions. In the US, a merchant's signed written offer that says it will be held open can be irrevocable for the stated time, up to three months, under the Uniform Commercial Code. Get legal advice before withdrawing a quote a client relies on.",
      },
      {
        q: "How do I write a quotation validity clause?",
        a: "State a number of days, when the period starts and the actual expiry date, for example: This quotation is valid for 30 days from the date of issue, until 12 December 2026. Prices are subject to change after this date. If certain items carry a shorter validity, such as freight or materials, name them separately so the customer knows which prices can move.",
      },
      {
        q: "What should I do when a quotation expires?",
        a: "Contact the customer before the expiry date with a short reminder. If they ask for more time after it has expired, either extend the original quote in writing with a new expiry date, or issue a revised quotation with an updated number and prices. Never quietly change prices on an expired quote without reissuing it, because the customer will compare it with the original.",
      },
    ],
    content: `
<p>Most businesses make a quote valid for 30 days. That is long enough for a customer to compare options and get approval, and short enough that your costs are unlikely to move much. The right quotation validity period depends on how fast your costs change and how long your customers take to decide, so a freight forwarder might quote for 7 days while a builder tendering for a school extension might hold prices for 90.</p>
<p>This guide covers typical validity periods by industry, how to word the clause, what the expiry date means legally, and what to do when a customer comes back after the quote has lapsed.</p>

<h2>What is a quotation validity period?</h2>
<p>A quotation validity period is the length of time during which the customer can accept your quote at the prices and terms shown. After the expiry date, you are free to revise the price, decline the work or reissue the same quote. It is usually one line near the bottom of a quotation, alongside payment and delivery terms. If you are building a quote from scratch, our <a href="/blog/quotation-format">quotation format guide</a> shows where it fits.</p>
<p>The validity period protects you from two risks: costs rising before the customer accepts, and your capacity being committed elsewhere when a customer says yes three months later.</p>

<h2>Typical quotation validity periods by industry</h2>
<p>There is no universal rule. These ranges reflect common practice and are a starting point, not a legal standard.</p>
<table>
  <thead><tr><th>Business type</th><th>Typical validity</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Freight and shipping</td><td>Up to 7 days (sometimes 24&ndash;72 hours for spot rates)</td><td>Carrier rates, fuel surcharges and currency move quickly</td></tr>
    <tr><td>Metals, fuel, electronics components</td><td>7&ndash;14 days</td><td>Commodity and supplier prices change weekly</td></tr>
    <tr><td>Trades (plumbing, electrical, roofing, painting)</td><td>14&ndash;30 days</td><td>Material prices and diary availability</td></tr>
    <tr><td>General product supply and wholesale</td><td>30 days</td><td>Matches typical supplier price-list cycles</td></tr>
    <tr><td>Professional and creative services</td><td>30&ndash;60 days</td><td>Costs are mostly your own time; clients need approval</td></tr>
    <tr><td>Software development and IT projects</td><td>30&ndash;60 days</td><td>Team availability and scope assumptions</td></tr>
    <tr><td>Construction projects and formal tenders</td><td>60&ndash;90 days or as the tender specifies</td><td>Buyer approval cycles; the tender often sets the period</td></tr>
    <tr><td>Events and catering</td><td>14&ndash;30 days, often tied to a booking deposit</td><td>Date availability and food prices</td></tr>
  </tbody>
</table>
<p>For time-sensitive industries, see our <a href="/blog/freight-quote-template">freight quote template</a>, which handles short validity and surcharges together.</p>

<h2>How to choose the right validity period</h2>
<p>Ask three questions:</p>
<ol>
  <li><strong>How fast do my costs change?</strong> If your main material rose 8% in the last quarter, a 90-day quote is a gamble.</li>
  <li><strong>How long does this customer need?</strong> A homeowner might decide in a week; a corporate buyer may need two approval meetings and a purchase order.</li>
  <li><strong>How long can I hold capacity?</strong> If accepting means you block out two weeks of a crew's time, you cannot leave that open indefinitely.</li>
</ol>
<h3>Worked example: the cost of an over-long validity period</h3>
<p>A fabricator quotes &pound;12,000 for steel railings, of which &pound;5,000 is steel. The quote is valid for 90 days. Two months later the customer accepts, but steel has risen 12%. The extra cost is 5,000 &times; 12% = &pound;600, which comes straight out of the margin. On a quote with a 20% margin (&pound;2,400), that one clause cost a quarter of the profit. A 30-day validity, or a separate shorter validity on the steel price, would have avoided it.</p>

<h2>How to word a quotation validity clause</h2>
<p>A good clause states the number of days, when the count starts and the actual expiry date. Examples you can adapt:</p>
<ul>
  <li><strong>Standard:</strong> "This quotation is valid for 30 days from the date of issue, until 12 December 2026."</li>
  <li><strong>With price change notice:</strong> "Prices are valid for 30 days from the quotation date. After this date, we may revise prices to reflect changes in material and labour costs."</li>
  <li><strong>Split validity:</strong> "Labour rates are valid for 60 days. Material prices are valid for 14 days due to supplier price changes and will be confirmed at order."</li>
  <li><strong>Subject to availability:</strong> "This quotation is valid for 14 days and is subject to scheduling availability at the time of acceptance."</li>
  <li><strong>Currency:</strong> "Prices in USD are valid for 7 days. Quotations in other currencies are recalculated at acceptance using the exchange rate on that date."</li>
</ul>
<p>Put the expiry date near the total, not only in the small print. Our guide to <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> has the full set of clauses to sit alongside it.</p>

<h2>What the validity period means legally</h2>
<p>In most common-law systems, a quotation with a clear price and scope is treated as an offer. If the customer accepts within the validity period, a contract can be formed on those terms. After it expires, the offer lapses. Where no period is stated, an offer generally lapses after a "reasonable time", which is vague enough to cause disputes, so a fixed date is better.</p>
<p>Stating a validity period does not always prevent you from withdrawing a quote early; in many systems you can withdraw an offer before it is accepted. In the US, however, a merchant's signed written offer to buy or sell goods that states it will be held open cannot be revoked during that time, up to a maximum of three months, under <a href="https://www.law.cornell.edu/ucc/2/2-205" target="_blank" rel="noopener noreferrer">UCC section 2-205 (firm offers)</a>. Rules vary by country and contract type, so treat this as general information rather than legal advice. Note also the distinction between a quote and an estimate, explained in <a href="/blog/quote-vs-estimate">quote vs estimate</a>: an estimate is an approximate figure and usually is not treated as a firm offer.</p>

<h2>What to do before and after a quote expires</h2>
<h3>Before expiry</h3>
<p>Follow up 5&ndash;7 days before the expiry date. A reminder that the price is about to lapse is a polite, genuine reason to get in touch. Our <a href="/blog/quote-follow-up-email">quote follow-up email templates</a> include an "expiring soon" version.</p>
<h3>After expiry</h3>
<p>You have three options:</p>
<ol>
  <li><strong>Extend it.</strong> Email: "We are happy to extend quotation QT-2026-0089 at the same prices until 15 January 2027." Keep this in writing.</li>
  <li><strong>Revise it.</strong> Issue a new quote with revised prices. Use a revision suffix or a new number so there is no confusion; our guide to the <a href="/blog/quotation-number-format">quotation number format</a> shows how.</li>
  <li><strong>Decline.</strong> If you are fully booked, say so and suggest a new start date.</li>
</ol>

<h2>Sample quotation footer with a validity clause</h2>
<p>Here is how the validity period sits alongside the other key terms at the bottom of a quotation:</p>
<table>
  <tbody>
    <tr><td>Quotation number</td><td>QT-2026-0089</td></tr>
    <tr><td>Quotation date</td><td>12 November 2026</td></tr>
    <tr><td>Valid until</td><td>12 December 2026 (30 days)</td></tr>
    <tr><td>Total (excl. VAT)</td><td>&pound;4,250.00</td></tr>
    <tr><td>Deposit on acceptance</td><td>30% (&pound;1,275.00)</td></tr>
    <tr><td>Material prices</td><td>Fixed for 14 days; confirmed at order after 26 November 2026</td></tr>
    <tr><td>How to accept</td><td>Sign and return, or reply by email quoting QT-2026-0089</td></tr>
  </tbody>
</table>
<p>The "Valid until" row is the one customers actually read, so give it a full calendar date rather than relying on a sentence in the small print.</p>

<h2>Validity periods for tenders and large projects</h2>
<p>Public sector and corporate tenders often set the validity period for you, for example "Tenders must remain open for acceptance for 90 days from the closing date." In that case, use the period the tender documents require; a shorter one may make your bid non-compliant. To manage the risk of holding prices that long:</p>
<ul>
  <li>Ask your key suppliers for matching validity on their quotes to you.</li>
  <li>Include a price adjustment clause for specified materials if the tender allows it.</li>
  <li>Build a contingency into rates that are likely to move.</li>
  <li>Track every open tender with its expiry date so you know what capacity you have committed.</li>
</ul>

<h2>Validity for recurring and retainer quotes</h2>
<p>When you quote an ongoing service, such as monthly cleaning or a marketing retainer, the validity period covers the time to accept, not how long the price lasts once the service starts. Make that clear with two separate statements: "This quotation is valid for acceptance until 12 December 2026" and "Rates are fixed for 12 months from the start date and reviewed annually." Customers then know both when to decide and when to expect a price review.</p>

<h2>Common mistakes with quotation validity</h2>
<ul>
  <li><strong>No validity at all.</strong> Customers may try to accept a year-old price.</li>
  <li><strong>"Valid for 30 days" with no start date.</strong> Thirty days from what? Give the end date.</li>
  <li><strong>A validity period longer than your supplier's.</strong> If your supplier holds prices for 14 days, quoting for 60 means you carry the risk.</li>
  <li><strong>Ignoring exchange rates</strong> when quoting in a foreign currency.</li>
  <li><strong>Silently honouring expired quotes</strong> for some customers and not others, which makes pricing inconsistent.</li>
</ul>
<p>When the customer accepts, you can turn the quote into a matching invoice in our <a href="/invoice-generator">free invoice generator</a>, carrying across the line items and quotation number. It needs no sign-up and downloads as a PDF.</p>
`,
  },
  {
    slug: "quotation-terms-and-conditions",
    title: "Quotation Terms and Conditions: Examples to Copy",
    description:
      "Quotation terms and conditions examples to copy: validity, scope, payment, deposits, variations, cancellation and acceptance clauses, with industry versions.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-validity-period", "invoice-terms-and-conditions", "quotation-format"],
    faqs: [
      {
        q: "What terms and conditions should be on a quotation?",
        a: "The core terms are validity period, scope of work and exclusions, prices and whether tax is included, payment terms and any deposit, how variations are priced, the expected timeline, cancellation terms and how the customer accepts the quote. Depending on the work, you may add warranty, delivery, client responsibilities and intellectual property clauses. Keep them short and specific to the job rather than pasting long generic text.",
      },
      {
        q: "Are terms and conditions on a quote legally binding?",
        a: "They can become part of the contract if the customer accepts the quote with the terms included or clearly referenced before acceptance. Terms added later, for example only on the final invoice, are much harder to rely on. Consumer protection laws can also override some terms, such as unfair cancellation fees. For significant contracts, have a lawyer review your standard terms once and reuse them.",
      },
      {
        q: "How do I write a payment terms clause on a quotation?",
        a: "State the deposit, stage payments and final payment as percentages or amounts, with the trigger for each. For example: 30 percent deposit on acceptance, 40 percent on completion of first fix, balance within 14 days of completion. Add accepted payment methods and any late payment charges. Clear payment terms on the quote mean the invoices that follow simply carry them out.",
      },
      {
        q: "Should a quotation include a cancellation policy?",
        a: "Yes, especially if you buy materials, book dates or turn away other work once a quote is accepted. Explain what the customer pays if they cancel at different stages, such as losing the deposit or paying for materials already ordered. Consumer sales may have statutory cancellation rights, such as 14 days for many off-premises and distance contracts in the UK, which your terms cannot remove.",
      },
      {
        q: "Can I put my terms and conditions on a separate page?",
        a: "Yes. Many businesses put the key terms (validity, payment, deposit) on the quote itself and attach full terms as a second page or link to them. What matters is that the customer can see the terms before accepting, and that the quote clearly says they apply, for example: This quotation is subject to our terms of business attached.",
      },
    ],
    content: `
<p>Imagine a customer accepts your quote, you order materials, and two weeks later they cancel and ask for the deposit back. Whether you keep it depends almost entirely on what your quotation terms and conditions said. Good terms set out what is included, how and when the customer pays, what happens if the scope changes, and how either side can cancel, all before anyone commits.</p>
<p>Below are copy-ready quotation terms and conditions examples, grouped by clause, followed by versions for construction, web design, catering and product supply. Adapt them to your business. This is general information, not legal advice; for high-value contracts, have your standard terms reviewed by a lawyer.</p>

<h2>Where terms go on a quotation</h2>
<p>Put the four terms customers care about most (validity, total price, deposit and payment schedule) on the first page near the total. Put the rest in a "Terms and conditions" section at the end or on an attached page, and reference it: "This quotation is subject to the terms and conditions below." Our <a href="/blog/quotation-format">quotation format guide</a> shows a complete layout.</p>

<h2>Quotation terms and conditions examples, clause by clause</h2>

<h3>1. Validity</h3>
<p>"This quotation is valid for 30 days from the date of issue, until 12 December 2026. After this date prices may be revised."</p>
<p>Choosing the right number of days is covered in our guide to the <a href="/blog/quotation-validity-period">quotation validity period</a>.</p>

<h3>2. Scope of work</h3>
<p>"This quotation covers only the items listed above. Any work or materials not listed are excluded and will be quoted separately."</p>

<h3>3. Exclusions</h3>
<p>"Exclusions: removal of hazardous materials, structural alterations, planning or permit fees, redecoration after electrical work, and making good beyond the immediate work area."</p>
<p>Exclusions prevent most scope disputes. List the things customers commonly assume are included.</p>

<h3>4. Prices and tax</h3>
<ul>
  <li>"All prices are in GBP and exclude VAT, which will be added at the prevailing rate."</li>
  <li>"Prices include GST at 10%."</li>
  <li>"Prices are based on the quantities stated. If actual quantities differ, the final invoice will be adjusted at the unit rates shown."</li>
</ul>

<h3>5. Deposit and payment terms</h3>
<ul>
  <li>"A deposit of 30% is payable on acceptance. Work will be scheduled once the deposit is received."</li>
  <li>"Stage payments: 30% on acceptance, 40% on completion of first fix, 30% on completion."</li>
  <li>"Invoices are payable within 14 days of the invoice date by bank transfer."</li>
  <li>"Late payments may incur interest as permitted by law."</li>
</ul>
<p>Once accepted, the deposit is billed with a separate invoice; see our guide to the <a href="/blog/deposit-invoice">deposit invoice</a> for the layout and wording.</p>

<h3>6. Variations and extra work</h3>
<p>"Any changes to the scope requested after acceptance will be confirmed in writing with a price before the work is carried out. Additional work will be charged at &pound;45 per hour plus materials at cost plus 15%."</p>

<h3>7. Timeline</h3>
<p>"Estimated start date: week commencing 18 January 2027, subject to receipt of the deposit and weather conditions. Completion is estimated at 10 working days. Dates are estimates and not guaranteed unless agreed in writing."</p>

<h3>8. Client responsibilities</h3>
<p>"The client will provide access to the property between 8am and 5pm, a power supply and parking for one vehicle. Delays caused by lack of access may be charged."</p>

<h3>9. Delivery (for goods)</h3>
<p>"Delivery within 5&ndash;7 working days of order to the address stated. Delivery charges are shown separately. Risk passes to the buyer on delivery; ownership passes on full payment."</p>

<h3>10. Warranty</h3>
<p>"Workmanship is guaranteed for 12 months from completion. Manufacturer warranties apply to supplied products. The guarantee does not cover damage caused by misuse, accident or alteration by others."</p>

<h3>11. Cancellation</h3>
<p>"If the client cancels after acceptance, the deposit is non-refundable to the extent it covers materials ordered and time reserved. Cancellations within 7 days of the start date will be charged at 25% of the quoted price."</p>
<p>Cancellation fees must be reasonable and must respect consumer rights. In the UK, many contracts made away from business premises or at a distance with consumers carry a 14-day cancellation right under the <a href="https://www.legislation.gov.uk/uksi/2013/3134/contents" target="_blank" rel="noopener noreferrer">Consumer Contracts Regulations 2013</a>. In the US, the FTC's <a href="https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help" target="_blank" rel="noopener noreferrer">Cooling-Off Rule</a> gives buyers three business days to cancel certain sales made at their home of $25 or more, or at temporary locations of $130 or more. Your terms cannot remove these rights.</p>

<h3>12. Acceptance</h3>
<p>"To accept this quotation, sign and return it, or confirm by email quoting reference QT-2026-0112. Acceptance confirms agreement to these terms."</p>

<h3>13. Intellectual property (creative and digital work)</h3>
<p>"Copyright in final deliverables transfers to the client on payment in full. We retain the right to show the work in our portfolio unless agreed otherwise. Draft concepts not selected remain our property."</p>

<h3>14. Limitation of liability</h3>
<p>"Our total liability under this agreement is limited to the value of the quotation, except where the law does not allow liability to be limited."</p>

<h2>Industry versions you can copy</h2>

<h3>Construction and trades</h3>
<ul>
  <li>"This quotation is based on a site visit on 5 November 2026. Hidden defects found after work starts (for example rotten joists or asbestos) will be quoted as a variation."</li>
  <li>"Skip hire and waste removal are included up to one 8-yard skip."</li>
  <li>"Payment: 25% deposit, balance on completion within 7 days."</li>
</ul>
<p>Full layouts are in our <a href="/blog/construction-quotation-format">construction quotation format</a> guide.</p>

<h3>Web design and software</h3>
<ul>
  <li>"Includes design and build of up to 6 pages and 2 rounds of revisions per page. Further revisions are charged at $75 per hour."</li>
  <li>"The client supplies all text and images by 1 December 2026. Delays in content push the launch date back by the same period."</li>
  <li>"Hosting, domain registration and third-party licences are not included."</li>
  <li>"Payment: 50% on acceptance, 50% before launch."</li>
</ul>
<p>See our <a href="/blog/web-design-quotation-template">web design quotation template</a> for a complete example.</p>

<h3>Catering and events</h3>
<ul>
  <li>"Prices are per head for a minimum of 50 guests. Final numbers must be confirmed 7 days before the event; you will be charged for the confirmed number or actual attendance, whichever is higher."</li>
  <li>"Date secured on receipt of a 30% deposit."</li>
  <li>"Menu prices may change if the event is moved to a date more than 60 days later."</li>
</ul>

<h3>Product supply and wholesale</h3>
<ul>
  <li>"Minimum order quantity: 200 units per SKU."</li>
  <li>"Prices are ex-works; freight and insurance will be quoted separately."</li>
  <li>"Payment 30 days from invoice date for approved accounts; proforma payment for new customers."</li>
  <li>"Goods remain our property until paid for in full."</li>
</ul>

<h2>A short-form set of terms for small jobs</h2>
<p>Not every quote needs 14 clauses. For a small, low-risk job, five lines often do the work:</p>
<ol>
  <li>"This quotation is valid for 30 days, until [date]."</li>
  <li>"Price covers the items listed only; anything else will be quoted separately."</li>
  <li>"Prices exclude VAT / sales tax, which will be added at the applicable rate."</li>
  <li>"Payment due within 7 days of completion by bank transfer."</li>
  <li>"Reply to this email or sign below to accept."</li>
</ol>
<p>Add deposit and cancellation clauses once the job involves ordering materials or reserving dates.</p>

<h2>How to get terms accepted (and prove it)</h2>
<p>Terms only help if you can show the customer agreed to them. Practical ways to do that:</p>
<ul>
  <li><strong>Signature block</strong> on the quote: name, signature, date and "I accept the quotation and terms above."</li>
  <li><strong>Email acceptance</strong> that quotes the quotation number. Save the email with the job file.</li>
  <li><strong>Deposit payment</strong> referencing the quote, combined with a statement that payment of the deposit confirms acceptance.</li>
  <li><strong>Online acceptance</strong> through a link or e-signature tool, which records the date and time.</li>
</ul>
<p>Whichever you use, keep a copy of the exact version the customer accepted, including the terms page.</p>

<h2>Quotation terms vs invoice terms</h2>
<p>Quotation terms set expectations before work starts; invoice terms remind the customer how to pay what they already agreed to. They should match: if the quote said "balance within 14 days of completion", the final invoice should say "Payment due within 14 days" and give the actual date. Our guide to <a href="/blog/invoice-terms-and-conditions">invoice terms and conditions</a> covers the invoice side. For bigger engagements, a full <a href="/blog/freelance-contract-template">freelance contract</a> can sit behind the quote.</p>

<h2>Mistakes to avoid</h2>
<ul>
  <li><strong>Pasting 3 pages of generic legal text.</strong> Customers skim it, and terms that do not fit your business can be unenforceable or confusing.</li>
  <li><strong>Terms that appear only on the invoice.</strong> Customers must see them before accepting.</li>
  <li><strong>Vague exclusions</strong> like "extras not included". Name them.</li>
  <li><strong>Unreasonable cancellation fees</strong> that exceed your real losses, which consumer law may not allow.</li>
  <li><strong>No acceptance method.</strong> Say how acceptance happens and keep the evidence.</li>
</ul>
<p>When the quote is accepted, create the matching deposit or final invoice in our <a href="/invoice-generator">free invoice generator</a> and paste your payment terms into the notes field. There is nothing to sign up for, and the invoice saves as a PDF.</p>
`,
  },
];
