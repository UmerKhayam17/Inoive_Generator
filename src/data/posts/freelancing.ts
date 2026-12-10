import type { PostDraft } from "../blog";

export const FREELANCING_POSTS: PostDraft[] = [
  {
    slug: "retainer-invoice",
    title: "Retainer Invoice: What It Is, How to Bill It, With Examples",
    description:
      "Learn what a retainer invoice is, how to bill monthly retainers and prepaid hours, how to handle unused time, and see worked retainer invoice examples.",
    category: "freelancing",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["deposit-invoice"],
    faqs: [
      {
        q: "What is a retainer invoice?",
        a: "A retainer invoice bills a client in advance for reserved time, ongoing access to your services or a prepaid balance you will draw down against. It is usually issued at the start of each billing period, often monthly.",
      },
      {
        q: "Is a retainer invoice the same as a deposit invoice?",
        a: "Not quite. A deposit is a one-off upfront payment towards a specific project, while a retainer usually recurs and covers ongoing work or availability over time.",
      },
      {
        q: "What happens to unused retainer hours?",
        a: "That depends on your agreement. Common options are that unused hours expire, roll over for one month, or are credited against the next invoice. Put the rule in writing before the retainer starts.",
      },
      {
        q: "Should I charge tax on a retainer invoice?",
        a: "If you are registered for sales tax, VAT or GST and the service is taxable, tax is often due when the advance payment is received or invoiced, not when the work is done. Rules vary by country, so confirm the timing with your accountant.",
      },
      {
        q: "How do I record a retainer payment in my books?",
        a: "Under accrual accounting, a retainer for work not yet performed is typically recorded as unearned revenue and recognised as income as the work is delivered. Under cash accounting it is usually recorded when received. Ask your accountant which applies to you.",
      },
      {
        q: "How much should I charge for a monthly retainer?",
        a: "Start from the hours or deliverables the client needs each month and multiply by your rate. For example, 20 hours at $90 an hour is $1,800 a month. Many freelancers offer a modest discount on the rate in return for guaranteed monthly income, and charge a higher rate for overage. Review the figure every few months against the time you actually spend.",
      },
      {
        q: "Can a client cancel a retainer at any time?",
        a: "Only on the terms in your agreement. Most retainer agreements require written notice, commonly 30 days or one full billing period, and some set a minimum term such as three months. Say what happens to prepaid but unused time or balances when the arrangement ends, whether that is a refund, a credit or expiry. Without a notice clause, cancellations can leave you with an unexpected gap in income.",
      },
      {
        q: "Should I offer a retainer to a brand-new client?",
        a: "It is often better to start with a small fixed-price project first. That lets you both test the working relationship, response times and payment habits before committing to monthly fees. Once the trial goes well, propose a retainer based on the work you now know they need. If a new client asks for a retainer straight away, consider a shorter initial term with a review date.",
      },
      {
        q: "How do I raise the price of an existing retainer?",
        a: "Give written notice, often 30 to 60 days, before the new fee applies, and time the change for the renewal date or a quarterly review. Explain briefly what has changed, such as more scope or higher costs, and show the client their recent usage. Offer options, such as keeping the price with fewer hours. Update the agreement reference on the first invoice at the new rate.",
      },
      {
        q: "Can I set up automatic recurring retainer invoices with this generator?",
        a: "No. Our free generator does not send invoices or create recurring billing on a schedule. What it does do is save your draft in your browser, so each month you can open it, update the invoice number, service period and any overage line, and download a new PDF to send yourself. If you want fully automatic monthly invoices and card charging, you will need accounting or billing software.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A retainer invoice is an invoice you send in advance to bill a client for a set amount of time, ongoing availability or a prepaid balance, usually at the start of each month. It shows the retainer period, what the fee covers, the amount due and the due date, and later invoices or statements show how the retained time or balance was used.</p>

<p>Below we explain the main types of retainer, what a retainer invoice should include, how to handle overage and unused hours, and worked examples with real numbers. You can create every invoice in this guide with our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>What is a retainer invoice?</h2>
<p>A retainer is an arrangement where a client pays you regularly, in advance, to secure your time or services. The retainer invoice is the document that requests that payment. Unlike a normal invoice, which bills for work already delivered, a retainer invoice usually bills for a period that has not happened yet.</p>
<p>Retainers suit freelancers and agencies with steady, ongoing work: monthly content, website maintenance, bookkeeping, social media management, design support or advisory work. For the client, a retainer guarantees availability and predictable costs. For you, it smooths cash flow and reduces the time spent selling.</p>

<h2>Types of retainer arrangements</h2>
<table><thead><tr><th>Type</th><th>What the client pays for</th><th>How it is invoiced</th><th>Example</th></tr></thead><tbody>
<tr><td>Prepaid hours</td><td>A block of hours each period</td><td>Fixed monthly invoice; overage billed separately</td><td>20 hours of development support per month</td></tr>
<tr><td>Fixed scope retainer</td><td>A defined set of recurring deliverables</td><td>Same fixed invoice each month</td><td>8 blog posts and 1 newsletter per month</td></tr>
<tr><td>Availability (access) retainer</td><td>Priority access and response times</td><td>Fixed fee; work may be billed on top</td><td>On-call consulting with 24-hour response</td></tr>
<tr><td>Drawdown balance</td><td>A prepaid sum you bill against</td><td>One upfront invoice, then usage statements</td><td>$5,000 balance used across several small jobs</td></tr>
</tbody></table>
<p>Lawyers and some other regulated professionals use retainers held in client trust accounts with specific rules. This article covers general business retainers for freelancers and agencies, not regulated trust-account arrangements.</p>

<h2>What to include on a retainer invoice</h2>
<p>A retainer invoice needs everything a standard invoice has, plus details that make the advance nature of the bill clear:</p>
<ul>
<li>A clear title such as "Retainer invoice" or a line description that says "Monthly retainer".</li>
<li>Your business details and the client's legal billing details.</li>
<li>A unique invoice number in your normal sequence; our <a href="/tools/invoice-number-generator">invoice number generator</a> can help you keep a consistent format.</li>
<li>The service period, for example "1–30 November 2026".</li>
<li>What the retainer covers: hours, deliverables or access level.</li>
<li>The retainer agreement reference and the policy on unused hours.</li>
<li>Any overage from the previous period, as a separate line with its own quantity and rate.</li>
<li>Tax, if you are registered and the service is taxable.</li>
<li>Payment terms and a due date before or at the start of the period.</li>
</ul>
<p>Keep retainer invoices in the same numbering series as all your other invoices rather than starting a separate sequence. Our <a href="/blog/invoice-numbering-system">invoice numbering system</a> guide explains why.</p>

<h2>Retainer invoice example: prepaid monthly hours</h2>
<p>A freelance developer has a retainer of 20 hours a month at $90 an hour, billed in advance. In October the client used 23 hours, so 3 hours of overage are billed on the November invoice at the agreed overage rate of $100 an hour.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Monthly development retainer: 20 hours, 1–30 November 2026</td><td>20</td><td>$90.00</td><td>$1,800.00</td></tr>
<tr><td>Overage: October 2026 (23 hours used, 20 included)</td><td>3</td><td>$100.00</td><td>$300.00</td></tr>
<tr><td><strong>Total due by 1 November 2026</strong></td><td></td><td></td><td><strong>$2,100.00</strong></td></tr>
</tbody></table>
<p>Attach or link a short timesheet showing the October hours so the overage line is easy to approve. If you need help presenting time, see <a href="/blog/how-to-invoice-for-hourly-work">how to invoice for hourly work</a>.</p>

<h2>Retainer invoice example: drawdown balance</h2>
<p>A marketing consultant agrees a $5,000 prepaid balance. The first invoice simply bills the balance:</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Prepaid consulting retainer: drawdown balance per agreement RA-2026-07</td><td>1</td><td>$5,000.00</td><td>$5,000.00</td></tr>
<tr><td><strong>Total due</strong></td><td></td><td></td><td><strong>$5,000.00</strong></td></tr>
</tbody></table>
<p>Each month, the consultant sends a usage statement: 14 hours at $120 ($1,680) in month one leaves $3,320; 11 hours ($1,320) in month two leaves $2,000. When the balance falls below an agreed threshold, say $1,000, a top-up retainer invoice is issued. If the client ends the arrangement, any unused prepaid balance is usually refunded or credited according to the agreement, and a <a href="/blog/credit-note-guide">credit note</a> is the clean way to document that adjustment.</p>

<h2>Handling unused hours and overage</h2>
<p>Unused hours cause more retainer disagreements than anything else. Decide your policy before the first invoice and write it into the agreement. The usual choices are:</p>
<ol>
<li><strong>Use it or lose it:</strong> unused hours expire at the end of the period. Simple, and it reflects that you reserved the time, but clients may push to use hours at month-end.</li>
<li><strong>Limited rollover:</strong> up to a set number of hours, or one month's unused hours, carry forward and then expire.</li>
<li><strong>Credit:</strong> unused hours are credited against the next invoice. Fairer to the client but closer to pay-as-you-go.</li>
</ol>
<p>For overage, agree whether extra hours are billed at the retainer rate or a higher ad-hoc rate, and whether they need approval before you start. Our freelance contract template guide covers how to word change and overage clauses, and how to set freelance rates helps you price the retainer itself. Many freelancers offer a small discount on the retainer rate in exchange for the guaranteed commitment.</p>

<h2>Retainer invoice vs deposit vs proforma invoice</h2>
<p>These three documents all relate to payment before work is complete, but they serve different purposes:</p>
<ul>
<li><strong>Retainer invoice:</strong> recurring, for ongoing time, access or a balance.</li>
<li><strong>Deposit invoice:</strong> a one-off advance towards a specific project; see our guide to the <a href="/blog/deposit-invoice">deposit invoice</a>.</li>
<li><strong>Proforma invoice:</strong> a preliminary, non-final document that shows what a future invoice will contain, often used to approve a purchase; see proforma vs commercial invoices.</li>
</ul>

<h2>Tax and accounting for retainers</h2>
<p>Tax timing on advance payments can surprise people. In many VAT and GST systems, tax becomes due when an advance payment is received or invoiced, even though the work comes later. US sales tax rules on services vary by state, and many professional services are not taxable at all. Your accountant can confirm what applies to you.</p>
<p>For bookkeeping, your accounting method matters. Under accrual accounting, money received for work not yet done is generally recorded as unearned (deferred) revenue and recognised as you deliver the work. Under cash accounting, it is generally income when received. Our explainer on cash vs accrual accounting covers the difference.</p>

<h2>Automating monthly retainer invoices</h2>
<p>Retainers work best when billing is predictable. Invoice on the same date each month, use the same line wording with an updated period, and add overage lines from the previous month. Our recurring invoices guide explains how to build that routine without missing a cycle.</p>
<p>A few habits keep retainer billing smooth month after month:</p>
<ul>
<li><strong>Bill before the period starts.</strong> A retainer invoice dated the last week of the previous month, due on the 1st, keeps the arrangement genuinely prepaid.</li>
<li><strong>Send a monthly usage summary.</strong> Even when there is no overage, a short note of hours used and work completed reminds the client what the retainer delivers and makes renewals easier.</li>
<li><strong>Review the retainer every quarter.</strong> If the client regularly runs into overage, propose a larger block; if they rarely use their hours, a smaller retainer may keep them happier than one they feel is wasted.</li>
<li><strong>Keep the agreement reference on every invoice.</strong> When a new person joins the client's finance team, the reference tells them why the same amount arrives each month.</li>
</ul>
<p>Finally, stop work promptly if a retainer invoice goes unpaid. Because the fee is meant to arrive in advance, delivering a full month of work against an unpaid retainer defeats the purpose of the arrangement.</p>

<h2>Create your retainer invoice now</h2>
<p>Open the <a href="/invoice-generator">invoice generator</a>, add the retainer line with its service period, include any overage from last month, and set a due date at the start of the period. The <a href="/invoice-templates/agency">Agency invoice template</a> is a good fit for monthly retainers, giving clients a clear, professional retainer invoice every time.</p>
`,
  },
  {
    slug: "client-not-paying-invoice",
    title: "Client Not Paying an Invoice? 9 Steps to Get Paid in 2026",
    description:
      "Client not paying an invoice? Follow 9 escalating steps, from a polite check-in to a formal demand letter and small claims, to recover what you are owed.",
    category: "freelancing",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["payment-reminder-emails", "late-payment-fees", "invoice-collections"],
    faqs: [
      {
        q: "What should I do if a client will not pay my invoice?",
        a: "Start by confirming the invoice was received and is correct, then send polite reminders, call the client, pause further work if your contract allows, and send a formal demand letter. If that fails, consider a collection agency or small claims court.",
      },
      {
        q: "How long should I wait before chasing an unpaid invoice?",
        a: "Send a friendly reminder a few days before the due date and another on the day after it passes. Most freelancers escalate to firmer reminders at around 7 and 14 days overdue.",
      },
      {
        q: "Can I charge interest on an unpaid invoice?",
        a: "You can usually charge late fees or interest if they were agreed in advance and comply with local law. In the UK and EU, business-to-business debts may also carry statutory late-payment interest and compensation.",
      },
      {
        q: "Can I take a client to small claims court for an unpaid invoice?",
        a: "In many places, yes. Small claims courts handle debts up to a limit that varies by state or country and are designed to be used without a lawyer, but check the local rules and filing fees first.",
      },
      {
        q: "Is it worth sending an unpaid invoice to collections?",
        a: "Collection agencies typically keep a percentage of what they recover, so it often makes sense only for older debts where direct chasing has failed. Weigh the fee against the amount owed and the client relationship.",
      },
      {
        q: "What happens if a client goes out of business before paying me?",
        a: "If the client enters insolvency, administration or bankruptcy, you usually become an unsecured creditor. You can submit a claim with the insolvency practitioner, administrator or bankruptcy trustee, attaching your invoices and contract, but unsecured creditors often recover only part of the debt, or nothing. Act quickly, because claim deadlines apply. Stop any further work immediately and take advice on the process in your country.",
      },
      {
        q: "Can I write off an unpaid invoice for tax purposes?",
        a: "Sometimes. It depends on your accounting method and country. In the US, cash-basis taxpayers generally cannot deduct unpaid fees, because the income was never reported. Accrual-basis businesses may be able to claim a bad debt deduction. In the UK, VAT-registered businesses may claim VAT bad debt relief once a debt is over six months overdue and written off in their accounts. Ask an accountant before writing anything off.",
      },
      {
        q: "How long do I have to take legal action over an unpaid invoice?",
        a: "There is a time limit, and it varies by country and state. In England and Wales, most contract debt claims must be brought within six years under the Limitation Act 1980. In the US, limits for contract claims are set by each state and differ for written and oral agreements. Do not wait until the deadline approaches, because evidence gets harder to gather and clients become harder to trace.",
      },
      {
        q: "Can I hold back the work until the client pays?",
        a: "Often, yes, if your contract supports it. Many freelance agreements say ownership of the final work or a license to use it transfers only on full payment, and that work pauses when invoices are overdue. Be careful not to damage or delete a client's own data or systems, or breach confidentiality, because that can create legal liability for you. Check your contract and take advice in serious cases.",
      },
      {
        q: "Should I name and shame a non-paying client online?",
        a: "It is risky and rarely recovers the money. Public posts can expose you to defamation claims if anything you say is inaccurate or exaggerated, and aggressive pressure on a debtor may breach harassment or debt collection rules in some places. Stick to private, factual communication and formal steps such as a demand letter or small claims. Leaving honest, measured reviews on official platforms is a separate matter, but get the facts right.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> If a client is not paying an invoice, first confirm they received it and that nothing on it is wrong, then follow a calm escalation: polite reminders, a phone call, a firm reminder citing your terms, a pause on further work, a payment plan if needed, a formal demand letter and, as a last resort, a collection agency or small claims court. Keep everything in writing so you have a clear record at each step.</p>

<p>This guide gives you a nine-step plan for a client not paying an invoice, with timings, sample wording and a comparison of your recovery options. If you need to reissue or correct an invoice along the way, use our <a href="/invoice-generator">free invoice generator</a> to create a clean PDF. <strong>This article is general information, not legal advice.</strong> Debt recovery rules differ by country and state, so speak to a lawyer or local advice service before taking legal action.</p>

<h2>First, find out why the invoice is unpaid</h2>
<p>Most late payments are not deliberate. Before you assume the worst, check the usual causes:</p>
<ul>
<li>The invoice went to the wrong person or landed in spam.</li>
<li>It is missing a purchase order number, a tax ID or the correct legal entity name.</li>
<li>The client is waiting on an internal approval or a payment run.</li>
<li>They are unhappy with part of the work and have not said so.</li>
<li>They genuinely have a cash-flow problem.</li>
</ul>
<p>Each cause has a different fix. A missing PO needs a corrected invoice; a quality concern needs a conversation; a cash-flow problem may need a payment plan. If the client disputes the work, see our guide to resolving an <a href="/blog/invoice-dispute">invoice dispute</a> before escalating.</p>

<h2>9 steps when a client is not paying an invoice</h2>
<p>Timings assume an invoice with a 14-day due period. Adjust to your own terms.</p>

<h3>Step 1: Send a pre-due reminder (3 days before)</h3>
<p>A short, friendly note that the invoice is due soon catches problems early. Include the invoice number, amount, due date and a payment link or bank details.</p>

<h3>Step 2: Send an overdue reminder (1 day after)</h3>
<p>Keep it neutral: "Just a reminder that invoice INV-2026-0118 for $2,400.00 was due yesterday. Could you let me know when payment is scheduled?" Attach the PDF again. Our <a href="/blog/payment-reminder-emails">payment reminder email templates</a> give you wording for each stage, and if you find this part uncomfortable, read how to ask for payment politely.</p>

<h3>Step 3: Pick up the phone (around day 5–7)</h3>
<p>A call often achieves in five minutes what three emails could not. Ask whether the invoice has been received and approved, and whether anything is holding it up. Follow up with an email summarising what was agreed.</p>

<h3>Step 4: Send a firm reminder citing your terms (day 14)</h3>
<p>Reference the payment clause in your agreement and any late fee that applies, and ask for a specific payment date. If you agreed late fees in advance, this is when they start to matter; see <a href="/blog/late-payment-fees">how to charge late payment fees</a>.</p>

<h3>Step 5: Pause further work</h3>
<p>If your contract allows it, tell the client that work on new tasks is paused until the overdue balance is settled. Continuing to deliver while unpaid increases what is at risk. A clear freelance contract makes this step much easier to justify.</p>

<h3>Step 6: Offer a payment plan</h3>
<p>If the client is struggling financially, a written plan (for example three monthly payments) may recover more than a confrontation. Confirm the instalment amounts and dates in writing and invoice or acknowledge each payment.</p>

<h3>Step 7: Send a statement and a final notice (day 30)</h3>
<p>Send a <a href="/blog/statement-of-account">statement of account</a> listing every open invoice and the total balance, along with a final notice stating that you will take further action if payment is not received by a specific date, often 7 days later.</p>

<h3>Step 8: Send a formal letter of demand</h3>
<p>A letter before action (or demand letter) sets out the debt, the invoices concerned, any interest claimed, a deadline and the action you intend to take. In some jurisdictions, such as England and Wales, courts expect a formal pre-action letter before a claim is issued. A lawyer can send this on letterhead, which some clients take more seriously.</p>

<h3>Step 9: Use a collection agency or small claims court</h3>
<p>If the demand is ignored, your main options are a collection agency or a court claim. Our guide to <a href="/blog/invoice-collections">sending an invoice to collections</a> explains how agencies work and what they charge.</p>

<h2>Comparing your recovery options</h2>
<table><thead><tr><th>Option</th><th>Typical cost</th><th>Speed</th><th>Effect on relationship</th><th>Best when</th></tr></thead><tbody>
<tr><td>Reminders and calls</td><td>Your time</td><td>Days to weeks</td><td>Minimal</td><td>Invoice is under 30 days overdue</td></tr>
<tr><td>Payment plan</td><td>Delayed cash</td><td>Weeks to months</td><td>Preserved</td><td>Client is willing but short of cash</td></tr>
<tr><td>Demand letter</td><td>Low (or a lawyer's fee)</td><td>1–3 weeks</td><td>Strained</td><td>Client has stopped responding</td></tr>
<tr><td>Collection agency</td><td>A percentage of the amount recovered</td><td>Weeks to months</td><td>Usually ended</td><td>Debt is old and direct chasing failed</td></tr>
<tr><td>Small claims court</td><td>Filing fees; possibly recoverable</td><td>Months</td><td>Ended</td><td>Clear evidence and an amount within the court limit</td></tr>
</tbody></table>

<h2>Late payment rights in the UK, EU and US</h2>
<p>Your rights depend on where you and your client are based. A few common examples, which you should always verify locally:</p>
<ul>
<li><strong>United Kingdom:</strong> for business-to-business debts, the Late Payment of Commercial Debts (Interest) Act 1998 generally lets you claim statutory interest at 8% above the Bank of England base rate, plus fixed compensation of £40, £70 or £100 depending on the size of the debt, unless your contract sets a different substantial remedy. The small claims track in England and Wales usually covers claims up to £10,000.</li>
<li><strong>European Union:</strong> the Late Payment Directive sets a statutory interest rate for commercial debts of at least 8 percentage points above the European Central Bank reference rate, plus a minimum of €40 compensation, implemented through each member state's law.</li>
<li><strong>United States:</strong> there is no single federal late-payment rule for private businesses. Interest and late fees mainly depend on your contract and state law, including usury limits, and small claims limits vary widely from state to state.</li>
</ul>

<h2>Evidence to gather before escalating</h2>
<p>Whatever route you take, a tidy file makes recovery faster:</p>
<ul>
<li>The signed contract, proposal or email showing the agreed price and terms.</li>
<li>Every invoice, with dates and numbers.</li>
<li>Proof of delivery: files sent, approval emails, launch dates.</li>
<li>Your reminder emails and notes of phone calls.</li>
<li>Any messages where the client acknowledged the debt or promised payment.</li>
</ul>

<h2>How to stop it happening again</h2>
<p>Unpaid invoices are much rarer when the system is designed to prevent them. Take a deposit before you start, bill large projects in stages, invoice the day work is approved, and include a payment link on every invoice. Our guides on <a href="/blog/how-to-get-paid-faster">how to get paid faster</a> and <a href="/blog/freelancer-invoice-guide">the freelancer's invoice guide</a> cover these habits in detail, and if an invoice is already past due, our guide to handling an <a href="/blog/overdue-invoice">overdue invoice</a> covers the day-to-day follow-up.</p>

<h2>Should you keep working with a client who pays late?</h2>
<p>Once the invoice is finally paid, decide whether the relationship is worth continuing. A client who paid late once because of a missed PO is very different from one who needed a demand letter. For clients you want to keep, change the terms for future work rather than hoping things improve:</p>
<ul>
<li>Ask for a larger deposit, or full payment upfront for small jobs.</li>
<li>Shorten the payment window, for example from Net 30 to Net 14.</li>
<li>Bill in smaller milestones so less money is ever at risk.</li>
<li>Require card payment or direct debit for recurring work.</li>
<li>Agree a firm rule that work pauses when any invoice is more than a set number of days overdue.</li>
</ul>
<p>If a client has repeatedly ignored invoices, made you chase for weeks, or disputed work only after it was delivered, it is often cheaper to end the relationship politely. The time you spend chasing one bad payer is time you could have spent serving a client who pays on schedule.</p>

<p>If polite chasing and a final demand fail, our guide to small claims court for an unpaid invoice explains the next step in the US and UK.</p>

<h2>Resend a clear invoice today</h2>
<p>A client not paying an invoice is often a client who has lost it or cannot process it. Recreate it in the <a href="/invoice-generator">invoice generator</a> with the PO number, correct billing entity, due date and payment details, and resend it as a fresh PDF. The <a href="/invoice-templates/corporate">Corporate invoice template</a> is easy for finance teams to read and approve.</p>
`,
  },
  {
    slug: "milestone-payments",
    title: "Milestone Payments: How Milestone Billing Works (With Examples)",
    description:
      "Learn how milestone payments work, how to split a project into billing stages, what each milestone invoice needs, and see worked milestone billing examples.",
    category: "freelancing",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["deposit-invoice"],
    faqs: [
      {
        q: "What are milestone payments?",
        a: "Milestone payments split the total price of a project into several payments that fall due when defined stages of work are completed and approved, rather than one payment at the end.",
      },
      {
        q: "How do you structure milestone payments?",
        a: "Divide the project into stages with clear deliverables, assign a percentage or fixed amount to each, and agree in writing what counts as completion. Many freelancers start with a deposit and end with a final payment on delivery.",
      },
      {
        q: "What is a typical milestone payment schedule?",
        a: "Common schedules include 50/50, 40/30/30 or 30/30/30/10 splits. The best split front-loads enough payment to cover your early work and keeps a final payment large enough to motivate sign-off.",
      },
      {
        q: "What happens if a client does not approve a milestone?",
        a: "Your agreement should say how long the client has to review a milestone and what happens if they stay silent, for example deemed approval after 5 business days. This prevents projects stalling at one stage.",
      },
      {
        q: "Is milestone billing the same as progress billing?",
        a: "They are similar. Milestone billing ties payments to defined deliverables, while progress billing, common in construction, usually bills a percentage of work completed in each period.",
      },
      {
        q: "Should the first milestone payment be due before work starts?",
        a: "In most cases, yes. Making the first milestone a deposit paid before you begin, often 25% to 50%, confirms the client is committed and covers your early work. Present it as standard practice rather than a sign of distrust. If a large client cannot pay in advance, make the first milestone small and early, such as on delivery of an initial plan within the first week.",
      },
      {
        q: "Can I change milestone amounts in the middle of a project?",
        a: "Only if both sides agree in writing. If the scope grows, add a change request with its own price rather than quietly increasing a later milestone. If the client wants to re-split the payments, record the new schedule in an email or contract amendment and update the running total in the notes of each later invoice. That keeps the paper trail clear if there is a dispute.",
      },
      {
        q: "How do milestone payments work on freelance platforms such as Upwork?",
        a: "On fixed-price contracts, Upwork lets clients split the project into milestones and fund each one into escrow before you start that stage. When you submit the work, the client approves it and the funds are released to you, subject to the platform's review rules and fees. Platform procedures and charges change, so check the platform's current help pages. Off-platform work needs your own written milestone schedule.",
      },
      {
        q: "How is tax handled on milestone payments?",
        a: "Each milestone invoice is normally treated as its own taxable event. If you are registered for VAT, GST or sales tax, you generally charge tax on each milestone invoice at the rate that applies at that time, and tax may become due when you invoice or receive payment, depending on local rules. For income tax, timing depends on your accounting method. Ask your accountant how this applies to you.",
      },
      {
        q: "What is retainage in milestone billing?",
        a: "Retainage, also called retention, is a percentage of each payment that the client holds back until the whole project is finished and accepted, often around 5% to 10%. It is most common in construction and large contracts. If a client asks for it, agree the percentage and the release date in writing, and show the retained amount as a separate deduction on each invoice so the balance is clear.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Milestone payments divide a project's total fee into several payments, each due when a defined stage of work is completed and approved. Instead of waiting until the end to be paid, you invoice at each milestone, for example 30% upfront, 40% on design approval and 30% on final delivery. Milestone billing protects your cash flow and gives the client clear checkpoints.</p>

<p>This guide explains how milestone billing works, how to choose milestones and percentages, what each milestone invoice should show, and two worked examples. You can produce every milestone invoice in our <a href="/invoice-generator">free invoice generator</a> and download each one as a PDF.</p>

<h2>What are milestone payments?</h2>
<p>A milestone is a point in a project where a meaningful piece of work is finished: a wireframe set, a first draft, a working prototype, a site launch. With milestone payments, each of these points triggers an invoice for an agreed share of the total fee.</p>
<p>The approach is common in freelance design, development, writing, consulting, video production and other project work that runs for several weeks or months. It sits between two extremes: full payment upfront, which many clients resist, and full payment on completion, which leaves you financing the entire project yourself.</p>
<p>Milestones can be expressed as percentages of a fixed fee, as fixed amounts, or, on time-and-materials work, as a cap on the hours billed for each stage. Whichever you use, each milestone needs three things: a deliverable both sides can recognise, an approval step, and an amount. When those are written down, milestone billing becomes routine rather than a negotiation each time.</p>

<h2>Why milestone billing works for both sides</h2>
<table><thead><tr><th>For the freelancer</th><th>For the client</th></tr></thead><tbody>
<tr><td>Steady cash flow during long projects</td><td>Pays only for progress they can see</td></tr>
<tr><td>Less money at risk if the client stops paying</td><td>Can stop or change direction at a defined checkpoint</td></tr>
<tr><td>Formal approval at each stage reduces late changes</td><td>Easier to budget and approve in stages</td></tr>
<tr><td>Early warning if the client is slow to pay</td><td>Clear evidence of what each payment bought</td></tr>
</tbody></table>
<p>The key benefit for you is limiting exposure. If a client disappears after milestone two, you have been paid for the first two stages instead of nothing.</p>

<h2>How to set up milestone payments in 5 steps</h2>
<ol>
<li><strong>Break the project into stages.</strong> Choose three to five natural checkpoints where a deliverable can be reviewed. Too many milestones means too much admin; too few defeats the purpose.</li>
<li><strong>Define "complete" for each milestone.</strong> Write the deliverable and the approval method, for example "Homepage and two inner page designs delivered as Figma files; approved by email."</li>
<li><strong>Assign amounts.</strong> Use percentages or fixed amounts that roughly match the effort in each stage, with a deposit at the start if possible.</li>
<li><strong>Agree review periods.</strong> Give the client a set number of days to approve or request changes, and say what happens if they do not respond.</li>
<li><strong>Put it in writing.</strong> Add the milestone schedule to your agreement. Our freelance contract template guide covers the payment-schedule clause.</li>
</ol>
<p>If you are still working out the total fee, see how to set freelance rates first, then split the result into milestones.</p>

<h2>Common milestone payment schedules</h2>
<table><thead><tr><th>Schedule</th><th>Split</th><th>Best for</th></tr></thead><tbody>
<tr><td>50/50</td><td>50% upfront, 50% on delivery</td><td>Short projects of 2 to 4 weeks</td></tr>
<tr><td>40/30/30</td><td>Deposit, midpoint approval, final delivery</td><td>Most freelance projects of 1 to 3 months</td></tr>
<tr><td>30/30/30/10</td><td>Deposit, two stage approvals, final 10% after launch or handover</td><td>Larger builds with a launch or testing phase</td></tr>
<tr><td>Monthly milestones</td><td>A fixed share each month tied to monthly deliverables</td><td>Long engagements of 3 months or more</td></tr>
</tbody></table>
<p>The opening payment is often invoiced as a deposit; our guide to the <a href="/blog/deposit-invoice">deposit invoice</a> explains how to word it. For ongoing work without a defined end, a <a href="/blog/retainer-invoice">retainer invoice</a> may suit better than milestones.</p>

<h2>Milestone billing example: website project</h2>
<p>A freelance web designer agrees a fixed fee of $8,000 for a small business website, billed 30/40/30.</p>
<table><thead><tr><th>Milestone</th><th>Deliverable</th><th>Share</th><th>Invoice amount</th></tr></thead><tbody>
<tr><td>1. Project start</td><td>Signed agreement and kickoff call</td><td>30%</td><td>$2,400.00</td></tr>
<tr><td>2. Design approval</td><td>Homepage and 4 inner page designs approved</td><td>40%</td><td>$3,200.00</td></tr>
<tr><td>3. Launch</td><td>Site built, tested and live</td><td>30%</td><td>$2,400.00</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>100%</strong></td><td><strong>$8,000.00</strong></td></tr>
</tbody></table>
<p>The second invoice might look like this:</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Milestone 2 of 3: design approval (40% of $8,000 fixed fee), approved 9 October 2026</td><td>1</td><td>$3,200.00</td><td>$3,200.00</td></tr>
<tr><td><strong>Total due by 23 October 2026</strong></td><td></td><td></td><td><strong>$3,200.00</strong></td></tr>
</tbody></table>
<p>A notes line adds: "Project total $8,000.00. Paid to date $2,400.00. This invoice $3,200.00. Remaining after this invoice $2,400.00." That running summary stops anyone wondering how much is left.</p>

<h2>Milestone billing example: content project with a change request</h2>
<p>A writer agrees $4,500 for a 12-article content series, billed in three equal milestones of $1,500 (four articles each). During milestone two, the client approves one extra article at the per-article rate of $375. The milestone 2 invoice shows two lines: "Milestone 2 of 3: articles 5–8 delivered and approved" at $1,500.00, and "Change request: additional article (approved 2 October)" at $375.00, for a total of $1,875.00. Keeping the change on its own line protects the original schedule and makes the extra charge easy to approve. The milestone 3 invoice then returns to the agreed $1,500.00, and the project total becomes $4,875.00 ($4,500.00 plus the $375.00 change). Recording the new total in the notes of each later invoice keeps both sides working from the same figure and avoids confusion when the final payment falls due.</p>

<h2>What to put on each milestone invoice</h2>
<ul>
<li>The milestone number and name, for example "Milestone 2 of 3: design approval".</li>
<li>The percentage or fixed share and the total project fee.</li>
<li>The approval date or reference to the client's sign-off.</li>
<li>A running total: paid to date, this invoice, remaining balance.</li>
<li>Any change requests as separate lines.</li>
<li>The project or agreement reference and a calendar due date.</li>
</ul>
<p>Give each milestone invoice its own number in your normal sequence; see our <a href="/blog/invoice-numbering-system">invoice numbering system</a> guide. Shorter due periods such as Net 7 or Net 14 work well for milestones, and <a href="/blog/invoice-payment-terms">invoice payment terms explained</a> compares the options. More sample layouts are in our invoice examples.</p>

<h2>Milestone payments vs progress billing and estimates</h2>
<p>Milestone billing is closely related to progress billing, which construction contractors use to bill a percentage of work completed each period, often with retainage held back. If you work in trades, our construction invoice guide covers progress billing in detail. Also keep in mind that the milestone schedule usually starts life in a quote or estimate; our explainer on invoices vs estimates shows where one ends and the other begins.</p>

<h2>Tips to keep milestone billing on track</h2>
<ul>
<li>Do not start the next milestone until the previous invoice is paid, unless you have agreed otherwise.</li>
<li>Invoice the day a milestone is approved, not at month-end.</li>
<li>Keep the final payment meaningful, but not so large that a late payer leaves you badly exposed.</li>
<li>Confirm approvals in writing, even if the client approved on a call.</li>
<li>Agree what happens if the client pauses the project mid-milestone, such as billing the completed share of that stage.</li>
<li>Keep milestone dates realistic. If a client's feedback is late, say in writing that later milestone dates move by the same amount.</li>
</ul>
<p>Watch for the warning signs too. A client who is slow to approve milestone one and slow to pay its invoice is likely to be slow at every stage that follows. Raise it early, politely and in writing, while the amount at risk is still small. If a milestone invoice does go overdue, pausing work on the next stage is usually the most effective (and the fairest) lever you have, provided your agreement allows it.</p>

<h2>Send your first milestone invoice</h2>
<p>Set out your milestone schedule, then open the <a href="/invoice-generator">invoice generator</a> to create the invoice for the first stage, with the milestone name, share of the fee and running total in the notes. The <a href="/invoice-templates/startup">Startup invoice template</a> presents milestone payments clearly for tech and product clients.</p>
`,
  },
];
