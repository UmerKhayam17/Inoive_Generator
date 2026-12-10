import type { PostDraft } from "../blog";

export const PAYMENTS_2026_F_POSTS: PostDraft[] = [
  {
    slug: "stripe-fees",
    title: "Stripe Fees 2026: Card, Invoicing and International Costs",
    description:
      "Stripe fees in 2026 explained: 2.9% + 30¢ card rate, Stripe Invoicing fee, international card fee, ACH, disputes and payouts, with a worked invoice example.",
    category: "payments",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: ["stripe-invoicing-guide"],
    faqs: [
      {
        q: "How much does Stripe charge per transaction in 2026?",
        a: "Stripe's standard US pricing as of 2026 is 2.9% plus 30 cents per successful domestic card transaction. International cards add 1.5%, and a further 1% applies if currency conversion is needed. Manually entered cards add 0.5%. There are no setup or monthly fees on standard pricing, so you only pay when a payment succeeds. Businesses with large volumes can ask Stripe about custom pricing.",
      },
      {
        q: "What is the Stripe invoicing fee?",
        a: "Stripe Invoicing charges 0.4% per paid invoice on the Starter plan and 0.5% per paid invoice on the Plus plan, which also includes quotes. Stripe says Invoicing has no fixed fees or setup costs, but normal Stripe Payments pricing applies on top. So a card-paid invoice costs the card fee (2.9% + 30 cents domestic) plus the invoicing percentage.",
      },
      {
        q: "What is Stripe's international card fee?",
        a: "Stripe adds 1.5% to the standard rate for international cards, meaning cards issued outside your Stripe account's country. If the payment also needs currency conversion, Stripe adds another 1%. For a US business, a foreign card that needs conversion would cost 2.9% + 1.5% + 1% = 5.4% plus 30 cents. Invoicing clients in your own currency can avoid the conversion portion.",
      },
      {
        q: "How much does Stripe charge for ACH payments?",
        a: "Stripe's US pricing page lists ACH Direct Debit at 0.8%, capped at $5.00 per payment. That cap makes ACH much cheaper than cards on larger invoices. Any invoice above $625 hits the cap, because 0.8% of $625 is exactly $5. ACH payments take longer to settle than cards, so they suit B2B invoices where speed matters less than cost.",
      },
      {
        q: "Does Stripe charge a fee for disputes or chargebacks?",
        a: "Yes. Stripe's pricing page lists a $15 dispute fee for each dispute received, plus a separate $15 fee if you counter the dispute manually. Stripe states the countered fee is returned if you win the dispute. Clear invoices, signed scopes and delivery records reduce disputes and improve your chances of winning the ones you do receive.",
      },
      {
        q: "Does Stripe refund fees on refunds?",
        a: "Stripe's pricing page does not promise to return the processing fee when you refund a customer, and many businesses find the original fee is kept. Check your Dashboard for how refunds show on your account. Because of this, issuing partial credits or a credit note on a future invoice can sometimes be cheaper than refunding a card payment and charging it again.",
      },
      {
        q: "How much do Stripe Instant Payouts cost?",
        a: "Stripe lists Instant Payouts in the US at 1.5% of the payout amount with a 50-cent minimum. Standard payouts on Stripe's normal schedule are free. Instant Payouts are useful in a cash crunch, but on a $5,000 payout the fee is $75, so most businesses keep standard payouts and plan cash flow around them instead.",
      },
      {
        q: "Can I pass Stripe fees on to my customers?",
        a: "Sometimes. Many businesses simply build processing costs into their prices. Adding a surcharge to card payments is restricted by card network rules and, in some US states, by state law, and surcharges generally cannot apply to debit cards. Offering a cheaper payment method, such as ACH, or a small discount for paying by bank is often simpler and more client-friendly than a surcharge.",
      },
      {
        q: "Is Stripe cheaper than PayPal?",
        a: "For typical US card payments, Stripe's 2.9% + 30 cents is lower than PayPal's 3.49% + 49 cents for PayPal Checkout, and close to PayPal's 2.99% + 49 cents for standard cards on invoices. PayPal has the advantage that many buyers already have accounts. For bank payments, Stripe ACH (0.8%, $5 cap) and PayPal invoice bank payments (1%, $10 cap) are both cheap on large invoices.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Stripe fees in the US as of 2026 start at 2.9% + 30¢ per successful domestic card payment. International cards add 1.5%, currency conversion adds 1%, and Stripe Invoicing adds 0.4% per paid invoice (Starter). ACH Direct Debit costs 0.8% capped at $5. Disputes cost $15, and Instant Payouts cost 1.5%.</p>

<p>Stripe fees are simple on the surface, but the real cost of a payment depends on how the client pays, where their card was issued and whether you send the bill through Stripe Invoicing. This guide breaks down every Stripe fee a small business or freelancer is likely to meet, shows a worked example with real arithmetic, and explains how to keep the total down. If you want to bill first and collect through Stripe afterwards, you can build the invoice in our <a href="/invoice-generator">free invoice generator</a> and add your payment link.</p>

<h2>Stripe Fees at a Glance (US, 2026)</h2>

<p>The table lists Stripe's standard US pricing as published on its pricing page in October 2026. Stripe also offers custom pricing for large volumes, and other countries have different rates.</p>

<table>
<thead>
<tr><th>Fee</th><th>Standard US rate</th><th>When it applies</th></tr>
</thead>
<tbody>
<tr><td>Domestic card payment</td><td>2.9% + 30¢</td><td>Every successful payment by a US-issued card</td></tr>
<tr><td>International card</td><td>+1.5%</td><td>Card issued outside the US</td></tr>
<tr><td>Currency conversion</td><td>+1%</td><td>Charge currency differs from your payout currency</td></tr>
<tr><td>Manually entered card</td><td>+0.5%</td><td>Card keyed in rather than entered by the customer</td></tr>
<tr><td>ACH Direct Debit</td><td>0.8%, capped at $5.00</td><td>Bank debit payments</td></tr>
<tr><td>Stripe Invoicing, Starter</td><td>0.4% per paid invoice</td><td>Invoices sent through Stripe Invoicing</td></tr>
<tr><td>Stripe Invoicing, Plus</td><td>0.5% per paid invoice</td><td>Plus plan, which includes quotes</td></tr>
<tr><td>Dispute received</td><td>$15.00</td><td>Each chargeback filed</td></tr>
<tr><td>Dispute countered</td><td>$15.00 (returned if you win)</td><td>When you respond to a dispute manually</td></tr>
<tr><td>Instant Payouts</td><td>1.5% of payout, 50¢ minimum</td><td>Optional faster payouts; standard payouts are free</td></tr>
</tbody>
</table>

<p>Stripe can change these rates, so confirm them on the <a href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">Stripe pricing page</a> before you set your own prices.</p>

<h2>Stripe Card Processing Fees Explained</h2>

<p>The core Stripe fee is 2.9% of the payment plus a fixed 30 cents. The percentage scales with the payment size, while the 30 cents matters most on small transactions. On a $10 payment, the fixed fee alone is 3% of the total; on a $1,000 payment it is 0.03%.</p>

<p>There are no setup fees, monthly fees or minimums on standard pricing. You only pay when a payment succeeds. That is one of the reasons small businesses choose a payment processor like Stripe over a traditional merchant account; our guide to merchant accounts vs payment processors explains the trade-off.</p>

<h3>Manual card entry</h3>

<p>If you type a client's card number into your Dashboard instead of letting them pay through a checkout page or invoice, Stripe adds 0.5%. Sending a payment link or invoice avoids this and is safer, because you never handle the card number yourself.</p>

<h3>Effective Stripe fee rates on small vs large payments</h3>

<p>Because of the fixed 30 cents, the effective percentage you pay falls as payments get larger. ACH works the other way round on big invoices, because the $5 cap kicks in. The table uses Stripe's published US rates as of October 2026.</p>

<table>
<thead>
<tr><th>Payment amount</th><th>Domestic card fee</th><th>Effective card rate</th><th>ACH fee (0.8%, $5 cap)</th><th>Effective ACH rate</th></tr>
</thead>
<tbody>
<tr><td>$10</td><td>$0.29 + $0.30 = $0.59</td><td>5.9%</td><td>$0.08</td><td>0.8%</td></tr>
<tr><td>$100</td><td>$2.90 + $0.30 = $3.20</td><td>3.2%</td><td>$0.80</td><td>0.8%</td></tr>
<tr><td>$1,000</td><td>$29.00 + $0.30 = $29.30</td><td>2.93%</td><td>$8.00, capped at $5.00</td><td>0.5%</td></tr>
<tr><td>$10,000</td><td>$290.00 + $0.30 = $290.30</td><td>2.90%</td><td>$80.00, capped at $5.00</td><td>0.05%</td></tr>
</tbody>
</table>

<p>Two practical conclusions follow. If you sell low-priced items, the fixed fee is your biggest cost, so a minimum order value or bundled pricing helps. If you send large B2B invoices, steering clients to ACH can cut your processing cost to a fraction of a percent. On a $10,000 invoice the difference between card and ACH is $285.30, which is often more than a client would expect you to absorb. Many businesses accept cards for convenience on small invoices and list ACH as the preferred method above a set amount, such as $1,000, on their payment terms.</p>

<h2>Stripe Invoicing Fee: What You Pay on Top</h2>

<p>Stripe Invoicing is a separate product for sending invoices with a hosted payment page, reminders and automatic reconciliation. Stripe's invoicing pricing page lists two plans:</p>

<ul>
<li><strong>Starter:</strong> 0.4% per paid invoice.</li>
<li><strong>Plus:</strong> 0.5% per paid invoice, including quotes.</li>
</ul>

<p>Stripe states that Invoicing "has no fixed fees or setup costs, but Stripe Payments pricing will apply." In other words, the invoicing fee stacks on top of the card or ACH fee. You only pay it when the invoice is paid. See <a href="https://stripe.com/invoicing/pricing" target="_blank" rel="noopener noreferrer">Stripe's invoicing pricing</a> for current plan details, and our <a href="/blog/stripe-invoicing-guide">Stripe invoicing guide</a> for the setup steps.</p>

<p>An alternative many freelancers use is to create the invoice elsewhere and include a Stripe Payment Link. You pay the normal payment fee but not the Invoicing percentage, although you lose Stripe's automatic invoice tracking.</p>

<h2>Stripe International Card Fee and Currency Conversion</h2>

<p>Selling to clients abroad is where Stripe fees climb. A US Stripe account pays an extra 1.5% when the card was issued outside the US, and another 1% if the charge needs converting to your payout currency. Stacked together, an international card with conversion costs 2.9% + 1.5% + 1% = 5.4% plus 30 cents.</p>

<p>Two ways to reduce this:</p>

<ul>
<li><strong>Invoice in your own currency.</strong> If you bill a UK client in US dollars, the conversion usually happens on the client's side, so you avoid Stripe's 1% conversion fee, although the 1.5% international card fee still applies.</li>
<li><strong>Offer a bank transfer option.</strong> For larger cross-border invoices, an international bank transfer or a multi-currency account can be cheaper. Our guide to cross-border payment fees compares the options, and our post on how long a wire transfer takes covers the timing.</li>
</ul>

<h2>Worked Example: Stripe Fees on a $2,500 Invoice</h2>

<p>A US web developer sends a $2,500 invoice through Stripe Invoicing on the Starter plan. Here is what the client's payment method does to the cost, using Stripe's published October 2026 rates.</p>

<table>
<thead>
<tr><th>Scenario</th><th>Payment fee</th><th>Invoicing fee (0.4%)</th><th>Total fee</th><th>You receive</th></tr>
</thead>
<tbody>
<tr><td>US card</td><td>($2,500 × 2.9%) + $0.30 = $72.50 + $0.30 = $72.80</td><td>$10.00</td><td>$82.80</td><td>$2,417.20</td></tr>
<tr><td>Foreign card, billed in USD</td><td>$72.80 + ($2,500 × 1.5%) = $72.80 + $37.50 = $110.30</td><td>$10.00</td><td>$120.30</td><td>$2,379.70</td></tr>
<tr><td>Foreign card, needs conversion</td><td>$110.30 + ($2,500 × 1%) = $110.30 + $25.00 = $135.30</td><td>$10.00</td><td>$145.30</td><td>$2,354.70</td></tr>
<tr><td>ACH Direct Debit</td><td>$2,500 × 0.8% = $20.00, capped at $5.00</td><td>$10.00</td><td>$15.00</td><td>$2,485.00</td></tr>
</tbody>
</table>

<p>Two lessons stand out. First, on a domestic invoice of this size, ACH saves $67.80 compared with a card. Second, an international card with conversion costs almost $63 more than a domestic card on the same invoice. If the developer then chose an Instant Payout of the ACH proceeds, Stripe's 1.5% fee would add $2,485 × 1.5% = $37.275, rounded to $37.28, which wipes out more than half of the ACH saving. Standard payouts are free.</p>

<h2>Other Stripe Fees to Know</h2>

<h3>Disputes and chargebacks</h3>

<p>Stripe charges $15 when a dispute is received, and another $15 if you counter it manually. The countered fee is returned for won disputes only. The best defence is a paper trail: an invoice that names the deliverables, a signed scope, and proof of delivery. Our <a href="/blog/statement-of-work-template">statement of work template</a> helps you define the work up front.</p>

<h3>Payouts</h3>

<p>Standard payouts to your bank account are free and follow Stripe's payout schedule. Instant Payouts cost 1.5% of the payout with a 50-cent minimum in the US. Treat Instant Payouts as an emergency tool rather than a habit.</p>

<h3>Refunds</h3>

<p>Stripe's pricing page does not promise to return the original processing fee when you refund a payment, so plan as if a refund costs you the fee you already paid. For partial adjustments, a credit on the next invoice is often cheaper; see our <a href="/blog/credit-note-guide">credit note guide</a>.</p>

<h2>How to Reduce Your Stripe Fees: 7 Steps</h2>

<ol>
<li><strong>Turn on ACH for large invoices.</strong> With a $5 cap, ACH costs the same on a $700 invoice as on a $70,000 one. Our guide on how to accept ACH payments covers the setup.</li>
<li><strong>Bill international clients in your currency</strong> where your contract allows, to avoid the 1% conversion fee.</li>
<li><strong>Use payment links instead of keying cards</strong> to avoid the 0.5% manual entry surcharge.</li>
<li><strong>Decide whether you need Stripe Invoicing.</strong> If you already create invoices elsewhere, a Payment Link can avoid the 0.4% invoicing fee.</li>
<li><strong>Use deposits and milestones.</strong> Splitting work into milestone payments does not cut percentage fees, but it reduces the risk of a large disputed charge.</li>
<li><strong>Avoid Instant Payouts</strong> by keeping a small cash buffer instead.</li>
<li><strong>Price fees in transparently.</strong> If you want to add a card surcharge, check the credit card surcharge rules first, or offer a small discount for paying by bank instead.</li>
</ol>

<h2>Stripe Fees vs PayPal and Square</h2>

<p>For standard US card payments, Stripe's 2.9% + 30¢ sits below PayPal Checkout's 3.49% + 49¢ and close to PayPal's 2.99% + 49¢ rate for cards on invoices, according to each company's published US pricing as of 2026. PayPal's advantage is that many buyers already hold PayPal accounts. Our full comparisons, Stripe vs PayPal and Stripe vs Square, go deeper. If you are weighing personal payment apps, compare PayPal goods and services vs friends and family and our breakdown of Venmo business fees.</p>

<h2>Recording Stripe Fees in Your Books</h2>

<p>Stripe deposits the net amount, not the invoice total. To keep your books accurate, record the full invoice amount as income and the Stripe fee as a separate expense (often categorised as merchant or bank fees). That way your revenue matches your invoices, and the fee is a deductible business cost. Matching each payout to the invoices it contains is called cash application; our guide to <a href="/blog/bank-reconciliation">bank reconciliation</a> shows how to do it monthly.</p>

<p>Using the US card scenario from the worked example above, the entries look like this:</p>

<ul>
<li>Invoice issued: accounts receivable $2,500, sales income $2,500.</li>
<li>Payment received in Stripe: Stripe clearing balance $2,417.20, Stripe fees expense $82.80, accounts receivable cleared by $2,500.</li>
<li>Payout to bank: bank account $2,417.20, Stripe clearing balance reduced by $2,417.20.</li>
</ul>

<p>Check: $2,417.20 + $82.80 = $2,500, so the invoice is fully settled and the fee is visible as its own cost line. When a payout covers several invoices, list each invoice and its fee in the payout report before you post it, so a single deposit never hides a short payment.</p>

<h2>Create a Stripe-Ready Invoice</h2>

<p>Stripe fees are predictable once you know the layers: 2.9% + 30¢ for domestic cards, extra for international cards and conversion, 0.4% for Stripe Invoicing, and a capped 0.8% for ACH. Give clients a low-cost bank option for large bills and keep cards for convenience. Build a clear, numbered invoice in our <a href="/invoice-generator">free invoice generator</a>, pick a clean design from our <a href="/invoice-templates/modern">modern invoice template</a>, and add your Stripe payment link so clients can pay in one click. No sign-up is needed, and your PDF invoice is ready to send in a few minutes.</p>
`,
  },
];
