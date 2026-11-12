import type { PostDraft } from "../blog";

export const INVOICE_FORMATS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "monthly-invoice-template",
    title: "Monthly Invoice Template for Ongoing Services",
    description:
      "Use this monthly invoice template to bill ongoing services: required fields, a filled sample with the math, proration, numbering and due dates that work.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["weekly-invoice-template", "recurring-invoices-guide", "retainer-invoice"],
    faqs: [
      {
        q: "What is a monthly invoice?",
        a: "A monthly invoice is a bill you send once per calendar month (or per monthly billing cycle) for work or services delivered over that period. It is common for retainers, maintenance contracts, cleaning, bookkeeping, IT support and subscriptions. Each monthly invoice is a separate document with its own number, and it should state the service period it covers, for example 1 to 31 October 2026, so the client can match it to their records.",
      },
      {
        q: "Should I invoice at the start or the end of the month?",
        a: "Bill in advance (at the start of the month) when the fee is fixed, such as a retainer or subscription, because the amount is known and you get paid before doing the work. Bill in arrears (at the end of the month) when the amount depends on usage, hours or materials. Whichever you choose, state it in your contract and keep the same date every month so the client's accounts team can plan for it.",
      },
      {
        q: "How do I prorate a monthly invoice for a partial month?",
        a: "Divide the monthly fee by the number of days in that month, then multiply by the number of days of service. For example, a $900 monthly fee starting on 19 November covers 12 of November's 30 days: $900 / 30 = $30 per day, and $30 x 12 = $360. Show the calculation on the line item so the client can check it, and switch to the full fee from the next month.",
      },
      {
        q: "Do monthly invoices need a new invoice number each month?",
        a: "Yes. Every invoice needs a unique number, even if the amount and description are identical to last month. Many businesses use a client prefix plus a sequence, such as ACME-0012, or a year-month format like 2026-11-003. Reusing a number causes confusion in the client's payables system and can create problems with tax records.",
      },
      {
        q: "Can I combine fixed fees and extra work on one monthly invoice?",
        a: "Yes, and it is usually clearer than sending two invoices. List the fixed monthly fee as the first line, then add separate lines for out-of-scope work, hours above the included allowance, or reimbursable expenses. Label each extra line with a date or reference so the client can see why it is there, and keep a subtotal before tax so the total is easy to verify.",
      },
    ],
    content: `
<p>A <strong>monthly invoice template</strong> is a reusable invoice layout for billing a client once a month for ongoing work: a retainer, a maintenance contract, weekly cleaning, managed IT, bookkeeping or a subscription. It carries the same client details and fixed fee every month, while the invoice number, dates and any variable charges change. Set it up once, check the service period each time, and you can send a correct bill in a couple of minutes.</p>

<p>This guide explains what a monthly invoice must show, gives a filled-in sample with the math worked out, covers proration for partial months, and lists the mistakes that most often delay payment on recurring bills.</p>

<h2>When a monthly invoice template makes sense</h2>
<p>Monthly billing suits any relationship where the work continues past a single job. Typical examples:</p>
<ul>
<li><strong>Retainers</strong> for marketing, legal, design or consulting, where the client pays a fixed amount for a set level of availability. Our guide to <a href="/blog/retainer-invoice">how to bill a retainer invoice</a> covers the contract side in more detail.</li>
<li><strong>Maintenance and support plans</strong> such as website care, equipment servicing or IT helpdesk.</li>
<li><strong>Repeat services</strong> like office cleaning, pool care, landscaping or bookkeeping, often billed per visit and totalled monthly.</li>
<li><strong>Usage-based billing</strong> where hours, units or deliveries vary from month to month.</li>
</ul>
<p>If the work is billed every week instead, a <a href="/blog/weekly-invoice-template">weekly invoice template for contractors</a> keeps the periods shorter and the amounts smaller. If the job has a defined end and deliverables, a <a href="/blog/project-invoice-template">project-based invoice template</a> is usually a better fit than monthly billing.</p>

<h2>What to include on a monthly invoice</h2>
<p>A monthly invoice needs the same core fields as any invoice, plus one detail that is easy to forget: the service period. In the UK, the government's guidance on <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what an invoice must include</a> lists a unique number, your business name and address, the customer's name and address, a description of the charge, the supply date, the invoice date, the amounts, any VAT and the total owed. Other countries have similar rules.</p>
<h3>Fields that stay the same each month</h3>
<ul>
<li>Your business name, address, email and phone, plus logo if you use one</li>
<li>Your tax ID (VAT, GST, EIN or NTN) where you are registered</li>
<li>The client's legal name, billing address and any purchase order or contract reference</li>
<li>The fixed fee line and its description</li>
<li>Payment terms, accepted methods and bank details</li>
</ul>
<h3>Fields that change every month</h3>
<ul>
<li><strong>Invoice number</strong>: a new, unique number each time</li>
<li><strong>Invoice date</strong> and <strong>due date</strong></li>
<li><strong>Service period</strong>: for example "Services for November 2026 (1 Nov to 30 Nov)"</li>
<li><strong>Variable lines</strong>: extra hours, out-of-scope tasks, reimbursable expenses</li>
<li><strong>Tax and total</strong>, recalculated from the subtotal</li>
</ul>

<h2>Monthly invoice sample (filled in)</h2>
<p>Here is a realistic example for a web maintenance retainer that includes 5 support hours per month, with extra hours billed at $70.</p>
<table>
<thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Website care plan, November 2026 (1 to 30 Nov): hosting, updates, backups, 5 support hours</td><td>1</td><td>$450.00</td><td>$450.00</td></tr>
<tr><td>Additional support hours above plan (ticket refs 2211, 2219)</td><td>3.5</td><td>$70.00</td><td>$245.00</td></tr>
<tr><td>Premium plugin licence renewal (reimbursable, receipt attached)</td><td>1</td><td>$59.00</td><td>$59.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>$754.00</strong></td></tr>
<tr><td colspan="3">Sales tax (not applicable to these services in seller's state)</td><td>$0.00</td></tr>
<tr><td colspan="3"><strong>Total due by 15 December 2026</strong></td><td><strong>$754.00</strong></td></tr>
</tbody>
</table>
<p>Header details for this sample: Invoice No. WEB-2026-011, invoice date 30 November 2026, client PO 44817, terms Net 15. The extra hours line shows the math in plain sight (3.5 x $70 = $245), and the reimbursable line points to a receipt, which heads off the most common client questions.</p>

<h2>How to set up a monthly invoice template, step by step</h2>
<ol>
<li><strong>Agree the billing rules first.</strong> Decide whether you bill in advance (fixed retainers, subscriptions) or in arrears (hours, usage), the billing date, and the payment terms. Put these in the contract.</li>
<li><strong>Create the master invoice.</strong> Add your details, the client's details, the fixed fee line and the payment section. Save it as the template for that client.</li>
<li><strong>Pick a numbering pattern.</strong> A client prefix plus a running number, or year-month-sequence, keeps monthly invoices easy to find. Never reuse a number.</li>
<li><strong>Each month, update the dynamic fields.</strong> New number, invoice date, due date and service period. Then add any variable lines.</li>
<li><strong>Recalculate tax and totals.</strong> Check the subtotal, apply the correct tax rate, and make sure the total matches.</li>
<li><strong>Send on the same day each month.</strong> Consistency matters more than the exact date. Clients schedule payment runs around predictable bills.</li>
<li><strong>Log it and follow up.</strong> Record the invoice in your sales records and set a reminder for the due date.</li>
</ol>
<p>For a fuller picture of automating this cycle, including subscriptions and auto-charging, see our <a href="/blog/recurring-invoices-guide">complete guide to recurring invoices</a>.</p>

<h2>Prorating a monthly invoice</h2>
<p>When a contract starts or ends mid-month, prorate the fixed fee by days. The simplest method is daily rate = monthly fee / days in that month.</p>
<p>Example: a $1,200 monthly bookkeeping retainer starts on 10 November. November has 30 days and the client receives 21 days of service (10 to 30 November inclusive). Daily rate: $1,200 / 30 = $40. Prorated fee: $40 x 21 = $840. Write the line as "Bookkeeping retainer, prorated 10 to 30 Nov (21 of 30 days)" so the client can follow it. Some businesses prefer a fixed 30-day month for every calculation; either approach is fine if the contract says which one you use.</p>

<h2>Payment terms for monthly billing</h2>
<p>Short, predictable terms work best for recurring invoices because the next bill arrives a month later. Net 15 is a common choice for retainers; our explainer on <a href="/blog/net-15-payment-terms">Net 15 payment terms</a> includes wording you can copy. If you bill in advance, you can set the due date as the first working day of the service month. Whatever you choose, state the actual calendar date on the invoice, not only "Net 15", and read our guide to <a href="/blog/invoice-due-date">setting an invoice due date</a> if clients often misread the deadline.</p>

<h2>Variations by industry</h2>
<ul>
<li><strong>Cleaning and property services:</strong> list each visit by date, or show "12 visits x $65" on one line, so the client can check against their own records.</li>
<li><strong>Agencies:</strong> separate the management fee from pass-through costs such as ad spend or software licences.</li>
<li><strong>Consultants:</strong> show the included hours, hours used, and any overage at the agreed rate.</li>
<li><strong>Landlords and equipment hire:</strong> show the rental period and any utilities or damage charges on separate lines.</li>
</ul>

<h2>Billing in advance vs in arrears</h2>
<p>The single biggest design decision for a monthly invoice is timing. Each approach suits a different kind of work, and mixing them on one invoice is common.</p>
<table>
<thead><tr><th></th><th>In advance</th><th>In arrears</th></tr></thead>
<tbody>
<tr><td>When sent</td><td>Start of the service month</td><td>End of the service month</td></tr>
<tr><td>Typical charges</td><td>Retainers, subscriptions, rent, fixed plans</td><td>Hours, usage, visits, materials</td></tr>
<tr><td>Cash flow</td><td>You are paid before doing the work</td><td>You finance the month's work</td></tr>
<tr><td>Risk</td><td>Client may ask for credit if they cancel mid-month</td><td>Client may dispute work already done</td></tr>
<tr><td>Description wording</td><td>"Retainer for December 2026"</td><td>"Services for November 2026"</td></tr>
</tbody>
</table>
<p>A hybrid invoice is often the cleanest option. On 1 December you bill December's fixed retainer in advance and November's overage hours in arrears, each on its own line with its own period. The client gets one invoice and one payment, and every line still says exactly which month it belongs to.</p>

<h2>Handling price changes and cancellations</h2>
<p>Ongoing services rarely stay at the same price for years. When you raise your fee, give notice in writing well before the change, state the effective date, and update the template on that date rather than mid-cycle. A line such as "Monthly support plan (new rate from 1 January 2027)" on the first invoice at the new price avoids confusion.</p>
<p>If a client cancels partway through a period they have already paid in advance, your contract decides whether they get a partial refund. If they do, issue a credit note for the unused days using the same daily-rate method shown above, rather than editing an invoice that has already been sent. That keeps your numbering and records intact.</p>

<h2>Keeping records for recurring invoices</h2>
<p>Because monthly invoices look alike, a simple log saves time when a client asks what they have paid. For each client, track invoice number, period, amount, date sent, due date, date paid and any notes. At the end of the year, this log doubles as a check against your bank statements and makes it easy to produce a statement of account if a client's finance team requests one. Keep copies of the PDFs you sent, not just the template, so you can show exactly what the client received.</p>

<h2>Common mistakes on monthly invoices</h2>
<ul>
<li><strong>Copying last month without changing the period.</strong> An invoice that still says "October" in November is the fastest way to get it rejected.</li>
<li><strong>Duplicate invoice numbers.</strong> Duplicating the previous file and forgetting to update the number is common. Change it first, every time.</li>
<li><strong>Burying extra charges.</strong> Rolling extra hours into the fixed line makes the total look wrong. Keep them separate.</li>
<li><strong>Irregular sending dates.</strong> Sending on the 3rd one month and the 20th the next makes cash flow unpredictable for both sides.</li>
<li><strong>No PO reference.</strong> Larger clients often cannot pay without a matching purchase order number on each invoice.</li>
</ul>

<h2>Monthly invoice template in Excel, Word or an online tool</h2>
<p>A spreadsheet works for a handful of clients, but formulas break and versions multiply as you grow. An online invoice maker keeps your client list, numbering and tax settings in one place and produces a clean PDF each month. You can build a monthly invoice in our <a href="/invoice-generator">free invoice generator</a> without signing up: fill in the period, add your lines, and download the PDF ready to send.</p>
`,
  },
  {
    slug: "weekly-invoice-template",
    title: "Weekly Invoice Template for Contractors",
    description:
      "A weekly invoice template for contractors who bill by the week: fields to include, a filled sample with hours and overtime math, week-ending dates and terms.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["monthly-invoice-template", "timesheet-template", "how-to-invoice-for-hourly-work"],
    faqs: [
      {
        q: "What is a weekly invoice?",
        a: "A weekly invoice is a bill covering one work week, usually sent on the last working day of that week or the first day of the next. Contractors, tradespeople, temporary staff, freelancers on hourly rates and agencies that place workers commonly bill weekly. It lists the dates or days worked, the hours or units, the rate and the total, and it has its own unique invoice number like any other invoice.",
      },
      {
        q: "What does week ending mean on an invoice?",
        a: "Week ending is the last day of the work week the invoice covers, for example \"Week ending Sunday 15 November 2026\". It is a short way to identify the period without listing every date. Agree with the client which day the week ends on (Friday, Saturday or Sunday are all common), and use the same convention on every invoice and timesheet so payroll and accounts can match them.",
      },
      {
        q: "Should I attach a timesheet to a weekly invoice?",
        a: "If you bill by the hour, yes. Many clients will only approve an hourly invoice when it matches a signed or approved timesheet. Attach it as a separate page or PDF, or summarise hours by day on the invoice itself. Make sure the totals on the timesheet and the invoice agree exactly, because a mismatch of even half an hour usually sends the invoice back to you.",
      },
      {
        q: "What payment terms suit weekly invoicing?",
        a: "Short terms work best because a new invoice follows a week later. Net 7 is common for weekly contractors, and some clients pay on receipt or on a fixed weekly payment run. Long terms such as Net 30 on weekly invoices mean you can have four or five unpaid invoices open at once, which ties up cash and makes tracking harder.",
      },
      {
        q: "How do I show overtime on a weekly invoice?",
        a: "Put regular and overtime hours on separate lines with their own rates. For example, 40 regular hours at $45 and 6 overtime hours at $67.50 (time and a half). Show the multiplier in the description so the client sees how the rate was calculated. Only bill overtime if your contract allows it, because independent contractors are not automatically entitled to overtime rates.",
      },
      {
        q: "Can I bill several weeks on one invoice?",
        a: "You can, but then it is effectively a biweekly or monthly invoice and the agreed billing cycle should say so. If your contract says weekly, stick to weekly. If a client asks you to combine weeks, list each week as a separate line or section with its own dates and hours so the invoice still matches the individual timesheets.",
      },
    ],
    content: `
<p>Billing every Friday keeps cash moving when you work for one client full-time or move between job sites. A <strong>weekly invoice template</strong> gives you a fixed layout for that routine: your details and the client's stay put, and each week you update the week-ending date, the hours or days worked, and the total. For contractors paid by the hour or day, it is the simplest way to stay paid up and avoid a month of unpaid work building up.</p>

<p>Below you will find the fields a weekly contractor invoice needs, a filled-in sample with overtime worked out, a step-by-step setup, and the mistakes that most often hold up weekly payments.</p>

<h2>Who uses a weekly invoice template?</h2>
<ul>
<li><strong>Independent contractors</strong> on hourly or day rates, including IT contractors, engineers and site supervisors.</li>
<li><strong>Tradespeople</strong> working on longer jobs who bill labour weekly and materials as purchased.</li>
<li><strong>Staffing and labour suppliers</strong> who invoice clients for placed workers each week.</li>
<li><strong>Freelancers</strong> on short sprints, where weekly billing limits the risk of non-payment.</li>
<li><strong>Caregivers, tutors and nannies</strong> who bill families for regular weekly hours.</li>
</ul>
<p>If your work is a steady fixed fee rather than hours, a <a href="/blog/monthly-invoice-template">monthly invoice template for ongoing services</a> means less admin for both sides.</p>

<h2>Fields every weekly invoice should include</h2>
<p>The legal basics are the same as for any invoice. The UK government's checklist of <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what invoices must include</a> is a good baseline: unique number, your details, the customer's details, a description, the supply date, the invoice date, amounts, VAT if any, and the total. For weekly billing, add:</p>
<ul>
<li><strong>Week-ending date</strong> or the exact date range (for example, Mon 9 Nov to Sun 15 Nov 2026)</li>
<li><strong>Hours or days per day</strong>, or at least the weekly total by rate type</li>
<li><strong>Rate type</strong>: regular, overtime, weekend, call-out or day rate</li>
<li><strong>Site, project or job number</strong> if you work across more than one</li>
<li><strong>Timesheet reference</strong> or approver name</li>
<li><strong>Expenses</strong> such as mileage, parking or materials on separate lines</li>
</ul>

<h2>Weekly invoice sample with overtime</h2>
<p>An electrical contractor bills a general contractor at $45 per hour, with time and a half ($67.50) for hours over 40 in a week, as agreed in the subcontract.</p>
<table>
<thead><tr><th>Day</th><th>Date</th><th>Hours</th></tr></thead>
<tbody>
<tr><td>Monday</td><td>9 Nov 2026</td><td>9</td></tr>
<tr><td>Tuesday</td><td>10 Nov 2026</td><td>9</td></tr>
<tr><td>Wednesday</td><td>11 Nov 2026</td><td>10</td></tr>
<tr><td>Thursday</td><td>12 Nov 2026</td><td>9</td></tr>
<tr><td>Friday</td><td>13 Nov 2026</td><td>9</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>46</strong></td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Electrical labour, regular hours, week ending 15 Nov 2026, Job 3107</td><td>40</td><td>$45.00</td><td>$1,800.00</td></tr>
<tr><td>Electrical labour, overtime at 1.5x (hours over 40)</td><td>6</td><td>$67.50</td><td>$405.00</td></tr>
<tr><td>Mileage, site to supplier (82 miles at $0.60, agreed rate)</td><td>82</td><td>$0.60</td><td>$49.20</td></tr>
<tr><td colspan="3"><strong>Total due by 22 November 2026</strong></td><td><strong>$2,254.20</strong></td></tr>
</tbody>
</table>
<p>The math: 46 hours minus 40 regular hours leaves 6 overtime hours. 40 x $45 = $1,800. 6 x ($45 x 1.5) = 6 x $67.50 = $405. Add $49.20 mileage for a total of $2,254.20. Invoice number EL-0147, terms Net 7.</p>

<h2>How to create a weekly invoice, step by step</h2>
<ol>
<li><strong>Agree the week and the cut-off.</strong> Confirm which day the week ends and when invoices are due to the client's accounts team. Many clients run a weekly payment batch on a set day.</li>
<li><strong>Track time daily.</strong> Use a <a href="/blog/timesheet-template">timesheet template that turns hours into invoices</a>, filled in each day rather than from memory on Friday.</li>
<li><strong>Get the timesheet approved.</strong> If the client signs off hours, get approval before invoicing so the numbers match.</li>
<li><strong>Update the template.</strong> New invoice number, invoice date, week-ending date, hours by rate type and any expenses.</li>
<li><strong>Check the math.</strong> Multiply each line, add the subtotal, apply any tax, and compare the hours to the timesheet.</li>
<li><strong>Send it the same day each week</strong> with the timesheet attached, and note the due date in your records.</li>
</ol>
<p>Our full walkthrough on <a href="/blog/how-to-invoice-for-hourly-work">how to invoice for hourly work</a> goes deeper on rounding increments, minimum call-out charges and how to describe tasks.</p>

<h2>Payment terms that suit weekly billing</h2>
<p>Weekly invoices need short terms. With Net 30 on a weekly cycle you could be waiting on four invoices at once. <a href="/blog/net-7-payment-terms">Net 7 payment terms</a> line up neatly with a weekly rhythm: Friday's invoice is due the following Friday. Write the actual due date on the invoice as well as the term.</p>

<h2>Setting the right rate before you bill</h2>
<p>Weekly billing makes your rate very visible, so it pays to get it right. Include unpaid admin time, travel, tools and the weeks you do not work. Our <a href="/blog/freelance-hourly-rate-calculator">freelance hourly rate calculator</a> walks through that math. For US contractors, the <a href="/blog/contractor-invoice-template">contractor invoice template guide</a> also covers W-9s and 1099 reporting.</p>

<h2>Day rates, half days and minimum charges</h2>
<p>Not every weekly contractor bills by the hour. Many trades and IT contractors use a day rate, and the template should reflect that. Show the number of days worked and the day rate, and spell out how partial days are handled. A common approach is to agree a standard day (for example 8 hours on site) and bill half days at 50 percent when you work 4 hours or less.</p>
<p>Example: a site supervisor on $380 per day works four full days and one half day in a week. The line reads "Site supervision, week ending 15 Nov 2026: 4.5 days at $380" and the total is 4.5 x $380 = $1,710. If your contract has a minimum call-out charge, for instance 2 hours for any visit, show it as its own line so the client understands why a short job costs more than the time on site.</p>

<h2>Billing materials and expenses each week</h2>
<p>Weekly invoices are a good place to recover costs while they are fresh. Keep materials and expenses separate from labour, and attach receipts. A short layout works well:</p>
<ul>
<li><strong>Materials</strong>: "Cable, 2.5 mm twin and earth, 100 m (receipt 4471)" with the cost and any agreed markup shown.</li>
<li><strong>Mileage</strong>: miles driven and the agreed rate per mile.</li>
<li><strong>Parking and tolls</strong>: date and location, with receipts.</li>
<li><strong>Equipment hire</strong>: item, hire days and daily cost.</li>
</ul>
<p>If you add a markup to materials, agree it in advance and state it, for example "Materials at cost plus 10%". Clients are far more likely to dispute a hidden markup than a disclosed one.</p>

<h2>Numbering and tracking weekly invoices</h2>
<p>At 52 invoices a year per client, a clear numbering scheme matters. Options that work well include a client code plus running number (ELX-0147), or year plus week number (2026-W46-01). The week-number approach makes it obvious when an invoice has been missed. Our <a href="/tools/invoice-number-generator">invoice number generator</a> can suggest a format. Keep a simple log with invoice number, week ending, amount, date sent and date paid, so you can see at a glance if a client's payment run has skipped one of your invoices.</p>

<h2>Weekly invoice variations by trade</h2>
<ul>
<li><strong>Staffing suppliers:</strong> one section per worker, with name, role, hours by rate type and the charge rate, plus a total across all workers. Clients usually match this against approved timesheets, line by line.</li>
<li><strong>Construction subcontractors:</strong> labour by week, materials as purchased, and a job or plot reference on every line. Some contracts also require retention to be shown as a deduction.</li>
<li><strong>Freelance developers and designers:</strong> hours grouped by task or ticket rather than by day, which tells the client what the time was spent on.</li>
<li><strong>Caregivers and nannies:</strong> hours per day with any evening or weekend premium shown separately, and agreed expenses such as mileage for school runs.</li>
<li><strong>Cleaners and maintenance crews:</strong> visits listed by date and site, with a fixed price per visit, rather than hours.</li>
</ul>
<p>Whatever the trade, the principle is the same. The client should be able to tick each line against something they already know, such as a timesheet, a ticket list or a visit log, without having to ask you.</p>

<h2>What to do when a weekly invoice is late</h2>
<p>Because invoices arrive every week, a single late payment can turn into three or four very quickly. Send a polite reminder the day after the due date, quoting the invoice number and week ending. If two invoices are overdue, raise it with your contact before starting the next week, and check whether your invoices are reaching the right accounts inbox. Many weekly payment problems turn out to be invoices sitting with the wrong person.</p>

<h2>Common weekly invoicing mistakes</h2>
<ul>
<li><strong>Hours that do not match the timesheet.</strong> Even small differences stall approval.</li>
<li><strong>Missing week-ending date.</strong> An invoice dated 16 November does not tell the client which week it covers.</li>
<li><strong>Blending overtime into one line.</strong> A single line of 46 hours at a "blended" rate confuses approvers.</li>
<li><strong>Skipping a week and catching up later.</strong> Two weeks on one invoice breaks the client's matching process.</li>
<li><strong>Adding expenses without receipts</strong> or without the agreed mileage rate.</li>
</ul>

<h2>Make your weekly invoice in minutes</h2>
<p>Once the template is set, a weekly invoice should take less time than filling in the timesheet. Open our <a href="/invoice-generator">online invoice generator</a>, add the week's lines, and download a PDF to send. It is free, needs no account, and the layout stays the same every week.</p>
`,
  },
  {
    slug: "flat-fee-invoice",
    title: "Flat Fee Invoice: When and How to Use It",
    description:
      "A flat fee invoice bills one agreed price instead of hours. When to use it, what to include, a filled example with deposit math, and wording to avoid disputes.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["project-invoice-template", "fixed-price-vs-time-and-materials", "service-invoice-template"],
    faqs: [
      {
        q: "What is a flat fee invoice?",
        a: "A flat fee invoice bills a single, pre-agreed price for a defined piece of work, rather than charging by the hour or by materials used. The client knows the cost in advance, and you keep any efficiency gains. The invoice still needs normal details such as a number, dates, both parties' details and payment terms, plus a clear description of the scope the fee covers.",
      },
      {
        q: "Do I need to show hours on a flat fee invoice?",
        a: "No. The point of a flat fee is that the price does not depend on time, so hours are not required and showing them can invite questions about your hourly rate. Describe the deliverables instead. If a client or funder asks for an hours breakdown for their own records, you can provide it separately, but keep the invoice itself focused on what was delivered.",
      },
      {
        q: "Can I charge extra on a flat fee job?",
        a: "Only for work outside the agreed scope, and ideally only after the client approves it in writing. Add a separate line for each change, such as \"Additional landing page, approved by email 4 Nov\", with its own price. Write a change clause into your quote or contract so both sides know how out-of-scope requests are priced before they come up.",
      },
      {
        q: "Should a flat fee be paid upfront?",
        a: "Many flat-fee providers take part of the fee upfront, often 25 to 50 percent, with the balance on completion. Small jobs are often billed in full on completion or in full upfront. For larger jobs, splitting the fee into milestones reduces your risk. Whatever you choose, show deposits already paid on the final invoice so the balance due is clear.",
      },
      {
        q: "Is a flat fee the same as a fixed price?",
        a: "In everyday use they mean much the same thing: one agreed price for a defined scope. \"Flat fee\" is common for services like legal work, design, tax returns or photography packages. \"Fixed price\" is more common in contracting and software, where it is contrasted with time and materials. Both rely on a clearly written scope to avoid disputes.",
      },
    ],
    content: `
<p>A <strong>flat fee invoice</strong> charges one agreed price for a defined job, such as $1,500 for a logo package or £350 for a tax return, instead of billing hours or materials. Use it when you can describe the scope clearly in advance and estimate your effort with confidence. The invoice itself is simple: a clear description of what the fee covers, any deposit already paid, and the balance due.</p>

<p>This guide explains when flat-fee billing works well, what to put on the invoice, how to handle deposits and scope changes, and gives a complete worked example.</p>

<h2>Flat fee vs hourly billing</h2>
<p>With hourly billing, the client pays for your time and carries the risk if the job takes longer. With a flat fee, the price is fixed and you carry that risk, but you also benefit if you work efficiently. Our comparison of <a href="/blog/fixed-price-vs-time-and-materials">fixed price vs time and materials contracts</a> covers the trade-offs in depth. In short:</p>
<table>
<thead><tr><th></th><th>Flat fee</th><th>Hourly</th></tr></thead>
<tbody>
<tr><td>Price known in advance</td><td>Yes</td><td>Estimate only</td></tr>
<tr><td>Who carries overrun risk</td><td>You</td><td>Client</td></tr>
<tr><td>Timesheets needed</td><td>No</td><td>Yes</td></tr>
<tr><td>Best for</td><td>Repeatable, well-defined work</td><td>Open-ended or uncertain work</td></tr>
<tr><td>Invoice detail</td><td>Deliverables</td><td>Hours, dates, tasks</td></tr>
</tbody>
</table>

<h2>When to use a flat fee invoice</h2>
<ul>
<li><strong>Packaged services</strong>: a website audit, a 10-image product shoot, a will, a bookkeeping clean-up.</li>
<li><strong>Repeat work you know well</strong>, where you can predict the effort within a narrow range.</li>
<li><strong>Clients who need budget certainty</strong>, such as small businesses or grant-funded organisations.</li>
<li><strong>Work where hours undersell value</strong>, for example when your experience lets you finish quickly.</li>
</ul>
<p>Avoid flat fees when the scope is vague, depends heavily on the client's input, or involves unknowns like old code or hidden building defects. If you are still working out the number itself, our guide on <a href="/blog/how-to-price-your-services">how to price your services</a> walks through cost-plus and value-based approaches.</p>

<h2>What to include on a flat fee invoice</h2>
<ul>
<li>Your business details and tax ID, and the client's legal name and address</li>
<li>A unique invoice number, the invoice date and the due date</li>
<li>The date the work was delivered (the supply date), required on invoices in the UK and many other countries, as the <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">UK government's invoice checklist</a> notes</li>
<li><strong>A scope description</strong> listing the deliverables the fee covers</li>
<li>A reference to the quote, proposal or contract that set the price</li>
<li>Any deposit or milestone payments already received</li>
<li>Separate lines for approved extras</li>
<li>Tax, if you are registered, and the total</li>
<li>Payment terms and how to pay</li>
</ul>
<p>The description does most of the work on a flat fee invoice. Instead of "Design services", write "Brand identity package per Quote Q-118: primary logo, two variations, colour palette, one-page style sheet, two revision rounds". Our guide to <a href="/blog/invoice-line-item-descriptions">writing invoice line item descriptions</a> has more examples.</p>

<h2>Flat fee invoice example</h2>
<p>A designer quoted a flat $2,400 for a brand identity package, with 50 percent upfront. During the project the client approved one extra item. Here is the final invoice.</p>
<table>
<thead><tr><th>Description</th><th>Qty</th><th>Price</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Brand identity package, flat fee per Quote Q-118 (logo, 2 variations, palette, style sheet, 2 revision rounds)</td><td>1</td><td>$2,400.00</td><td>$2,400.00</td></tr>
<tr><td>Additional item: social media profile kit (approved by email 4 Nov 2026)</td><td>1</td><td>$300.00</td><td>$300.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>$2,700.00</strong></td></tr>
<tr><td colspan="3">Less: deposit received 2 Oct 2026 (Invoice D-0031)</td><td>-$1,200.00</td></tr>
<tr><td colspan="3"><strong>Balance due by 27 November 2026</strong></td><td><strong>$1,500.00</strong></td></tr>
</tbody>
</table>
<p>The math: the 50 percent deposit was $2,400 x 0.5 = $1,200. The final total is $2,400 + $300 = $2,700, minus $1,200 already paid, leaving $1,500. Showing the deposit line with its own invoice reference stops the client paying the full amount twice or querying the balance. For the deposit invoice itself, see our guide to <a href="/blog/deposit-invoice">billing an advance payment</a>.</p>

<h2>How to write a flat fee invoice, step by step</h2>
<ol>
<li><strong>Start from the accepted quote.</strong> Copy the agreed price and scope wording exactly.</li>
<li><strong>Add the invoice basics</strong>: number, dates, both parties' details.</li>
<li><strong>Write the flat fee as one line</strong> with the scope in the description. Quantity 1, price equals the fee.</li>
<li><strong>Add approved extras</strong> as separate lines, each with the approval reference.</li>
<li><strong>Deduct payments already received</strong>, quoting the earlier invoice numbers.</li>
<li><strong>Apply tax</strong> to the right amount if you are registered, then check the total.</li>
<li><strong>State the terms</strong> and send it promptly once the work is delivered.</li>
</ol>

<h2>Splitting a flat fee into stages</h2>
<p>On larger jobs, a single invoice at the end leaves you exposed for weeks. A common structure is a deposit on signing, a payment at a midpoint deliverable, and the balance on completion. Each stage is a separate invoice, and each one should show the full fee, what has been billed so far, and what remains. Our explainer on <a href="/blog/milestone-payments">how milestone payments work</a> shows how to set those stages. For multi-phase work, a <a href="/blog/project-invoice-template">project invoice template with stage billing</a> can be easier to manage.</p>

<h2>Flat fee invoice examples by industry</h2>
<p>The structure stays the same across professions, but the description changes. A few examples of clear flat-fee lines:</p>
<table>
<thead><tr><th>Industry</th><th>Example line</th><th>Fee</th></tr></thead>
<tbody>
<tr><td>Accounting</td><td>Sole trader self-assessment return, tax year 2025-26, including one meeting</td><td>£350</td></tr>
<tr><td>Photography</td><td>Product photography package: 15 edited images, white background, web and print sizes</td><td>$900</td></tr>
<tr><td>Web design</td><td>Five-page brochure website per Proposal P-22, including contact form and basic SEO setup</td><td>$3,200</td></tr>
<tr><td>Legal</td><td>Drafting of shareholder agreement for two founders, one revision round</td><td>£1,200</td></tr>
<tr><td>Trades</td><td>Supply and fit kitchen tap, remove old tap, test for leaks (parts included)</td><td>$240</td></tr>
</tbody>
</table>
<p>Each one names the deliverable, sets its limits, and points back to the quote or proposal where possible. That is what lets a client approve the invoice without asking questions.</p>

<h2>Tax on a flat fee</h2>
<p>A flat fee is taxed like any other charge. If you are registered for VAT, GST or sales tax and the service is taxable, add tax to the fee unless your quote clearly said the price included tax. Agree this in advance: "$2,400 plus applicable tax" and "$2,400 including tax" lead to different totals. For a $2,400 fee and a 10 percent tax rate, the first gives a total of $2,640, while the second means the fee is really $2,181.82 plus $218.18 tax. State on the quote and the invoice which one applies.</p>

<h2>Checking that a flat fee still pays</h2>
<p>Because you carry the overrun risk, track your actual time on flat-fee jobs privately, even though it does not go on the invoice. If a $2,400 package regularly takes 40 hours, your effective rate is $60 an hour. If it creeps up to 55 hours, the effective rate drops to about $44. Reviewing this every few jobs tells you when to raise the price or tighten the scope.</p>

<h2>Flat fee invoice checklist</h2>
<p>Before you send a flat fee invoice, run through these questions:</p>
<ol>
<li>Does the fee match the accepted quote or contract exactly?</li>
<li>Does the description name the deliverables, not just the type of service?</li>
<li>Is the quote, proposal or contract number referenced?</li>
<li>Have all approved extras been added, each with its approval reference?</li>
<li>Have deposits and earlier stage payments been deducted, with their invoice numbers?</li>
<li>Is tax applied in the way the quote said it would be (added on top, or included)?</li>
<li>Is the due date shown as an actual calendar date?</li>
<li>Are payment details complete, including the reference the client should use?</li>
</ol>
<p>If all eight are covered, the client's approver has everything needed to sign off the invoice in one look.</p>

<h2>Wording that prevents flat fee disputes</h2>
<p>Most flat fee disputes come from scope rather than price. The client remembers agreeing to "the website" and you remember agreeing to five pages. Clear wording on the quote, repeated on the invoice, settles this before it starts.</p>
<ul>
<li><strong>State what is included</strong> and, just as importantly, what is not: "Copywriting not included."</li>
<li><strong>Limit revisions</strong>: "Includes two rounds of revisions; further rounds billed at $80 each."</li>
<li><strong>Set a validity window</strong> for the client's input so a job cannot stall for months.</li>
<li><strong>Explain change requests</strong>: "Work outside this scope will be quoted separately before it starts."</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Vague descriptions like "Services rendered" that give the client nothing to approve against.</li>
<li>Adding unapproved extras to the final invoice, which almost always causes a dispute.</li>
<li>Forgetting to deduct the deposit, so the client sees a higher total than expected.</li>
<li>Listing hours on a flat fee invoice, which turns the conversation back to your hourly rate.</li>
</ul>

<p>A flat fee invoice takes a few minutes once the scope is written down. Our <a href="/invoice-generator">free invoice generator</a> lets you add the fee, extras and deposit lines, then download a clean PDF, with no account needed.</p>
`,
  },
  {
    slug: "project-invoice-template",
    title: "Project-Based Invoice Template and Example",
    description:
      "A project invoice template for billing by phase or milestone: required fields, a filled example with billed-to-date math, and tips to get paid faster.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["flat-fee-invoice", "milestone-payments", "progress-billing"],
    faqs: [
      {
        q: "What is a project invoice?",
        a: "A project invoice bills a client for a defined project, or for one stage of it, rather than for a period of time. It references the project name or number, describes the phase or milestone being billed, and usually shows the total contract value, the amount billed so far and the remaining balance. It can be a single final invoice or one of a series of stage invoices.",
      },
      {
        q: "How do you invoice for a project in stages?",
        a: "Agree the stages and their values in the contract, for example 30 percent on signing, 40 percent on design approval and 30 percent on launch. When each stage is reached, issue an invoice for that amount, referencing the project and the stage. Each invoice should show the contract total, previous invoices, this invoice and the remaining balance, so the client can see progress at a glance.",
      },
      {
        q: "What is the difference between milestone and progress billing?",
        a: "Milestone billing charges fixed amounts when specific deliverables or events are reached, such as approval of a design. Progress billing charges based on the percentage of work completed over a period, which is common in construction. Milestone billing is simpler to verify; progress billing tracks actual work more closely but needs agreed measurement of how complete the job is.",
      },
      {
        q: "Should a project invoice include a project number?",
        a: "Yes. A project or job number, along with the client's purchase order number if they have one, lets both sides tie every invoice, change order and payment to the right job. This matters when a client runs several projects with you at once, or when their finance team approves invoices against a budget code. Put it near the top of the invoice, close to the invoice number.",
      },
      {
        q: "How do I bill a change order on a project invoice?",
        a: "Add the approved change order as its own line, with its reference number and approval date, and update the revised contract value. For example, a $20,000 contract with a $1,500 approved change becomes $21,500. Then bill the change either with the stage it relates to or as a separate invoice. Never fold unapproved changes into a stage payment.",
      },
    ],
    content: `
<p>Consider a $12,000 website build paid in three stages. Each stage needs its own invoice, and each one should show the client where the project stands: what the contract is worth, what has been billed, what this invoice covers and what is left. A <strong>project invoice template</strong> is built for exactly that. It bills a defined job, or one phase of it, instead of a period of time, and keeps a running total across the whole project.</p>

<p>This guide covers the fields a project-based invoice needs, the common billing structures, a filled example with the billed-to-date math, and the mistakes that slow approval on project work.</p>

<h2>What makes a project invoice different</h2>
<p>A standard invoice lists items and a total. A project invoice adds context that ties each bill to a larger agreement:</p>
<ul>
<li><strong>Project name and number</strong>, plus the client's PO or budget code</li>
<li><strong>Contract value</strong>, including approved change orders</li>
<li><strong>Stage or milestone</strong> being billed in this invoice</li>
<li><strong>Billed to date</strong> (previous invoices) and <strong>remaining balance</strong></li>
<li><strong>Deliverables completed</strong> for this stage, so the approver can check them off</li>
</ul>
<p>The basics still apply: a unique invoice number, both parties' details, dates, a description, any tax, and the total. The UK government's list of <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what invoices must include</a> is a useful reference point wherever you work.</p>

<h2>Ways to bill a project</h2>
<h3>Single invoice on completion</h3>
<p>Best for short projects of a few weeks. Simple, but you finance the whole job until the client pays. A <a href="/blog/flat-fee-invoice">flat fee invoice</a> is often all you need here.</p>
<h3>Deposit plus balance</h3>
<p>A deposit (often 25 to 50 percent) before work starts and the balance on delivery. See our guide to <a href="/blog/deposit-invoice">deposit invoices</a> for how to word the first bill.</p>
<h3>Milestone billing</h3>
<p>Fixed amounts tied to deliverables, such as design approval or launch. This is the most common structure for creative, software and consulting projects. Our explainer on <a href="/blog/milestone-payments">how milestone billing works</a> includes sample schedules.</p>
<h3>Progress billing</h3>
<p>Billing a percentage of the contract based on how much work is complete, usually monthly. Common in construction and engineering. Read more in <a href="/blog/progress-billing">progress billing: percent complete vs milestone</a>.</p>

<h2>Project invoice example (stage 2 of 3)</h2>
<p>A web studio agreed a $12,000 website build in three milestones: 30 percent on signing, 40 percent on design approval, 30 percent on launch. The client later approved a $900 change order for an extra booking page, billed with stage 2.</p>
<table>
<thead><tr><th>Project summary</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Original contract value (Project WEB-214, PO 7731)</td><td>$12,000.00</td></tr>
<tr><td>Approved change order CO-01 (booking page, approved 20 Oct 2026)</td><td>$900.00</td></tr>
<tr><td><strong>Revised contract value</strong></td><td><strong>$12,900.00</strong></td></tr>
<tr><td>Previously billed: Stage 1, Invoice 2026-088 (paid)</td><td>$3,600.00</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>This invoice</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Stage 2: design approval, 40% of $12,000 (homepage and 6 inner page designs approved 6 Nov 2026)</td><td>$4,800.00</td></tr>
<tr><td>Change order CO-01: booking page design and build</td><td>$900.00</td></tr>
<tr><td><strong>Total this invoice (Invoice 2026-104), due 27 Nov 2026</strong></td><td><strong>$5,700.00</strong></td></tr>
<tr><td>Remaining after this invoice (Stage 3, 30%)</td><td>$3,600.00</td></tr>
</tbody>
</table>
<p>The math: stage 1 was $12,000 x 30% = $3,600. Stage 2 is $12,000 x 40% = $4,800, plus the $900 change order, for $5,700. Billed to date after this invoice: $3,600 + $5,700 = $9,300. Remaining: $12,900 - $9,300 = $3,600, which matches stage 3 ($12,000 x 30%). When the remaining balance lines up with the schedule, the client can approve quickly. Our guide on <a href="/blog/how-to-calculate-invoice-total">how to calculate an invoice total</a> covers the order of discounts, tax and deductions if your project adds those.</p>

<h2>How to build a project invoice template, step by step</h2>
<ol>
<li><strong>Set up the header</strong> with your details, the client's details, invoice number, dates, and the project name, number and PO.</li>
<li><strong>Add a project summary block</strong>: original value, approved changes, revised value, previously billed.</li>
<li><strong>Add the current billing lines</strong>: the stage or percentage, with deliverables named, plus any change orders.</li>
<li><strong>Calculate tax</strong> on this invoice's amount if you are registered.</li>
<li><strong>Show the remaining balance</strong> after this invoice.</li>
<li><strong>Attach evidence</strong> where useful: approval emails, a sign-off, or a <a href="/blog/work-completion-certificate">work completion certificate</a> for the final stage.</li>
<li><strong>Keep the template per project</strong>, so each new stage invoice starts from the latest billed-to-date figures.</li>
</ol>

<h2>Variations by industry</h2>
<ul>
<li><strong>Construction:</strong> progress billing with retainage withheld, often using a schedule of values. Show retainage as a separate deduction.</li>
<li><strong>Software and web:</strong> milestones tied to sprints, approvals or launch, with change requests priced separately.</li>
<li><strong>Consulting:</strong> phase fees (discovery, analysis, recommendations) with expenses billed at cost.</li>
<li><strong>Events and creative:</strong> deposit to book the date, a second payment before delivery, balance after.</li>
</ul>

<h2>Setting up a billing schedule before the project starts</h2>
<p>The project invoice is only as clear as the billing schedule behind it. Put the schedule in the contract or proposal, with each stage defined by something both sides can verify. A good schedule answers four questions for every stage:</p>
<ul>
<li><strong>What triggers the invoice?</strong> A date, a deliverable, a written approval, or percent complete.</li>
<li><strong>How much is billed?</strong> A percentage of the contract or a fixed amount.</li>
<li><strong>What evidence is needed?</strong> An approval email, a signed sign-off sheet, a site inspection.</li>
<li><strong>What are the payment terms?</strong> For example, each stage invoice is due in 14 days.</li>
</ul>
<p>Front-loading a little helps cash flow. A deposit of 25 to 30 percent covers your early costs, and keeping the final stage at 20 to 30 percent gives the client confidence without leaving you financing most of the job.</p>

<h2>Expenses and pass-through costs on project invoices</h2>
<p>Many projects include costs on top of the fee: travel, stock images, software licences, printing, subcontractors. Decide in the contract whether these are included in the fixed price or billed separately. If they are billed separately, list them on the stage invoice in their own section, with receipts, and say whether you add a handling fee. Keeping fees and expenses separate also makes the remaining-balance calculation simpler, because the contract value usually refers to fees only.</p>

<h2>Project invoices for time-and-materials work</h2>
<p>Not every project has a fixed price. On time-and-materials projects, a project invoice still uses the same summary block, but the "contract value" becomes an approved budget or estimate. Each invoice shows hours and costs for the period, the total billed to date, and the budget remaining. When billed-to-date reaches about 80 percent of the budget, tell the client in writing, so a revised estimate can be agreed before the budget runs out rather than after.</p>

<h2>Closing out the project</h2>
<p>The final invoice should make it obvious that the project is complete. Bill the last stage, release any retention, and show that billed-to-date now equals the revised contract value. Add a short line such as "Final invoice: project complete, no further fees due under Project WEB-214". If the client still owes earlier invoices, list them with their amounts so everything outstanding is in one place.</p>

<h2>Retention and holdbacks</h2>
<p>Some clients, especially in construction and engineering, hold back a percentage of each payment until the project is finished and any defects are fixed. If your contract includes retention, show it openly on each project invoice. For example, a $20,000 stage invoice with 5 percent retention reads: stage amount $20,000, less retention at 5 percent ($1,000), amount due $19,000. Track the total retention held across all invoices, and bill its release as a separate line on the final invoice, or after the defects period ends, as the contract says. Our guide to <a href="/blog/construction-invoice-guide">construction invoices with retainage</a> covers this in more detail.</p>

<h2>Sending stage invoices so they get approved</h2>
<p>Project invoices often go through more than one approver: the project lead confirms the work is done, then finance checks the budget code and pays. Make both jobs easy. Address the email to your project contact with finance copied, put the project number, stage and invoice number in the subject line, and attach the evidence for the stage, such as the approval email. One clear message with everything attached gets processed faster than an invoice followed by a separate thread of supporting documents.</p>

<h2>Common project invoicing mistakes</h2>
<ul>
<li><strong>No running total.</strong> Without billed-to-date figures, clients have to rebuild the history themselves, and approval slows.</li>
<li><strong>Billing a milestone before it is met.</strong> If the client has not approved the design, do not bill the design milestone.</li>
<li><strong>Unapproved changes.</strong> Bill only change orders the client has agreed in writing.</li>
<li><strong>Missing PO or project number.</strong> Larger organisations often cannot pay an invoice that does not reference one.</li>
<li><strong>Totals that do not reconcile</strong> with the contract value once all stages are added up.</li>
</ul>

<h2>Create your project invoice</h2>
<p>You can set up a project invoice with stage lines, change orders and a remaining-balance note in our <a href="/invoice-generator">invoice generator</a>. It is free with no sign-up, and every stage invoice downloads as a tidy PDF you can send straight to the client.</p>
`,
  },
  {
    slug: "french-invoice-template",
    title: "French Invoice Template (Facture): Free Format",
    description:
      "A French invoice template (facture) with every mandatory mention: SIREN, TVA, late penalties, €40 indemnity, the 2026 e-invoicing additions and a filled sample.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "France",
    related: ["german-invoice-template", "french-invoice-requirements", "france-e-invoicing-reform"],
    faqs: [
      {
        q: "What must be on a French invoice?",
        a: "A French B2B invoice must show the invoice date and a unique sequential number, the date of sale or service, the seller's identity including SIREN, the buyer's identity, intra-community VAT numbers where relevant, a description with quantities and unit prices before tax, the VAT rate and amounts, the payment due date, early payment discount terms, the late payment penalty rate and the €40 recovery indemnity for professional clients.",
      },
      {
        q: "Does a French invoice have to be in French?",
        a: "Invoices issued in France are expected to be in French, and the tax authorities can ask for a translation of an invoice in another language. In practice, many businesses that bill foreign clients use a bilingual layout, with French and English labels side by side. That keeps the invoice compliant in France while still being easy for an English-speaking client to read and approve.",
      },
      {
        q: "What does TVA non applicable, art. 293 B du CGI mean?",
        a: "It is the mention a business under the VAT franchise (franchise en base de TVA) must put on its invoices. It tells the customer that no VAT is charged because the seller is below the turnover threshold and not liable for VAT. Many micro-entrepreneurs use it. Without this mention, a client may assume VAT has been left off by mistake.",
      },
      {
        q: "What is the €40 indemnity on French invoices?",
        a: "It is the indemnité forfaitaire pour frais de recouvrement, a fixed €40 recovery charge that applies when a professional client pays late. The invoice must mention it. It is owed in addition to late payment penalties and can only be claimed from business customers, not from consumers. Many invoices simply state: \"Indemnité forfaitaire pour frais de recouvrement en cas de retard de paiement : 40 €\".",
      },
      {
        q: "When does e-invoicing become mandatory in France?",
        a: "According to the French administration, the reform starts on 1 September 2026, when all businesses must be able to receive electronic invoices and large and mid-sized companies must issue them. Small and medium businesses and micro-enterprises must issue e-invoices from 1 September 2027. The reform also adds new mandatory mentions, such as the client's SIREN and the nature of the operation.",
      },
      {
        q: "What does escompte pour paiement anticipé néant mean?",
        a: "It means no discount is offered for early payment. French invoices must state the conditions for an early payment discount (escompte). If you do not offer one, you still need a line saying so, and \"Escompte pour paiement anticipé : néant\" is the standard wording. If you do offer a discount, state the rate and the deadline instead.",
      },
    ],
    content: `
<p>France has one of the longest lists of mandatory invoice details in Europe, and missing items can lead to fines. A <strong>French invoice template</strong>, or <em>modèle de facture</em>, gives you a layout with every required mention in place: SIREN, VAT details, payment terms, the late penalty rate, the €40 recovery indemnity and, for VAT-exempt micro-entrepreneurs, the article 293 B wording. Fill in the parties, lines and dates, and the legal wording is already there.</p>

<p>Below you will find the full list of mandatory mentions, a bilingual sample invoice, the new fields arriving with the 2026 e-invoicing reform, and the mistakes that most often make a facture non-compliant. This is general information, not tax or legal advice; check your own situation with an expert-comptable.</p>

<h2>Mandatory mentions on a French invoice (mentions obligatoires)</h2>
<p>The French administration's page on <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F31808" target="_blank" rel="noopener noreferrer">mandatory invoice mentions</a> lists what a B2B facture must include. In summary:</p>
<table>
<thead><tr><th>French label</th><th>English</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Date de la facture</td><td>Invoice date</td><td>Date of issue</td></tr>
<tr><td>Numéro de facture</td><td>Invoice number</td><td>Unique, continuous chronological sequence</td></tr>
<tr><td>Date de la vente / prestation</td><td>Date of sale or service</td><td>Or the date of a deposit payment</td></tr>
<tr><td>Identité du vendeur</td><td>Seller identity</td><td>Name or company name, address, SIREN; companies add legal form and share capital</td></tr>
<tr><td>Identité de l'acheteur</td><td>Buyer identity</td><td>Company name or full name, address</td></tr>
<tr><td>Numéro de bon de commande</td><td>PO number</td><td>If the buyer issued one</td></tr>
<tr><td>N° de TVA intracommunautaire</td><td>EU VAT number</td><td>Seller, and buyer if VAT-registered</td></tr>
<tr><td>Désignation, quantité, prix unitaire HT</td><td>Description, quantity, unit price excl. VAT</td><td>Plus any surcharges such as delivery</td></tr>
<tr><td>Taux et montant de TVA</td><td>VAT rate and amount</td><td>Or the legal reason for exemption</td></tr>
<tr><td>Total HT / Total TTC</td><td>Total excl. / incl. VAT</td><td>Discounts tied to the sale shown separately</td></tr>
<tr><td>Date d'échéance</td><td>Payment due date</td><td>An actual date</td></tr>
<tr><td>Escompte</td><td>Early payment discount</td><td>If none: "Escompte pour paiement anticipé : néant"</td></tr>
<tr><td>Pénalités de retard</td><td>Late payment penalties</td><td>Rate applied automatically if unpaid</td></tr>
<tr><td>Indemnité forfaitaire de 40 €</td><td>€40 recovery indemnity</td><td>Professional clients only</td></tr>
</tbody>
</table>
<p>For a deeper explanation of each item, including thresholds and penalties for omissions, see our guide to <a href="/blog/french-invoice-requirements">French invoice requirements</a>.</p>

<h2>French invoice sample (bilingual)</h2>
<p>A Lyon-based SARL bills a French client for consulting. Seller: Atelier Conseil SARL, capital 10 000 €, SIREN 000 000 000 (placeholder), TVA FR00 000000000. Facture n° 2026-0142, date 12/11/2026, prestation réalisée du 01/10/2026 au 31/10/2026, bon de commande n° BC-5520.</p>
<table>
<thead><tr><th>Désignation / Description</th><th>Qté</th><th>PU HT</th><th>Total HT</th></tr></thead>
<tbody>
<tr><td>Mission de conseil, octobre 2026 / Consulting, October 2026 (jours)</td><td>6</td><td>650,00 €</td><td>3 900,00 €</td></tr>
<tr><td>Atelier de formation / Training workshop</td><td>1</td><td>800,00 €</td><td>800,00 €</td></tr>
<tr><td colspan="3"><strong>Total HT</strong></td><td><strong>4 700,00 €</strong></td></tr>
<tr><td colspan="3">TVA 20 %</td><td>940,00 €</td></tr>
<tr><td colspan="3"><strong>Total TTC</strong></td><td><strong>5 640,00 €</strong></td></tr>
</tbody>
</table>
<p>The math: 6 days x 650 € = 3 900 €. Add 800 € for a total HT of 4 700 €. VAT at 20 percent: 4 700 € x 0.20 = 940 €. Total TTC: 4 700 € + 940 € = 5 640 €. French amounts conventionally use a comma for decimals and a space for thousands, as shown.</p>
<p>The footer then carries the payment wording, for example:</p>
<ul>
<li>Date d'échéance : 12/12/2026. Paiement par virement : IBAN FR76 ...</li>
<li>Escompte pour paiement anticipé : néant.</li>
<li>En cas de retard de paiement, pénalités au taux de [your agreed rate] exigibles sans rappel.</li>
<li>Indemnité forfaitaire pour frais de recouvrement : 40 €.</li>
</ul>
<p>The penalty rate must be stated; French commercial law sets a minimum, and businesses often refer to the ECB refinancing rate plus 10 points. Confirm the rate you use with your accountant.</p>

<h2>Variations you may need</h2>
<h3>Micro-entrepreneur under VAT franchise</h3>
<p>If you are under the <em>franchise en base de TVA</em>, show amounts without VAT and add the mention "TVA non applicable, art. 293 B du CGI". Do not show a VAT line at 0 percent instead; the mention is what makes the invoice correct.</p>
<h3>Billing a business in another EU country</h3>
<p>For B2B services to a VAT-registered business elsewhere in the EU, the customer usually accounts for VAT under the reverse charge. Show both VAT numbers and a mention such as "Autoliquidation". Our guide to the <a href="/blog/reverse-charge-invoice">reverse charge invoice</a> explains the wording, and you should check the client's number with a <a href="/blog/vies-vat-number-check">VIES VAT number check</a> first.</p>
<h3>Billing a consumer</h3>
<p>Invoices to private individuals are required only in certain cases (such as on request or for some services), and the €40 indemnity does not apply to consumers.</p>

<h2>New mentions from the 2026 e-invoicing reform</h2>
<p>France is moving B2B invoicing to structured e-invoices. The administration states that from 1 September 2026 large companies and mid-sized companies (ETI) must issue e-invoices and every business must be able to receive them, with SMEs and micro-enterprises issuing from 1 September 2027. Four new mentions are being added:</p>
<ul>
<li>The <strong>customer's SIREN</strong> number</li>
<li>The <strong>delivery address</strong>, if different from the billing address</li>
<li>The <strong>nature of the operation</strong>: goods, services, or both</li>
<li>The mention <strong>"Option pour le paiement de la taxe d'après les débits"</strong>, if you opted to pay VAT on debits</li>
</ul>
<p>It makes sense to add these fields to your template now. Our explainer on the <a href="/blog/france-e-invoicing-reform">France e-invoicing reform</a> covers platforms and e-reporting. If you also bill German clients, compare this layout with our <a href="/blog/german-invoice-template">German invoice template (Rechnung)</a>, which has its own required fields.</p>

<h2>How to fill in a French invoice, step by step</h2>
<ol>
<li>Enter your legal details: name, legal form, share capital (companies), address, SIREN and VAT number.</li>
<li>Enter the client's name, address, SIREN (from the reform dates) and VAT number if applicable.</li>
<li>Assign the next number in your sequence. Never skip or reuse numbers.</li>
<li>Add the invoice date, the date of sale or service and any PO number.</li>
<li>List each item with quantity and unit price HT, then the VAT rate per line.</li>
<li>Calculate Total HT, VAT and Total TTC. Our guide to <a href="/blog/how-to-calculate-invoice-total">calculating an invoice total</a> shows the order of operations.</li>
<li>Add the due date, escompte, penalty rate and €40 indemnity wording.</li>
</ol>

<h2>Useful French invoice vocabulary</h2>
<p>If you are building a bilingual invoice, these are the terms you will use most:</p>
<table>
<thead><tr><th>French</th><th>English</th></tr></thead>
<tbody>
<tr><td>Facture</td><td>Invoice</td></tr>
<tr><td>Facture d'acompte</td><td>Deposit invoice</td></tr>
<tr><td>Avoir</td><td>Credit note</td></tr>
<tr><td>Devis</td><td>Quote</td></tr>
<tr><td>HT (hors taxes)</td><td>Excluding tax</td></tr>
<tr><td>TTC (toutes taxes comprises)</td><td>Including tax</td></tr>
<tr><td>Remise / rabais</td><td>Discount / reduction</td></tr>
<tr><td>Échéance</td><td>Due date</td></tr>
<tr><td>Virement bancaire</td><td>Bank transfer</td></tr>
<tr><td>Autoliquidation</td><td>Reverse charge</td></tr>
</tbody>
</table>

<h2>Deposits and credit notes in France</h2>
<p>When a client pays an advance, French practice is to issue a <em>facture d'acompte</em> for the amount received, with the normal mandatory mentions and VAT where it applies. The final invoice then shows the total for the work and deducts the deposit invoice, quoting its number. If you need to correct or cancel an invoice that has been sent, do not edit or delete it. Issue an <em>avoir</em> (credit note) that references the original invoice, then a new invoice if needed. This keeps the numbering sequence unbroken, which the tax authorities expect.</p>

<h2>Numbering and record keeping</h2>
<p>French invoice numbers must follow a continuous chronological sequence without gaps. You can use more than one series, for example one per year (2026-0001, 2026-0002) or one per activity, as long as each series is continuous. Invoices must be kept for years after issue for commercial and tax purposes, so store the PDFs, not just the data in a spreadsheet. If you issue invoices in English to foreign clients, keep the bilingual version so a French version is available on request.</p>

<h2>Billing foreign clients from France</h2>
<p>When you bill a client outside France, the VAT treatment depends on whether they are a business or a consumer and where they are based. For B2B services to businesses in other EU countries, the general rule is that the customer accounts for VAT, and your invoice shows "Autoliquidation" with both VAT numbers. For services to businesses outside the EU, French VAT is often not charged either, and the invoice should state the legal basis. Goods shipped out of the EU are usually zero-rated exports, supported by proof of export. Because these cases have exceptions, confirm the correct wording with your accountant before you set up a template for international clients.</p>

<h2>Common mistakes on French invoices</h2>
<ul>
<li>Leaving out the late penalty rate or the €40 indemnity, which are easy to forget on templates built for other countries.</li>
<li>Omitting "Escompte : néant" when no discount is offered.</li>
<li>Missing SIREN, legal form or share capital for companies.</li>
<li>Gaps or restarts in the numbering sequence.</li>
<li>Using English-only labels for invoices issued in France.</li>
</ul>

<p>You can build a bilingual facture with all of these mentions in our <a href="/invoice-generator">free invoice generator</a>: add the French labels and footer wording, set the currency to euros, and download the PDF. No sign-up is required.</p>
`,
  },
];
