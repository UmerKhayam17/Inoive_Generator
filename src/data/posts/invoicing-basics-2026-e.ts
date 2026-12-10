import type { PostDraft } from "../blog";

export const INVOICING_BASICS_2026_E_POSTS: PostDraft[] = [
  {
    slug: "net-30-payment-terms",
    title: "Net 30 Payment Terms: What Net 30 Means (+ Wording)",
    description:
      "What does net 30 mean? Net 30 payment terms explained: how to count the 30 days, net 15/45/60 variants, when to offer them and invoice wording you can copy.",
    category: "invoicing-basics",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-payment-terms"],
    faqs: [
      {
        q: "Does net 30 include weekends and holidays?",
        a: "Yes. Unless your contract says business days, net 30 means 30 calendar days, so weekends and public holidays count. If day 30 falls on a weekend or bank holiday, many customers pay on the next business day, and most sellers accept that without charging a late fee. If you want certainty, print the exact due date on the invoice instead of relying on the customer to count.",
      },
      {
        q: "Is net 30 from the invoice date or the delivery date?",
        a: "By default, net 30 runs from the invoice date. Some buyers write their purchase orders so the clock starts when they receive the invoice or the goods, and some use end-of-month terms instead. Whatever you agree should appear in the contract or purchase order, and the invoice should show both the invoice date and the calculated due date so there is no argument later.",
      },
      {
        q: "Can I charge interest if a net 30 invoice is paid late?",
        a: "You can usually charge a late fee or interest if the customer agreed to it in advance, for example in your contract, quote or terms and conditions, and the rate is within any legal limit in your state or country. Adding a fee for the first time on a reminder is harder to enforce. In the UK, businesses also have statutory late payment interest rights on B2B debts.",
      },
      {
        q: "What is the difference between net 30 and due in 30 days?",
        a: "In practice they mean the same thing: the full invoice amount is due within 30 days. Net 30 is accounting shorthand that many B2B buyers expect, while due in 30 days is clearer to consumers and very small clients who may not know the jargon. Using both, such as Net 30 (due by November 28, 2026), removes any doubt.",
      },
      {
        q: "Should a new freelancer offer net 30?",
        a: "Only if the client is likely to insist on it. Large companies often have fixed payment runs and will pay on net 30 or longer whatever your invoice says. Individuals and small businesses will often accept net 7 or net 14. If you do offer net 30, ask for a deposit on larger projects so you are not funding the whole job yourself for a month or more.",
      },
      {
        q: "What does 1/10 net 30 mean?",
        a: "It means the customer can take a 1% discount if they pay within 10 days; otherwise the full amount is due in 30 days. It is a smaller version of the more common 2/10 net 30 early payment discount. Both are optional for the customer, and you should state the discounted amount and deadline on the invoice so the customer does not have to calculate it.",
      },
      {
        q: "Is net 30 the same as a 30-day credit account?",
        a: "Close, but not identical. Net 30 is a payment term printed on individual invoices. A net 30 trade account or vendor account is an ongoing credit line where the supplier lets you buy now and pay within 30 days, often after a credit check, and some of these vendors report payments to business credit bureaus. The invoice terms work the same way once the account is open.",
      },
      {
        q: "How do I enforce net 30 terms?",
        a: "Put the terms in writing before work starts, print the exact due date on every invoice, send a friendly reminder a few days before the due date and a firm one the day after it passes. Track each invoice's age so nothing slips. If the customer is persistently late, shorten their terms, ask for deposits, or pause new work until the account is current.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Net 30 means the full invoice amount is due 30 calendar days after the invoice date. "Net" refers to the total after any agreed discounts or credits. If you issue an invoice dated October 29, 2026 on net 30 payment terms, payment is due by November 28, 2026. Variants such as net 15, net 45 and net 60 work the same way with a different number of days.</p>

<p>Net 30 is the most common payment term in business-to-business invoicing in the US, and many buyers default to it whether or not you ask. This guide explains exactly what net 30 means, how to count the days, how it compares with net 15, net 45 and due on receipt, when it makes sense to offer it and how to word it on an invoice so customers pay on time.</p>

<h2>What does net 30 mean on an invoice?</h2>
<p>On an invoice, "Net 30" is shorthand for "the net amount is payable within 30 days." It is a type of trade credit: you deliver the goods or services first and let the customer pay later. The word "net" matters. It means the amount after any discounts, credits or deposits already applied, which is normally the "Balance due" figure at the bottom of the invoice.</p>
<p>Net 30 belongs to a family of <a href="/blog/invoice-payment-terms">invoice payment terms</a> that also includes due on receipt, end of month (EOM) terms and early payment discounts like 2/10 net 30. All of them answer the same question: by what date does the customer have to pay before the invoice is overdue?</p>

<h3>Who uses net 30 terms?</h3>
<ul>
<li><strong>Wholesalers and manufacturers</strong> selling to retailers on trade accounts.</li>
<li><strong>Agencies, consultants and freelancers</strong> billing corporate clients whose accounts payable teams run on monthly cycles.</li>
<li><strong>Contractors and trades</strong> billing general contractors or property managers.</li>
<li><strong>Government agencies</strong>, which in the US federal system generally pay a proper invoice within 30 days under the <a href="/blog/prompt-payment-act">Prompt Payment Act</a>.</li>
</ul>

<h2>How do you calculate a net 30 due date?</h2>
<p>Start from the invoice date (unless your agreement says otherwise) and add 30 calendar days. Weekends and holidays count. The invoice date itself is day 0.</p>
<table>
<thead><tr><th>Invoice date</th><th>Net 15 due</th><th>Net 30 due</th><th>Net 45 due</th><th>Net 60 due</th></tr></thead>
<tbody>
<tr><td>Jan 15, 2026</td><td>Jan 30, 2026</td><td>Feb 14, 2026</td><td>Mar 1, 2026</td><td>Mar 16, 2026</td></tr>
<tr><td>Jun 1, 2026</td><td>Jun 16, 2026</td><td>Jul 1, 2026</td><td>Jul 16, 2026</td><td>Jul 31, 2026</td></tr>
<tr><td>Oct 29, 2026</td><td>Nov 13, 2026</td><td>Nov 28, 2026</td><td>Dec 13, 2026</td><td>Dec 28, 2026</td></tr>
</tbody>
</table>
<p>The easiest way to avoid confusion is to print the actual due date on the invoice next to the term. Customers' AP systems usually key on that date, and it removes arguments about whether the clock started at delivery, receipt or invoice date. Our guide to invoice date vs due date covers the edge cases, including invoices sent days after they are dated.</p>

<h3>Calendar days vs business days</h3>
<p>Net 30 means calendar days unless your contract explicitly says "30 business days." Business days stretch the term to roughly six weeks, so if a customer asks for business days, treat it as a request for longer terms.</p>

<h2>Net 30 vs net 15, net 45, net 60 and other terms</h2>
<table>
<thead><tr><th>Term</th><th>Meaning</th><th>Typical use</th><th>Cash flow impact for the seller</th></tr></thead>
<tbody>
<tr><td>Due on receipt</td><td>Pay immediately</td><td>Consumers, one-off jobs, new clients</td><td>Fastest, but "immediately" is vague</td></tr>
<tr><td>Net 7 / Net 10</td><td>Pay within 7 or 10 days</td><td>Freelancers, small clients</td><td>Fast, still gives a clear deadline</td></tr>
<tr><td>Net 15</td><td>Pay within 15 days</td><td>Small businesses, services</td><td>Good balance</td></tr>
<tr><td>Net 30</td><td>Pay within 30 days</td><td>Standard B2B default</td><td>You fund about a month of work</td></tr>
<tr><td>Net 45</td><td>Pay within 45 days</td><td>Mid-size buyers, some distributors</td><td>Noticeable strain for small sellers</td></tr>
<tr><td>Net 60 / Net 90</td><td>Pay within 60 or 90 days</td><td>Large retailers and enterprises</td><td>Heavy; consider pricing it in</td></tr>
<tr><td>2/10 net 30</td><td>2% off if paid in 10 days, otherwise 30</td><td>Suppliers wanting faster cash</td><td>Faster cash at a real cost</td></tr>
<tr><td>Net 30 EOM</td><td>30 days after the end of the invoice month</td><td>Buyers with monthly AP runs</td><td>Can stretch to nearly 60 days</td></tr>
</tbody>
</table>
<p>For longer terms and how to negotiate them, see net 60 and net 90 payment terms. If you want cash immediately, read our guide to <a href="/blog/due-upon-receipt">due upon receipt</a> wording first, because "due on receipt" is often treated as net 30 anyway by busy AP departments.</p>

<h2>When should you offer net 30 payment terms?</h2>
<p>Net 30 is a commercial decision, not a legal requirement. Offer it when the benefits outweigh the cost of waiting for your money.</p>
<h3>Good reasons to offer net 30</h3>
<ul>
<li>The customer is an established business with a reliable payment history.</li>
<li>Your competitors offer it and buyers expect it.</li>
<li>The client's AP team only pays on fixed cycles, so shorter terms would be ignored anyway.</li>
<li>You have enough cash reserves or a credit line to cover a month of costs.</li>
</ul>
<h3>Reasons to choose shorter terms</h3>
<ul>
<li>The client is new, small or an individual consumer.</li>
<li>Your costs (materials, subcontractors, payroll) are paid upfront.</li>
<li>The job is large relative to your monthly revenue. In that case ask for a <a href="/blog/deposit-invoice">deposit invoice</a> or <a href="/blog/milestone-payments">milestone payments</a> instead.</li>
</ul>

<h2>Worked example: what net 30 costs a small business</h2>
<p>Say you are a small design studio billing $12,000 a month to corporate clients, all on net 30, and in practice clients pay on day 35 on average. That means roughly $14,000 of earned revenue is always sitting in receivables ($12,000 x 35 / 30). If your business line of credit costs 10% a year, carrying that balance costs about $1,400 a year in interest, or about 1% of annual billings.</p>
<p>Switching the smaller clients to net 15 and asking for a 30% deposit on projects over $5,000 could cut the average collection period to around 20 days. Receivables would drop to about $8,000, freeing $6,000 of cash. The metric that tracks this is days sales outstanding (DSO); measure it monthly to see whether your terms are working.</p>

<h2>How to write net 30 on an invoice (wording examples)</h2>
<p>Clear wording is the cheapest way to get paid on time. Put the term and the date in the header near the invoice number, and repeat it in the footer or notes.</p>
<ul>
<li><strong>Standard:</strong> "Payment terms: Net 30. Due date: November 28, 2026."</li>
<li><strong>Plain-English:</strong> "Please pay the balance of $4,250.00 within 30 days, by November 28, 2026."</li>
<li><strong>With late fee (only if agreed in advance):</strong> "Net 30. Balances unpaid after the due date accrue interest at 1.5% per month, as set out in our agreement dated March 3, 2026."</li>
<li><strong>With early discount:</strong> "2/10 Net 30: deduct $85.00 if paid by November 8, 2026; otherwise $4,250.00 due by November 28, 2026."</li>
<li><strong>With PO reference:</strong> "Net 30 per PO 45-1187. Please quote invoice number INV-2026-0142 with payment."</li>
</ul>
<p>More copy-ready lines are in our <a href="/blog/invoice-terms-and-conditions">invoice terms and conditions examples</a>. Before you apply any late fee, check the rules in our guide to <a href="/blog/late-payment-fees">charging late payment fees</a>.</p>

<h3>Example invoice on net 30 terms</h3>
<table>
<thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Brand identity design (logo, palette, type)</td><td>1</td><td>$2,800.00</td><td>$2,800.00</td></tr>
<tr><td>Business card layout</td><td>1</td><td>$350.00</td><td>$350.00</td></tr>
<tr><td>Website hero illustrations</td><td>4</td><td>$275.00</td><td>$1,100.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td>$4,250.00</td></tr>
<tr><td colspan="3"><strong>Tax (services not taxable in this example)</strong></td><td>$0.00</td></tr>
<tr><td colspan="3"><strong>Balance due (Net 30, due November 28, 2026)</strong></td><td>$4,250.00</td></tr>
</tbody>
</table>
<p>You can build this layout in a couple of minutes with our <a href="/invoice-generator">free invoice generator</a>, which lets you set the payment terms and due date fields directly.</p>

<h2>How to set up net 30 terms step by step</h2>
<ol>
<li><strong>Decide who qualifies.</strong> Many sellers offer net 30 only after a first order paid upfront, or after a simple credit check and trade references.</li>
<li><strong>Put it in writing.</strong> State the term, any late fee and any early payment discount in your quote, contract or credit application.</li>
<li><strong>Collect billing details.</strong> Get the AP contact, billing address, PO requirements and how they want invoices delivered.</li>
<li><strong>Invoice promptly.</strong> The 30 days start from the invoice date, so a late invoice is a late payment. Use a consistent numbering scheme such as the one from our <a href="/tools/invoice-number-generator">invoice number generator</a>.</li>
<li><strong>Print the due date.</strong> Show both "Net 30" and the calendar date.</li>
<li><strong>Remind before and after.</strong> A courtesy note five days before the due date and a follow-up the day after works well; see our <a href="/blog/payment-reminder-emails">payment reminder email templates</a>.</li>
<li><strong>Review quarterly.</strong> Shorten terms for customers who are regularly late.</li>
</ol>

<h2>Common net 30 mistakes</h2>
<ul>
<li><strong>Writing only "Net 30" with no date.</strong> Customers count from different starting points. Always add the due date.</li>
<li><strong>Offering net 30 to everyone by default.</strong> Consumers and tiny businesses rarely need it.</li>
<li><strong>Adding a late fee that was never agreed.</strong> It damages the relationship and may not be enforceable.</li>
<li><strong>Sending the invoice late.</strong> Every day of delay pushes the due date out.</li>
<li><strong>Ignoring the client's PO and approval rules.</strong> A missing PO number can push a net 30 invoice to day 60.</li>
<li><strong>Not following up on day 31.</strong> The longer an invoice ages, the harder it is to collect. Our guide to handling an <a href="/blog/overdue-invoice">overdue invoice</a> has the next steps.</li>
</ul>

<h2>What happens when a net 30 invoice is paid late?</h2>
<p>An invoice becomes overdue on day 31. Nothing happens automatically: you have to act. A practical escalation path looks like this:</p>
<table>
<thead><tr><th>Days past due</th><th>Action</th></tr></thead>
<tbody>
<tr><td>1 to 3</td><td>Friendly email with the invoice attached and a payment link</td></tr>
<tr><td>7 to 14</td><td>Phone call to the AP contact; confirm the invoice is approved and scheduled</td></tr>
<tr><td>15 to 30</td><td>Formal reminder; apply any agreed late fee; pause new work if needed</td></tr>
<tr><td>30 to 60</td><td>Final notice and a written payment plan offer</td></tr>
<tr><td>60+</td><td>Demand letter, small claims or a collection agency</td></tr>
</tbody>
</table>
<p>Most late net 30 payments are process problems (a missing PO, an invoice sent to the wrong inbox, an approver on vacation) rather than unwillingness to pay, so a quick call often fixes them. For persistent problems, see <a href="/blog/client-not-paying-invoice">what to do when a client is not paying</a> and our overview of collection agencies for unpaid invoices.</p>

<h2>Net 30 accounts vs net 30 invoice terms</h2>
<p>You may also see "net 30 vendor accounts" advertised as a way to build business credit. Those are supplier credit lines where you, as the buyer, get net 30 terms on purchases, and some vendors report on-time payments to business credit bureaus. It is the same payment term viewed from the buyer's side. Our guide to net 30 vendor accounts explains how they work.</p>

<p>Net 30 payment terms are simple once they are written down clearly: 30 calendar days from the invoice date, the exact due date printed on the invoice and reminders on schedule. To create an invoice with net 30 terms, a visible due date and clean totals, use our <a href="/invoice-generator">free invoice generator</a>. It needs no sign-up, builds the PDF right in your browser and lets you download it instantly.</p>
`,
  },
  {
    slug: "progress-billing",
    title: "Progress Billing: Percent Complete vs Milestone (Examples)",
    description:
      "Progress billing explained: how percent-complete and milestone billing work, schedule of values, retainage and change orders, with a worked invoice example.",
    category: "invoicing-basics",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    related: [],
    faqs: [
      {
        q: "Is progress billing the same as milestone billing?",
        a: "Milestone billing is one type of progress billing. Progress billing is the umbrella term for invoicing a long project in stages. With milestone billing you bill fixed amounts when defined events happen, such as foundation poured or design approved. With percent-complete billing you bill each period for the share of each line item finished. Many contracts mix both.",
      },
      {
        q: "How often should I send progress invoices?",
        a: "Follow the contract. Monthly is the most common cycle in construction, often with a pay application due on a set day such as the 25th so the owner can review it before month end. For milestone billing you invoice when each milestone is reached. If the contract is silent, monthly billing is a good default for projects longer than two months.",
      },
      {
        q: "What is overbilling in progress billing?",
        a: "Overbilling, also called billings in excess of costs and estimated earnings, happens when you have invoiced more than the value of work actually completed. Some front-loading is common, but large overbillings can be challenged by the owner, create cash you may owe back, and show up as a liability on your financial statements. Bill for work actually in place.",
      },
      {
        q: "Can progress billing include stored materials?",
        a: "Often yes, if the contract allows it. Many construction contracts let you bill for materials delivered and stored on site, or sometimes off site, before they are installed. Owners usually require proof such as supplier invoices, photos, insurance and bills of lading, and sometimes title transfer. Show stored materials in a separate column so the owner can see what is installed and what is not.",
      },
      {
        q: "Do freelancers and agencies use progress billing?",
        a: "Yes. Agencies, software developers, consultants and video producers often bill large fixed-fee projects in stages, such as 30% at kickoff, 40% at first delivery and 30% at final approval. That is milestone-style progress billing. It reduces the risk of doing months of work unpaid and gives the client clear checkpoints where they approve the work before paying.",
      },
      {
        q: "How is progress billing recorded in accounting?",
        a: "Each progress invoice is recorded as accounts receivable when issued. Contractors using percentage-of-completion or over-time revenue recognition then compare billings with revenue earned and record either contract assets for underbilling or contract liabilities for overbilling. Retainage held by the customer is often tracked as a separate receivable. Small contractors should agree the method with their accountant.",
      },
      {
        q: "What documents support a progress invoice?",
        a: "Typical support includes the schedule of values, a continuation sheet showing percent complete per line, approved change orders, lien waivers from you and your subcontractors, stored material invoices, photos or inspection reports, and sometimes certified payroll on public jobs. Owners and lenders often will not approve payment until the supporting documents are in the package.",
      },
      {
        q: "What if the client disputes the percent complete?",
        a: "Walk the site or review deliverables with the client or architect, agree a revised figure line by line, and resubmit the invoice. Keep photos, daily logs and quantity counts to back up your numbers. Disputes are less common when the schedule of values has small, measurable line items rather than a few large lump sums that are hard to assess.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Progress billing is a way of invoicing a long project in stages instead of in one bill at the end. You either bill for the percentage of work completed in each period (percent-complete billing) or bill a set amount when a defined milestone is reached (milestone billing). Each progress invoice shows the contract value, work billed to date, any retainage and the amount due now.</p>

<p>Progress billing is standard in construction, engineering and manufacturing, and increasingly common for agencies, developers and consultants working on large fixed-fee projects. It keeps cash flowing during the job and gives the customer clear checkpoints. This guide explains both methods, the documents involved (schedule of values, pay applications, change orders, retainage), a full worked example and the mistakes that delay progress payments.</p>

<h2>What is progress billing?</h2>
<p>Progress billing (also called progress invoicing or interim billing) splits the total contract price into a series of invoices tied to work performed. Instead of carrying all costs until completion, the contractor or service provider gets paid as value is delivered. The customer, in turn, only pays for work they can see.</p>
<p>A progress invoice is different from a <a href="/blog/deposit-invoice">deposit invoice</a>, which is billed before work starts, and from a <a href="/blog/partial-payment-invoice">partial payment invoice</a>, which records the customer paying part of a single invoice. Progress billing is a planned sequence of invoices against one contract.</p>

<h2>Percent complete vs milestone billing</h2>
<table>
<thead><tr><th></th><th>Percent-complete billing</th><th>Milestone billing</th></tr></thead>
<tbody>
<tr><td>How the amount is set</td><td>% of each line item finished this period</td><td>Fixed amount per agreed event</td></tr>
<tr><td>Billing timing</td><td>Regular cycle, usually monthly</td><td>When each milestone is reached</td></tr>
<tr><td>Best for</td><td>Construction, long builds with many trades</td><td>Fixed-fee projects with clear deliverables</td></tr>
<tr><td>Main document</td><td>Schedule of values and continuation sheet</td><td>Payment schedule in the contract</td></tr>
<tr><td>Advantage</td><td>Cash flow matches work closely</td><td>Simple to explain and verify</td></tr>
<tr><td>Risk</td><td>Disputes over percentages</td><td>Long gaps without cash if a milestone slips</td></tr>
</tbody>
</table>
<p>For deliverable-based work outside construction, see our guide to <a href="/blog/milestone-payments">milestone payments</a>. For construction pay applications using the industry-standard forms, see AIA G702 and G703 billing.</p>

<h2>How does percent-complete progress billing work?</h2>
<h3>1. Build a schedule of values</h3>
<p>The schedule of values (SOV) breaks the contract sum into line items, for example site work, foundations, framing, electrical, plumbing, finishes. The line values must add up to the contract sum. The owner or architect usually approves it before the first invoice.</p>
<h3>2. Measure progress each period</h3>
<p>At each billing date, estimate the percentage complete for every line, based on quantities installed, hours spent against budget or physical inspection.</p>
<h3>3. Calculate work completed to date</h3>
<p>Line value x percent complete = value of work completed to date. Add materials stored if the contract allows.</p>
<h3>4. Subtract retainage and previous billings</h3>
<p>Many contracts hold back a percentage, often 5% or 10%, as retainage. Amount due this period = total completed and stored to date, minus retainage, minus amounts previously billed.</p>
<h3>5. Attach support and submit</h3>
<p>Include change orders, lien waivers and stored material backup. Submit by the contract's pay application date.</p>

<h2>Worked example: a $120,000 remodel billed by percent complete</h2>
<p>A contractor has a $120,000 contract with 10% retainage. Previous billing (application #1) totaled $30,000 of completed work, so $27,000 was billed after retainage. Here is application #2.</p>
<table>
<thead><tr><th>Line item</th><th>Scheduled value</th><th>% complete to date</th><th>Completed to date</th></tr></thead>
<tbody>
<tr><td>Demolition and site prep</td><td>$10,000</td><td>100%</td><td>$10,000</td></tr>
<tr><td>Framing and structural</td><td>$25,000</td><td>100%</td><td>$25,000</td></tr>
<tr><td>Plumbing rough and finish</td><td>$15,000</td><td>60%</td><td>$9,000</td></tr>
<tr><td>Electrical rough and finish</td><td>$14,000</td><td>50%</td><td>$7,000</td></tr>
<tr><td>Drywall and paint</td><td>$16,000</td><td>25%</td><td>$4,000</td></tr>
<tr><td>Cabinets and countertops</td><td>$28,000</td><td>0%</td><td>$0</td></tr>
<tr><td>Flooring and trim</td><td>$12,000</td><td>0%</td><td>$0</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$120,000</strong></td><td><strong>45.8%</strong></td><td><strong>$55,000</strong></td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Summary</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Total completed to date</td><td>$55,000.00</td></tr>
<tr><td>Less 10% retainage</td><td>-$5,500.00</td></tr>
<tr><td>Total earned less retainage</td><td>$49,500.00</td></tr>
<tr><td>Less previous billings</td><td>-$27,000.00</td></tr>
<tr><td><strong>Current payment due</strong></td><td><strong>$22,500.00</strong></td></tr>
<tr><td>Balance to finish, including retainage</td><td>$70,500.00</td></tr>
</tbody>
</table>
<p>The balance to finish ($120,000 minus $49,500 earned less retainage) shows the owner how much remains, including the $5,500 retainage that will be released at completion.</p>

<h2>Worked example: milestone billing for a software project</h2>
<p>A developer quotes a fixed $36,000 for a customer portal and agrees this schedule:</p>
<table>
<thead><tr><th>Milestone</th><th>%</th><th>Invoice amount</th></tr></thead>
<tbody>
<tr><td>Contract signed and kickoff</td><td>20%</td><td>$7,200</td></tr>
<tr><td>Designs approved</td><td>20%</td><td>$7,200</td></tr>
<tr><td>Beta delivered to staging</td><td>35%</td><td>$12,600</td></tr>
<tr><td>Launch and acceptance</td><td>25%</td><td>$9,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>100%</strong></td><td><strong>$36,000</strong></td></tr>
</tbody>
</table>
<p>Each milestone invoice should reference the contract, name the milestone, show the amount billed to date and the remaining balance. That makes approval quick for the client's finance team. You can set each milestone up as a line in our <a href="/invoice-generator">free invoice generator</a> and add a note showing billed to date and balance remaining.</p>

<h2>What should a progress invoice include?</h2>
<ul>
<li>Invoice number, date, due date and the project name, address and contract or PO number.</li>
<li>Application or billing period number (for example, "Progress billing #3, period ending October 31, 2026").</li>
<li>Original contract sum, approved change orders and revised contract sum.</li>
<li>Work completed this period and to date, by line item or milestone.</li>
<li>Stored materials, if billed.</li>
<li>Retainage held to date.</li>
<li>Previous billings and the current amount due.</li>
<li>Balance to finish.</li>
<li>Payment terms and remittance details.</li>
</ul>
<p>Our construction invoice guide and <a href="/blog/contractor-invoice-template">contractor invoice template</a> show these fields laid out. For trade-specific layouts, see the remodeling invoice template and the subcontractor invoice template.</p>

<h2>How to handle change orders in progress billing</h2>
<p>Approved change orders adjust the contract sum. Add each one as its own line on the schedule of values (or summarize them in a change order section) so its progress can be billed separately. Do not bill unapproved change orders as part of the contract; list them as pending in a cover note instead. Owners reject pay applications that mix the two.</p>

<h2>Progress billing checklist</h2>
<ol>
<li>Agree the method (percent complete, milestones or a mix) in the contract.</li>
<li>Agree the billing date, approval process, payment terms and retainage rate.</li>
<li>Get the schedule of values or milestone schedule approved before work starts.</li>
<li>Track progress with evidence: photos, quantities, timesheets.</li>
<li>Prepare the invoice with to-date figures, not just this period's work.</li>
<li>Attach change orders, lien waivers and stored material support.</li>
<li>Submit on time and follow up on approval.</li>
<li>Reconcile payments received against each application.</li>
</ol>

<h2>How does progress billing affect cash flow and accounting?</h2>
<p>Progress billing exists because long projects create a cash gap. A contractor pays crews weekly and suppliers on 30-day terms, but the owner might not pay a pay application until 30 days after approval. Without progress invoices, the contractor would carry the entire project cost until handover.</p>
<h3>Cash flow example</h3>
<p>Take the $120,000 remodel above, built over four months with costs of about $105,000 spread evenly ($26,250 a month). If the contractor billed only at completion on net 30, it would be out of pocket the full $105,000 for up to five months. With monthly progress billing and 10% retainage, the maximum cash gap shrinks to roughly one month of costs plus retainage. That is the difference between needing a large credit line and needing a small one.</p>
<h3>Overbilling and underbilling</h3>
<p>Accountants compare what you have billed with the revenue you have actually earned on the job (usually measured by costs incurred against total estimated costs):</p>
<table>
<thead><tr><th>Situation</th><th>What it means</th><th>Balance sheet effect</th></tr></thead>
<tbody>
<tr><td>Billings exceed earned revenue</td><td>Overbilled: the customer has paid ahead of the work</td><td>Contract liability</td></tr>
<tr><td>Earned revenue exceeds billings</td><td>Underbilled: you have done work not yet invoiced</td><td>Contract asset</td></tr>
</tbody>
</table>
<p>Persistent underbilling usually means you are slow to invoice or the schedule of values is back-loaded. Persistent overbilling can hide a job that is losing money. Lenders and bonding companies look closely at both, so review a work-in-progress schedule monthly. Our guide to cash flow management covers the wider picture.</p>

<h2>Progress billing outside construction</h2>
<p>The same principle works for any large job with a long timeline:</p>
<ul>
<li><strong>Agencies and studios:</strong> branding or website projects split into discovery, design, build and launch stages.</li>
<li><strong>Software development:</strong> sprints or releases billed on acceptance, often with a <a href="/blog/statement-of-work-template">statement of work</a> defining each milestone.</li>
<li><strong>Manufacturing and fabrication:</strong> custom equipment billed at order, at factory acceptance test and at delivery.</li>
<li><strong>Consulting:</strong> phased engagements with a fixed fee per phase.</li>
<li><strong>Events:</strong> planners billing a booking fee, a mid-point payment and a final balance.</li>
</ul>
<p>Outside construction there is usually no schedule of values or retainage, but the invoice should still show the total project fee, amounts billed to date and the remaining balance. That running total is what makes a progress invoice easy to approve. If the client also reimburses costs, add them as separate lines following our <a href="/blog/reimbursable-expenses-invoice">reimbursable expenses invoice</a> guide.</p>

<h2>Common progress billing mistakes</h2>
<ul>
<li><strong>Front-loading heavily.</strong> Inflating early line items gets noticed and can trigger closer review of every application.</li>
<li><strong>Math that does not tie.</strong> To-date columns must equal previous plus this period. One error can bounce the whole package.</li>
<li><strong>Billing unapproved changes.</strong> Keep them separate until signed.</li>
<li><strong>Forgetting retainage.</strong> Track it so you remember to invoice its release.</li>
<li><strong>Missing the pay app deadline.</strong> A few days late can mean waiting another month.</li>
<li><strong>Too few line items.</strong> Large lump sums are hard to assess and easy to dispute.</li>
</ul>

<p>Progress billing turns one big, risky invoice into a predictable series of smaller ones, as long as your schedule of values, retainage and to-date math are clear. For milestone or stage invoices with professional layout, try our <a href="/invoice-generator">free invoice generator</a> or browse the <a href="/invoice-templates">invoice templates</a>. The generator is free, needs no sign-up and builds a downloadable PDF in your browser.</p>
`,
  },
];
