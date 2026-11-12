import type { PostDraft } from "../blog";

export const PAYMENT_TERMS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "net-15-payment-terms",
    title: "Net 15 Payment Terms: Meaning and When to Use",
    description:
      "Net 15 payment terms mean the full invoice is due 15 days after the invoice date. See how to count the days, sample wording, an example and when Net 15 fits.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["net-7-payment-terms", "net-30-payment-terms", "invoice-payment-terms"],
    faqs: [
      {
        q: "What does Net 15 mean on an invoice?",
        a: "Net 15 means the customer must pay the full invoice amount within 15 calendar days of the invoice date. \"Net\" refers to the total amount owed after any agreed discounts or credits, and \"15\" is the number of days allowed. If an invoice dated 3 March says Net 15, payment is due on 18 March. Print the actual due date next to the term so nobody has to count.",
      },
      {
        q: "Does Net 15 include weekends and holidays?",
        a: "Yes. Unless your contract says otherwise, Net 15 counts calendar days, not business days, so weekends and public holidays are included. If the 15th day lands on a weekend, many businesses still treat that date as the deadline, while some clients pay on the next business day. To avoid arguments, write the exact due date on the invoice and, if you want business days, say \"15 business days\" in full.",
      },
      {
        q: "Is Net 15 better than Net 30?",
        a: "For the seller, Net 15 is better for cash flow because you are paid roughly two weeks sooner on every invoice. For the buyer, Net 30 is easier because it fits a monthly accounts payable cycle. Net 15 works well for small clients, freelancers and repeat work with quick approvals. Large companies with fixed payment runs often push back on it, so agree terms before work starts rather than on the invoice alone.",
      },
      {
        q: "When does the Net 15 clock start?",
        a: "Normally on the invoice date. Some contracts start the clock on the date the invoice is received or the date goods are delivered, which can add several days. If your client uses a received-date rule, send invoices by email the same day you date them and keep the sent email as proof. State in your contract which date applies so the due date is not open to interpretation.",
      },
      {
        q: "Can I charge a late fee on a Net 15 invoice?",
        a: "You can if the late fee was agreed in advance, usually in your contract, quote or terms and conditions, and it complies with local law. A common approach is a monthly percentage, such as 1.5% per month on the overdue balance. In the UK, businesses can claim statutory interest on late commercial payments even without a written clause. Show the late fee wording on the invoice itself as a reminder.",
      },
      {
        q: "How do I write Net 15 terms on an invoice?",
        a: "Put it in the payment terms field near the total, for example: \"Payment terms: Net 15. Due date: 18 March 2026. Please pay by bank transfer to the account below and quote invoice INV-1042.\" Including the due date, the invoice number as a payment reference and the accepted payment methods removes the three most common reasons clients give for paying late.",
      },
    ],
    content: `
<p>Net 15 payment terms mean the buyer has 15 calendar days from the invoice date to pay the full amount shown on the invoice. An invoice dated 1 June with Net 15 terms is due on 16 June. It is a shorter, cash-friendlier alternative to the familiar Net 30 and is popular with freelancers, agencies and small suppliers who cannot wait a month for every payment.</p>

<p>This guide explains what Net 15 means in practice, how to calculate the due date, the exact wording to put on an invoice, how it compares with other common terms and when it is (and is not) a sensible choice.</p>

<h2>What Net 15 payment terms mean</h2>
<p>The word "net" in payment terms refers to the net amount due: the invoice total after any agreed discounts, credits or deposits already paid. The number after it is the number of days the buyer has to pay. So Net 15 literally reads as "the net amount is payable within 15 days".</p>
<p>Three points cause most confusion:</p>
<ul>
<li><strong>Calendar days, not business days.</strong> Weekends and public holidays count unless your agreement says otherwise.</li>
<li><strong>The start date.</strong> The clock normally starts on the invoice date. Some buyers start it on the date the invoice is received or the date goods arrive. Your contract should settle this.</li>
<li><strong>Full payment.</strong> Net 15 means the whole balance, not a first instalment. If you want staged payments, use a payment schedule instead.</li>
</ul>

<h2>How to calculate a Net 15 due date</h2>
<p>Take the invoice date and add 15 days. Do not count the invoice date itself as day one.</p>
<table><thead><tr><th>Invoice date</th><th>Add</th><th>Due date</th><th>Note</th></tr></thead><tbody>
<tr><td>3 March 2026</td><td>15 days</td><td>18 March 2026</td><td>Straightforward</td></tr>
<tr><td>20 April 2026</td><td>15 days</td><td>5 May 2026</td><td>Rolls into next month</td></tr>
<tr><td>17 December 2026</td><td>15 days</td><td>1 January 2027</td><td>Falls on a public holiday in many countries</td></tr>
<tr><td>14 February 2026</td><td>15 days</td><td>1 March 2026</td><td>February has 28 days in 2026</td></tr>
</tbody></table>
<p>The simplest fix for every edge case is to print the calculated due date beside the term. Our guide to <a href="/blog/invoice-due-date">setting an invoice due date</a> covers how to handle weekends and holidays in more detail.</p>

<h2>Net 15 compared with other payment terms</h2>
<p>Net 15 sits in the middle of the range. Here is how it compares with the alternatives you are most likely to consider:</p>
<table><thead><tr><th>Term</th><th>Due</th><th>Typical users</th><th>Cash flow for seller</th></tr></thead><tbody>
<tr><td>Due on receipt</td><td>Immediately</td><td>One-off jobs, consumers</td><td>Fastest</td></tr>
<tr><td>Net 7</td><td>7 days</td><td>Weekly billing, small jobs</td><td>Very fast</td></tr>
<tr><td>Net 14 / 14 days</td><td>14 days</td><td>UK and Australian small businesses</td><td>Fast</td></tr>
<tr><td>Net 15</td><td>15 days</td><td>Freelancers, agencies, small suppliers</td><td>Fast</td></tr>
<tr><td>Net 30</td><td>30 days</td><td>Most B2B trade</td><td>Moderate</td></tr>
<tr><td>Net 60 / Net 90</td><td>60 or 90 days</td><td>Large retailers, corporates</td><td>Slow</td></tr>
</tbody></table>
<p>If you are deciding between shorter options, see our explainer on <a href="/blog/net-7-payment-terms">Net 7 payment terms</a> and the UK-style <a href="/blog/14-days-payment-terms">14 days payment terms</a>. For the most common B2B default, read the full guide to <a href="/blog/net-30-payment-terms">Net 30 payment terms</a>.</p>

<h2>Worked example: what Net 15 does to your cash flow</h2>
<p>Suppose a design studio invoices $12,000 a month, spread evenly across the month. With Net 30 terms and clients paying on the due date, roughly one full month of billing ($12,000) is always sitting in receivables. With Net 15, roughly half a month ($6,000) is outstanding at any time.</p>
<p>The math: average receivables is approximately monthly billing multiplied by (days of credit / 30).</p>
<ul>
<li>Net 30: $12,000 x (30 / 30) = $12,000 outstanding</li>
<li>Net 15: $12,000 x (15 / 30) = $6,000 outstanding</li>
</ul>
<p>Switching from Net 30 to Net 15 frees up about $6,000 of cash permanently, without winning a single extra client. That is the main reason small businesses choose shorter terms. Real-world numbers are messier because some clients pay late, but the direction holds.</p>

<h2>Sample Net 15 invoice</h2>
<p>Here is how Net 15 terms look on a finished invoice. The terms, due date and payment reference appear together so the client's accounts team sees them at a glance.</p>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Invoice number</td><td>INV-2026-0142</td></tr>
<tr><td>Invoice date</td><td>9 November 2026</td></tr>
<tr><td>Payment terms</td><td>Net 15</td></tr>
<tr><td>Due date</td><td>24 November 2026</td></tr>
<tr><td>Line item</td><td>Website copy, 6 pages @ $350 = $2,100</td></tr>
<tr><td>Line item</td><td>SEO meta descriptions, 6 pages @ $40 = $240</td></tr>
<tr><td>Subtotal</td><td>$2,340</td></tr>
<tr><td>Total due</td><td>$2,340</td></tr>
<tr><td>Payment instructions</td><td>Bank transfer or card via payment link; reference INV-2026-0142</td></tr>
<tr><td>Late payment</td><td>1.5% per month on balances unpaid after the due date</td></tr>
</tbody></table>

<h2>Net 15 wording you can copy</h2>
<p>Pick the version that matches how formal your client relationship is.</p>
<h3>Short (invoice terms field)</h3>
<p><strong>Payment terms: Net 15. Due date: 24 November 2026.</strong></p>
<h3>Standard (invoice footer)</h3>
<p><strong>Payment is due within 15 days of the invoice date. Please quote the invoice number as your payment reference. Balances unpaid after the due date may incur a late fee of 1.5% per month.</strong></p>
<h3>Contract clause</h3>
<p><strong>The Client shall pay each invoice in full within fifteen (15) calendar days of the invoice date. Invoices will be issued by email to the billing contact named in this agreement. Amounts not paid by the due date will accrue interest at 1.5% per month or the maximum rate allowed by law, whichever is lower.</strong></p>
<p>Keep the wording consistent across your quote, contract and invoice. If the contract says Net 30 and the invoice says Net 15, most clients will follow the contract. Our article on <a href="/blog/invoice-payment-terms">invoice payment terms</a> explains how to make them line up.</p>

<h2>When Net 15 is a good choice</h2>
<ul>
<li><strong>You are a freelancer or small team.</strong> Two weeks of waiting is manageable; a month or more often is not.</li>
<li><strong>Your clients are small businesses.</strong> Owner-managed companies can usually approve and pay within a fortnight.</li>
<li><strong>Work is billed frequently.</strong> If you invoice every two weeks, Net 15 means each invoice is paid before the next one goes out.</li>
<li><strong>Your costs are front-loaded.</strong> If you buy materials or pay subcontractors before billing, shorter terms protect your working capital.</li>
</ul>

<h2>When Net 15 may not work</h2>
<ul>
<li><strong>Large corporate clients.</strong> Many run payment batches once or twice a month and require supplier onboarding before the first payment. Ask about their payment cycle before agreeing terms.</li>
<li><strong>Public sector buyers.</strong> They usually have fixed statutory or policy payment periods and may not accept shorter supplier terms.</li>
<li><strong>Very large invoices.</strong> A five-figure invoice may need multiple approvals. Consider a deposit plus Net 15 on the balance.</li>
</ul>
<p>If a client insists on longer terms, you can offer an incentive instead of simply accepting the delay. An <a href="/blog/2-10-net-30">early payment discount such as 2/10 Net 30</a> rewards fast payers while keeping a standard 30-day deadline.</p>

<h2>Late payment rules that sit behind your terms</h2>
<p>Your Net 15 terms are a contractual promise, and the law in some countries adds protection if they are broken. In the UK, for example, a payment between businesses is treated as late 30 days after the customer receives the invoice if no other date was agreed, and businesses can claim statutory interest and fixed recovery costs on late commercial payments, as described on the <a href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery" target="_blank" rel="noopener noreferrer">GOV.UK late commercial payments guidance</a>. Other countries have their own rules. This is general information, not legal advice, so check the rules where you and your client are based.</p>
<p>Whatever the law says, a clear contractual <a href="/blog/late-payment-fees">late payment fee</a> gives you something concrete to point to when an invoice slips past its due date.</p>

<h2>How to get paid on time with Net 15</h2>
<ol>
<li><strong>Agree terms before work starts.</strong> Put Net 15 in your quote or contract, not just on the invoice.</li>
<li><strong>Invoice immediately.</strong> Every day you delay sending the invoice is a day added to your wait.</li>
<li><strong>Print the due date.</strong> "Due 24 November" is harder to overlook than "Net 15".</li>
<li><strong>Make paying easy.</strong> Include bank details and a card payment link on the invoice.</li>
<li><strong>Send a reminder before the due date.</strong> A short note three days before works well; our <a href="/blog/friendly-payment-reminder">friendly payment reminder examples</a> give you wording that keeps the relationship warm.</li>
<li><strong>Follow up the day after.</strong> If payment has not arrived, send a polite overdue notice the next working day.</li>
</ol>
<p>These habits matter more than the term itself. A client on Net 15 who never receives a reminder can easily pay later than a client on Net 30 who does.</p>

<h2>Common Net 15 mistakes</h2>
<ul>
<li><strong>Writing only "Net 15".</strong> Some clients do not know the abbreviation. Add the due date.</li>
<li><strong>Back-dating invoices.</strong> If you send an invoice a week after its date, the client effectively has eight days. That can damage trust.</li>
<li><strong>Mismatched documents.</strong> Different terms on the quote, contract and invoice invite disputes.</li>
<li><strong>Unannounced late fees.</strong> Adding a fee that was never agreed rarely holds up and usually harms the relationship.</li>
<li><strong>No payment reference.</strong> Without the invoice number on the payment, matching it to your records takes longer.</li>
</ul>

<p>Ready to bill with Net 15 terms? Use our <a href="/invoice-generator">free invoice generator</a> to add your payment terms and due date, then download the invoice as a PDF. There is no sign-up and nothing to install.</p>
`,
  },
  {
    slug: "net-7-payment-terms",
    title: "Net 7 Payment Terms: Meaning and Examples",
    description:
      "Net 7 payment terms mean an invoice is due 7 days after its date. Learn when Net 7 makes sense, how to word it, worked due-date examples and how to get paid.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["net-15-payment-terms", "due-upon-receipt", "invoice-payment-terms"],
    faqs: [
      {
        q: "What does Net 7 mean?",
        a: "Net 7 means the full invoice amount is due within seven calendar days of the invoice date. An invoice dated Monday 2 November with Net 7 terms is due on Monday 9 November. The term is common for small jobs, weekly billing and new clients where the seller does not want to extend much credit. Always print the actual due date next to \"Net 7\" so the client does not have to calculate it.",
      },
      {
        q: "Is Net 7 the same as 7 days payment terms?",
        a: "In practice, yes. \"Net 7\", \"7 days\" and \"payment due within 7 days\" all mean the full balance is payable within seven days. \"Net\" emphasises that the amount due is the net total after any discounts or deposits. Pick one phrasing and use it consistently on your quote, contract and invoice to avoid confusion.",
      },
      {
        q: "Is Net 7 too short for business clients?",
        a: "It can be for large companies. Many corporates pay suppliers in fixed weekly or monthly runs and need a purchase order and approval before paying, so seven days is often unrealistic for them. Net 7 works best with sole traders, small businesses, consumers and clients you bill every week. For larger clients, consider a deposit upfront with Net 15 or Net 30 on the balance.",
      },
      {
        q: "Should Net 7 count business days or calendar days?",
        a: "By default, Net 7 counts calendar days, so weekends are included. If you want to allow seven working days instead, write \"payment due within 7 business days\" in full. Calendar days are simpler and the norm, and printing the specific due date on the invoice removes any ambiguity regardless of which you use.",
      },
      {
        q: "How do I ask a client to accept Net 7 terms?",
        a: "Raise it before work starts, in your quote or contract, and explain the reason briefly, for example that you bill weekly and need each week paid before the next begins. Make payment easy with a card link or instant bank transfer details. Offering Net 7 together with fast, simple payment options makes the shorter window feel reasonable rather than demanding.",
      },
    ],
    content: `
<p>A dog walker who bills every Friday, a contractor finishing a two-day repair, a freelancer working with a brand-new client: all three have good reasons to want their money within a week. Net 7 payment terms do exactly that. They mean the customer must pay the full invoice amount within seven calendar days of the invoice date, so an invoice dated 4 May is due on 11 May.</p>

<p>Below you will find what Net 7 means, how it compares with due on receipt and Net 15, example wording, a sample invoice and practical tips for making a short payment window actually work.</p>

<h2>Net 7 payment terms explained</h2>
<p>Payment terms written as "Net" plus a number tell the buyer two things: the amount to pay is the net total (after any discounts, credits or deposits), and the number is the days allowed. Net 7 is one of the shortest standard credit terms. It still gives the buyer a little time, which separates it from due on receipt, where payment is expected straight away.</p>
<p>Key points:</p>
<ul>
<li>Seven calendar days, including weekends, unless the contract says "business days".</li>
<li>The clock starts on the invoice date unless your agreement says it starts on receipt.</li>
<li>The full balance is due, not a part payment.</li>
</ul>

<h2>Net 7 due date examples</h2>
<table><thead><tr><th>Invoice date</th><th>Due date (Net 7)</th><th>Day of week</th></tr></thead><tbody>
<tr><td>Monday 2 November 2026</td><td>Monday 9 November 2026</td><td>Same weekday</td></tr>
<tr><td>Friday 6 November 2026</td><td>Friday 13 November 2026</td><td>Same weekday</td></tr>
<tr><td>Thursday 26 November 2026</td><td>Thursday 3 December 2026</td><td>Rolls into next month</td></tr>
<tr><td>Thursday 24 December 2026</td><td>Thursday 31 December 2026</td><td>Holiday period; expect delays</td></tr>
</tbody></table>
<p>A handy shortcut: Net 7 always lands on the same weekday as the invoice date. If you invoice every Friday, payment is due the following Friday.</p>

<h2>Net 7 vs due on receipt vs Net 15</h2>
<table><thead><tr><th></th><th>Due on receipt</th><th>Net 7</th><th>Net 15</th></tr></thead><tbody>
<tr><td>When payment is due</td><td>Immediately</td><td>7 days after invoice date</td><td>15 days after invoice date</td></tr>
<tr><td>Credit extended</td><td>None</td><td>One week</td><td>About two weeks</td></tr>
<tr><td>Best for</td><td>Consumers, one-off jobs</td><td>Weekly billing, small jobs, new clients</td><td>Freelancers, small B2B clients</td></tr>
<tr><td>Client reaction</td><td>Often paid late anyway</td><td>Usually accepted by small clients</td><td>Widely accepted</td></tr>
</tbody></table>
<p>Due on receipt sounds fastest, but in practice clients often treat "immediately" as "whenever", because there is no specific date to aim for. Net 7 gives a concrete deadline that is still short. Read more about <a href="/blog/due-upon-receipt">due upon receipt terms</a> and compare with <a href="/blog/net-15-payment-terms">Net 15 payment terms</a> if you want a little more flexibility.</p>

<h2>When to use Net 7</h2>
<h3>Weekly billing</h3>
<p>If you invoice each week for ongoing work (cleaning, childcare, bookkeeping hours, freelance retainers), Net 7 means each invoice is due before the next one is issued, so a client can never fall more than one week behind. A <a href="/blog/weekly-invoice-template">weekly invoice template</a> pairs naturally with these terms.</p>
<h3>Small one-off jobs</h3>
<p>For a $180 repair or a single photo session, there is little reason to wait a month. Short terms reduce the admin of chasing small balances.</p>
<h3>New or unproven clients</h3>
<p>Until a client has paid you a few times, limiting credit to a week limits your exposure. You can move trusted clients to longer terms later.</p>
<h3>Thin margins or upfront costs</h3>
<p>If you pay for materials, fuel or subcontractors before you bill, a long wait for payment can squeeze your working capital. Net 7 recovers that cash quickly.</p>

<h2>When Net 7 is the wrong choice</h2>
<ul>
<li><strong>Corporate or public sector clients</strong> with set payment runs and approval chains. Asking for seven days may simply be ignored.</li>
<li><strong>Large invoices</strong> that need sign-off from several people.</li>
<li><strong>Clients who require a purchase order</strong> number before an invoice can be processed. Get the PO first, or Net 7 will pass while the invoice waits in a queue.</li>
</ul>

<h2>Worked example: weekly billing on Net 7</h2>
<p>A virtual assistant works 12 hours a week for one client at $35 an hour and invoices every Friday.</p>
<ul>
<li>Weekly invoice: 12 x $35 = $420</li>
<li>Invoice dated Friday 6 November, due Friday 13 November</li>
<li>Maximum ever owed (one unpaid invoice plus the current week's unbilled work): $420 + $420 = $840</li>
</ul>
<p>Compare that with monthly billing on Net 30. The client would receive an invoice for around $1,820 (52 weeks x $420 / 12 months) and have 30 days to pay it, so at the worst point the assistant could be owed close to two months of work, around $3,600. Net 7 with weekly billing cuts the maximum exposure by more than three quarters.</p>

<h2>Sample Net 7 invoice</h2>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Invoice number</td><td>VA-0388</td></tr>
<tr><td>Invoice date</td><td>Friday 6 November 2026</td></tr>
<tr><td>Payment terms</td><td>Net 7</td></tr>
<tr><td>Due date</td><td>Friday 13 November 2026</td></tr>
<tr><td>Description</td><td>Administrative support, week ending 6 Nov: 12 hours @ $35</td></tr>
<tr><td>Amount</td><td>$420.00</td></tr>
<tr><td>Total due</td><td>$420.00</td></tr>
<tr><td>How to pay</td><td>Card payment link or bank transfer, reference VA-0388</td></tr>
</tbody></table>

<h2>Net 7 wording for invoices and contracts</h2>
<h3>Invoice terms field</h3>
<p><strong>Terms: Net 7. Payment due by 13 November 2026.</strong></p>
<h3>Invoice footer</h3>
<p><strong>Payment is due within 7 days of the invoice date. Please use the invoice number as your payment reference. Thank you for your business.</strong></p>
<h3>Quote or contract clause</h3>
<p><strong>Services are invoiced weekly in arrears. Each invoice is payable in full within seven (7) calendar days of the invoice date. Work may be paused if any invoice remains unpaid fourteen (14) days after its date.</strong></p>
<p>The last sentence in the contract clause is a useful safeguard for ongoing work: it sets a clear consequence without needing to threaten legal action. For more clauses like this, see our guide to <a href="/blog/invoice-terms-and-conditions">invoice terms and conditions</a>.</p>

<h2>Making Net 7 work in practice</h2>
<ol>
<li><strong>Agree it upfront.</strong> Terms printed only on the invoice are weaker than terms the client accepted in a quote or contract.</li>
<li><strong>Send the invoice the same day.</strong> With only seven days, a two-day delay in sending is a big share of the window.</li>
<li><strong>Remove friction.</strong> Instant payment options matter more with short terms. Our guide on how to <a href="/blog/add-payment-link-to-invoice">add a payment link to an invoice</a> shows how.</li>
<li><strong>Remind on day 5 or 6.</strong> A short, friendly nudge before the due date is welcome. See our <a href="/blog/friendly-payment-reminder">friendly payment reminder templates</a>.</li>
<li><strong>Follow up on day 8.</strong> If nothing has arrived, send a polite overdue notice. A set of ready <a href="/blog/payment-reminder-emails">payment reminder emails</a> makes this a two-minute job.</li>
</ol>

<h2>Legal backdrop</h2>
<p>Agreed payment terms are a matter of contract. Some countries add default rules when nothing was agreed. In the UK, for instance, if no payment date was agreed between businesses, payment is late 30 days after the customer receives the invoice or the goods or services, whichever is later, according to the <a href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery" target="_blank" rel="noopener noreferrer">GOV.UK guidance on late commercial payments</a>. That is a good reason to agree Net 7 explicitly rather than assume it. This is general information, not legal advice.</p>

<h2>Common mistakes with Net 7 terms</h2>
<ul>
<li><strong>Using it with clients who cannot meet it.</strong> Terms nobody can follow train clients to ignore your deadlines.</li>
<li><strong>Leaving out the due date.</strong> "Net 7" alone is easy to misread or overlook.</li>
<li><strong>Mixing up dates.</strong> Dating an invoice Monday but sending it Thursday leaves the client four days. Date it the day you send it.</li>
<li><strong>Slow follow-up.</strong> Short terms only help if you act promptly when they are missed.</li>
</ul>

<h2>Net 7 by industry: how different businesses use it</h2>
<table><thead><tr><th>Business</th><th>Billing pattern</th><th>Why Net 7 fits</th></tr></thead><tbody>
<tr><td>Cleaners and home services</td><td>Weekly or per visit</td><td>Small, frequent invoices that should not pile up</td></tr>
<tr><td>Childcare and tutoring</td><td>Weekly in advance or arrears</td><td>Families budget weekly; arrears stay small</td></tr>
<tr><td>Freelance writers and VAs</td><td>Weekly hours</td><td>Limits unpaid work to one week</td></tr>
<tr><td>Trades on small jobs</td><td>On completion</td><td>Materials already bought; quick recovery of costs</td></tr>
<tr><td>Event suppliers</td><td>Balance after the event</td><td>Deposit taken upfront; balance cleared quickly</td></tr>
</tbody></table>
<p>The pattern is the same in each case: the invoices are small, frequent or follow costs the seller has already paid. Where invoices are large, rare or go through a formal approval process, longer terms tend to work better.</p>

<h2>Moving a client from Net 30 to Net 7</h2>
<p>Changing terms for an existing client is a negotiation, not an announcement. Give notice in writing, ideally 30 days before the change applies, and explain the reason in one sentence, such as moving to weekly billing so invoices stay small. Apply the new terms only to work done after the change date, never to invoices already issued. If the client objects, offer a middle ground such as Net 14 or an automatic card payment on each invoice date. Most small clients agree when the change comes with something useful, like smaller weekly invoices instead of one large monthly bill.</p>

<h2>Net 7 and early payment discounts</h2>
<p>Because Net 7 is already short, early payment discounts rarely make sense alongside it. A discount such as 2% for payment within three days costs you 2% of revenue to gain four days, which is an expensive trade. If you want to reward fast payment, use longer standard terms with a discount for paying within seven days, or simply keep Net 7 and make paying effortless.</p>

<p>You can set Net 7 terms and an exact due date in our <a href="/invoice-generator">invoice generator</a> in under a minute. It is free, needs no account, and gives you a clean PDF ready to email or share.</p>
`,
  },
  {
    slug: "14-days-payment-terms",
    title: "14 Days Payment Terms: Meaning and Wording",
    description:
      "14 days payment terms mean an invoice is due 14 days after its date. Get ready-to-use wording, a sample invoice, UK late payment rules and how to count days.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["net-15-payment-terms", "uk-late-payment-law-2026", "invoice-payment-terms"],
    faqs: [
      {
        q: "What does 14 days payment terms mean?",
        a: "It means the customer must pay the full invoice within 14 days, normally counted from the invoice date. An invoice dated 5 October with 14 days payment terms is due on 19 October. It is the same as \"Net 14\" and is especially common among UK, Irish, Australian and New Zealand small businesses. Show the actual due date on the invoice so the deadline is unmistakable.",
      },
      {
        q: "Are 14 days payment terms legal in the UK?",
        a: "Yes. UK businesses can agree any reasonable payment period, and 14 days is well within the limits. GOV.UK guidance says agreed payment periods between businesses are normally up to 60 days, and if no date is agreed, payment becomes late after 30 days. The important step is to agree 14 days with the customer in advance, ideally in writing, rather than only printing it on the invoice.",
      },
      {
        q: "Do 14 days include weekends?",
        a: "Yes, unless you specify working days. \"14 days\" is read as 14 calendar days, which is exactly two weeks, so the due date falls on the same weekday as the invoice date. If you want to allow 14 working days, write that in full; it will usually be closer to three weeks once weekends are included.",
      },
      {
        q: "What is the difference between 14 days and Net 15?",
        a: "Only one day, but the conventions differ. \"14 days\" or \"Net 14\" is more common in the UK and Australia and gives a due date on the same weekday as the invoice date. \"Net 15\" is more common in the US and is often used as a half-month term. Either is fine; choose the one your clients recognise and use it consistently.",
      },
      {
        q: "What can I do if a customer ignores 14 day terms?",
        a: "Send a friendly reminder the day after the due date, then a firmer letter a week later. In the UK, if the customer is a business, you can claim statutory interest and fixed debt recovery costs on late payments under the late payment rules. If the debt is still unpaid, a letter before action and small claims proceedings are the usual next steps. Keep copies of all correspondence.",
      },
      {
        q: "Where do I put 14 days payment terms on an invoice?",
        a: "Put them near the total and the payment details, where the person paying will look. A typical layout shows the invoice date, \"Payment terms: 14 days\", the due date, then bank details and the payment reference. Repeat the terms briefly in the footer if you also include late payment wording there.",
      },
    ],
    content: `
<p>"Payment due within 14 days" is one of the most common lines on a UK small-business invoice. 14 days payment terms mean the customer has two weeks from the invoice date to pay the full amount, so an invoice dated Tuesday 10 November is due on Tuesday 24 November. It is the same thing as "Net 14", and it gives a fast, predictable payment cycle without feeling unreasonable to most business customers.</p>

<p>This guide covers exactly what the term means, copy-ready wording, a filled-in sample invoice, how UK late payment rules apply, and the mistakes that cause 14-day invoices to drift to 30 or 60 days.</p>

<h2>What 14 days payment terms mean</h2>
<p>The phrase sets the length of credit you are giving your customer. Unless your contract states otherwise:</p>
<ul>
<li><strong>The clock starts on the invoice date.</strong> Some customers start it on receipt, so agree this upfront if it matters.</li>
<li><strong>Days are calendar days.</strong> Fourteen calendar days is exactly two weeks.</li>
<li><strong>The full balance is due.</strong> Part payments within 14 days do not satisfy the term unless you agreed instalments.</li>
</ul>
<p>The difference between the invoice date and the due date catches people out more often than you might expect; our article on <a href="/blog/invoice-date-vs-due-date">invoice date vs due date</a> explains how each is used.</p>

<h2>How to count 14 days</h2>
<p>Add 14 to the invoice date. Because 14 days is exactly two weeks, the due date always lands on the same weekday.</p>
<table><thead><tr><th>Invoice date</th><th>Due date (14 days)</th></tr></thead><tbody>
<tr><td>Tuesday 10 November 2026</td><td>Tuesday 24 November 2026</td></tr>
<tr><td>Monday 23 November 2026</td><td>Monday 7 December 2026</td></tr>
<tr><td>Friday 18 December 2026</td><td>Friday 1 January 2027 (bank holiday in the UK)</td></tr>
<tr><td>Saturday 31 January 2026</td><td>Saturday 14 February 2026</td></tr>
</tbody></table>
<p>When the due date lands on a weekend or bank holiday, many customers pay on the next working day. If that matters to you, date the invoice so the deadline falls on a working day, or state "or the preceding working day".</p>

<h2>14 days payment terms wording</h2>
<p>Choose the wording that fits where it will appear. Always include the specific due date as well as the term.</p>
<h3>On the invoice, next to the total</h3>
<p><strong>Payment terms: 14 days. Due date: 24 November 2026.</strong></p>
<h3>In the invoice footer</h3>
<p><strong>Please pay within 14 days of the invoice date by bank transfer to the account shown, quoting the invoice number. Thank you.</strong></p>
<h3>With a late payment notice (UK business customers)</h3>
<p><strong>Payment is due within 14 days of the invoice date. We reserve the right to claim interest and debt recovery costs under the Late Payment of Commercial Debts (Interest) Act 1998 on any amount not paid by the due date.</strong></p>
<h3>In terms and conditions or a quote</h3>
<p><strong>Invoices are payable in full within fourteen (14) days of the invoice date. Where payment is not received by the due date, we may suspend further work until the account is settled.</strong></p>
<p>Make sure the same terms appear on your quote, contract and invoice. For a broader set of clauses, see our guide to <a href="/blog/invoice-terms-and-conditions">invoice terms and conditions</a>.</p>

<h2>Sample invoice with 14 day terms</h2>
<p>A sole trader electrician invoicing a small business customer might lay it out like this. The trader is not VAT registered, so no VAT is charged; our guide to <a href="/blog/invoice-not-vat-registered-uk">invoicing when you are not VAT registered</a> explains what to include instead.</p>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Invoice number</td><td>EL-2026-071</td></tr>
<tr><td>Invoice date</td><td>10 November 2026</td></tr>
<tr><td>Payment terms</td><td>14 days</td></tr>
<tr><td>Due date</td><td>24 November 2026</td></tr>
<tr><td>Labour</td><td>Replace consumer unit, 6 hours @ &pound;55 = &pound;330.00</td></tr>
<tr><td>Materials</td><td>Consumer unit and breakers = &pound;185.00</td></tr>
<tr><td>Certificate</td><td>Electrical installation certificate = &pound;60.00</td></tr>
<tr><td>Total due</td><td>&pound;575.00</td></tr>
<tr><td>Bank details</td><td>Account name, sort code, account number; reference EL-2026-071</td></tr>
</tbody></table>

<h2>Why 14 days is such a popular choice</h2>
<ul>
<li><strong>It fits a fortnightly rhythm.</strong> Many small businesses process supplier payments weekly or fortnightly, so 14 days usually catches at least one payment run.</li>
<li><strong>It halves the wait compared with 30 days.</strong> If you bill &pound;8,000 a month evenly, moving from 30 to 14 days reduces the money typically owed to you from about &pound;8,000 to about &pound;3,700 (&pound;8,000 x 14 / 30 = &pound;3,733).</li>
<li><strong>It sounds reasonable.</strong> Customers rarely object to two weeks, whereas seven days or due on receipt can meet resistance from businesses.</li>
</ul>
<p>Comparing terms? Our guides to <a href="/blog/net-15-payment-terms">Net 15 payment terms</a> and <a href="/blog/net-30-payment-terms">Net 30 payment terms</a> cover the nearest alternatives.</p>

<h2>UK late payment rules and 14 day terms</h2>
<p>In the UK, payment terms between businesses are largely a matter of agreement, but there are statutory backstops. According to <a href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery" target="_blank" rel="noopener noreferrer">GOV.UK's late commercial payments guidance</a>:</p>
<ul>
<li>If no payment date is agreed, payment is late 30 days after the customer receives the invoice or you deliver the goods or service, whichever is later.</li>
<li>Agreed payment periods are generally up to 60 days for business transactions and 30 days for public authorities.</li>
<li>When a business customer pays late, you can claim statutory interest and fixed debt recovery costs.</li>
</ul>
<p>Statutory interest is set at 8 percentage points above the Bank of England base rate (the reference rate for the relevant six-month period). Our guides to <a href="/blog/statutory-late-payment-interest">statutory late payment interest</a> and the <a href="/blog/uk-late-payment-law-2026">UK late payment law in 2026</a> walk through the calculation. These rules apply to business-to-business transactions; consumers are treated differently. This section is general information, not legal advice.</p>

<h2>How to get paid within 14 days</h2>
<ol>
<li><strong>Confirm terms before the job.</strong> Put "payment within 14 days" in your quote and ask the customer to accept it.</li>
<li><strong>Invoice on completion.</strong> Send the invoice the same day the work is finished or goods are delivered.</li>
<li><strong>Check the details.</strong> Make sure the customer's name, any purchase order number and your bank details are correct. Errors give accounts teams a reason to hold payment.</li>
<li><strong>Remind three days before.</strong> A brief email with the invoice reattached is enough.</li>
<li><strong>Chase the day after.</strong> Then escalate after a week. Our <a href="/blog/past-due-invoice-letter">past due invoice letter template</a> gives firm but polite wording.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>"Strictly 14 days" with no due date.</strong> The word "strictly" adds tone, not clarity. A date adds clarity.</li>
<li><strong>Terms that contradict the customer's purchase order.</strong> Large customers often send POs stating their own terms. Resolve the conflict before you start work.</li>
<li><strong>Late invoicing.</strong> If you send an invoice three weeks after the job, you have effectively offered 35 days of credit.</li>
<li><strong>Threatening interest you never claim.</strong> If you include late payment wording, be prepared to apply it, or customers learn to ignore it.</li>
</ul>

<h2>14 days payment terms in other countries</h2>
<p>Fourteen-day terms are widely used outside the UK too, but the legal backdrop differs.</p>
<ul>
<li><strong>Ireland and the EU:</strong> EU member states implement a late payment directive that sets default periods and caps for business-to-business and public sector payments. Fourteen days sits comfortably within those limits.</li>
<li><strong>Australia and New Zealand:</strong> "14 days" and "Net 14" are common small-business terms. Larger businesses may run their own supplier payment policies, so check before quoting.</li>
<li><strong>United States:</strong> "Net 15" is the more familiar half-month term, but "Net 14" or "due in 14 days" is perfectly clear if you print the date.</li>
</ul>
<p>When you invoice across borders, state the currency, the exact due date and who pays bank charges, because international transfers can take several days to arrive.</p>

<h2>Should you use 14 days or 30 days?</h2>
<table><thead><tr><th>Choose 14 days if...</th><th>Choose 30 days if...</th></tr></thead><tbody>
<tr><td>Your customers are sole traders or small companies</td><td>Your customers are large companies with monthly payment runs</td></tr>
<tr><td>You invoice frequently, weekly or fortnightly</td><td>You invoice once a month</td></tr>
<tr><td>You buy materials before you bill</td><td>Your costs are mostly your own time</td></tr>
<tr><td>Cash flow is tight</td><td>You have a cash buffer and want to win larger contracts</td></tr>
</tbody></table>
<p>You can also mix them: 14 days as your standard, with 30 days offered to established business customers who have paid reliably for several months. Record each customer's agreed terms so your invoices are always consistent.</p>

<h2>Consumers vs business customers</h2>
<p>The late payment interest rules described above apply to transactions between businesses. If you invoice private individuals, such as homeowners, you can still set 14 day terms, but statutory late payment interest under the business-to-business rules does not apply. Any late fee for consumers should be agreed clearly in advance, be proportionate and comply with consumer protection rules. For consumer jobs, many tradespeople ask for payment on completion or within 7 days instead, often by card or bank transfer at the door.</p>

<p>Our <a href="/invoice-generator/uk">UK invoice generator</a> lets you set 14 day terms, show the due date and add your bank details in a pound-sterling layout. It is free, there is no sign-up, and you can download the finished invoice as a PDF straight away.</p>
`,
  },
  {
    slug: "cash-in-advance-payment-terms",
    title: "Cash in Advance (CIA) Payment Terms Explained",
    description:
      "Cash in advance (CIA) payment terms require payment before goods ship or work starts. Learn when to use CIA, how to word it, risks for buyers and an example.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["advance-payment-receipt", "deposit-invoice", "letter-of-credit-invoice"],
    faqs: [
      {
        q: "What does CIA mean in payment terms?",
        a: "CIA stands for cash in advance. It means the buyer pays the full amount, or an agreed large share, before the seller ships goods or starts work. \"Cash\" does not mean banknotes; payment is usually by bank transfer, card or an escrow service. CIA removes the seller's risk of non-payment and is common with new customers, custom orders and international sales to unfamiliar buyers.",
      },
      {
        q: "What is the difference between CIA and CWO?",
        a: "CIA (cash in advance) and CWO (cash with order) are very similar and often used interchangeably. Strictly, CWO means payment is sent with the order itself, while CIA means payment must arrive before shipment or performance, which might be a little later than the order date. In both cases the seller is paid before delivering anything. Use whichever term your customers recognise and explain it in plain words.",
      },
      {
        q: "What invoice do I send for cash in advance?",
        a: "Most sellers send a proforma invoice or a deposit invoice that sets out the goods or services, prices and the amount to be paid in advance. Once payment arrives, they issue a receipt or mark the final invoice as paid. In VAT or GST systems, a payment received in advance can create a tax point, so check whether you need to issue a tax invoice when the money arrives.",
      },
      {
        q: "Is cash in advance risky for the buyer?",
        a: "Yes. The buyer carries all the risk: if the seller fails to deliver, delivers the wrong goods or goes out of business, the buyer must try to recover the money. Buyers can reduce the risk by paying by card (which may offer chargeback rights), using an escrow service, checking the seller's references, or agreeing a smaller deposit with the balance on delivery.",
      },
      {
        q: "When should a small business ask for cash in advance?",
        a: "Ask for it when you would lose money if the customer did not pay: custom or made-to-order work, large material purchases, new customers with no payment history, very small orders that are not worth chasing, and international buyers whose credit you cannot check. Many businesses start new customers on CIA and move them to Net 15 or Net 30 after several on-time payments.",
      },
    ],
    content: `
<p>Cash in advance (CIA) payment terms mean the customer pays before you ship the goods or start the work. It is the safest payment term a seller can use, because there is no risk of delivering something and never being paid. The trade-off is that the buyer carries the risk instead, so CIA is usually reserved for new customers, custom orders, small transactions and international sales where credit cannot be checked.</p>

<p>Below we explain how CIA works, how it differs from deposits and cash with order, the documents you need, sample wording and how to move good customers onto credit terms later.</p>

<h2>What cash in advance payment terms mean</h2>
<p>With CIA, payment is a precondition of performance. Nothing ships and no work starts until the agreed amount has cleared. "Cash" here means cleared funds, not literally notes and coins. Typical methods are:</p>
<ul>
<li><strong>Bank transfer or wire.</strong> The most common for business orders and for export sales.</li>
<li><strong>Card payment.</strong> Convenient for smaller orders and online sales, though the seller pays processing fees and the buyer may have chargeback rights.</li>
<li><strong>Escrow.</strong> A third party holds the buyer's money and releases it to the seller once the goods are received and accepted.</li>
</ul>
<p>The US International Trade Administration describes cash in advance as the most secure option for exporters and the least attractive for buyers, and notes that sellers who insist on it as their only method can lose business to competitors offering credit. Its <a href="https://www.trade.gov/cash-advance" target="_blank" rel="noopener noreferrer">guide to cash-in-advance payments</a> recommends the method where the buyer is new, creditworthiness is uncertain or the order is small.</p>

<h2>CIA compared with other payment terms</h2>
<table><thead><tr><th>Term</th><th>When the seller is paid</th><th>Seller risk</th><th>Buyer risk</th></tr></thead><tbody>
<tr><td>Cash in advance (CIA)</td><td>Before shipment or work</td><td>Lowest</td><td>Highest</td></tr>
<tr><td>Cash with order (CWO)</td><td>When the order is placed</td><td>Lowest</td><td>Highest</td></tr>
<tr><td>Deposit plus balance</td><td>Part upfront, rest later</td><td>Low to moderate</td><td>Moderate</td></tr>
<tr><td>Cash on delivery (COD)</td><td>At delivery</td><td>Moderate (refused delivery)</td><td>Low</td></tr>
<tr><td>Letter of credit</td><td>When documents are presented to the bank</td><td>Low</td><td>Low to moderate</td></tr>
<tr><td>Net 30 (open account)</td><td>30 days after invoice</td><td>Highest</td><td>Lowest</td></tr>
</tbody></table>
<p>If a full prepayment is a hard sell, a partial upfront payment often works. Our guide to <a href="/blog/deposit-invoice">deposit invoices</a> shows how to bill a percentage upfront and the balance on completion. For larger export deals, a <a href="/blog/letter-of-credit-invoice">letter of credit</a> shares the risk between both sides through the banks.</p>

<h2>When to use cash in advance</h2>
<h3>New customers with no history</h3>
<p>You have no evidence they pay on time. A first order on CIA, followed by credit terms once trust is established, is standard practice. A written <a href="/blog/customer-credit-policy">customer credit policy</a> makes this consistent rather than personal.</p>
<h3>Custom or made-to-order products</h3>
<p>A personalised piece of furniture, printed merchandise with a client's logo or software built to a specification has little value to anyone else. If the customer walks away, you cannot resell it.</p>
<h3>High material costs</h3>
<p>If you must buy expensive materials before starting, CIA (or a large deposit) means the customer funds them rather than your overdraft.</p>
<h3>Small orders</h3>
<p>Chasing a $60 invoice costs more in time than it is worth. Requiring payment upfront avoids that problem entirely.</p>
<h3>International buyers</h3>
<p>Collecting a debt across borders is slow and expensive. CIA is common for exports to unfamiliar buyers. Our guide to <a href="/blog/invoice-international-clients">invoicing international clients</a> covers currencies and payment methods.</p>

<h2>The documents you need</h2>
<p>CIA changes the order in which documents are issued.</p>
<ol>
<li><strong>Quote or order confirmation.</strong> Sets out the goods or services, prices and the CIA terms.</li>
<li><strong>Proforma invoice.</strong> A request for payment that lists everything a final invoice would, marked "Proforma". Buyers often need it to authorise the payment or arrange import paperwork. See <a href="/blog/proforma-invoice-vs-quotation">proforma invoice vs quotation</a> for the difference.</li>
<li><strong>Receipt.</strong> Confirms that the advance has been received. Our <a href="/blog/advance-payment-receipt">advance payment receipt</a> guide shows the fields.</li>
<li><strong>Final (tax) invoice.</strong> Issued on or after delivery, showing the amount paid and a zero balance. In VAT and GST systems, receiving an advance payment can trigger a tax point, so check your local rules on when the tax invoice must be issued.</li>
</ol>

<h2>Worked example: a custom order on CIA</h2>
<p>A small woodworking business receives a first order from a new café for 12 custom tables.</p>
<ul>
<li>Tables: 12 x $420 = $5,040</li>
<li>Delivery: $180</li>
<li>Subtotal: $5,220</li>
<li>Sales tax at 8%: $5,220 x 0.08 = $417.60</li>
<li>Total: $5,637.60</li>
</ul>
<p>The business sends a proforma invoice for $5,637.60 with CIA terms. Timber for the job costs about $1,900, which the business would otherwise have to fund itself for the four weeks it takes to build the tables. Once the transfer clears, it orders the timber, issues a receipt and starts production. On delivery it issues the final invoice showing $5,637.60 paid and $0.00 due.</p>
<p>If the café had asked for credit instead, a compromise would be a 50% deposit ($2,818.80) with the balance due on delivery. That still covers the timber and reduces the café's risk.</p>

<h2>Sample cash in advance proforma invoice</h2>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Document title</td><td>Proforma Invoice</td></tr>
<tr><td>Reference</td><td>PF-2026-019</td></tr>
<tr><td>Date</td><td>12 November 2026</td></tr>
<tr><td>Payment terms</td><td>Cash in advance (CIA): full payment required before production begins</td></tr>
<tr><td>Items</td><td>12 custom oak tables @ $420; delivery $180</td></tr>
<tr><td>Sales tax (8%)</td><td>$417.60</td></tr>
<tr><td>Total payable in advance</td><td>$5,637.60</td></tr>
<tr><td>Validity</td><td>Prices valid for 30 days from the date above</td></tr>
<tr><td>Payment</td><td>Bank transfer; reference PF-2026-019</td></tr>
</tbody></table>

<h2>CIA wording you can use</h2>
<h3>Short form</h3>
<p><strong>Terms: CIA (cash in advance). Payment in full is required before dispatch.</strong></p>
<h3>Quote or proforma</h3>
<p><strong>Payment of the full amount shown is required before we begin production. Your order will be scheduled once cleared funds are received. Estimated delivery is four weeks from the date payment clears.</strong></p>
<h3>Credit policy</h3>
<p><strong>All new accounts trade on cash in advance terms for their first three orders. After three orders paid on time, customers may apply for 30-day credit, subject to approval.</strong></p>

<h2>How to make CIA easier for customers to accept</h2>
<ul>
<li><strong>Explain why.</strong> "Because each order is made to your specification" sounds reasonable; an unexplained demand sounds distrustful.</li>
<li><strong>Offer secure payment options.</strong> Card payments or escrow give buyers some protection.</li>
<li><strong>Give a clear delivery date</strong> tied to the payment date, so the buyer knows what they get in return.</li>
<li><strong>Provide a path to credit.</strong> Telling customers they can move to Net 30 after a few orders shows that CIA is a starting point, not a judgement.</li>
<li><strong>Consider a deposit instead.</strong> For established customers, 30% to 50% upfront often achieves most of the protection.</li>
</ul>

<h2>Common mistakes with cash in advance</h2>
<ul>
<li><strong>Starting work before funds clear.</strong> A payment "on its way" is not cleared funds. Card payments can also be reversed.</li>
<li><strong>Forgetting the final invoice.</strong> The proforma is not a tax invoice. Issue the proper invoice when the sale is complete.</li>
<li><strong>Not recording the advance correctly.</strong> Money received before delivery is a liability (customer deposits or deferred revenue) until you deliver.</li>
<li><strong>Ignoring payment fraud.</strong> Overpayments followed by refund requests, or payments from unusual accounts, are classic scam patterns. Verify before refunding anything.</li>
</ul>

<h2>Cash in advance by industry</h2>
<table><thead><tr><th>Business</th><th>Typical advance arrangement</th></tr></thead><tbody>
<tr><td>Custom manufacturing and furniture</td><td>Full CIA for new customers, or 50% deposit</td></tr>
<tr><td>Printing and branded merchandise</td><td>Full payment before the print run</td></tr>
<tr><td>Event venues and catering</td><td>Deposit to book, balance before the event date</td></tr>
<tr><td>Software and online courses</td><td>Payment at checkout before access</td></tr>
<tr><td>Export of goods to new buyers</td><td>Wire transfer before shipment</td></tr>
<tr><td>Freelance creative work</td><td>Full upfront for small jobs, deposit for larger ones</td></tr>
</tbody></table>

<h2>From cash in advance to credit terms</h2>
<p>CIA works best as the first stage of a relationship rather than a permanent rule. A simple progression keeps it fair and predictable:</p>
<ol>
<li><strong>Orders 1 to 3:</strong> cash in advance.</li>
<li><strong>After three on-time orders:</strong> 50% deposit with the balance on delivery.</li>
<li><strong>After six months of reliable payment:</strong> Net 15 or Net 30 with a credit limit, for example $5,000.</li>
<li><strong>Ongoing:</strong> review limits each year and move a customer back to CIA if payments start slipping.</li>
</ol>
<p>Write the progression into your credit policy so staff apply it consistently and customers know what they need to do to earn better terms.</p>

<h2>Accounting for money received in advance</h2>
<p>When an advance arrives before you deliver, it is not yet earned revenue. In accrual accounting it is usually recorded as a liability, such as customer deposits or deferred revenue, and moved to revenue when you deliver the goods or complete the work. If you use cash accounting, you may record it as income when received. Ask your accountant which method applies to you, and keep the proforma, receipt and final invoice together so the trail is clear.</p>

<p>To request payment in advance, create a proforma or deposit invoice in our <a href="/invoice-generator">invoice generator</a>, set the terms to "Cash in advance" and download it as a PDF. It is free to use and you do not need to sign up.</p>
`,
  },
  {
    slug: "pay-when-paid-vs-pay-if-paid",
    title: "Pay When Paid vs Pay If Paid Clauses",
    description:
      "Pay when paid vs pay if paid: one delays a subcontractor's payment, the other can cancel it. See example clauses, US and UK rules, and how to negotiate them.",
    category: "comparisons",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["construction-subcontractor-invoice-template", "retainage-invoice", "work-completion-certificate"],
    faqs: [
      {
        q: "What is the difference between pay when paid and pay if paid?",
        a: "A pay when paid clause controls timing: the subcontractor is paid within a set period after the main contractor is paid, but if the owner never pays, the subcontractor is usually still entitled to payment within a reasonable time. A pay if paid clause shifts risk: the owner's payment is a condition of the subcontractor's right to be paid, so if the owner never pays, the subcontractor may never be paid either.",
      },
      {
        q: "Are pay if paid clauses enforceable?",
        a: "It depends on where the project is. Some US states enforce clear pay if paid clauses, while others, including California and New York, have held them unenforceable as against public policy. In the UK, the Housing Grants, Construction and Regeneration Act 1996 makes payment conditional on a third party's payment ineffective for construction contracts, except where that third party is insolvent. Always check the law that governs your contract.",
      },
      {
        q: "How can I tell which clause is in my subcontract?",
        a: "Look for condition language. Words such as \"condition precedent\", \"the subcontractor assumes the risk of the owner's non-payment\" or \"only if and to the extent that the contractor receives payment\" point to pay if paid. Wording that only sets a time, such as \"within 7 days after the contractor receives payment from the owner\", usually indicates pay when paid. Courts in many places read unclear wording as pay when paid.",
      },
      {
        q: "What happens under a pay when paid clause if the owner never pays?",
        a: "In many US jurisdictions, courts treat a pay when paid clause as setting a reasonable time for payment, not as a reason never to pay. If the owner does not pay within that reasonable period, the main contractor must still pay the subcontractor. The exact outcome depends on the contract wording and local law, and mechanics' lien or payment bond rights may also be available.",
      },
      {
        q: "Can a subcontractor negotiate a pay if paid clause?",
        a: "Often, yes. Common asks are to change it to pay when paid, add a long-stop date (for example, payment no later than 60 days after invoice regardless of owner payment), limit the clause to non-payment caused by the owner's insolvency, or exclude non-payment caused by the main contractor's own default. Getting legal advice before signing a large subcontract is worthwhile.",
      },
      {
        q: "Do pay when paid clauses affect lien rights?",
        a: "They can interact with them. In California, the state Supreme Court held pay if paid clauses unenforceable partly because they effectively waive subcontractors' mechanics' lien rights. Lien and payment bond rights generally have strict deadlines that keep running whatever your subcontract says about payment timing, so track those deadlines from the date you start work.",
      },
    ],
    content: `
<p>One word separates two very different promises. A pay when paid clause says a subcontractor will be paid <em>when</em> the main contractor is paid by the owner, which is about timing. A pay if paid clause says the subcontractor will be paid only <em>if</em> the main contractor is paid, which is about risk. Under pay when paid, an owner's failure to pay usually delays the subcontractor's money; under an enforceable pay if paid clause, it can cancel it altogether.</p>

<p>These clauses are standard in construction subcontracts and increasingly appear in other multi-tier service work, such as agencies subcontracting to freelancers. This comparison explains how each works, where they are enforceable, example wording and how to protect your invoices. It is general information, not legal advice; enforceability depends heavily on jurisdiction and exact wording.</p>

<h2>Pay when paid vs pay if paid at a glance</h2>
<table><thead><tr><th></th><th>Pay when paid</th><th>Pay if paid</th></tr></thead><tbody>
<tr><td>What it controls</td><td>Timing of payment</td><td>Whether payment is owed at all</td></tr>
<tr><td>If the owner pays</td><td>Sub paid within the stated period</td><td>Sub paid within the stated period</td></tr>
<tr><td>If the owner pays late</td><td>Sub's payment delayed</td><td>Sub's payment delayed</td></tr>
<tr><td>If the owner never pays</td><td>Often still owed within a reasonable time</td><td>Potentially never owed, if enforceable</td></tr>
<tr><td>Who carries owner credit risk</td><td>Mainly the main contractor</td><td>The subcontractor</td></tr>
<tr><td>Key signal words</td><td>"within X days after receipt of payment"</td><td>"condition precedent", "only if", "assumes the risk"</td></tr>
<tr><td>Enforceability</td><td>Widely enforced as a timing term in the US</td><td>Varies; void in some US states and restricted in the UK</td></tr>
</tbody></table>

<h2>How a pay when paid clause works</h2>
<p>A typical pay when paid clause reads something like:</p>
<p><strong>"Contractor shall pay Subcontractor within seven (7) days after Contractor receives payment from Owner for the Subcontractor's work."</strong></p>
<p>This sets a payment window tied to the owner's payment. In many US states, courts interpret this as a reasonable timing mechanism, not a transfer of the risk that the owner never pays. If the owner fails to pay, the contractor still has to pay the subcontractor within a reasonable time. What counts as "reasonable" depends on the facts and local law.</p>

<h2>How a pay if paid clause works</h2>
<p>A pay if paid clause is written to make the owner's payment a condition of the subcontractor's right to be paid:</p>
<p><strong>"Receipt of payment by Contractor from Owner is a condition precedent to Contractor's obligation to pay Subcontractor. Subcontractor expressly assumes the risk of Owner's non-payment."</strong></p>
<p>Courts that enforce these clauses usually require the language to be clear and unambiguous, because the effect is harsh: the subcontractor may do the work and never be paid if the owner defaults. Words like "condition precedent" and an express assumption of risk are what normally distinguish pay if paid from pay when paid.</p>

<h2>Where the clauses are enforceable</h2>
<h3>United States</h3>
<p>There is no single national rule; it is a state-by-state question.</p>
<ul>
<li><strong>California:</strong> In <a href="https://scocal.stanford.edu/opinion/wm-r-clarke-corp-v-safeco-ins-co-31795" target="_blank" rel="noopener noreferrer">Wm. R. Clarke Corp. v. Safeco Insurance Co. (1997)</a>, the California Supreme Court held pay if paid clauses unenforceable as contrary to public policy, because they effectively waive subcontractors' mechanics' lien rights. Pay when paid clauses that simply set a reasonable time for payment were not addressed by that ruling.</li>
<li><strong>New York:</strong> In West-Fair Electric Contractors v. Aetna Casualty &amp; Surety (1995), New York's highest court also refused to enforce a pay if paid clause on public policy grounds.</li>
<li><strong>Other states:</strong> Several states enforce clearly drafted pay if paid clauses, others restrict them by statute or case law, and some limit them on public projects. Check the law of the state where the project is located and the law named in your contract.</li>
</ul>
<p>Separately, federal and state prompt payment rules set deadlines for paying contractors on public projects; see our guide to the <a href="/blog/prompt-payment-act">Prompt Payment Act</a>.</p>
<h3>United Kingdom</h3>
<p>For construction contracts, section 113 of the <a href="https://www.legislation.gov.uk/ukpga/1996/53/section/113" target="_blank" rel="noopener noreferrer">Housing Grants, Construction and Regeneration Act 1996</a> provides that a clause making payment conditional on the payer receiving payment from a third person is ineffective, unless that third person (or a party further up the chain) is insolvent. In practice, both pay when paid and pay if paid clauses are largely ineffective in UK construction contracts covered by the Act, apart from the insolvency exception. UK subcontractors may also need to deal with the Construction Industry Scheme; our <a href="/blog/cis-invoice-template">CIS invoice template</a> covers the deductions.</p>

<h2>Worked example</h2>
<p>A drywall subcontractor completes $48,000 of work and invoices the main contractor on 1 March. The owner disputes the main contractor's unrelated electrical work and withholds the entire payment application.</p>
<table><thead><tr><th>Scenario</th><th>Subcontract wording</th><th>Likely outcome for the $48,000</th></tr></thead><tbody>
<tr><td>A</td><td>Pay within 10 days of contractor's receipt of owner payment</td><td>Delayed, but in many US states due within a reasonable time even if the owner never pays</td></tr>
<tr><td>B</td><td>Owner payment is a condition precedent; sub assumes risk of non-payment</td><td>In a state that enforces pay if paid, may not be owed until the owner pays; in California or New York, likely unenforceable</td></tr>
<tr><td>C</td><td>Same as B, but the project is in England under the 1996 Act</td><td>Condition is ineffective unless the owner is insolvent; the Act's payment provisions apply</td></tr>
</tbody></table>
<p>Retention complicates this further. If 5% retainage is held ($48,000 x 0.05 = $2,400), the release of that $2,400 may be tied to project completion, adding more delay. Our guide to <a href="/blog/retainage-invoice">retainage invoices</a> shows how to bill and track retention separately.</p>

<h2>How subcontractors can protect themselves</h2>
<ol>
<li><strong>Read the payment clause before signing.</strong> Look for "condition precedent", "if and only if" and "assumes the risk".</li>
<li><strong>Negotiate the wording.</strong> Ask to replace pay if paid with pay when paid, add a long-stop date (for example, "in any event no later than 45 days after the subcontractor's invoice"), or limit the condition to owner insolvency only.</li>
<li><strong>Exclude contractor-caused non-payment.</strong> If the owner withholds because of the main contractor's defective work, the subcontractor should not bear that risk.</li>
<li><strong>Protect lien and bond rights.</strong> Preliminary notice and lien deadlines run regardless of the subcontract. Our guides to <a href="/blog/mechanics-lien">mechanics' liens</a> and <a href="/blog/lien-waiver">lien waivers</a> explain the steps, including not signing unconditional waivers before you are paid.</li>
<li><strong>Invoice precisely.</strong> Match your invoice to the contractor's pay application cycle, reference the subcontract, show work completed to date (measured against the <a href="/blog/bill-of-quantities-format">bill of quantities</a> where there is one), retention held and the amount due. A clear <a href="/blog/construction-subcontractor-invoice-template">subcontractor invoice template</a> helps.</li>
<li><strong>Document completion.</strong> A signed <a href="/blog/work-completion-certificate">work completion certificate</a> makes it harder to argue the work was not done.</li>
<li><strong>Ask about the owner's funding.</strong> Is there a construction loan or payment bond? Who is the owner? Knowing this tells you how real the risk is.</li>
</ol>

<h2>What main contractors should consider</h2>
<ul>
<li><strong>Draft for the right jurisdiction.</strong> A pay if paid clause copied from a template used elsewhere may be void where your project is.</li>
<li><strong>Be specific.</strong> Ambiguous language is usually read against the party who wrote it and in favour of treating it as pay when paid.</li>
<li><strong>Keep subcontractors informed.</strong> Sharing the status of owner payments reduces disputes and liens.</li>
<li><strong>Do not withhold for unrelated reasons.</strong> Using a pay when paid clause to hold payment for a sub's completed, approved work because of a dispute about someone else's work invites claims.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><strong>Assuming the clause means the same everywhere.</strong> It does not; local law decides.</li>
<li><strong>Signing unconditional lien waivers early.</strong> These can give away your security before you are paid.</li>
<li><strong>Missing notice deadlines</strong> while waiting for the owner to pay.</li>
<li><strong>Vague invoices.</strong> If your invoice does not tie clearly to the pay application, it is easy for it to be left out.</li>
</ul>

<h2>Beyond construction: agencies and freelancers</h2>
<p>Similar clauses appear outside building projects. A marketing agency hiring a freelance designer for a client campaign may write "payment will be made within 14 days of the agency receiving payment from the client". That is a pay when paid clause in substance. A stricter version, "the freelancer will be paid only if and when the client pays the agency", attempts to shift the end client's credit risk onto the freelancer.</p>
<p>Freelancers can respond the same way subcontractors do: ask for a long-stop date, such as payment within 45 days of invoice regardless of whether the end client has paid, or for a fixed payment date with no condition. Some freelancer protection laws, such as New York State's Freelance Isn't Free Act, require payment by the contract date or within 30 days of completion where no date is set, which may affect how such clauses operate for covered work.</p>

<h2>Questions to ask before you sign</h2>
<ul>
<li>Does the clause set a time, or does it make payment conditional?</li>
<li>Is there a long-stop date after which payment is due regardless?</li>
<li>Does the condition apply if the owner withholds because of someone else's work?</li>
<li>Which law governs the contract, and is that where the project is located?</li>
<li>Is there a payment bond, and what are the notice deadlines?</li>
<li>How is retention released, and is that release also conditional?</li>
</ul>

<p>Whatever the payment clause says, a clear, well-referenced invoice gets processed faster. You can create a subcontractor or progress invoice in our <a href="/invoice-generator">free invoice generator</a>, add retention and contract references, and download it as a PDF without creating an account.</p>
`,
  },
];
