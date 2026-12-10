import type { PostDraft } from "../blog";

export const RECEIVABLES_2026_POSTS: PostDraft[] = [
  {
    slug: "bank-reconciliation",
    title: "Bank Reconciliation: How to Match Invoices and Payments",
    description:
      "Learn bank reconciliation step by step: match invoices and payments to your bank statement, fix timing differences and catch errors before month-end.",
    category: "guides",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["remittance-advice"],
    faqs: [
      {
        q: "What is bank reconciliation in simple terms?",
        a: "Bank reconciliation is the process of comparing the cash balance in your books with the balance on your bank statement for the same date, then explaining every difference. Differences usually come from timing, such as deposits in transit or checks not yet cleared, or from items you have not recorded yet, such as bank fees. When every difference is explained, the two balances agree and your cash figure can be trusted.",
      },
      {
        q: "How often should a small business reconcile its bank account?",
        a: "At least once a month, as part of closing the month. Businesses with many daily transactions, tight cash or several payment channels often reconcile weekly or even daily, because small gaps are much easier to trace while the details are fresh. Waiting a quarter or a year turns a one-hour job into a forensic exercise and lets errors, duplicate payments and fraud go unnoticed for too long.",
      },
      {
        q: "What is the difference between bank reconciliation and cash application?",
        a: "Cash application matches each customer payment to the specific invoices it pays, so the accounts receivable ledger shows which invoices are settled. Bank reconciliation checks that the total cash in your books agrees with the bank statement. You need both. Cash application can be perfect while the bank account is unreconciled, for example when a bank fee or a supplier payment was never recorded.",
      },
      {
        q: "What are deposits in transit and outstanding checks?",
        a: "A deposit in transit is money you have recorded as received but the bank has not yet credited, such as a check deposited after the statement cut-off. An outstanding check is a payment you have recorded but the payee has not yet cashed. Both are timing differences: they appear on one side only for a few days and should clear on the next statement.",
      },
      {
        q: "Why is my bank balance different from my accounting balance?",
        a: "The usual causes are timing differences, bank fees or interest you have not recorded, customer payments received short because of transfer charges, payments posted to the wrong account, duplicated entries and simple typing errors such as transposed digits. Work through the statement line by line, tick off matched items and list everything left over. Each leftover item will fall into one of these groups.",
      },
      {
        q: "How do I reconcile a payment that covers several invoices?",
        a: "Find the remittance advice or payment reference that lists the invoices being paid, add up those invoice balances and confirm the total equals the deposit. Record one receipt in your books that is applied across all of the invoices. If no remittance arrives, ask the customer which invoice numbers the payment covers rather than guessing, because a wrong allocation will confuse later statements.",
      },
      {
        q: "Does a free invoice generator reconcile my bank account?",
        a: "No. A browser-based invoice generator such as ours creates PDF invoices with line items, tax, discounts, amount paid and balance due, but it does not connect to your bank, track payments or reconcile anything. Keep a record of each invoice you issue in your accounting software or a spreadsheet, then reconcile those records against your bank statement each month.",
      },
      {
        q: "What should I do with a difference I cannot explain?",
        a: "Do not force the balance by posting a plug entry and moving on. Note the amount, check whether it equals a single transaction or is divisible by nine, which often signals a transposition error, and review the previous month's reconciliation. If it remains unexplained, ask your bookkeeper or accountant to review it before you close the month, and keep a written note of the investigation.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Bank reconciliation means comparing your recorded cash balance with your bank statement for the same date and explaining every difference. You match each invoice payment and expense to a bank line, adjust your books for fees or missing entries, list timing items such as deposits in transit, and confirm both balances agree.</p>

<p>Sending invoices is only half of getting paid. The other half is knowing, with certainty, which invoices have actually turned into cash in your bank account. Bank reconciliation is the monthly habit that gives you that certainty. It catches customer payments that went unnoticed, bank fees nobody recorded, duplicate supplier payments and the occasional fraudulent debit. This guide walks through the process step by step, shows a worked example with real arithmetic, and ends with a checklist you can reuse every month.</p>

<h2>What is bank reconciliation?</h2>
<p>A bank reconciliation is a short report, usually one page, that starts with the closing balance on your bank statement, adjusts it for items the bank has not processed yet, and arrives at the same figure as the cash account in your books. If the two figures match after adjustments, the account is reconciled. If they do not, there is an error or an unrecorded transaction somewhere, and the reconciliation tells you roughly where to look.</p>
<p>For a business that invoices customers, most of the work is on the money-in side: matching deposits to the invoices they pay. That matching step is called cash application in accounts receivable, and it feeds the reconciliation. If your receipts are applied correctly, the bank reconciliation is mostly a matter of ticking off lines.</p>

<h2>Why bank reconciliation matters for invoicing</h2>
<ul>
<li><strong>Accurate receivables.</strong> An invoice marked unpaid when the money has arrived leads to embarrassing reminders. An invoice marked paid when the money never arrived means lost revenue.</li>
<li><strong>Reliable cash figures.</strong> Your cash forecast is only as good as the opening balance it starts from.</li>
<li><strong>Error and fraud detection.</strong> Unfamiliar debits, altered payee details and duplicate payments surface quickly when someone looks at every line each month.</li>
<li><strong>Clean tax records.</strong> Tax authorities expect your books to be supported by source documents. The IRS guidance on <a href="https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" target="_blank" rel="noopener noreferrer">business recordkeeping</a> lists bank statements and deposit records among the documents that support gross receipts.</li>
<li><strong>A faster month-end close.</strong> Reconciled cash is usually the first item on any month-end close checklist, because many other balances depend on it.</li>
</ul>

<h2>What you need before you start</h2>
<p>Gather these items for the period you are reconciling:</p>
<ul>
<li>The bank statement (or a transaction export) covering the full month, plus the closing balance on the last day.</li>
<li>Your cash account ledger for the same dates, from accounting software or your cash book spreadsheet.</li>
<li>A list of invoices issued and their status, ideally your <a href="/blog/accounts-receivable-aging-report">accounts receivable aging report</a> as of the month-end date.</li>
<li>Remittance advices and payment confirmations received from customers.</li>
<li>Last month's reconciliation, so you can check that its outstanding items have now cleared.</li>
</ul>

<h2>How to do a bank reconciliation, step by step</h2>
<ol>
<li><strong>Pick the date and lock both balances.</strong> Note the bank statement closing balance and the book cash balance at the same date. Do not mix a statement dated the 30th with a ledger run on the 3rd of the next month.</li>
<li><strong>Clear last month's open items.</strong> Each deposit in transit and outstanding check from last month should appear on this month's statement. Tick them off. Anything still open after several weeks needs follow-up.</li>
<li><strong>Match deposits to recorded receipts.</strong> Go down the bank statement and match each incoming payment to a receipt in your books. Use the payment reference, the customer name and the amount. A <a href="/blog/remittance-advice">remittance advice from the customer</a> tells you which invoices a lump-sum payment covers.</li>
<li><strong>Match withdrawals to recorded payments.</strong> Do the same for checks, transfers, card payments and direct debits going out.</li>
<li><strong>List bank items missing from your books.</strong> Typical examples are monthly account fees, wire charges, card processing fees, interest earned and returned payments. Record each one in your books with the bank statement as support.</li>
<li><strong>List book items missing from the bank.</strong> These are usually timing differences: deposits made on the last day of the month and checks not yet presented. They stay on the reconciliation until they clear.</li>
<li><strong>Investigate everything else.</strong> Amounts that differ by a few dollars, items recorded twice, payments posted to the wrong invoice or customer, and transactions you do not recognize.</li>
<li><strong>Prepare the reconciliation statement and sign it off.</strong> Show the adjusted bank balance and the adjusted book balance side by side. They must be equal. Date the report and keep it with the month's records.</li>
</ol>

<h2>Common reconciling items and how to treat them</h2>
<table><thead><tr><th>Item</th><th>Where it appears</th><th>Typical cause</th><th>What to do</th></tr></thead><tbody>
<tr><td>Deposit in transit</td><td>Books only</td><td>Payment received late on the last day, credited by the bank the next business day</td><td>Add to the bank balance on the reconciliation; confirm it clears next month</td></tr>
<tr><td>Outstanding check</td><td>Books only</td><td>Supplier has not cashed the check yet</td><td>Subtract from the bank balance; chase or void if very old</td></tr>
<tr><td>Bank fee or wire charge</td><td>Bank only</td><td>Monthly fees, incoming wire fees, foreign exchange charges</td><td>Record as a bank charges expense</td></tr>
<tr><td>Interest earned</td><td>Bank only</td><td>Interest on the account balance</td><td>Record as interest income</td></tr>
<tr><td>Short customer payment</td><td>Both, different amounts</td><td>Customer or intermediary bank deducted a fee, or the customer took a deduction</td><td>Apply the receipt, then resolve the remaining balance on the invoice</td></tr>
<tr><td>Returned or bounced payment</td><td>Bank only</td><td>Insufficient funds, closed account, reversed direct debit</td><td>Reverse the receipt so the invoice shows as unpaid again</td></tr>
<tr><td>Duplicate entry</td><td>Books only</td><td>Same receipt or bill recorded twice</td><td>Delete or reverse the duplicate</td></tr>
</tbody></table>

<h2>Bank reconciliation worked example</h2>
<p>Here is an illustrative month for a small design studio. The figures are made up to show the arithmetic.</p>
<p>On September 30, the bank statement shows a closing balance of <strong>$18,420</strong>. The cash account in the studio's books shows <strong>$17,905</strong>. That is a difference of $515, which needs to be explained.</p>
<p>Working through the statement, the bookkeeper finds:</p>
<ul>
<li>A customer check for $1,200 (paying invoice INV-0418) was deposited on September 30 but credited by the bank on October 1. That is a deposit in transit.</li>
<li>Two supplier checks, for $850 and $640, have not yet been cashed. Those are outstanding checks.</li>
<li>The bank charged a $25 monthly account fee that was not recorded in the books.</li>
<li>A customer paid invoice INV-0409 for $2,400 by wire, but $2,385 arrived because an intermediary bank deducted $15. The books recorded the full $2,400, so the receipt must be corrected to $2,385, leaving $15 to resolve on the invoice.</li>
<li>Interest of $5 was credited and not recorded.</li>
</ul>
<p><strong>Adjusted bank balance:</strong> $18,420 + $1,200 deposit in transit − $850 − $640 outstanding checks = <strong>$18,130</strong>.</p>
<p><strong>Adjusted book balance:</strong> $17,905 − $25 monthly fee + $5 interest = $17,885. That still leaves a $245 gap against $18,130, so the bookkeeper keeps looking. She finds a $260 card refund from a supplier credited to the bank and never recorded, and remembers the $15 wire deduction on INV-0409: the books show $2,400 received, but only $2,385 hit the bank. Recalculating: $17,885 + $260 − $15 = <strong>$18,130</strong>.</p>
<p>Both adjusted balances equal $18,130, so the account is reconciled. Notice that the wire deduction is recorded only once, as a correction to the receipt. Booking it again as a separate bank charge is a common way to create a difference that does not exist. The $15 left on INV-0409 is now a receivables question, covered in our guide to handling short payments and deductions.</p>

<h2>Matching invoices to payments faster</h2>
<p>Most of the time spent on reconciliation goes into answering one question: which invoice is this deposit for? You can make that question easier before the money ever arrives.</p>
<h3>Put a clear reference on every invoice</h3>
<p>Ask customers to quote the invoice number as the payment reference. Our guide to the invoice reference number explains why a short, unique number works better than a long description, and the <a href="/tools/invoice-number-generator">invoice number generator</a> helps you keep a consistent sequence.</p>
<h3>Show payment details that leave no room for error</h3>
<p>Print the account name, account number or IBAN, and the reference to use on the invoice itself. Our article on putting bank details on an invoice covers the fields customers need for domestic and international transfers.</p>
<h3>Record partial payments properly</h3>
<p>When a customer pays in installments, each receipt should reduce the balance of a specific invoice. The <a href="/invoice-generator">free invoice generator</a> lets you enter an amount paid so the PDF shows the remaining balance due, which makes the next payment easy to identify. See our guide to the <a href="/blog/partial-payment-invoice">partial payment invoice</a> for wording.</p>

<h2>Common bank reconciliation mistakes</h2>
<ul>
<li><strong>Using mismatched dates.</strong> A statement and a ledger run on different days will never agree.</li>
<li><strong>Forcing the balance.</strong> Posting an unexplained "reconciliation difference" entry hides the problem and usually makes next month harder.</li>
<li><strong>Ignoring old outstanding items.</strong> A deposit in transit that never clears may be a payment that was never banked or was banked to the wrong account.</li>
<li><strong>Recording fees twice.</strong> As in the example above, a fee deducted from a customer payment is not also a separate charge.</li>
<li><strong>Marking invoices paid from emails.</strong> A "we've paid you" message is not cash. Mark an invoice paid only once the money appears in the bank.</li>
<li><strong>Missing duplicate payments.</strong> If a customer pays the same invoice twice, record the overpayment and refund or credit it.</li>
<li><strong>Reconciling only once a year.</strong> By then, customers have forgotten details and banks may charge for old statement copies.</li>
</ul>

<h2>Monthly bank reconciliation checklist</h2>
<ul>
<li>Bank statement and book balance taken at the same date.</li>
<li>Last month's deposits in transit and outstanding checks have cleared or been investigated.</li>
<li>Every incoming payment is matched to a recorded receipt and to specific invoices.</li>
<li>Every outgoing payment is matched to a recorded bill, payroll item or transfer.</li>
<li>Bank fees, interest and returned payments are recorded in the books.</li>
<li>Short payments are identified and the remaining invoice balances are flagged for follow-up.</li>
<li>Adjusted bank balance equals adjusted book balance.</li>
<li>Reconciliation report is dated, signed off and filed with supporting statements.</li>
<li>Any unexplained difference is documented and escalated, not plugged.</li>
</ul>

<h2>Bank reconciliation under cash and accrual accounting</h2>
<p>The mechanics are the same whichever method you use, but the effect on your reports differs. Under cash accounting, income is recorded when the deposit arrives, so a missed deposit understates revenue. Under accrual accounting, revenue is recorded when you invoice, and the deposit only moves the amount from receivables to cash, so a missed deposit overstates receivables instead. Our comparison of cash vs accrual accounting explains which method suits which business.</p>

<h2>Next step</h2>
<p>Pick last month's statement and reconcile it this week, even if your books are messy. Start with the closing balances, tick off what you can and list what you cannot. Then fix the cause of the biggest problem: usually missing payment references. Issue your next invoice from one of our <a href="/invoice-templates">free invoice templates</a> with a clear invoice number and payment instructions. Then put the same checklist on your calendar for the first week of every month.</p>
`,
  },
  {
    slug: "reimbursable-expenses-invoice",
    title: "Reimbursable Expenses Invoice: Travel, Mileage, Materials",
    description:
      "How to bill reimbursable expenses on an invoice: travel, mileage and materials, at cost or with markup, with receipts, tax treatment and a worked example.",
    category: "invoicing-basics",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["itemized-invoice", "consulting-invoice-template"],
    faqs: [
      {
        q: "What are reimbursable expenses on an invoice?",
        a: "Reimbursable expenses are costs you pay while working for a client that the client has agreed to repay, on top of your fee. Common examples are travel, hotels, mileage, materials, printing, shipping, permits and third-party services bought for the project. They are listed separately from your fees on the invoice, usually with receipts attached, so the client can check them against the agreement.",
      },
      {
        q: "Should I charge a markup on reimbursable expenses?",
        a: "Only if your contract allows it. Many professional service contracts state that expenses are billed at cost, while trades and agencies often add a handling or procurement fee, commonly expressed as a percentage, for materials they source and manage. Whatever you do, agree it in writing before the work starts and show it clearly on the invoice. A hidden markup on expenses billed as at cost damages trust quickly.",
      },
      {
        q: "How do I bill mileage to a client?",
        a: "Record the date, start and end points, purpose and miles for each trip, then multiply the total miles by the rate in your contract. Many US businesses use the IRS standard mileage rate as a reference, but the rate you bill is whatever you and the client agreed. Show the miles and the rate on the invoice, for example 212 miles at $0.70 per mile, so the arithmetic is visible.",
      },
      {
        q: "Do I need to attach receipts to an expense invoice?",
        a: "It is good practice and many clients require it, especially larger companies whose accounts payable teams will not approve expenses without them. Attach copies of receipts or a summary schedule with receipts available on request, as your contract specifies. Keep the originals for your own records too, because tax authorities may ask you to support the expense claims in your own books.",
      },
      {
        q: "Do I charge sales tax or VAT on reimbursed expenses?",
        a: "It depends on the jurisdiction and on whether the cost is part of your service or a true disbursement paid on the client's behalf. In the UK, for example, HMRC treats most recharged costs such as travel as part of your supply, so VAT applies at the same rate as your fee, while genuine disbursements can be outside the scope of VAT. US sales tax rules vary by state. Check with a tax adviser.",
      },
      {
        q: "Are reimbursed expenses income for a freelancer?",
        a: "Generally, money you receive from a client is part of your business income, and the expenses you paid are deductible business costs, so the effect on profit nets out if they match. How reimbursements are reported on information returns such as Form 1099-NEC in the US can depend on how the arrangement is documented. Keep records of both the expense and the reimbursement and ask your accountant how to report them.",
      },
      {
        q: "Should expenses go on a separate invoice?",
        a: "Either approach can work. Many freelancers put fees and expenses on one invoice under separate headings, which keeps everything in one document. Some clients prefer a separate expense invoice because expenses are approved by a different budget holder or charged to a different cost code. Ask the client's accounts payable team which they prefer and follow it consistently.",
      },
      {
        q: "What if the client refuses to reimburse an expense?",
        a: "Check your contract first. If the expense was pre-approved or clearly covered by the agreement, send the relevant clause and the receipt and ask for payment. If it was not covered, you may have to absorb it this time and tighten your contract for the future. To avoid disputes, get written approval before incurring large or unusual costs, and agree caps for travel and materials.",
      },
      {
        q: "Can I bill reimbursable expenses with the free invoice generator?",
        a: "Yes. Add each expense as its own line item with a clear description, quantity and unit price, such as mileage at a per-mile rate, alongside your fee lines. The generator calculates totals, tax and discounts and lets you download a PDF. It does not store or attach receipts, so send receipt copies alongside the invoice PDF in the same email or upload.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A reimbursable expenses invoice lists the costs you paid on a client's behalf, such as travel, mileage and materials, separately from your fees. Show each expense as its own line with the date, description and amount, state whether it is billed at cost or with an agreed markup, apply the correct tax and attach receipts.</p>

<p>Plenty of projects involve spending money before you get paid for it: a flight to a client workshop, materials for a renovation, courier fees for a contract. If your agreement says the client will cover those costs, you need to bill them in a way that is easy to check and approve. A vague "expenses: $1,240" line is a fast route to an accounts payable query and a delayed payment. This guide explains what counts as a reimbursable expense, how to agree terms upfront, how to lay out an invoice with a worked example, how tax usually applies and which mistakes to avoid.</p>

<h2>What counts as a reimbursable expense?</h2>
<p>A reimbursable expense is a cost you incur in delivering the work that the client has agreed to repay in addition to your fee. The key word is <em>agreed</em>. Unless your contract or statement of work says expenses are reimbursable, many clients will assume your fee covers them. Typical categories are:</p>
<ul>
<li><strong>Travel:</strong> flights, trains, taxis, rental cars, parking, tolls.</li>
<li><strong>Accommodation and subsistence:</strong> hotels and, where agreed, meals or a daily allowance.</li>
<li><strong>Mileage:</strong> use of your own vehicle, billed per mile or kilometer at an agreed rate.</li>
<li><strong>Materials and supplies:</strong> parts, fixtures, fabric, printing, props.</li>
<li><strong>Third-party costs:</strong> subcontracted services, stock images, software licenses bought for the project, permit or filing fees.</li>
<li><strong>Shipping and courier costs.</strong></li>
</ul>
<p>What usually does not count: your own overheads, such as your laptop, phone plan, office rent and general software subscriptions. Those belong in your rate. If you are unsure how to cover overheads, our guide to setting freelance rates shows how to build them in.</p>

<h2>Agree expense terms before the work starts</h2>
<p>Most expense disputes come from assumptions. Put the rules in your contract or <a href="/blog/statement-of-work-template">statement of work</a> before you spend anything:</p>
<ul>
<li>Which categories are reimbursable and which are not.</li>
<li>Whether expenses are billed at cost or with a handling fee, and the percentage.</li>
<li>The mileage rate and how distance is measured.</li>
<li>Travel standards, such as economy class flights or a nightly hotel cap.</li>
<li>Pre-approval rules, such as written approval for any single expense above a set amount.</li>
<li>Receipt requirements and the deadline for billing expenses, for example within 60 days.</li>
<li>Whether expenses go on the same invoice as fees or on a separate one.</li>
</ul>

<h2>Billing at cost vs with a markup</h2>
<p>There are two common models, and both are legitimate if they are agreed:</p>
<table><thead><tr><th>Approach</th><th>How it works</th><th>Common in</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>At cost</td><td>You bill exactly what you paid, net of any recoverable tax</td><td>Consulting, legal, accounting, design</td><td>Your time spent sourcing and paying is not covered</td></tr>
<tr><td>Cost plus handling fee</td><td>You bill the cost plus an agreed percentage</td><td>Construction, trades, events, agencies</td><td>Must be disclosed and agreed; clients may cap it</td></tr>
<tr><td>Fixed allowance (per diem)</td><td>A set daily amount for meals or incidentals, no receipts for each item</td><td>Travel-heavy engagements</td><td>Agree the rate and the days it applies</td></tr>
<tr><td>Included in fee</td><td>No separate expense billing</td><td>Fixed-price projects</td><td>You carry the risk if costs rise</td></tr>
</tbody></table>
<p>If you add a handling fee, be clear about the arithmetic. A 15% markup on cost is not a 15% margin. Our explainer on markup vs margin shows the difference with examples.</p>

<h2>How to lay out a reimbursable expenses invoice</h2>
<p>Whether you use one invoice for fees and expenses or a separate expense invoice, the layout principles are the same:</p>
<ol>
<li><strong>Separate fees from expenses.</strong> Use headings or clearly labeled line items so the client can approve each part.</li>
<li><strong>One line per expense or per category.</strong> Include the date, a description that explains the business purpose and the amount. An <a href="/blog/itemized-invoice">itemized invoice</a> is far easier to approve than a lump sum.</li>
<li><strong>Show quantities and rates.</strong> Mileage as miles × rate, hotel as nights × rate, materials as quantity × unit cost.</li>
<li><strong>Show any handling fee as its own line.</strong> State the percentage and the base it applies to.</li>
<li><strong>Apply tax correctly.</strong> Tax may apply to some expense lines and not others, depending on your jurisdiction.</li>
<li><strong>Reference the agreement.</strong> Quote the contract, project or PO number.</li>
<li><strong>Attach receipts or a schedule.</strong> Mention in the notes that receipts are attached.</li>
</ol>
<p>In the <a href="/invoice-generator">free invoice generator</a>, add each expense as a line item with the quantity and unit price, so the PDF shows the calculation. Use the notes field for the expense policy reference and a line such as "Receipts attached for all expenses over $25."</p>

<h2>Reimbursable expenses invoice worked example</h2>
<p>An illustrative example: a management consultant bills a two-day on-site workshop. The contract says fees are $150 per hour, expenses are billed at cost except materials, which carry a 10% handling fee, and mileage is billed at $0.70 per mile. Sales tax is ignored here for simplicity; check your own rules.</p>
<table><thead><tr><th>Line</th><th>Calculation</th><th>Amount</th></tr></thead><tbody>
<tr><td>Consulting fees, workshop preparation and delivery</td><td>24 hours × $150.00</td><td>$3,600.00</td></tr>
<tr><td>Airfare, economy return, Oct 5 and Oct 7</td><td>1 × $486.20</td><td>$486.20</td></tr>
<tr><td>Hotel, Oct 5 to Oct 7</td><td>2 nights × $179.00</td><td>$358.00</td></tr>
<tr><td>Mileage, home to airport and return, client site visits</td><td>212 miles × $0.70</td><td>$148.40</td></tr>
<tr><td>Workshop materials (printed workbooks, supplies)</td><td>1 × $640.00</td><td>$640.00</td></tr>
<tr><td>Materials handling fee</td><td>10% × $640.00</td><td>$64.00</td></tr>
</tbody></table>
<p>Totals:</p>
<ul>
<li>Fees: $3,600.00</li>
<li>Expenses: $486.20 + $358.00 + $148.40 + $640.00 + $64.00 = <strong>$1,696.60</strong></li>
<li>Invoice total: $3,600.00 + $1,696.60 = <strong>$5,296.60</strong></li>
</ul>
<p>The client's accounts payable team can tick each line against a receipt or the contract terms: the hotel against the nightly cap, the mileage against the agreed rate and the handling fee against the 10% clause. Nothing needs a follow-up email.</p>

<h2>Mileage: rates and records</h2>
<p>The rate you bill is whatever your agreement says. Many US businesses use the IRS standard mileage rate as a reference point. For 2026 the IRS business rate changed mid-year: 72.5 cents per mile from January 1 to June 30, then 76 cents per mile from July 1. Rates can be adjusted, so check the current figure on the <a href="https://www.irs.gov/tax-professionals/standard-mileage-rates" target="_blank" rel="noopener noreferrer">IRS standard mileage rates</a> page before quoting it in a contract. Other countries publish their own reference rates.</p>
<p>Whatever the rate, keep a log for each trip: the date, start and end locations, business purpose and distance. A simple spreadsheet or mileage app works. Bill the total for the period on one line with the miles and rate visible, and keep the log in case the client or a tax authority asks for it.</p>

<h2>Tax on reimbursable expenses</h2>
<p>Tax treatment is the area where most people guess, and it varies by country, so treat this as orientation rather than advice.</p>
<h3>VAT countries</h3>
<p>In VAT systems, there is often a distinction between recharges and disbursements. In the UK, HMRC's <a href="https://www.gov.uk/guidance/vat-guide-notice-700" target="_blank" rel="noopener noreferrer">VAT guide (Notice 700)</a> explains that costs you incur in making your own supply, such as your travel and hotel, are generally part of that supply, so you charge VAT on them at the same rate as your fee. A true disbursement, a cost you pay purely as the client's agent, such as certain official fees paid in the client's name, can be outside the scope of VAT if strict conditions are met. Bill recharges at the net cost if you can reclaim the input VAT, then add VAT on top. Our <a href="/blog/vat-invoice-guide">VAT invoice guide</a> covers the invoice fields.</p>
<h3>US sales tax</h3>
<p>In the US, whether sales tax applies to reimbursed expenses depends on the state and on whether the underlying service or goods are taxable. Materials resold to a client may be taxable; some states treat reimbursed travel as part of a taxable service charge. The <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps with the arithmetic once you know which lines are taxable.</p>
<h3>Income tax</h3>
<p>For freelancers, reimbursements are generally business income and the costs are business expenses, so they offset when they match. Our guide to self-employed tax deductions covers record keeping. How payments are reported on information returns can depend on how you document them, so ask your accountant.</p>

<h2>Handling large upfront costs</h2>
<p>Some projects require you to spend significant money long before the final invoice, such as buying materials for a renovation or booking venues for an event. Waiting to recover those costs at the end puts your own cash at risk. Two simple protections help. First, ask for a deposit that covers the major purchases before you place orders; our guide to the <a href="/blog/deposit-invoice">deposit invoice</a> shows how to word one. Second, bill expenses as they occur, for example monthly or at each milestone, rather than saving them all for the last reimbursable expenses invoice. Smaller, regular expense bills are easier for clients to approve and keep your cash flow steady.</p>

<h2>Common mistakes with expense invoicing</h2>
<ul>
<li><strong>Billing expenses that were never agreed.</strong> Without a contract clause, a client can reasonably refuse.</li>
<li><strong>Lump-sum expense lines.</strong> "Expenses: $1,696.60" invites questions. Itemize.</li>
<li><strong>Hidden markups.</strong> Adding a margin to expenses described as at cost is a breach of trust, and possibly of contract.</li>
<li><strong>Charging tax twice.</strong> In VAT systems, billing the gross receipt amount including VAT and then adding VAT again overcharges the client.</li>
<li><strong>Billing late.</strong> Expenses submitted months after the work often fall outside the client's budget period and get rejected.</li>
<li><strong>Missing receipts.</strong> Lost receipts are hard to reimburse and hard to deduct. Photograph them on the day.</li>
<li><strong>Mixing personal and business costs.</strong> A family dinner on a business trip is not a client expense.</li>
</ul>

<h2>Reimbursable expenses checklist</h2>
<ul>
<li>Contract states which expenses are reimbursable, at cost or with a handling fee.</li>
<li>Mileage rate, travel standards and approval thresholds agreed in writing.</li>
<li>Receipts captured on the day and filed by project.</li>
<li>Mileage log kept with dates, routes, purpose and distance.</li>
<li>Expenses listed separately from fees, one line per item or category.</li>
<li>Quantities and rates visible for mileage, nights and materials.</li>
<li>Handling fee shown as a separate line with its percentage.</li>
<li>Tax treatment checked for each expense line.</li>
<li>Project, contract or PO reference on the invoice.</li>
<li>Receipts or a schedule attached and mentioned in the invoice notes.</li>
</ul>

<h2>Next step</h2>
<p>Open your current contract or proposal template and add an expenses clause that covers the points above. Then create your next invoice with fees and expenses on separate lines, using a clear layout such as the <a href="/invoice-templates/minimal">minimal invoice template</a>. For more on invoice fundamentals, browse the <a href="/blog/category/invoicing-basics">invoicing basics articles</a>.</p>
`,
  },
];
