import type { PostDraft } from "../blog";

export const INVOICING_BASICS_2026_G_POSTS: PostDraft[] = [
  {
    slug: "time-and-materials-invoice",
    title: "Time and Materials Invoice: Template, NTE Caps + Example",
    description:
      "How to write a time and materials invoice: labor hours, materials, markup and not-to-exceed caps, with a worked example, template layout and common mistakes.",
    category: "invoicing-basics",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: ["labor-and-materials-invoice"],
    faqs: [
      {
        q: "Is a time and materials contract the same as cost-plus?",
        a: "They are close cousins but not identical. A cost-plus contract reimburses your actual costs and adds a fee, either a percentage or a fixed amount, on top of the total. A time and materials contract bills labor at agreed hourly rates that already include overhead and profit, plus materials at cost or with a stated markup. Many small contractors use the terms loosely, so the contract wording matters more than the label.",
      },
      {
        q: "Do I need to attach receipts to a time and materials invoice?",
        a: "Nothing in general law forces you to attach receipts to a private invoice, but many T&M contracts require backup for materials above a set amount, and most clients will ask for it anyway. Attaching supplier receipts or a materials log builds trust and shortens approval. Government contracts and insurance work usually require documentation, so read the contract before you send the first invoice.",
      },
      {
        q: "Can I bill for travel time on a time and materials job?",
        a: "Only if the contract or your rate sheet says so. Some trades bill portal-to-portal, starting the clock when the technician leaves the shop, while others bill on-site time only and add a flat trip charge. Whatever you choose, state it before the work starts and show travel as its own line on the invoice so the client can see exactly what they are paying for.",
      },
      {
        q: "How often should I send time and materials invoices?",
        a: "Short jobs are usually billed once at completion. Longer jobs are commonly billed weekly, every two weeks or monthly so the client sees costs build up gradually and you are not financing weeks of labor and supplies. Pick an interval in the contract, keep each invoice tied to a date range, and include a running total against any not-to-exceed cap.",
      },
      {
        q: "What happens if a T&M job goes over the not-to-exceed amount?",
        a: "If the contract has a true not-to-exceed cap, the client generally does not have to pay above it unless they approved an increase. That is why contractors send a written notice when costs approach the cap, often at 75 to 80 percent, and ask for a signed change order before continuing. Work done above the cap without approval is often work you will not be paid for.",
      },
      {
        q: "Should labor and materials be taxed differently on a T&M invoice?",
        a: "Often, yes. In many US states, materials or tangible goods are taxable while some labor or services are exempt, and the rules differ for repair work, new construction and installation. Listing labor and materials as separate lines makes it possible to apply tax only where it belongs. Check your state revenue department's guidance for your trade, because the treatment varies widely.",
      },
      {
        q: "What hourly rate should I use for a time and materials contract?",
        a: "Use a billing rate, not a wage. The rate has to cover the worker's pay, payroll taxes, insurance, vehicles, tools, office overhead and profit, so billing rates are typically well above what the technician earns per hour. Many contractors publish a rate sheet with different rates for journeymen, apprentices and helpers, plus higher overtime and emergency rates.",
      },
      {
        q: "Is time and materials a good idea for small jobs?",
        a: "It can be, especially for repairs and troubleshooting where nobody can know the scope until the work starts. For small, well-defined jobs, many clients prefer a fixed price because it removes uncertainty. A common compromise is a fixed diagnostic or service call fee, followed by T&M billing once the problem is understood and the client approves an estimate.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A time and materials invoice bills a client for the actual hours worked at agreed hourly rates plus the actual cost of materials used, often with a stated markup. It lists labor and materials as separate lines, ties hours to dates and workers, and usually shows progress against a not-to-exceed (NTE) cap set in the contract.</p>

<p>Time and materials (T&amp;M) billing is common in construction, repair, IT services and consulting, anywhere the full scope is hard to know before the work starts. The client gets flexibility, and you avoid losing money when a job turns out bigger than it looked. The trade-off is that a time and materials invoice has to be detailed enough for the client to check every hour and every part. This guide covers what to include, how not-to-exceed caps work, a worked example with real numbers and the mistakes that cause disputes.</p>

<h2>What is a time and materials invoice?</h2>
<p>A time and materials invoice is a bill issued under a T&amp;M contract or work order. Instead of charging one agreed price for the whole job, you charge for two things:</p>
<ul>
<li><strong>Time:</strong> labor hours multiplied by an hourly billing rate. The rate usually differs by role (lead technician, apprentice, helper) and by time of day (regular, overtime, emergency).</li>
<li><strong>Materials:</strong> parts, supplies and equipment rentals at your cost, plus any markup the contract allows.</li>
</ul>
<p>The billing rate is meant to cover wages, payroll taxes, insurance, vehicles, tools, overhead and profit. Materials markup covers the time you spend sourcing, picking up and storing parts, plus the risk of returns and warranty claims. If you want a broader comparison of pricing models, see our guide to fixed price vs time and materials contracts.</p>

<h2>When should you use time and materials billing?</h2>
<p>T&amp;M works best when the scope is uncertain and the client accepts some cost risk in exchange for flexibility. Typical cases:</p>
<ul>
<li>Repair and troubleshooting work, where you cannot see the problem until walls, panels or code are opened up.</li>
<li>Remodeling and renovation where hidden conditions are likely.</li>
<li>Ongoing IT support, development or consulting where the client keeps changing priorities.</li>
<li>Extra work outside a fixed-price contract, often billed T&amp;M under a change order.</li>
</ul>
<p>For tightly defined jobs, a fixed price is usually easier to sell. Many contractors combine both: a fixed price for the base scope and T&amp;M for anything that changes, documented with a change order.</p>

<h2>What should a time and materials invoice include?</h2>
<p>Start with the standard elements every invoice needs (see <a href="/blog/what-is-an-invoice">what an invoice is and what it must contain</a>), then add the T&amp;M-specific detail.</p>
<table>
<thead><tr><th>Section</th><th>What to show</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Your business name, contact details, invoice number, invoice date, due date</td><td>Identifies the bill and sets payment timing</td></tr>
<tr><td>Client and job</td><td>Client name, billing address, job site, PO or work order number</td><td>Lets the client's accounts payable match it</td></tr>
<tr><td>Billing period</td><td>Date range covered (for example, Oct 6 to Oct 17)</td><td>Prevents double billing across invoices</td></tr>
<tr><td>Labor lines</td><td>Date, worker or role, hours, rate, amount; regular and overtime separated</td><td>Lets the client check hours against timesheets</td></tr>
<tr><td>Materials lines</td><td>Item, quantity, unit cost, markup if disclosed, amount</td><td>Ties each charge to receipts</td></tr>
<tr><td>Equipment</td><td>Rentals or owned equipment at hourly or daily rates</td><td>Often a separate rate category in the contract</td></tr>
<tr><td>NTE tracking</td><td>Cap, billed to date, this invoice, remaining</td><td>Shows the client where the budget stands</td></tr>
<tr><td>Totals</td><td>Subtotals for labor and materials, sales tax where applicable, total due</td><td>Makes tax treatment clear</td></tr>
<tr><td>Terms</td><td>Payment terms, accepted methods, late fee policy</td><td>Reduces payment delays</td></tr>
</tbody>
</table>

<h2>How do not-to-exceed (NTE) caps work?</h2>
<p>A not-to-exceed cap is the maximum the client agrees to pay for a T&amp;M job unless they approve more. It gives the client a budget ceiling while you still bill actual hours and materials. If the work comes in under the cap, the client pays only the actual cost. If it would go over, you stop and ask.</p>
<p>Good NTE practice looks like this:</p>
<ol>
<li><strong>Write the cap into the contract</strong> with what it covers (labor, materials, equipment, or all three) and whether tax is inside or outside it.</li>
<li><strong>Track billed-to-date on every invoice.</strong> A simple four-line box (cap, previously billed, this invoice, remaining) answers the client's first question.</li>
<li><strong>Set a warning threshold.</strong> Many contractors notify the client in writing at 75 or 80 percent of the cap.</li>
<li><strong>Get a signed change order before exceeding it.</strong> Without written approval, amounts over the cap are hard to collect.</li>
</ol>
<p>A cap is not the same as an estimate. An estimate is a good-faith forecast; a cap is a contractual limit. Our article on invoices vs estimates explains how the two documents differ.</p>

<h2>Worked example: a time and materials invoice with real numbers</h2>
<p>A small electrical contractor is hired to trace and repair intermittent power loss in a restaurant kitchen. The contract sets these terms: journeyman $95/hour, apprentice $60/hour, overtime at 1.5x, materials at cost plus 15 percent, NTE $4,000 before tax, billing every two weeks, Net 15. The figures are illustrative.</p>
<table>
<thead><tr><th>Date</th><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Oct 6</td><td>Journeyman: diagnose kitchen circuits, regular time</td><td>6 hr</td><td>$95.00</td><td>$570.00</td></tr>
<tr><td>Oct 6</td><td>Apprentice: assist, regular time</td><td>6 hr</td><td>$60.00</td><td>$360.00</td></tr>
<tr><td>Oct 7</td><td>Journeyman: replace panel breakers and feeder, regular time</td><td>8 hr</td><td>$95.00</td><td>$760.00</td></tr>
<tr><td>Oct 7</td><td>Journeyman: after-hours work to avoid service, overtime</td><td>2 hr</td><td>$142.50</td><td>$285.00</td></tr>
<tr><td>Oct 7</td><td>Apprentice: assist, regular time</td><td>8 hr</td><td>$60.00</td><td>$480.00</td></tr>
<tr><td colspan="4"><strong>Labor subtotal</strong></td><td><strong>$2,455.00</strong></td></tr>
<tr><td>Oct 7</td><td>Breakers, 20A (cost $18.50 each)</td><td>6</td><td>$21.28</td><td>$127.65</td></tr>
<tr><td>Oct 7</td><td>Copper wire, 6 AWG, 50 ft (cost $142.00)</td><td>1</td><td>$163.30</td><td>$163.30</td></tr>
<tr><td>Oct 7</td><td>Connectors, conduit and fittings (cost $96.00)</td><td>1</td><td>$110.40</td><td>$110.40</td></tr>
<tr><td colspan="4"><strong>Materials subtotal (cost $349.00 + 15%)</strong></td><td><strong>$401.35</strong></td></tr>
<tr><td colspan="4">Subtotal</td><td>$2,856.35</td></tr>
<tr><td colspan="4">Sales tax on materials, 7% (illustrative)</td><td>$28.09</td></tr>
<tr><td colspan="4"><strong>Total due</strong></td><td><strong>$2,884.44</strong></td></tr>
</tbody>
</table>
<p>The NTE box at the bottom of the invoice would read: Cap $4,000.00, previously billed $0.00, this invoice $2,856.35 (before tax), remaining $1,143.65. Because the job has used 71 percent of the cap, the contractor adds a note that the client will be told in writing before the next invoice if remaining work may exceed the cap.</p>
<p>Notice the details: hours are tied to dates and roles, overtime is a separate line at the contract rate, each material line shows the underlying cost, and tax is applied to materials only because that is the (illustrative) state rule. Use the <a href="/tools/sales-tax-calculator">sales tax calculator</a> to check the tax line for your own rate.</p>

<h2>How to create a time and materials invoice step by step</h2>
<ol>
<li><strong>Collect timesheets</strong> for the billing period. Daily logs signed by the client's site contact are the strongest backup.</li>
<li><strong>Total hours by worker and rate type.</strong> Keep regular, overtime and emergency time on separate lines. Our guide on how to invoice for overtime covers rate multipliers and wording.</li>
<li><strong>List materials from receipts</strong>, apply the contract markup and keep the receipt numbers in your file.</li>
<li><strong>Add equipment and other allowed charges</strong> such as rentals, disposal fees or permits, only if the contract allows them.</li>
<li><strong>Calculate subtotals and tax</strong> separately for labor and materials.</li>
<li><strong>Update the NTE tracking box</strong> and add a note if you are near the cap.</li>
<li><strong>Assign the next invoice number</strong> from a consistent sequence; the <a href="/tools/invoice-number-generator">invoice number generator</a> can help you set one up.</li>
<li><strong>Attach backup</strong> (timesheets, receipts) and send it with clear payment terms.</li>
</ol>
<p>You can build the whole layout in our <a href="/invoice-generator">free invoice generator</a>: add one line per labor entry and per material, set the tax rate, and download a PDF to send.</p>

<h2>How much markup can you add to materials on a T&amp;M job?</h2>
<p>Whatever the contract says. Some T&amp;M agreements allow materials at cost only, others allow a flat percentage, and some use a sliding scale (higher markup on small parts, lower on expensive equipment). Commercial and government contracts often spell out the exact allowed percentage. If the contract is silent, the safest approach is to disclose your markup in the proposal so nobody is surprised. Our guide to materials markup explains typical ranges and the formula, and markup vs margin shows why a 15 percent markup is not a 15 percent profit margin.</p>

<h2>Common mistakes on time and materials invoices</h2>
<ul>
<li><strong>Lumping all hours into one line.</strong> "Labor: 30 hours" invites questions. Break it down by date and role.</li>
<li><strong>Billing overtime without contract authority.</strong> If the contract has no overtime rate or requires prior approval, overtime at a premium may be rejected.</li>
<li><strong>Hidden markup.</strong> If the client expects materials at cost and later sees supplier receipts, undisclosed markup damages trust fast.</li>
<li><strong>Ignoring the cap.</strong> Blowing through an NTE without a change order is the most common reason T&amp;M work goes unpaid.</li>
<li><strong>Overlapping billing periods.</strong> Always state the date range, and never bill the same hours twice.</li>
<li><strong>Applying sales tax to everything.</strong> Labor is often treated differently from materials; check your state's rules.</li>
<li><strong>No backup.</strong> Missing receipts and timesheets slow approval, especially on commercial jobs.</li>
</ul>
<p>For a wider list of invoicing errors, see <a href="/blog/common-invoice-mistakes">common invoice mistakes</a>.</p>

<h2>Time and materials vs labor and materials vs fixed price</h2>
<table>
<thead><tr><th>Model</th><th>How the price is set</th><th>Who carries cost risk</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Time and materials</td><td>Actual hours x rates + materials (+ markup)</td><td>Mostly the client, limited by any NTE cap</td><td>Uncertain scope, repairs, changes</td></tr>
<tr><td>Labor and materials (lump sum lines)</td><td>Quoted labor amount + quoted materials</td><td>Mostly the contractor</td><td>Defined small jobs</td></tr>
<tr><td>Fixed price</td><td>One agreed price for the scope</td><td>The contractor</td><td>Clear, repeatable scope</td></tr>
<tr><td>Cost-plus</td><td>Actual costs + fee or percentage</td><td>The client</td><td>Custom builds, open-book projects</td></tr>
</tbody>
</table>
<p>If your jobs are quoted as labor plus materials rather than billed hourly, our <a href="/blog/labor-and-materials-invoice">labor and materials invoice guide</a> is the better fit. Large staged projects may use <a href="/blog/progress-billing">progress billing</a> instead.</p>

<h2>What documentation should back up a T&amp;M invoice?</h2>
<p>Because the client is paying for actual effort, the paperwork behind a time and materials invoice matters as much as the invoice itself. Keep these records for every billing period:</p>
<ul>
<li><strong>Daily timesheets or job logs</strong> with start and stop times, the worker's name or role and a short description of the task. A client signature or email confirmation each day is the gold standard.</li>
<li><strong>Supplier receipts and delivery tickets</strong> for every material line, with the job name or PO written on them.</li>
<li><strong>Equipment logs</strong> showing hours or days for rented and owned equipment.</li>
<li><strong>Change orders and approvals</strong> for any work outside the original description, and any written increase to the NTE cap.</li>
<li><strong>Photos</strong> of hidden conditions (rot, damaged wiring, failed pipes) that explain why the job took longer than expected.</li>
</ul>
<p>Commercial clients and general contractors often require this backup with each invoice, and some will not process payment without it. Even when a homeowner does not ask, having it ready settles questions quickly. Keep the records with your copy of the invoice for at least as long as your accountant recommends for tax records. If you work as a subcontractor on larger projects, ask the general contractor for their backup requirements before you send the first invoice.</p>

<h2>Tips to get T&amp;M invoices approved faster</h2>
<ul>
<li>Send a rate sheet with the contract so every rate on the invoice matches a published number.</li>
<li>Get daily sign-off on hours from the client's site contact.</li>
<li>Bill on a regular cycle so invoices stay small and easy to review.</li>
<li>Use the client's PO or work order number on every invoice.</li>
<li>Set clear <a href="/blog/invoice-payment-terms">payment terms</a> and follow up with polite <a href="/blog/payment-reminder-emails">payment reminder emails</a> if a due date passes.</li>
</ul>

<p>A clear time and materials invoice protects both sides: the client can verify every hour and part, and you get paid for the real work the job required. Separate labor from materials, track the not-to-exceed cap on every bill and attach your backup. When you are ready, create your time and materials invoice in the <a href="/invoice-generator">free invoice generator</a>. It is free, needs no sign-up and builds a downloadable PDF right in your browser.</p>
`,
  },
];
