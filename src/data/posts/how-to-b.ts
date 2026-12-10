import type { PostDraft } from "../blog";

export const HOW_TO_POSTS_B: PostDraft[] = [
  {
    slug: "invoice-due-date",
    title: "Invoice Due Date: How to Set It, Plus Invoice Date vs Due Date",
    description:
      "How to set an invoice due date, calculate Net 15, Net 30 and EOM terms, and understand invoice date vs due date, with examples and default legal rules.",
    category: "invoicing-basics",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-payment-terms", "overdue-invoice", "late-payment-fees"],
    faqs: [
      {
        q: "What is the difference between invoice date and due date?",
        a: "The invoice date is the day the invoice is issued and starts the payment period. The due date is the last day the customer can pay without being late, calculated from the invoice date using your payment terms.",
      },
      {
        q: "How do I calculate a Net 30 due date?",
        a: "Count 30 calendar days from the invoice date, unless your contract says otherwise. An invoice dated 22 October 2026 on Net 30 terms is due on 21 November 2026.",
      },
      {
        q: "Is the due date the day payment must be sent or received?",
        a: "It depends on your terms, which is why it helps to say so explicitly. Many businesses write 'payment must be received by' the due date so that bank processing time is the customer's responsibility.",
      },
      {
        q: "What happens if an invoice due date falls on a weekend?",
        a: "There is no universal rule. Many businesses treat payment on the next business day as on time, but if timing matters, set the due date on a weekday or state your policy on the invoice.",
      },
      {
        q: "Can I change the due date after sending an invoice?",
        a: "You can agree a new date with the customer, but don't silently edit the issued invoice. Confirm the extension in writing and note it in your records, or issue a corrected invoice if your process requires it.",
      },
      {
        q: "What does due on receipt actually mean?",
        a: "It means payment is expected as soon as the customer receives the invoice. In practice, many customers treat it as within a few days, and it gives you no fixed date for reminders or late fees. If you want prompt payment, print a specific date instead, such as payment due by 29 October 2026, and agree it with the customer upfront.",
      },
      {
        q: "Can I charge interest when a business customer pays after the due date?",
        a: "If your contract allows it, or the law provides it. In the UK, businesses can generally claim statutory interest at 8 percentage points above the Bank of England base rate, plus fixed compensation of 40, 70 or 100 pounds depending on the debt size. In other countries, rules differ, so agree late-payment terms in writing before work starts.",
      },
      {
        q: "Do government clients have to pay by a set due date?",
        a: "Often, yes. US federal agencies are generally covered by the Prompt Payment Act, which usually requires payment within 30 days of receiving a proper invoice and adds interest when they pay late. EU public authorities are generally held to 30 days. State, local and other national rules vary, so check your contract and the relevant authority's guidance.",
      },
      {
        q: "Does a partial payment change the due date?",
        a: "No, not unless you agree a new arrangement. The unpaid balance remains due on the original date, and it becomes overdue if not paid by then. If you agree a payment plan, confirm the new dates and amounts in writing and note them in your records, so reminders and any late fees apply to the right dates.",
      },
      {
        q: "What if a large customer insists on longer payment terms than mine?",
        a: "Big buyers often set payment terms in their supplier agreements, but those terms are still negotiable before you sign. Check whether local law caps them: the EU Late Payment Directive, for example, generally limits business terms to 60 days unless expressly agreed and not grossly unfair. You can also price in the wait or offer an early payment discount.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An invoice due date is the specific calendar date by which your customer must pay. It is calculated from the invoice date using your agreed payment terms: an invoice dated 22 October 2026 on Net 30 terms is due on 21 November 2026. Always print the actual date on the invoice, not just "Net 30", so there is no room for interpretation.</p>

<p>Below you will find how invoice date and due date differ, how to calculate due dates for the most common terms, what happens when no date is agreed, and how to choose a due date that gets you paid on time. Our <a href="/invoice-generator">free invoice generator</a> lets you set both dates and shows them clearly at the top of every invoice.</p>

<h2>Invoice date vs due date</h2>
<p>These two dates do different jobs, and confusing them is one of the most common causes of late payment.</p>
<table><thead><tr><th></th><th>Invoice date</th><th>Due date</th></tr></thead><tbody>
<tr><td>Meaning</td><td>The day the invoice is issued</td><td>The last day to pay on time</td></tr>
<tr><td>Set by</td><td>The date you create and send the invoice</td><td>Invoice date plus your payment terms</td></tr>
<tr><td>Used for</td><td>Starting the payment clock, tax period, record-keeping</td><td>Payment scheduling, late fees, reminders, aging reports</td></tr>
<tr><td>Can it change?</td><td>No, once issued</td><td>Only by agreement with the customer</td></tr>
<tr><td>Example</td><td>22 October 2026</td><td>21 November 2026 (Net 30)</td></tr>
</tbody></table>
<p>Some invoices also show a date of supply or service period, such as "Services: 1–30 September 2026". That records when the work happened and can matter for VAT or GST, but it doesn't change when payment is due.</p>

<h2>How to calculate an invoice due date</h2>
<p>Unless your contract says otherwise, count calendar days, not business days, starting the day after the invoice date. Using an invoice dated Thursday, 22 October 2026:</p>
<table><thead><tr><th>Terms</th><th>How it works</th><th>Due date</th></tr></thead><tbody>
<tr><td>Due on receipt</td><td>Payable as soon as the invoice is received</td><td>22 October 2026</td></tr>
<tr><td>Net 7</td><td>7 days after the invoice date</td><td>Thursday, 29 October 2026</td></tr>
<tr><td>Net 15</td><td>15 days after the invoice date</td><td>Friday, 6 November 2026</td></tr>
<tr><td>Net 30</td><td>30 days after the invoice date</td><td>Saturday, 21 November 2026</td></tr>
<tr><td>Net 30 EOM</td><td>30 days after the end of the invoice month (a common reading)</td><td>Monday, 30 November 2026</td></tr>
</tbody></table>
<p>"EOM" (end of month) terms are read differently by different companies; some mean "due at the end of the following month". Avoid the ambiguity by printing the resulting date. For a full explanation of each term, including 2/10 Net 30, see our guide to <a href="/blog/invoice-payment-terms">invoice payment terms</a>.</p>
<h3>When the due date falls on a weekend</h3>
<p>Notice that Net 30 in the example lands on a Saturday. There is no universal rule for weekends or public holidays. If it matters to you, either set the due date to the preceding Friday or add a line such as "Payments received by the next business day are treated as on time." Clear beats clever.</p>
<p>The same thinking applies to time zones when you bill clients abroad. A payment sent late on the due date in one country may arrive the next day in yours. If timing is tight, state which time zone applies or simply allow a day of grace in practice, rather than charging a late fee over a few hours.</p>

<h2>What if no invoice due date is agreed?</h2>
<p>If your invoice and contract say nothing, default rules may apply, and they vary by country. As general guidance only:</p>
<ul>
<li><strong>United Kingdom:</strong> under the Late Payment of Commercial Debts (Interest) Act 1998, where no payment date is agreed for a business-to-business sale, statutory interest can generally start 30 days after the later of delivery or receipt of the invoice.</li>
<li><strong>European Union:</strong> the Late Payment Directive (2011/7/EU) sets a 30-day default where no period is agreed, and generally caps agreed business-to-business terms at 60 days unless expressly agreed and not grossly unfair. Public authorities are generally held to 30 days. Member states implement this in their own laws, and reforms have been under discussion.</li>
<li><strong>United States:</strong> there is no single federal default for private businesses. Federal and many state government contracts have prompt-payment rules, and many states have prompt-payment laws for construction.</li>
</ul>
<p>These rules change and have exceptions, so check with a local adviser before relying on them. If you bill UK clients, our <a href="/invoice-generator/uk">UK invoice generator</a> sets GBP and VAT fields by default. The simplest protection everywhere is to agree terms in writing before work starts and print the due date on every invoice.</p>

<h2>How to choose the right due date</h2>
<p>Shorter terms improve cash flow, but only if the customer can actually meet them. Consider:</p>
<ul>
<li><strong>Your customer's payment cycle.</strong> Large companies often run fixed weekly or monthly payment runs. Asking when their next run is can be the difference between being paid this month or next.</li>
<li><strong>Your costs.</strong> If you pay for materials or subcontractors up front, shorter terms or a deposit reduce your exposure.</li>
<li><strong>Industry norms.</strong> Net 30 is common in business-to-business work; freelancers often use Net 7 or Net 14; consumers are usually billed due on receipt.</li>
<li><strong>Incentives.</strong> An <a href="/blog/early-payment-discount">early payment discount</a> such as 2/10 Net 30 can pull payments forward when cash is tight.</li>
</ul>
<p>Your due dates also drive your forecast. Our guide to cash flow management shows how to plan around the dates customers actually pay.</p>

<h2>Due dates for recurring, deposit and milestone invoices</h2>
<p>Not every invoice follows the simple "invoice date plus 30 days" pattern. A few common variations:</p>
<ul>
<li><strong>Recurring invoices.</strong> For monthly retainers or subscriptions, issue on the same day each month and keep the same terms, so the customer's payment run picks them up predictably. Our recurring invoices guide covers scheduling.</li>
<li><strong>Deposit invoices.</strong> These are usually due on receipt or within a few days, because work is scheduled only once the deposit arrives.</li>
<li><strong>Milestone invoices.</strong> Each stage invoice gets its own due date, normally calculated from the date that stage is invoiced, not from the start of the project.</li>
<li><strong>Consumer invoices.</strong> Individuals rarely run payment cycles, so "due on receipt" or a short Net 7 is typical.</li>
</ul>
<h3>Wording examples you can copy</h3>
<p>Clear wording removes the most common excuses for late payment. Adapt whichever fits your terms:</p>
<ul>
<li>"Terms: Net 14. Payment due by 5 November 2026."</li>
<li>"Payment must be received in full by 21 November 2026."</li>
<li>"Due on receipt. Work begins once payment is received."</li>
<li>"Net 30. Invoices unpaid after the due date may incur late fees as set out in our agreement."</li>
</ul>
<p>Only mention late fees if they were agreed in your contract or are allowed by law where you operate.</p>

<h2>How to show the due date on an invoice</h2>
<ol>
<li><strong>Place it at the top.</strong> Put the invoice date and due date next to the invoice number, where accounts payable looks first. The <a href="/invoice-templates/blue">Blue invoice template</a> keeps these fields prominent.</li>
<li><strong>Use an unambiguous format.</strong> Write "21 November 2026" or "November 21, 2026" instead of 11/21/26, which international clients may misread.</li>
<li><strong>State the terms alongside it.</strong> For example: "Terms: Net 30. Payment due by 21 November 2026."</li>
<li><strong>Say what "on time" means.</strong> Specify "received by" if you need funds in your account on that date.</li>
<li><strong>Repeat it in your email.</strong> Put the invoice number and due date in the subject line.</li>
</ol>

<h2>What to do as the due date approaches</h2>
<p>Treat the due date as the center of a short, predictable follow-up sequence rather than the start of chasing.</p>
<ul>
<li><strong>3–5 days before:</strong> a friendly reminder with the invoice attached.</li>
<li><strong>On the due date:</strong> a short note that payment is due today.</li>
<li><strong>7 days after:</strong> a firmer follow-up, referencing any late fee in your terms.</li>
<li><strong>14–30 days after:</strong> a phone call and a written final notice.</li>
</ul>
<p>Our <a href="/blog/payment-reminder-emails">payment reminder email templates</a> cover each stage. Once a date has passed, the playbook for an <a href="/blog/overdue-invoice">overdue invoice</a> takes over, and if you agreed late charges in advance, see <a href="/blog/late-payment-fees">how to charge late payment fees</a>. To see how many of your invoices are slipping past their due dates, an <a href="/blog/accounts-receivable-aging-report">accounts receivable aging report</a> sorts them into 30, 60 and 90-day buckets.</p>

<h2>Set your invoice due date now</h2>
<p>Open the <a href="/invoice-generator">invoice generator</a>, enter your invoice date, choose your terms, and type the exact due date into the invoice before you download the PDF. A clear date is the easiest late-payment fix there is.</p>
`,
  },
  {
    slug: "deposit-invoice",
    title: "Deposit Invoice: How to Bill an Advance Payment (With Example)",
    description:
      "How to create a deposit invoice for an advance payment: what to include, how much to ask for, tax timing, and how to deduct the deposit on the final invoice.",
    category: "invoicing-basics",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["retainer-invoice", "milestone-payments"],
    faqs: [
      {
        q: "What is a deposit invoice?",
        a: "A deposit invoice requests part of the total price before work starts or goods are delivered. It references the quote or contract, states the deposit amount, and is later deducted from the final invoice.",
      },
      {
        q: "How much deposit should I ask for?",
        a: "Many service businesses ask for 25% to 50% up front, and custom or materials-heavy work often sits at the higher end. Some jurisdictions and industries limit deposits on consumer contracts, so check local rules.",
      },
      {
        q: "Is a deposit invoice the same as a proforma invoice?",
        a: "Not necessarily. A proforma is a preliminary document that isn't a demand for payment in the tax sense, while a deposit invoice is a real invoice for part of the price. Some businesses use a proforma to request a deposit and issue a tax invoice once it is paid.",
      },
      {
        q: "Do I charge sales tax or VAT on a deposit?",
        a: "Often yes. In many VAT systems, receiving an advance payment or issuing a VAT invoice for it creates a tax point, so VAT is due on the deposit. US sales tax treatment varies by state, so confirm with your accountant.",
      },
      {
        q: "Is a deposit refundable?",
        a: "Only according to your contract and local consumer law. State clearly in your agreement and on the deposit invoice whether the deposit is refundable and under what conditions.",
      },
      {
        q: "Can I send a deposit invoice before the contract is signed?",
        a: "You can, but it is safer to send it with or just after the signed quote or contract. The deposit invoice should reference that document, so both sides agree on what the deposit secures and whether it is refundable. If a client pays a deposit without signing anything, confirm the scope, price and cancellation terms by email before starting work.",
      },
      {
        q: "How do I record a customer deposit in my books?",
        a: "Under accrual accounting, a deposit for work not yet done is usually recorded as a liability, often called customer deposits or unearned revenue, rather than as income. When you deliver and issue the final invoice, you move it to revenue. Under cash accounting, it is generally income when received. Ask your accountant how tax rules treat it where you are.",
      },
      {
        q: "What if the final bill turns out lower than the deposit?",
        a: "Then you owe the client the difference. Issue a final invoice showing the full value, deduct the deposit, and show the resulting credit balance. Refund that amount, or with the client's written agreement hold it against future work, and issue a credit note so your records show what was returned. Check your contract and consumer rules for refund timing.",
      },
      {
        q: "Should I send a receipt when a client pays a deposit?",
        a: "Yes. Mark the deposit invoice as paid in your records and send a short receipt or confirmation showing the amount, date, payment method and the deposit invoice number. It reassures the client that the booking is secured and gives both sides a clear reference for the deduction on the final invoice.",
      },
      {
        q: "Are there legal limits on deposits from consumers?",
        a: "In some places, yes, especially for home improvement work. For example, California generally limits a home improvement contractor's down payment to 1,000 dollars or 10% of the contract price, whichever is less. Other states, countries and industries have their own rules on deposit size, refunds and cancellation rights. Check your local consumer protection or licensing authority before quoting.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A deposit invoice is an invoice for part of the agreed price, issued before work starts or goods are delivered, to secure the booking and cover early costs. It should reference the quote or contract, show the full project value, the deposit percentage and amount, and the due date. When the job is done, the final invoice lists the full value and subtracts the deposit already paid.</p>

<p>This guide covers when to ask for a deposit, what to put on a deposit invoice (also called an advance payment invoice), how tax usually works, and a worked example from deposit to final bill. You can produce both documents with our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>When to use a deposit invoice</h2>
<p>A deposit protects you from cancellations and funds costs you incur before the customer pays in full. It is common when:</p>
<ul>
<li>You buy materials or stock specifically for the job, such as cabinetry, printing or custom manufacturing.</li>
<li>You reserve a date that you can't resell, as with weddings, events, venues and photographers.</li>
<li>The project is long, and you would otherwise carry weeks of unpaid labor.</li>
<li>You are working with a new client with no payment history.</li>
</ul>
<p>Building trades often go further with staged billing. Our construction invoice guide covers progress billing and retainage, which work alongside a deposit.</p>
<p>A deposit is less useful for small, quick jobs where the whole invoice will be paid within days, or for long-standing clients with a reliable payment record, where asking for money up front can feel like a vote of no confidence. In those cases, short payment terms and a clear due date usually achieve the same protection. If you do ask a regular client for a deposit for the first time, explain why: a large materials order or a reserved date is a reason most clients accept without question.</p>

<h2>Deposit vs retainer vs milestone vs proforma</h2>
<p>These terms overlap, so be precise about what you are billing.</p>
<table><thead><tr><th>Document</th><th>What it is</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Deposit invoice</td><td>Part of a fixed price paid up front, deducted from the final bill</td><td>Fixed-price projects, events, custom goods</td></tr>
<tr><td>Retainer invoice</td><td>Payment for ongoing availability or prepaid hours, often monthly</td><td>Agencies, consultants, lawyers</td></tr>
<tr><td>Milestone invoice</td><td>A percentage of the price billed when a defined stage is complete</td><td>Software, design, construction</td></tr>
<tr><td>Proforma invoice</td><td>A preliminary invoice showing what will be billed, not a final tax invoice</td><td>Quotes, export pre-payment, budget approval</td></tr>
</tbody></table>
<p>See our guides to the <a href="/blog/retainer-invoice">retainer invoice</a> and <a href="/blog/milestone-payments">milestone payments</a> if those fit your work better. For pre-payment documents used in trade, our proforma invoice guide explains the difference from a commercial invoice.</p>

<h2>What to include on a deposit invoice</h2>
<ul>
<li>The title "Deposit Invoice" or "Advance Payment Invoice"</li>
<li>A unique invoice number from your normal sequence</li>
<li>Invoice date and a short due date, often on receipt or within 7 days</li>
<li>Your details and the client's legal name and billing address</li>
<li>A reference to the quote, estimate or contract number and date</li>
<li>A description of the project and the total agreed price</li>
<li>The deposit percentage and amount, for example "30% deposit on $8,000.00"</li>
<li>Any tax on the deposit, shown separately</li>
<li>Whether the deposit is refundable, and under what conditions</li>
<li>Payment instructions, ideally with a <a href="/blog/add-payment-link-to-invoice">payment link</a> so the client can pay immediately</li>
</ul>
<p>The refund and cancellation terms belong in your contract first; the invoice simply restates them. Our freelance contract template guide lists the clauses worth including.</p>

<h2>How much deposit to ask for</h2>
<p>There is no universal rule. A practical approach is to cover your out-of-pocket costs plus enough to make cancellation meaningful. Ranges you will commonly see:</p>
<table><thead><tr><th>Type of work</th><th>Common deposit range</th></tr></thead><tbody>
<tr><td>Design, writing and other creative services</td><td>25%–50%</td></tr>
<tr><td>Events, weddings and date-bound bookings</td><td>25%–50%, often non-refundable within a set period</td></tr>
<tr><td>Custom goods and fabrication</td><td>30%–50%, or the cost of materials</td></tr>
<tr><td>Home improvement and trades</td><td>Often capped by local consumer law; check before quoting</td></tr>
</tbody></table>
<p>Some US states and other jurisdictions limit how much a home improvement contractor can collect up front from a consumer. If you work in regulated trades, check the rules where the job is located.</p>

<h2>Deposit invoice example: from deposit to final bill</h2>
<p>A web designer quotes $8,000.00 for a website redesign, with a 30% deposit and the balance on launch. No sales tax applies to this service in the example.</p>
<h3>Deposit invoice (INV-2026-0215, 22 October 2026, due on receipt)</h3>
<table><thead><tr><th>Description</th><th>Amount</th></tr></thead><tbody>
<tr><td>Website redesign per Quote Q-2026-041, total project value $8,000.00</td><td></td></tr>
<tr><td>30% deposit, non-refundable once design work begins</td><td>$2,400.00</td></tr>
<tr><td><strong>Amount due</strong></td><td><strong>$2,400.00</strong></td></tr>
</tbody></table>
<h3>Final invoice (INV-2026-0251, on launch)</h3>
<p>During the project the client approved an extra landing page for $500.00.</p>
<table><thead><tr><th>Description</th><th>Amount</th></tr></thead><tbody>
<tr><td>Website redesign per Quote Q-2026-041</td><td>$8,000.00</td></tr>
<tr><td>Additional landing page (change request CR-02)</td><td>$500.00</td></tr>
<tr><td>Subtotal</td><td>$8,500.00</td></tr>
<tr><td>Less deposit paid, Invoice INV-2026-0215</td><td>−$2,400.00</td></tr>
<tr><td><strong>Balance due</strong></td><td><strong>$6,100.00</strong></td></tr>
</tbody></table>
<p>Showing the deposit as a deduction, with the earlier invoice number, gives the client a complete picture and makes reconciliation simple for both sides.</p>

<h2>Tax on deposits and advance payments</h2>
<p>Tax timing is where deposits get tricky, and the rules differ by country:</p>
<ul>
<li><strong>VAT systems (such as the UK and EU):</strong> an advance payment generally creates a tax point when the payment is received or when a VAT invoice is issued, whichever comes first. That means VAT is usually due on the deposit, not only at the end. Some businesses send a request for payment or proforma first, then issue the VAT invoice when the deposit arrives.</li>
<li><strong>GST systems:</strong> many treat advances similarly, though details vary.</li>
<li><strong>US sales tax:</strong> treatment depends on the state and the type of sale; often the tax is tied to the sale or delivery rather than the deposit itself.</li>
</ul>
<p>Whichever applies, the final invoice should show tax on the full value and credit any tax already charged on the deposit, so the customer isn't taxed twice. Confirm the treatment for your business with your tax authority or accountant.</p>

<h2>Cancellations, refunds and common deposit mistakes</h2>
<p>A deposit is only as strong as the terms behind it. Before you send the first deposit invoice, make sure your quote or contract answers these questions:</p>
<ul>
<li><strong>Is the deposit refundable?</strong> If so, until when, and is any part retained to cover costs already incurred?</li>
<li><strong>What happens if the client cancels?</strong> A common approach is that the deposit is kept once work or purchasing has started.</li>
<li><strong>What happens if you cancel?</strong> In that case the deposit should normally be refunded in full.</li>
<li><strong>Does the deposit expire?</strong> For bookings, say how long the date is held if the project is postponed.</li>
</ul>
<p>Consumer protection laws can override your terms, especially for home improvement, events and distance sales, so get advice if you work with individuals.</p>
<p>If you do refund a deposit, issue a credit note against the deposit invoice rather than deleting it, so your records still show what was billed and returned. Mistakes that cause problems later include:</p>
<ul>
<li>Not deducting the deposit on the final invoice, so the client is billed twice.</li>
<li>Deducting the deposit without quoting the deposit invoice number, which makes reconciliation hard.</li>
<li>Calling the document a "receipt" before any money has been received.</li>
<li>Starting work before the deposit has cleared, which defeats its purpose.</li>
<li>Charging tax on the final invoice for the full value without crediting tax already charged on the deposit.</li>
</ul>

<h2>How to create a deposit invoice in 5 steps</h2>
<ol>
<li><strong>Choose a template.</strong> The <a href="/invoice-templates/agency">Agency invoice template</a> works well for project-based services.</li>
<li><strong>Number it in sequence.</strong> Deposit invoices are real invoices and belong in your main series; the <a href="/tools/invoice-number-generator">invoice number generator</a> can set up a format.</li>
<li><strong>Describe the project and total.</strong> Reference the quote or contract and state the full price in the description.</li>
<li><strong>Add the deposit line.</strong> Enter the percentage and amount as the only charge, plus any tax.</li>
<li><strong>Set a short due date and send.</strong> Make clear that work is scheduled once the deposit is received.</li>
</ol>

<h2>Create your deposit invoice now</h2>
<p>Open the <a href="/invoice-generator">invoice generator</a>, select the Agency template, add your deposit line and project reference, and download a PDF you can send with your signed quote today.</p>
`,
  },
  {
    slug: "itemized-invoice",
    title: "Itemized Invoice: What It Is, How to Make One & Free Example",
    description:
      "Learn what an itemized invoice is, what each line item should show, how detailed to be, and see a worked itemized invoice example with labor, parts and tax.",
    category: "invoicing-basics",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["reimbursable-expenses-invoice", "how-to-invoice-for-hourly-work"],
    faqs: [
      {
        q: "What does itemized invoice mean?",
        a: "An itemized invoice lists each product, service, labor charge and fee as a separate line with its own description, quantity, rate and amount, instead of one lump-sum total.",
      },
      {
        q: "Can a customer ask for an itemized invoice?",
        a: "Yes, and it is good practice to provide one on request. In some sectors, such as healthcare and auto repair, consumers may have a legal right to an itemized bill, depending on where you operate.",
      },
      {
        q: "How detailed should line items be?",
        a: "Detailed enough that the customer can approve each line without asking a question. Group very small consumables into one line, but keep labor, major parts and separate services distinct.",
      },
      {
        q: "Should I itemize materials markup?",
        a: "You don't usually need to show your markup separately. Most businesses bill materials at their selling price per unit; just make sure the price matches what was quoted or agreed.",
      },
      {
        q: "Do I have to list labor and parts separately?",
        a: "Often it is good practice, and sometimes it is required. Labor and parts can be taxed differently, and some states require itemized repair invoices: California, for example, requires auto repair invoices to list parts and labor separately. Even where it isn't mandatory, separate lines make your tax calculation checkable and reduce customer questions. Check the rules for your trade and location.",
      },
      {
        q: "Can I itemize a fixed-price project without revealing my hourly rate?",
        a: "Yes. Itemize by phase or deliverable instead of by hour, for example Discovery workshop, Homepage design and Development and launch, each with its share of the agreed fee. The client sees what they are paying for, the lines add up to the quoted price, and your internal rates and margins stay private. Match the phase names to your proposal.",
      },
      {
        q: "How do I show a discount on an itemized invoice?",
        a: "Show it either on the line it applies to, as a reduced rate or a separate negative line beneath it, or as a single discount row below the subtotal. Label it clearly, for example 10% loyalty discount. If some items are taxable, the discount usually affects the tax base, but how depends on local rules, so check with your tax authority.",
      },
      {
        q: "Should shipping and handling be separate line items?",
        a: "Yes, list shipping or delivery as its own line rather than hiding it inside product prices. Whether shipping is taxable varies by US state and by country, and in some places separately stating it can change the tax treatment. A separate line also lets the customer see exactly what delivery cost and compare it with your quote.",
      },
      {
        q: "Do I need to attach receipts to itemized expenses?",
        a: "Not always, but many clients ask for them, especially for travel and other reimbursable costs. If your contract says expenses are billed at cost, attaching or offering receipts makes approval faster. Either way, keep copies of every receipt in your own records, because tax authorities may ask to see them as evidence for the expense.",
      },
      {
        q: "Is an itemized receipt the same as an itemized invoice?",
        a: "No. An itemized invoice lists charges and requests payment, while an itemized receipt lists what was bought and confirms it has already been paid. Employees often need itemized receipts for expense claims, and customers may ask for one after paying. Both use the same line-by-line detail, but the receipt shows the payment date and method instead of a due date.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An itemized invoice is an invoice that breaks the total into separate line items, each showing a description, quantity, unit price and line amount, with taxes and fees listed individually. It lets the customer see exactly what they are paying for and approve the bill quickly. Use an itemized invoice whenever a job involves more than one product, service, or labor charge.</p>

<p>This guide explains what belongs on each line, how itemized and summary invoices compare, how detailed to be, and includes a worked example with labor, parts and tax. Our <a href="/invoice-generator">free invoice generator</a> calculates every line total and the grand total automatically, so itemizing takes seconds rather than adding risk.</p>

<h2>What is an itemized invoice?</h2>
<p>Every invoice has line items, but an itemized invoice uses them properly: one line per distinct thing you charge for. A plumber's invoice that says "Repair work: $448.70" is a lump-sum invoice. One that lists labor hours, the faucet, the supply lines and the consumables separately, with tax applied correctly, is itemized.</p>
<p>Itemizing is not about length; it is about clarity. A customer who can see each charge is less likely to query the invoice, and you have a clear record if they do. Vague, bundled descriptions are high on our list of <a href="/blog/common-invoice-mistakes">common invoice mistakes</a> for exactly that reason.</p>
<p>The term "itemized bill" is also used in consumer settings. Hospital patients, car owners and tenants often ask for an itemized statement of charges to check what they are being asked to pay. Some jurisdictions give consumers a right to request one in specific sectors, so if you serve the public, assume that any customer may ask for a line-by-line breakdown and make it easy to provide. If your invoices are already itemized, there is nothing extra to prepare.</p>

<h2>Why itemized invoices get paid faster</h2>
<ul>
<li><strong>Fewer questions.</strong> Accounts payable can match each line to the quote or purchase order without emailing you.</li>
<li><strong>Correct tax.</strong> Where some items are taxable and others aren't, separate lines make the tax calculation visible and checkable.</li>
<li><strong>Easier partial approval.</strong> If one line is disputed, the client can pay the rest while it is resolved.</li>
<li><strong>Better records.</strong> You can see what you actually sell and how much labor jobs really take.</li>
<li><strong>Expectation in some sectors.</strong> Customers in healthcare, auto repair and home services often ask for, and may be entitled to, an itemized bill.</li>
</ul>

<h2>What each line item should show</h2>
<table><thead><tr><th>Column</th><th>What to enter</th><th>Example</th></tr></thead><tbody>
<tr><td>Description</td><td>Specific name of the product or service, plus model, size or scope</td><td>Single-handle kitchen faucet, brushed nickel</td></tr>
<tr><td>Item code or date (optional)</td><td>SKU, part number or the date the work was done</td><td>SKU KF-220 / 20 Oct 2026</td></tr>
<tr><td>Quantity</td><td>Number of units, hours or days</td><td>2.5</td></tr>
<tr><td>Unit</td><td>What the quantity measures</td><td>hours, each, sq ft, days</td></tr>
<tr><td>Rate / unit price</td><td>Price per unit before tax</td><td>$85.00</td></tr>
<tr><td>Amount</td><td>Quantity times rate</td><td>$212.50</td></tr>
<tr><td>Tax indicator (where needed)</td><td>Whether the line is taxable</td><td>T / non-taxable</td></tr>
</tbody></table>
<p>Below the lines, show the subtotal, each discount, each tax with its rate and base, any shipping or fees, and the total due.</p>

<h2>Itemized invoice example</h2>
<p>A handyman replaces a kitchen faucet. In this example, local sales tax of 7% applies to materials but not to the separately stated labor. Taxability of labor varies widely by state and service type, so check your own rules.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th><th>Tax</th></tr></thead><tbody>
<tr><td>Labor: remove old faucet, install new faucet and test for leaks</td><td>2.5 hrs</td><td>$85.00</td><td>$212.50</td><td>No</td></tr>
<tr><td>Single-handle kitchen faucet, brushed nickel (KF-220)</td><td>1</td><td>$189.00</td><td>$189.00</td><td>Yes</td></tr>
<tr><td>Braided stainless supply line, 20 inch</td><td>2</td><td>$12.50</td><td>$25.00</td><td>Yes</td></tr>
<tr><td>Plumber's putty and thread seal tape</td><td>1</td><td>$6.75</td><td>$6.75</td><td>Yes</td></tr>
<tr><td colspan="3">Subtotal</td><td>$433.25</td><td></td></tr>
<tr><td colspan="3">Sales tax 7% on taxable materials ($220.75)</td><td>$15.45</td><td></td></tr>
<tr><td colspan="3"><strong>Total due</strong></td><td><strong>$448.70</strong></td><td></td></tr>
</tbody></table>
<p>The customer can see the labor time, every part, and exactly which amount was taxed. To double-check tax on mixed lines like these, use our <a href="/tools/sales-tax-calculator">sales tax calculator</a>, and see <a href="/blog/sales-tax-on-invoices-us">sales tax on invoices in the US</a> for how to present it. Trade-specific layouts are covered in our handyman invoice template guide.</p>

<h2>Itemized vs summary invoice</h2>
<table><thead><tr><th></th><th>Itemized invoice</th><th>Summary (lump-sum) invoice</th></tr></thead><tbody>
<tr><td>Detail</td><td>Each product, service and fee on its own line</td><td>One or a few lines covering the whole job</td></tr>
<tr><td>Best for</td><td>Mixed jobs, hourly work, goods, taxable and non-taxable items</td><td>Fixed-fee projects or retainers agreed in a contract</td></tr>
<tr><td>Client questions</td><td>Fewer</td><td>More, unless the scope is well documented elsewhere</td></tr>
<tr><td>Tax accuracy</td><td>Easy to verify</td><td>Harder when taxable status differs between parts</td></tr>
</tbody></table>
<p>A fixed-fee project can still be lightly itemized by phase, for example "Discovery", "Design" and "Build", which reassures the client without exposing your internal costs. For more scenarios, see our invoice examples.</p>

<h2>How detailed should an itemized invoice be?</h2>
<p>Aim for the level of detail your customer needs to approve the bill, and no more. Some practical rules:</p>
<ul>
<li><strong>Separate labor from materials.</strong> They are often taxed differently and clients want to see both.</li>
<li><strong>Group tiny consumables.</strong> One line for "fasteners and sealants" beats twelve lines of screws.</li>
<li><strong>Show time in consistent units.</strong> Use hours to one or two decimal places, not a mix of minutes and hours. Our guide on <a href="/blog/how-to-invoice-for-hourly-work">how to invoice for hourly work</a> covers time rounding.</li>
<li><strong>Date lines on longer jobs.</strong> For work across several days, add the date to each labor line.</li>
<li><strong>Match the quote.</strong> Use the same line names as your estimate so the customer can compare them side by side.</li>
<li><strong>Follow sector rules.</strong> Medical practices, for instance, often itemize by service code; see our <a href="/blog/medical-invoice-template">medical invoice template</a> guide.</li>
</ul>

<h2>Itemized invoice line examples by industry</h2>
<p>What counts as a sensible line item depends on what you sell. These patterns work for most businesses:</p>
<table><thead><tr><th>Industry</th><th>Typical line items</th><th>Unit</th></tr></thead><tbody>
<tr><td>Trades and home repair</td><td>Labor, parts by model number, call-out fee, disposal</td><td>Hours, each</td></tr>
<tr><td>Auto repair</td><td>Labor per repair, parts by part number, fluids, shop supplies</td><td>Hours, each, liters or quarts</td></tr>
<tr><td>Consulting and professional services</td><td>Workstreams or tasks by date, expenses at cost</td><td>Hours, days</td></tr>
<tr><td>Creative services</td><td>Deliverables, revision rounds, licensing, stock assets</td><td>Each, project phase</td></tr>
<tr><td>Product sales</td><td>Products by SKU, shipping, handling</td><td>Each, case, kg</td></tr>
<tr><td>Events and catering</td><td>Per-head menu, staff hours, equipment hire, service charge</td><td>Guests, hours, items</td></tr>
</tbody></table>
<p>Expenses you pass on to a client, such as travel or permits, should be on their own lines and labeled as reimbursable, with receipts available if the client asks. That keeps them clearly separate from your fees.</p>
<h3>Itemizing mistakes to avoid</h3>
<ul>
<li><strong>Lines that only make sense to you.</strong> Internal codes like "Task 4B" without a description will be queried.</li>
<li><strong>Rounded totals that don't match rate times quantity.</strong> If the maths on a line is off by a cent, accounts payable may reject the whole invoice.</li>
<li><strong>Hiding fees in other lines.</strong> Surcharges buried in a product price erode trust when the client notices.</li>
<li><strong>Taxing the wrong lines.</strong> Applying tax to the whole subtotal when only some items are taxable overcharges the client.</li>
<li><strong>Too much detail.</strong> Fifty lines of identical screws make the invoice harder, not easier, to approve.</li>
</ul>

<h2>How to create an itemized invoice in 6 steps</h2>
<ol>
<li><strong>Choose a template with clear columns.</strong> The <a href="/invoice-templates/classic">Classic invoice template</a> has a traditional table that suits long lists of items.</li>
<li><strong>Add your details, the client's details and the invoice number and dates.</strong></li>
<li><strong>Add one line per item.</strong> Description, quantity and rate; the generator multiplies them for you.</li>
<li><strong>Order lines logically.</strong> Labor first, then materials, then fees, or follow the order of your quote.</li>
<li><strong>Apply discounts and taxes.</strong> Show each one separately with its rate.</li>
<li><strong>Review and send.</strong> Check every line against your job notes, then download the PDF and send it.</li>
</ol>
<p>An itemized sales invoice is still a sales invoice; if you want the bigger picture of how it fits into your books, read what is a sales invoice.</p>

<h2>Create your itemized invoice now</h2>
<p>Open the <a href="/invoice-generator">invoice generator</a>, pick the Classic template, add each product, service and fee as its own line, and download a clear itemized invoice your client can approve at a glance.</p>
`,
  },
  {
    slug: "statement-of-account",
    title: "Statement of Account vs Invoice: What It Is & How to Make One",
    description:
      "What a statement of account is, how it differs from an invoice, what to include, and a worked example with payments, credits and an aging summary.",
    category: "invoicing-basics",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["accounts-receivable-aging-report", "overdue-invoice", "credit-note-guide"],
    faqs: [
      {
        q: "What is a statement of account?",
        a: "A statement of account is a summary of all transactions with a customer over a period, including invoices, payments and credit notes, ending with the balance they currently owe.",
      },
      {
        q: "Is a statement of account the same as an invoice?",
        a: "No. An invoice requests payment for a specific sale, while a statement summarizes many invoices and payments. Customers normally pay against invoices, using the statement to check that their records match yours.",
      },
      {
        q: "How often should I send statements of account?",
        a: "Monthly is the most common schedule, usually at month end. Businesses with only a few transactions per customer may send them quarterly or only when an account has overdue items.",
      },
      {
        q: "Can a customer pay from a statement?",
        a: "Some do, especially when they have several small invoices. Ask them to quote the invoice numbers they are paying so you can apply the payment correctly.",
      },
      {
        q: "Is a statement of account a tax document?",
        a: "Generally no. VAT or GST is charged and reclaimed on the underlying invoices and credit notes, not on the statement. Check local rules with your accountant if you're unsure.",
      },
      {
        q: "What is the difference between a statement of account and an aging report?",
        a: "A statement of account is sent to one customer and lists their transactions and balance. An accounts receivable aging report is an internal report covering all customers, grouping unpaid amounts by how long they are overdue. The aging summary on a statement is that same breakdown for a single customer, which is why the two should always agree.",
      },
      {
        q: "Should a statement of account include late fees or interest?",
        a: "Only charges already supported by a document. If you charge agreed late fees or interest, issue an invoice or debit note for them first, then let that document appear on the statement like any other transaction. Adding a new charge directly to a statement, with no underlying document, makes it hard for the customer to reconcile and easy to dispute.",
      },
      {
        q: "Can I make a statement of account in Excel or Google Sheets?",
        a: "Yes. Use columns for date, type, reference, charges, credits and balance. Put the opening balance in the first balance cell, then use a running balance formula such as =F2+D3-E3 and fill it down. Add the due date of each invoice in another column so you can calculate the aging buckets from the due date, not the invoice date.",
      },
      {
        q: "What is a balance confirmation request?",
        a: "It is a request, often from a customer's auditors, asking you to confirm the balance they owe you at a certain date, usually the end of their financial year. Reply with a statement of account for that date and explain any differences, such as payments in transit. Prompt, accurate answers help their audit and protect your own records.",
      },
      {
        q: "Should I send a statement to a customer with a zero balance?",
        a: "It is optional. Many businesses skip zero-balance statements during the year to avoid noise, but sending one at year end, or on request, confirms that both sets of records agree. It can also surface problems early, such as a payment you applied that the customer still shows as outstanding in their own ledger.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A statement of account is a summary document that lists every invoice, payment and credit for one customer over a period, with a running balance and the total currently owed. Unlike an invoice, it doesn't bill for new work; it reconciles what has already been billed and paid. Businesses usually send one monthly to customers who buy on credit.</p>

<p>This guide compares a statement of account with an invoice, lists what to include, shows a worked example with an aging summary, and explains when and how to send one. The invoices themselves can be created in our <a href="/invoice-generator">free invoice generator</a>; the statement then pulls those invoices together.</p>

<h2>Statement of account vs invoice</h2>
<table><thead><tr><th></th><th>Invoice</th><th>Statement of account</th></tr></thead><tbody>
<tr><td>Purpose</td><td>Requests payment for a specific sale</td><td>Summarizes all activity and the balance owed</td></tr>
<tr><td>Covers</td><td>One transaction or billing period</td><td>Many invoices, payments and credits</td></tr>
<tr><td>Creates a new amount owed?</td><td>Yes</td><td>No, it only reports existing amounts</td></tr>
<tr><td>Tax role</td><td>Basis for charging and reclaiming VAT or GST</td><td>Usually none</td></tr>
<tr><td>Numbering</td><td>Unique sequential invoice number</td><td>Typically identified by customer and statement date</td></tr>
<tr><td>Timing</td><td>When goods or services are supplied</td><td>Periodically, often month end</td></tr>
<tr><td>Main reader</td><td>Accounts payable, to approve and pay</td><td>Accounts payable, to reconcile records</td></tr>
</tbody></table>
<p>Think of an invoice as a single entry and the statement of account as the ledger page those entries sit on. If you are new to the basic document, see <a href="/blog/what-is-an-invoice">what is an invoice</a>.</p>

<h2>Why send a statement of account?</h2>
<ul>
<li><strong>Catch mismatches early.</strong> If the customer never received an invoice, or applied a payment to the wrong one, the statement shows it.</li>
<li><strong>Prompt payment of older items.</strong> Overdue invoices are visible in one place, which often triggers payment without a separate reminder.</li>
<li><strong>Reduce disputes.</strong> A clear running balance makes it obvious how the amount owed was reached.</li>
<li><strong>Support year-end and audits.</strong> Customers and auditors often request statements to confirm balances.</li>
</ul>

<h2>What to include on a statement of account</h2>
<ul>
<li>The title "Statement of Account" and the statement date</li>
<li>The period covered, for example 1 September to 22 October 2026</li>
<li>Your business details and the customer's name, address and account number</li>
<li>The opening balance at the start of the period</li>
<li>Each transaction: date, type (invoice, payment, credit note), reference number, amount and running balance</li>
<li>The closing balance, clearly labeled as the amount due</li>
<li>An aging summary showing how much is current and how much is overdue by age</li>
<li>Payment instructions and a contact for queries</li>
</ul>
<p>Credit notes appear as reductions with their own references; our <a href="/blog/credit-note-guide">credit note guide</a> explains how those are issued in the first place.</p>

<h2>Statement of account example</h2>
<p>A print shop sends a statement to a marketing agency on 22 October 2026. The agency buys on Net 14 terms.</p>
<table><thead><tr><th>Date</th><th>Type</th><th>Reference</th><th>Charges</th><th>Credits</th><th>Balance</th></tr></thead><tbody>
<tr><td>1 Sep 2026</td><td>Opening balance</td><td>INV-0101 (dated 20 Aug)</td><td></td><td></td><td>$1,200.00</td></tr>
<tr><td>5 Sep 2026</td><td>Payment</td><td>ACH, ref INV-0101</td><td></td><td>$1,200.00</td><td>$0.00</td></tr>
<tr><td>15 Sep 2026</td><td>Invoice</td><td>INV-0118</td><td>$2,400.00</td><td></td><td>$2,400.00</td></tr>
<tr><td>30 Sep 2026</td><td>Invoice</td><td>INV-0124</td><td>$950.00</td><td></td><td>$3,350.00</td></tr>
<tr><td>3 Oct 2026</td><td>Credit note</td><td>CN-007 (against INV-0124)</td><td></td><td>$150.00</td><td>$3,200.00</td></tr>
<tr><td>10 Oct 2026</td><td>Payment</td><td>ACH, ref INV-0118</td><td></td><td>$2,400.00</td><td>$800.00</td></tr>
<tr><td>15 Oct 2026</td><td>Invoice</td><td>INV-0131</td><td>$1,600.00</td><td></td><td>$2,400.00</td></tr>
<tr><td colspan="5"><strong>Balance due at 22 Oct 2026</strong></td><td><strong>$2,400.00</strong></td></tr>
</tbody></table>
<h3>Aging summary</h3>
<table><thead><tr><th>Current</th><th>1–30 days overdue</th><th>31–60 days</th><th>61–90 days</th><th>Over 90 days</th><th>Total</th></tr></thead><tbody>
<tr><td>$1,600.00</td><td>$800.00</td><td>$0.00</td><td>$0.00</td><td>$0.00</td><td>$2,400.00</td></tr>
</tbody></table>
<p>INV-0131 (dated 15 October) isn't due until 29 October, so it is current. The $800.00 remaining on INV-0124 after the credit note was due on 14 October and is 8 days overdue. The aging buckets add up to the closing balance, which is the check every statement should pass. This is the same breakdown an <a href="/blog/accounts-receivable-aging-report">accounts receivable aging report</a> shows across all customers.</p>

<h2>Open item vs balance forward statements</h2>
<h3>Open item statement</h3>
<p>Lists only the invoices that are still unpaid, with their dates, amounts and ages. It is short and easy to act on, and suits businesses whose customers pay invoice by invoice.</p>
<h3>Balance forward statement</h3>
<p>Starts with the previous period's closing balance and lists all activity in the period, as in the example above. It suits customers with many transactions, such as trade accounts, and makes the history easier to follow.</p>
<h3>Statements you receive from suppliers</h3>
<p>The same document works in the other direction. When your own suppliers send you a statement of account, compare it with your unpaid bills before the next payment run. Check that every invoice listed is one you have received and approved, that your payments have been applied to the right invoices, and that any credit notes you were promised appear. Raising discrepancies early prevents a supplier from putting your account on hold over an invoice you never saw.</p>
<p>Either format works, as long as you are consistent and the closing balance matches your receivables ledger. Our <a href="/blog/accounts-receivable-guide">accounts receivable guide</a> explains how to keep that ledger accurate.</p>

<h2>How to create a statement of account in 6 steps</h2>
<ol>
<li><strong>Pick the period.</strong> Usually the calendar month, ending on the last day or your statement date.</li>
<li><strong>Find the opening balance.</strong> Use the closing balance from the previous statement or your ledger.</li>
<li><strong>List all transactions in date order.</strong> Every invoice, payment and credit note for that customer in the period.</li>
<li><strong>Calculate the running balance.</strong> Add charges, subtract credits and payments, line by line.</li>
<li><strong>Add the aging summary.</strong> Split the closing balance by how many days each open item is past its due date.</li>
<li><strong>Send it with payment details.</strong> Attach copies of any overdue invoices so the customer can process them immediately.</li>
</ol>
<p>Most accounting software produces statements automatically from your invoices. If you invoice from a generator, a simple spreadsheet works well; reliable basic records, covered in our bookkeeping basics guide, make it a five-minute job. Keep the invoice numbers on the statement identical to those on your invoices, using the format from the <a href="/tools/invoice-number-generator">invoice number generator</a> if you need one.</p>

<h2>Reconciling differences and avoiding statement mistakes</h2>
<p>When a customer receives your statement of account, their accounts payable team compares it line by line with their own supplier ledger. Differences usually come from one of a few causes:</p>
<ul>
<li><strong>Timing.</strong> A payment sent on the 30th may not reach your account until the 2nd, so it appears on their records but not yours.</li>
<li><strong>Missing invoices.</strong> An invoice went to the wrong inbox and was never entered.</li>
<li><strong>Misapplied payments.</strong> The customer paid INV-0124 but you allocated the money to INV-0118, or the other way round.</li>
<li><strong>Unprocessed credits.</strong> A credit note was issued but not yet entered on their side.</li>
<li><strong>Disputed items.</strong> They are holding back an invoice while a query is open.</li>
</ul>
<p>When a customer queries a statement, ask them to list the items that don't match, then resolve each with a document: a copy invoice, proof of payment, or a credit note. Never adjust a balance on the statement without a supporting transaction in your books.</p>
<p>On your side, the most common statement mistakes are:</p>
<ul>
<li>An opening balance that doesn't match the previous statement's closing balance.</li>
<li>Running balances that don't add up, usually after a manual edit.</li>
<li>Aging buckets calculated from the invoice date instead of the due date, which makes accounts look more overdue than they are.</li>
<li>Omitting reference numbers, so the customer can't match lines to documents.</li>
<li>Sending statements so often, or so irregularly, that customers stop reading them.</li>
</ul>

<h2>When to send a statement of account</h2>
<ul>
<li><strong>Monthly</strong> for customers on credit terms with regular orders.</li>
<li><strong>When an account has overdue items</strong>, alongside your normal <a href="/blog/payment-reminder-emails">payment reminder emails</a>.</li>
<li><strong>At year end</strong> or on request, to confirm balances for audits.</li>
<li><strong>Before stopping credit</strong>, so the customer sees exactly what must be cleared.</li>
</ul>
<p>If a statement shows invoices that are seriously late, follow the steps in our guide to handling an <a href="/blog/overdue-invoice">overdue invoice</a>.</p>

<h2>Create the invoices behind your statement</h2>
<p>A statement is only as clean as the invoices it summarizes. Create consistent, numbered invoices in the <a href="/invoice-generator">invoice generator</a> using the <a href="/invoice-templates/corporate">Corporate invoice template</a>, and your monthly statements will reconcile without surprises.</p>
`,
  },
  {
    slug: "how-to-correct-an-invoice",
    title: "How to Correct an Invoice Mistake: Credit Notes, Reissues & More",
    description:
      "How to correct an invoice mistake the right way: when to void, credit or reissue, how to fix overcharges and undercharges, with an example and client email.",
    category: "guides",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["credit-note-guide"],
    faqs: [
      {
        q: "Can I just edit an invoice I already sent?",
        a: "It's best not to. Once an invoice has been sent or recorded, editing it breaks your audit trail and can confuse the client's records. Issue a credit note and, if needed, a corrected invoice instead.",
      },
      {
        q: "Should a corrected invoice have the same invoice number?",
        a: "Generally no. A replacement invoice gets a new number from your sequence and references the original. Some businesses add a suffix such as -R1, but check that your accounting and tax rules allow it.",
      },
      {
        q: "How do I correct an invoice that has already been paid?",
        a: "If you overcharged, issue a credit note and either refund the difference or apply it to the next invoice. If you undercharged, issue a supplementary invoice or debit note for the difference with a brief explanation.",
      },
      {
        q: "How do I fix a small typo on an invoice?",
        a: "If the typo doesn't affect amounts, tax or the legal parties, such as a misspelled street name, many businesses simply resend a corrected copy with a note. If it affects anything financial or tax-related, use a credit note and reissue.",
      },
      {
        q: "Do I need to tell my client about an invoice correction?",
        a: "Yes. Send a short email explaining the error, attaching the credit note and any replacement invoice, and stating the new amount due and due date.",
      },
      {
        q: "Is there a time limit for correcting an invoice?",
        a: "There is no universal deadline, but correcting quickly is best, and tax rules may set limits. In India, for example, GST credit notes generally must be declared by 30 November following the end of the financial year, or when the annual return is filed if earlier. Other countries have their own rules for correcting tax in past periods, so ask your accountant.",
      },
      {
        q: "Can I correct an overcharge by deducting it from my next invoice?",
        a: "Some businesses do, with the client's agreement, but it makes both sets of records harder to follow. The cleaner route is a credit note against the original invoice, which can then be applied to the next invoice if the client prefers. In VAT and GST systems a proper credit note is often required to adjust the tax, so check before netting amounts.",
      },
      {
        q: "Does a corrected invoice restart the payment terms?",
        a: "It depends on the fix. With a partial credit note, the original due date usually still applies to the reduced balance. With a full credit note and a new replacement invoice, many businesses give fresh terms from the new invoice date, which avoids arguments about lateness. Whatever you choose, state the due date clearly in your correction email.",
      },
      {
        q: "What if the client paid the wrong amount, but my invoice was correct?",
        a: "Then the invoice doesn't need correcting. Record the payment as received and handle the difference. If they underpaid, send a polite note showing the balance still due on the same invoice number. If they overpaid, refund the excess or, with their agreement, hold it as a credit toward the next invoice, and document whichever you choose.",
      },
      {
        q: "How do I correct an e-invoice in a country with mandatory e-invoicing?",
        a: "Usually through the same system that issued it. Where e-invoicing is mandatory, such as India's IRN system or Saudi Arabia's ZATCA framework, you generally can't edit a cleared invoice; you issue an electronic credit or debit note instead. India allows an e-invoice to be cancelled only within a short window, generally 24 hours. Check your tax authority's current rules.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> To correct an invoice, don't edit or delete the original once it has been sent. If you overcharged or billed the wrong client, issue a credit note that references the original invoice and, if needed, a new corrected invoice with its own number. If you undercharged, issue a supplementary invoice or debit note for the difference. Then email the client with a short explanation and the updated amount due.</p>

<p>This guide shows how to correct an invoice for each type of mistake, with a decision table, step-by-step process, worked example and an email you can adapt. Corrected and replacement invoices can be created in our <a href="/invoice-generator">free invoice generator</a> in a few minutes.</p>

<h2>Why you shouldn't just edit the original invoice</h2>
<p>An invoice is a financial record. Once your client has received it, they may have entered it into their accounts payable system, scheduled payment or reclaimed tax on it. If you quietly change the amount and resend it with the same number, the two sets of records no longer match, and tax authorities and auditors expect to see a clear trail of what was issued and how it was adjusted.</p>
<p>The safe principle is simple: originals stay as issued; corrections are new documents that reference them. That protects you in an audit, keeps your <a href="/blog/invoice-numbering-system">invoice numbering system</a> gap-free, and gives your client a clear explanation of what changed.</p>

<h2>How to correct an invoice: choose the right fix</h2>
<table><thead><tr><th>Situation</th><th>Correct fix</th></tr></thead><tbody>
<tr><td>Draft not yet sent or recorded anywhere</td><td>Edit the draft freely before sending</td></tr>
<tr><td>Sent in error, client has not recorded it, no payment</td><td>Void it, if your process and tax rules allow, and keep the voided record</td></tr>
<tr><td>Overcharge: wrong price, quantity or extra line</td><td>Partial credit note for the difference</td></tr>
<tr><td>Undercharge: missing line or price too low</td><td>Supplementary invoice or debit note for the difference</td></tr>
<tr><td>Wrong client, wrong legal entity or several errors</td><td>Full credit note, then a new corrected invoice</td></tr>
<tr><td>Wrong tax rate or missing tax number</td><td>Full credit note and reissue with correct tax details</td></tr>
<tr><td>Cosmetic typo that doesn't affect amounts, tax or parties</td><td>Resend a corrected copy with a note; keep both versions</td></tr>
</tbody></table>
<p>For the void route, see our guide on how to void an invoice. For the difference between the two adjustment documents, read debit note vs credit note.</p>

<h2>Step-by-step: how to correct an invoice mistake</h2>
<h3>Step 1: Identify exactly what is wrong</h3>
<p>Compare the invoice against the contract, quote, purchase order and your time or delivery records. Note the original invoice number, date, the incorrect value and the correct value.</p>
<h3>Step 2: Decide the fix</h3>
<p>Use the table above. If you are unsure, a full credit note plus a clean replacement invoice is usually the clearest route for everyone.</p>
<h3>Step 3: Issue the credit note or supplementary invoice</h3>
<p>Give it its own number in the right sequence, reference the original invoice number and date, state the reason, and show the net amount and any tax being adjusted. Our <a href="/blog/credit-note-guide">credit note guide</a> lists every field a credit note should carry.</p>
<h3>Step 4: Issue the replacement invoice if needed</h3>
<p>Create a new invoice with a new number, write "Replaces invoice INV-XXXX" in the notes, and set a fair due date. Giving the client the original payment period from the new date avoids arguments about lateness.</p>
<h3>Step 5: Tell the client</h3>
<p>Send both documents together with a short explanation (see the email template below).</p>
<h3>Step 6: Update your records</h3>
<p>Record the credit note and any new invoice in your books, keep all versions together, and file them for as long as your tax rules require; our guide on <a href="/blog/how-long-to-keep-invoices">how long to keep invoices</a> covers typical retention periods.</p>

<h2>Worked example: correcting an overbilled invoice</h2>
<p>A consultant sends Invoice INV-2026-0412 for 40 hours at $95.00, a total of $3,800.00. The client points out that the timesheet shows 36 hours. The correct amount is 36 × $95.00 = $3,420.00, so the overcharge is 4 × $95.00 = $380.00.</p>
<table><thead><tr><th>Document</th><th>Description</th><th>Amount</th></tr></thead><tbody>
<tr><td>INV-2026-0412 (original, unchanged)</td><td>Consulting, 40 hours at $95.00</td><td>$3,800.00</td></tr>
<tr><td>CN-2026-0009</td><td>Credit for 4 hours billed in error at $95.00, against INV-2026-0412</td><td>−$380.00</td></tr>
<tr><td colspan="2"><strong>Net amount due</strong></td><td><strong>$3,420.00</strong></td></tr>
</tbody></table>
<p>If the client had already paid $3,800.00, the consultant would either refund $380.00 or, with the client's agreement, apply the credit to the next invoice. If tax had been charged, the credit note would also reverse the tax on the $380.00.</p>
<p>The reverse case works the same way. If the consultant had billed only 32 hours by mistake, they would issue a supplementary invoice for 4 hours, or $380.00, referencing INV-2026-0412.</p>

<h2>Quick fixes for other common invoice errors</h2>
<p>The same principle applies to every kind of mistake, but the paperwork differs slightly:</p>
<ul>
<li><strong>Wrong client name or address.</strong> If only the spelling of the address is off, resend a corrected copy with a note. If you billed the wrong legal entity, issue a full credit note to that entity and a new invoice to the right one.</li>
<li><strong>Missing PO number.</strong> Many businesses resend the invoice with the PO number added and a note, as long as amounts and tax are unchanged. If the client's system has already rejected it, ask whether they prefer a reissue.</li>
<li><strong>Wrong due date.</strong> Confirm the correct date with the client by email and resend; amounts are unaffected, so a credit note is usually unnecessary.</li>
<li><strong>Duplicate invoice sent twice.</strong> Void or credit the duplicate, depending on whether the client has recorded it, and confirm which number they should pay.</li>
<li><strong>Wrong currency.</strong> Treat it as a financial error: full credit note and reissue in the correct currency.</li>
<li><strong>Discount left off.</strong> Issue a partial credit note for the discount amount, referencing the agreement that granted it.</li>
</ul>
<p>Whatever the fix, act quickly. An error spotted by the client before you do costs some goodwill; one left uncorrected for weeks delays payment and makes the eventual correction harder to explain. If the client's finance team has a preferred process for corrections, such as always requiring a full credit note and reissue, follow it; it is the fastest route to being paid.</p>

<h2>Email template for an invoice correction</h2>
<blockquote>
<p><strong>Subject:</strong> Correction to invoice INV-2026-0412: revised amount $3,420.00</p>
<p>Hi [Client name],</p>
<p>Thanks for flagging the hours on invoice INV-2026-0412. You're right: the timesheet shows 36 hours, not 40. I've attached credit note CN-2026-0009 for $380.00, which brings the amount due to $3,420.00.</p>
<p>The payment due date remains [date]. Apologies for the error, and let me know if you need anything else to process this.</p>
<p>Best regards,</p>
<p>[Your name]</p>
</blockquote>
<p>Keep the tone factual and brief. If the client raised the issue as a complaint, acknowledge it promptly; our guide on resolving an <a href="/blog/invoice-dispute">invoice dispute</a> covers longer disagreements.</p>

<h2>Correcting tax errors</h2>
<p>Tax mistakes need extra care because your client may already have reclaimed the tax:</p>
<ul>
<li><strong>Wrong VAT or GST rate:</strong> usually a full credit note and a reissued invoice, so both sides can correct their tax returns.</li>
<li><strong>Charged tax when not registered:</strong> you generally can't keep tax you weren't entitled to charge; credit it and reissue without tax.</li>
<li><strong>Missing tax registration numbers:</strong> the client may not be able to reclaim tax until they receive a valid invoice.</li>
<li><strong>Errors found after filing a return:</strong> there are often specific rules for correcting previous periods.</li>
</ul>
<p>Rules differ by country, so confirm the treatment with your tax authority or accountant before correcting tax on a filed period.</p>

<h2>How to prevent invoice mistakes</h2>
<ul>
<li>Use a template or generator with automatic line and tax totals.</li>
<li>Check hours, quantities and rates against timesheets or delivery notes before sending.</li>
<li>Copy client legal names and PO numbers from the purchase order, not from memory.</li>
<li>Use a consistent numbering format, such as one from the <a href="/tools/invoice-number-generator">invoice number generator</a>.</li>
<li>Run through a short pre-send checklist every time.</li>
</ul>
<p>Our list of <a href="/blog/common-invoice-mistakes">common invoice mistakes</a> covers the errors that cause most corrections.</p>

<h2>Issue your corrected invoice now</h2>
<p>Open the <a href="/invoice-generator">invoice generator</a>, choose the clear <a href="/invoice-templates/slate">Slate invoice template</a>, reference the original invoice in the notes and download your corrected PDF ready to send with your credit note.</p>
`,
  },
];
