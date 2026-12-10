import type { PostDraft } from "../blog";

export const INVOICING_BASICS_2026_D_POSTS: PostDraft[] = [
  {
    slug: "paid-invoice-template",
    title: "Paid Invoice Template: How to Mark an Invoice as Paid",
    description:
      "Use a paid invoice template to mark an invoice as paid correctly: what to change, PAID stamp wording, partial payments, records to keep and a worked example.",
    category: "invoicing-basics",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: ["payment-receipt-template", "invoice-vs-receipt", "partial-payment-invoice"],
    faqs: [
      {
        q: "What is a paid invoice?",
        a: "A paid invoice is the original invoice updated to show that the customer has settled it in full. It keeps the same invoice number, date, line items and total, then adds the payment date, the payment method, a reference such as a transaction ID, an amount paid figure equal to the total and a balance due of zero. Many businesses also add a visible PAID stamp or watermark.",
      },
      {
        q: "How do I mark an invoice as paid?",
        a: "Open the original invoice, keep its number and amounts unchanged, enter the amount received in the amount paid field so the balance due reads zero, and add a note with the payment date, method and reference. Add a PAID stamp or watermark if you like, save a new PDF and send it to the customer. Then record the payment against that invoice in your books.",
      },
      {
        q: "Is a paid invoice the same as a receipt?",
        a: "They do the same job in most small-business situations, because both prove that money changed hands for a specific sale. A receipt is a separate document issued when payment arrives, while a paid invoice is the original bill updated to show settlement. Some customers, expense systems or grant funders ask specifically for a receipt, so check what they need before sending a paid invoice instead.",
      },
      {
        q: "Should I change the invoice number when an invoice is paid?",
        a: "No. The invoice number identifies the sale, so the paid version must keep the same number as the original. Changing it creates a second invoice in your records, can double-count income and confuses the customer's accounts payable team. If you need to correct an amount on a paid invoice, issue a credit note referencing the original rather than renumbering or rewriting it.",
      },
      {
        q: "What should a PAID stamp say?",
        a: "Keep it short and factual. PAID, PAID IN FULL or PAID WITH THANKS are all common. Next to the stamp, or in the notes, state the payment date and method, for example Paid in full on 14 October 2026 by bank transfer, ref 88412. The stamp alone proves little, so the payment details are what make the document useful for both sides.",
      },
      {
        q: "Can I mark an invoice as partially paid?",
        a: "Yes. Enter the amount received in the amount paid field and the invoice will show the remaining balance due. Do not use a PAID stamp until the balance reaches zero, because a stamp on a part-paid invoice suggests nothing more is owed. Use wording such as Partially paid, balance due instead, and send an updated copy after each payment.",
      },
      {
        q: "How long should I keep paid invoices?",
        a: "In the US, the IRS says to keep records that support your return for at least 3 years in most cases, and longer in some situations such as underreported income or bad debt claims. In the UK, self-employed people must keep records for at least 5 years after the 31 January filing deadline of the relevant tax year. Keep paid invoices with the payment evidence that supports them.",
      },
      {
        q: "Do I need to send a paid invoice to the customer?",
        a: "It is not usually required, but it is good practice and many customers expect it. A paid invoice gives them proof for their records, helps their accounts team close the bill and avoids reminder emails being sent by mistake. If the customer paid by card or a platform that already issued a receipt, a short confirmation email may be enough unless they ask for the paid copy.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A paid invoice template is your original invoice updated to show it has been settled: same invoice number, date, items and total, plus the payment date, method and reference, an amount paid equal to the total and a balance due of zero. Add a PAID stamp or watermark only once the full amount has cleared.</p>

<p>Customers ask for paid invoices all the time. An accounts team needs one to close a bill, a client wants proof for an expense claim, or a grant funder asks for evidence that a supplier was paid. A paid invoice template gives you a consistent way to answer those requests without inventing a new document each time. You can build one in our <a href="/invoice-generator">free invoice generator</a> by reopening the original invoice and filling in the amount paid field.</p>

<p>This guide explains what changes (and what must not change) when you mark an invoice as paid, how a paid invoice differs from a receipt, how to handle deposits and partial payments, what records to keep, and a worked example with real totals.</p>

<h2>What is a paid invoice?</h2>
<p>A paid invoice is the same invoice you sent the customer, updated to record that payment has been received in full. It is not a new sale and it is not a new invoice. It simply moves the document from "money owed" to "money received" so that both parties have a record of the settled transaction.</p>
<p>That distinction matters because an invoice is a request for payment, as explained in our guide to <a href="/blog/what-is-an-invoice">what an invoice is</a>. Once the money arrives, you need some evidence of settlement. You have two choices: issue a separate receipt, or update the invoice itself. A paid invoice template is the second option, and for many freelancers and small businesses it is the simpler one because everything about the sale stays on one page.</p>
<p>A paid invoice typically shows:</p>
<ul>
<li>The original invoice number, issue date and due date.</li>
<li>The original line items, discount, tax and total, unchanged.</li>
<li>An amount paid figure equal to the total.</li>
<li>A balance due of 0.00.</li>
<li>The payment date, payment method and a reference such as a transaction ID, cheque number or last four digits of a card.</li>
<li>Optionally, a PAID stamp, watermark or heading.</li>
</ul>

<h3>When customers ask for a paid invoice</h3>
<p>Requests for a paid invoice usually come from one of a handful of places. A corporate accounts payable team may need it to close the bill in their system and stop automated chasers. An employee paying a business expense with a personal card may need it for a reimbursement claim. A client claiming a cost against a grant, insurance policy or project budget may have to show that the supplier was actually paid, not just billed. And some customers simply like a tidy file where every invoice carries a clear status.</p>
<p>Each of those readers is looking for the same three things: proof that the amount on the invoice matches what left their account, the date it was paid, and confirmation that nothing more is owed. A paid invoice answers all three on one page. If the reader specifically asks for a "receipt", check whether a paid invoice will do; many expense systems accept either, but some funders insist on a separately numbered receipt.</p>

<h2>Paid invoice vs receipt vs statement</h2>
<p>People use "paid invoice" and "receipt" interchangeably, but they are different documents. Our article on <a href="/blog/invoice-vs-receipt">invoice vs receipt</a> covers the general difference; the table below focuses on how a paid invoice fits in.</p>
<table>
<thead>
<tr><th>Document</th><th>When it is created</th><th>Main purpose</th><th>Numbering</th></tr>
</thead>
<tbody>
<tr><td>Invoice</td><td>When you bill the sale</td><td>Request payment</td><td>Invoice number</td></tr>
<tr><td>Paid invoice</td><td>After full payment arrives</td><td>Show the same sale is settled</td><td>Same invoice number</td></tr>
<tr><td>Payment receipt</td><td>When any payment arrives</td><td>Confirm a specific payment</td><td>Separate receipt number</td></tr>
<tr><td>Statement of account</td><td>Monthly or on request</td><td>Summarise all invoices and payments</td><td>Usually none, dated</td></tr>
</tbody>
</table>
<p>If a customer pays one invoice in one go, a paid invoice usually does everything they need. If they pay in several instalments, or pay several invoices with one transfer, a <a href="/blog/payment-receipt-template">payment receipt template</a> or a <a href="/blog/statement-of-account">statement of account</a> often explains the money better than a stack of updated invoices.</p>

<h2>How to mark an invoice as paid: step by step</h2>
<p>Marking an invoice as paid takes a couple of minutes if you follow the same routine every time.</p>
<ol>
<li><strong>Confirm the money has cleared.</strong> Check your bank or payment platform, not just a remittance email. A cheque that bounces or a card payment that is reversed means the invoice is not paid.</li>
<li><strong>Open the original invoice.</strong> Use the exact version you sent, with the same number, date and line items.</li>
<li><strong>Enter the amount paid.</strong> Type the amount received into the amount paid field. If it equals the total, the balance due becomes 0.00.</li>
<li><strong>Add payment details.</strong> In the notes, write the date received, the method and the reference, for example "Paid in full on 3 November 2026 by ACH, ref 55120."</li>
<li><strong>Add a PAID marker.</strong> Turn on a watermark with the word PAID, or add PAID IN FULL to the notes or terms.</li>
<li><strong>Save a new PDF.</strong> Keep both the original and the paid version so your records show the full history.</li>
<li><strong>Record the payment in your books.</strong> Match the payment to that invoice number in your ledger or spreadsheet. Our cash application guide explains how to match payments to invoices when remittance details are vague.</li>
<li><strong>Send the paid copy if requested.</strong> Email it with a short subject line such as "Invoice 1042: paid in full, thank you."</li>
</ol>

<h2>What must not change on a paid invoice</h2>
<p>The biggest mistake with paid invoices is editing the original sale details. Treat the original invoice as a fixed record. On the paid version, do not change:</p>
<ul>
<li><strong>The invoice number.</strong> It ties the sale to your books and your customer's records. A new number creates a duplicate, because each invoice number should represent exactly one sale.</li>
<li><strong>The issue date.</strong> The paid date goes in the notes; the issue date stays as it was.</li>
<li><strong>The line items and prices.</strong> If something was wrong, correct it with a <a href="/blog/credit-note-guide">credit note</a> that references the original invoice.</li>
<li><strong>The tax amount.</strong> Tax is calculated on the sale, not on the payment. Changing it on a paid invoice can create a mismatch with the tax return you filed.</li>
</ul>
<p>What you are allowed to add is information about payment: the amount paid, the balance due, the date, the method, the reference and a paid marker. That way the paid invoice is a true copy of the original plus a settlement record.</p>

<h2>PAID stamp wording and design</h2>
<p>A PAID stamp is a visual shortcut. Anyone flicking through a file can see which invoices are settled without reading the totals. Common wording includes:</p>
<ul>
<li><strong>PAID</strong> for a simple, clear marker.</li>
<li><strong>PAID IN FULL</strong> when you want to rule out any doubt about a remaining balance.</li>
<li><strong>PAID WITH THANKS</strong> for a friendlier tone with regular clients.</li>
<li><strong>PAID: 03 NOV 2026</strong> when you want the date inside the stamp itself.</li>
</ul>
<p>Keep the stamp large but semi-transparent so the line items stay readable. A diagonal watermark at around 15 to 25 percent opacity works well on most layouts. Our generator includes a watermark option with adjustable text and opacity, and it pairs well with clean layouts such as the <a href="/invoice-templates/minimal">minimal invoice template</a>.</p>
<p>Remember that the stamp is decoration. The payment date, method and reference are what turn a paid invoice into useful evidence, so never rely on the stamp alone.</p>

<h2>Worked example: marking an invoice as paid after a deposit</h2>
<p>Here is how a paid invoice template works with real numbers. A small design studio billed a client for a branding package and took a deposit up front.</p>
<table>
<thead>
<tr><th>Line item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Logo and brand identity package</td><td>1</td><td>$1,200.00</td><td>$1,200.00</td></tr>
<tr><td>Business card design (2 versions)</td><td>2</td><td>$150.00</td><td>$300.00</td></tr>
<tr><td>Printing, 500 business cards</td><td>1</td><td>$180.00</td><td>$180.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>$1,680.00</strong></td></tr>
<tr><td colspan="3">Discount (fixed, returning client)</td><td>-$80.00</td></tr>
<tr><td colspan="3">Sales tax 7% on $1,600.00</td><td>$112.00</td></tr>
<tr><td colspan="3">Shipping</td><td>$15.00</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$1,727.00</strong></td></tr>
</tbody>
</table>
<p>The 7 percent rate is only an example; check the rate that applies where you sell with our <a href="/tools/sales-tax-calculator">sales tax calculator</a>. The client paid a $500.00 deposit when they signed, so the invoice originally showed amount paid $500.00 and balance due $1,227.00 ($1,727.00 minus $500.00). If you take deposits regularly, our <a href="/blog/deposit-invoice">deposit invoice guide</a> covers how to bill them.</p>
<p>On 3 November the client transferred the remaining $1,227.00. To create the paid invoice, the studio:</p>
<ul>
<li>Kept invoice number 1042 and the original issue date.</li>
<li>Changed amount paid from $500.00 to $1,727.00 ($500.00 deposit plus $1,227.00 final payment).</li>
<li>Checked that balance due now reads $0.00 ($1,727.00 minus $1,727.00).</li>
<li>Added a note: "Deposit $500.00 received 6 October 2026 by card. Balance $1,227.00 received 3 November 2026 by ACH, ref 55120. Paid in full."</li>
<li>Turned on a PAID watermark and saved a new PDF.</li>
</ul>
<p>Every number still adds up, both payments are traceable, and the client has one document that shows the full history of the sale.</p>

<h2>Partial payments: when not to use the PAID stamp</h2>
<p>A PAID stamp on an invoice that still has a balance is an invitation to an argument. If a client has paid part of an invoice, show the amount received and the balance due, and use wording like "Partially paid: balance due $1,227.00 by 15 November 2026." Our <a href="/blog/partial-payment-invoice">partial payment invoice guide</a> walks through instalments, short payments and how to word follow-ups.</p>
<p>If the customer paid less than expected because they deducted a fee or disputed a line, do not mark the invoice as paid. Either agree a credit note for the difference or chase the shortfall. The guide to short payments and deductions explains how to handle each case. Once the balance is genuinely zero, the PAID stamp can go on.</p>

<h2>Records to keep with paid invoices</h2>
<p>A paid invoice is strongest when it sits next to independent evidence of the payment. The IRS lists invoices alongside proof-of-payment documents such as canceled checks, electronic funds transfer records and card statements in its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" target="_blank" rel="noopener noreferrer">IRS guidance on what records to keep</a>. In practice, for each paid invoice keep:</p>
<ul>
<li>The original invoice PDF as sent.</li>
<li>The paid version.</li>
<li>The bank, card or platform record of each payment.</li>
<li>Any remittance advice or email from the customer.</li>
<li>Any credit notes or refunds linked to the invoice.</li>
</ul>
<p>As of 2026, the IRS general rule is to keep records supporting your return for 3 years, with longer periods in certain cases such as underreported income or bad debt deductions. UK sole traders must keep records for at least 5 years after the 31 January submission deadline of the relevant tax year, according to <a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener noreferrer">GOV.UK guidance on how long to keep records</a>. Many businesses simply keep everything for six or seven years to be safe. This is general information, not tax or legal advice.</p>

<h2>Common mistakes with paid invoices</h2>
<ul>
<li><strong>Marking an invoice paid before the money clears.</strong> Pending transfers, post-dated cheques and disputed card payments are not cash yet.</li>
<li><strong>Issuing a new invoice instead of updating the old one.</strong> This doubles your recorded sales and confuses the customer.</li>
<li><strong>Deleting the original.</strong> Keep both versions so you can show what was billed and when it was paid.</li>
<li><strong>Leaving out the payment reference.</strong> Without it, matching the invoice to your bank statement later is guesswork.</li>
<li><strong>Using PAID on part-paid invoices.</strong> Always show the true balance due.</li>
<li><strong>Forgetting to stop reminders.</strong> If you send <a href="/blog/payment-reminder-emails">payment reminder emails</a>, cancel any scheduled ones as soon as the invoice is settled.</li>
</ul>

<h3>Paid invoice template checklist</h3>
<p>Before you send a paid invoice, check that it has:</p>
<ul>
<li>The same invoice number, issue date and line items as the original.</li>
<li>Amount paid equal to the total and a balance due of zero.</li>
<li>Payment date, method and reference in the notes.</li>
<li>A clear PAID marker that does not hide the figures.</li>
<li>Your business and customer details unchanged.</li>
<li>A file name that shows its status, such as "INV-1042-PAID.pdf".</li>
</ul>
<p>If you would rather send a separate document, see our <a href="/blog/payment-receipt-template">payment receipt template</a>. If the payment was a request you issued before work started, our new guide to the payment request template explains how that document fits with the final invoice.</p>

<h2>Create your paid invoice template now</h2>
<p>A paid invoice template is the simplest way to prove that a sale is settled: keep the original details, add the amount paid and payment reference, check the balance due is zero and apply a PAID marker. Open the <a href="/invoice-generator">invoice generator</a>, recreate or reload your invoice, enter the payment, switch on the watermark and download a clean PDF in seconds. If you are rebuilding an old invoice, copy the client details and line items exactly so nothing changes except the payment information.</p>
`,
  },
  {
    slug: "labor-and-materials-invoice",
    title: "Labor and Materials Invoice: Template, Markup and Sales Tax",
    description:
      "Build a labor and materials invoice that clients understand: separate parts and labor lines, markup, sales tax on materials, deposits and a worked example.",
    category: "invoicing-basics",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: ["contractor-invoice-template"],
    faqs: [
      {
        q: "What is a labor and materials invoice?",
        a: "A labor and materials invoice is a bill that lists the work you performed and the parts or supplies you used as separate lines. Labor is usually shown as hours times an hourly rate or as a flat fee per task, and materials are listed by item, quantity and unit price. Separating the two helps clients check the bill and often matters for sales tax.",
      },
      {
        q: "Should labor and materials be listed separately on an invoice?",
        a: "In most cases, yes. Separate lines make the invoice easier to check, help you defend your pricing and make it simpler to apply the right sales tax treatment, because many US states tax materials and labor differently. Some fixed-price contracts are billed as a lump sum, but even then it is useful to keep a breakdown in your records in case the client or a tax auditor asks.",
      },
      {
        q: "Is labor taxable on an invoice?",
        a: "It depends on the state or country and the type of work. Many US states tax tangible materials but not repair or installation labor, while some states tax certain services too, and real property work can follow special contractor rules. In Texas, for example, nonresidential repair and remodeling is taxable in full. Check your state revenue department and confirm with a tax adviser before invoicing.",
      },
      {
        q: "How much markup should I add to materials?",
        a: "There is no single correct markup. Trades businesses commonly add a percentage on top of their material cost to cover sourcing time, transport, storage, waste and warranty risk. What matters is that the markup is consistent, covered by your contract or estimate, and produces a margin that keeps your business profitable. Our markup vs margin guide shows how to convert between the two figures.",
      },
      {
        q: "Do I have to show my material cost to the client?",
        a: "Usually not. Most contractors show the selling price of each material, which already includes any markup, rather than their own cost. The exception is a cost-plus or time-and-materials contract that promises cost plus a stated percentage, where the client may be entitled to see receipts. Read your contract terms, because what you agreed in writing decides what you must disclose.",
      },
      {
        q: "What is a parts and labor invoice?",
        a: "A parts and labor invoice is the same idea as a labor and materials invoice, with the wording common in repair trades such as auto, appliance and HVAC work. Parts are listed with part numbers, quantities and prices, and labor is shown as hours or a flat-rate job charge. The structure, tax treatment questions and markup decisions are the same as for any materials invoice.",
      },
      {
        q: "How do I invoice a deposit for materials?",
        a: "Ask for a deposit before ordering expensive or special-order materials, record it as a payment when it arrives and show it on the final invoice as amount paid so the balance due is correct. If the deposit is large, issue a separate deposit invoice first. State in your agreement whether the deposit is refundable once materials have been ordered.",
      },
      {
        q: "How do I handle sales tax on materials only with a single tax rate?",
        a: "If your invoicing tool applies one tax rate to the whole invoice and only materials are taxable, set the invoice tax rate to zero and add a separate line for the sales tax, calculated on the materials subtotal and labelled clearly with the rate and base. Alternatively, issue separate invoices for taxable and non-taxable parts. Either way, the arithmetic must be visible to the client.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A labor and materials invoice lists the work you did and the parts you supplied as separate lines: labor as hours times a rate or a flat task fee, materials by item, quantity and unit price. Add markup into the material prices, apply sales tax according to your state's rules, subtract any deposit and show the balance due.</p>

<p>If you fix, build or install things, almost every job mixes two kinds of cost: your time and the stuff you bring. A labor and materials invoice (often called a parts and labor invoice in repair trades) shows both clearly so the client can see what they are paying for and you can apply the right tax. You can build one in our <a href="/invoice-generator">free invoice generator</a> with one line per labor task and one line per material.</p>

<p>This guide covers how to structure the invoice, how to price labor and markup materials, how sales tax can differ between labor and materials, how to handle deposits, and a worked example with real arithmetic. For trade-specific layouts, see our guides for <a href="/blog/contractor-invoice-template">contractors</a> and handymen.</p>

<h2>What is a labor and materials invoice?</h2>
<p>A labor and materials invoice is a bill for a job where you supply both work and goods. It differs from a pure service invoice (time only) and a pure sales invoice (goods only) because it has two distinct sections that may be priced, taxed and disputed differently.</p>
<p>Typical users include handymen, plumbers, electricians, HVAC technicians, painters, flooring installers, mechanics, appliance repairers and small builders. The invoice usually follows an estimate or quote, so the numbers should be easy to compare against what the client approved. Any difference between the estimate and the final bill should be explained on the invoice itself, not left for the client to discover.</p>

<h2>What to include on a labor and materials invoice</h2>
<p>Beyond the basics in our guide on how to write an invoice, a labor and materials invoice needs a few extra details:</p>
<ul>
<li><strong>Job address and description.</strong> Where the work happened and a one-line summary, such as "Replace bathroom vanity and faucet."</li>
<li><strong>Labor lines.</strong> Each task or each worker type (for example technician vs helper) with hours and hourly rate, or a flat rate per task.</li>
<li><strong>Materials lines.</strong> Each significant item with quantity, unit and unit price. Small consumables can be grouped as "shop supplies" if your contract allows.</li>
<li><strong>Trip, call-out or disposal fees.</strong> Listed separately so they are not hidden in labor.</li>
<li><strong>Tax.</strong> The rate and the base it applies to, especially if only materials are taxable.</li>
<li><strong>Deposit and balance due.</strong> Any advance payment shown as amount paid.</li>
<li><strong>Warranty terms.</strong> Labor warranty period and whether manufacturer warranties apply to parts.</li>
<li><strong>Reference to the estimate or purchase order.</strong> So the client can match the invoice to what they approved.</li>
</ul>

<h2>Pricing labor: hourly vs flat rate</h2>
<p>Labor is usually billed in one of two ways, and both work on the same invoice layout.</p>
<table>
<thead>
<tr><th>Method</th><th>How it appears</th><th>Best for</th><th>Watch out for</th></tr>
</thead>
<tbody>
<tr><td>Hourly</td><td>Hours x hourly rate</td><td>Diagnostics, unpredictable repairs, small jobs</td><td>Clients questioning time; keep timesheets</td></tr>
<tr><td>Flat rate per task</td><td>1 x task price</td><td>Repeatable jobs such as fitting a faucet</td><td>Underpricing jobs that run long</td></tr>
<tr><td>Day rate</td><td>Days x day rate</td><td>Multi-day installs, crews</td><td>Defining what a day includes</td></tr>
<tr><td>Fixed price for whole job</td><td>One lump sum, breakdown optional</td><td>Quoted projects</td><td>Tax treatment if labor and materials are not separated</td></tr>
</tbody>
</table>
<h3>Minimum charges, call-out fees and travel time</h3>
<p>Small jobs can cost you more than they earn if you only bill the minutes spent on site. Many trades set a minimum labor charge (for example, one hour) or a separate call-out fee that covers travel and setup. Whatever you choose, put it in your price list or estimate, then show it as its own line on the invoice, such as "Call-out fee" or "Minimum labor charge (1 hour)". Billing travel time inside the hourly labor line without saying so is a common cause of disputes, because the client compares the hours on the bill with the time they saw you working.</p>
<h3>Tracking time and materials on the job</h3>
<p>The invoice is only as accurate as the records behind it. A simple job sheet, paper or phone app, should capture start and finish times for each visit, who worked, every part taken from the van or bought for the job, and anything returned unused. Photograph supplier receipts as you go and write the job name on them. At invoice time you then copy figures rather than reconstructing them from memory, and if the client queries a line you can show exactly where it came from.</p>
<p>If you are deciding between a fixed quote and billing actual time and parts, our sibling article on fixed price vs time and materials compares the risks for each side.</p>

<h2>Pricing materials: cost, markup and disclosure</h2>
<p>Most trades businesses do not sell materials at cost. The price on the invoice includes a markup to cover the time spent sourcing and collecting parts, transport, storage, waste, returns and warranty callbacks. A markup is a percentage added to cost; margin is the percentage of the selling price that is profit. They are not the same number, and confusing them is a common way to underprice. Our markup vs margin guide explains the conversion.</p>
<p>Whether you show your cost depends on your contract:</p>
<ul>
<li><strong>Fixed or unit-price jobs:</strong> show only the selling price per item. Your cost is your business.</li>
<li><strong>Cost-plus or time-and-materials contracts:</strong> if you promised "cost plus 15 percent", the client may be entitled to see supplier receipts. Show cost and markup as stated in the contract.</li>
<li><strong>Client-reimbursed purchases:</strong> if you bought something on the client's behalf at their request, treat it as a reimbursable expense. Our <a href="/blog/reimbursable-expenses-invoice">reimbursable expenses guide</a> covers how to bill pass-through costs.</li>
</ul>

<h2>Sales tax on labor vs materials</h2>
<p>This is the part that trips up most small contractors. In the US, sales tax is set state by state, and the treatment of labor and materials varies widely:</p>
<ul>
<li>Many states tax tangible goods, including parts sold during a repair, but not the repair or installation labor itself, provided the labor is separately stated.</li>
<li>Some states tax certain repair services as well as the parts.</li>
<li>Work on real property (buildings and fixtures) often follows special contractor rules, where the contractor pays tax on materials when buying them instead of charging the customer.</li>
</ul>
<p>Texas shows how much the type of job matters. According to the <a href="https://comptroller.texas.gov/taxes/publications/94-105.php" target="_blank" rel="noopener noreferrer">Texas Comptroller's local sales tax guide for sellers</a>, for nonresidential repair and remodeling the entire charge is subject to tax whether it is billed as a separated or lump-sum charge, while under separated contracts for new construction or residential repair and remodeling, tax is collected on the separately stated charge for materials. In other words, the same bathroom job can be taxed differently in an office than in a home.</p>
<p>The safe habits are: always list labor and materials on separate lines, note the tax base on the invoice, keep supplier receipts and check your own state's rules. Use our <a href="/tools/sales-tax-calculator">sales tax calculator</a> to check the combined rate for a job address. This is general information, not tax or legal advice; confirm the rules with your state revenue department or an adviser.</p>
<h3>Questions to answer before you set the tax on a job</h3>
<ul>
<li>Is the work on tangible personal property (an appliance, a vehicle) or on real property (a building, a fixed installation)?</li>
<li>Is the property residential or commercial?</li>
<li>Does your state tax the labor for this type of service, or only the parts?</li>
<li>Did you pay tax on the materials when you bought them, or buy them for resale with an exemption certificate?</li>
<li>Does the local rate depend on your business address or on the job site?</li>
</ul>
<p>Write the answers down once for each type of job you do, and you will not have to work them out again every time you invoice.</p>
<p>Outside the US, VAT systems such as the UK's usually tax the whole supply at one rate once you are registered, though construction has its own special rules. Our <a href="/invoice-generator/uk">UK invoice generator</a> includes VAT fields if you work there.</p>

<h2>Worked example: a parts and labor invoice with tax on materials only</h2>
<p>A handyman replaces a bathroom vanity and faucet in a private home. The job is in a state where materials are taxable at 8.25 percent and separately stated repair labor is not. (The rate and rule are illustrative; check your own state.) The client paid a $200.00 deposit so the handyman could buy the vanity.</p>
<table>
<thead>
<tr><th>Line item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Labor: remove old vanity, install new vanity and faucet (hours)</td><td>6</td><td>$65.00</td><td>$390.00</td></tr>
<tr><td>Materials: 30-inch vanity with top</td><td>1</td><td>$289.00</td><td>$289.00</td></tr>
<tr><td>Materials: single-handle faucet</td><td>1</td><td>$95.00</td><td>$95.00</td></tr>
<tr><td>Materials: supply lines, P-trap, sealant</td><td>1</td><td>$36.00</td><td>$36.00</td></tr>
<tr><td>Sales tax 8.25% on materials ($420.00)</td><td>1</td><td>$34.65</td><td>$34.65</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$844.65</strong></td></tr>
<tr><td colspan="3">Amount paid (deposit)</td><td>-$200.00</td></tr>
<tr><td colspan="3"><strong>Balance due</strong></td><td><strong>$644.65</strong></td></tr>
</tbody>
</table>
<p>Check the arithmetic: materials are $289.00 + $95.00 + $36.00 = $420.00. Tax is $420.00 x 8.25% = $34.65. Labor is 6 x $65.00 = $390.00. Total is $390.00 + $420.00 + $34.65 = $844.65. After the $200.00 deposit, the balance due is $644.65.</p>
<p>Our generator applies one tax rate to the whole invoice, so for a materials-only tax like this, set the invoice tax rate to 0 and add the tax as its own clearly labelled line, as shown above. If both labor and materials are taxable at the same rate, just enter the rate in the tax field instead. Enter the deposit in the amount paid field and the balance due calculates automatically.</p>

<h2>How to create a labor and materials invoice in 7 steps</h2>
<ol>
<li><strong>Pull up the estimate.</strong> Start from what the client approved so any differences are deliberate and explainable.</li>
<li><strong>Add your details and the client's.</strong> Include the job address if it differs from the billing address.</li>
<li><strong>Number and date the invoice.</strong> Use our <a href="/tools/invoice-number-generator">invoice number generator</a> if you do not have a numbering system yet.</li>
<li><strong>Enter labor lines.</strong> One line per task or worker type with hours and rate, using your timesheets.</li>
<li><strong>Enter materials lines.</strong> One line per significant item with quantity and selling price; group small consumables if allowed.</li>
<li><strong>Apply tax correctly.</strong> Either a single rate for everything, or a separate tax line on the taxable base.</li>
<li><strong>Record deposits and set terms.</strong> Enter any deposit as amount paid, add the due date and payment methods, then download the PDF.</li>
</ol>

<h2>Deposits, change orders and progress billing</h2>
<p>Materials are where contractors carry the most cash risk. You often pay suppliers before the client pays you, and special-order items may not be returnable. Protect yourself by taking a deposit for materials on larger jobs and stating in writing what happens to it if the client cancels. Our <a href="/blog/deposit-invoice">deposit invoice guide</a> shows how to bill it.</p>
<p>When the scope changes mid-job, add a short written change order and bill the extra labor and materials as separate lines labelled with the change order number. For multi-stage building projects, progress billing and retainage are covered in the construction invoice guide. US contractors working on real property should also learn their state's lien rules early, because preliminary notice deadlines often start running when work begins, not when payment is missed.</p>

<h2>Common mistakes on parts and labor invoices</h2>
<ul>
<li><strong>Lumping everything into one line.</strong> It invites disputes and can make the whole amount taxable where labor would otherwise be exempt.</li>
<li><strong>Forgetting small materials.</strong> Fixings, sealant and fittings add up across a year. Track them on job sheets.</li>
<li><strong>Charging tax on the wrong base.</strong> Charging tax on non-taxable labor overcharges the client; missing tax on taxable parts leaves you owing it.</li>
<li><strong>Not matching the estimate.</strong> Explain any variance in a note, such as "Additional 1.5 hours to free seized shutoff valve."</li>
<li><strong>Skipping warranty terms.</strong> State the labor warranty and that parts carry the manufacturer's warranty.</li>
<li><strong>Invoicing weeks after the job.</strong> The longer you wait, the less the client remembers the work and the more likely they are to question hours and parts. Invoice the day the job finishes, while the result is in front of them.</li>
</ul>
<p>Trade-specific examples with typical lines are in our plumbing invoice template.</p>

<h2>Send your labor and materials invoice</h2>
<p>A clear labor and materials invoice separates time from parts, prices materials with a consistent markup, applies tax on the right base and shows deposits as amount paid. Clients pay faster when they can check every line against the estimate. Open the <a href="/invoice-generator">invoice generator</a>, pick a layout such as the <a href="/invoice-templates/corporate">corporate invoice template</a>, add your labor and materials lines and download a professional PDF in minutes.</p>
`,
  },
];
