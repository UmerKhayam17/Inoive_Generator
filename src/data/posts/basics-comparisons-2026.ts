import type { PostDraft } from "../blog";

export const BASICS_COMPARISONS_2026_POSTS: PostDraft[] = [
  {
    slug: "due-upon-receipt",
    title: "Due Upon Receipt: Meaning, Pros, Cons and Invoice Wording",
    description:
      "Due upon receipt means an invoice is payable as soon as the client gets it. Learn what it means, when to use it, the risks and wording that gets you paid.",
    category: "invoicing-basics",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-payment-terms", "invoice-due-date"],
    faqs: [
      {
        q: "What does due upon receipt mean on an invoice?",
        a: "It means the full amount is payable as soon as the customer receives the invoice, with no credit period. There is no grace period built into the phrase, unlike Net 15 or Net 30. In practice, most businesses treat a due upon receipt invoice as late if it is still unpaid a few days after delivery, but it is better to print an actual due date so nobody has to interpret the wording.",
      },
      {
        q: "How many days is due upon receipt?",
        a: "Technically zero. The phrase sets no day count, so the invoice is payable on the day it is received. Many customers read it as within a few business days, and some accounts payable teams simply slot it into their next payment run. Because interpretations differ, write a specific date next to the term, such as the invoice date or the next business day, so the deadline is unambiguous.",
      },
      {
        q: "Is due upon receipt the same as Net 0?",
        a: "In effect, yes. Net 0 means payment is due zero days after the invoice date, which is what due upon receipt also implies. The difference is wording: Net 0 counts from the invoice date, while due upon receipt technically counts from when the customer receives the invoice. If you email the invoice the same day you issue it, the two dates are usually identical.",
      },
      {
        q: "Is due upon receipt legally enforceable?",
        a: "An invoice term is strongest when the customer agreed to it beforehand, for example in a contract, quote or order confirmation. If due upon receipt only appears on the invoice, a customer may argue it was never agreed. In the UK, if no payment date was agreed, a business payment is generally late 30 days after the invoice is received or the work is delivered, whichever is later. Get legal advice for disputes.",
      },
      {
        q: "When is it rude or unwise to use due upon receipt?",
        a: "It can feel abrupt to large corporate buyers whose accounts payable teams pay on a fixed cycle, often Net 30 or longer. Those customers may simply ignore the term and pay on their usual schedule. It works best with consumers, small clients, one-off jobs and small amounts. For big B2B clients, agree terms in the contract instead of relying on the invoice wording.",
      },
      {
        q: "When does a due upon receipt invoice become overdue?",
        a: "Strictly, the day after the customer receives it. Many businesses allow a short courtesy window of a few business days before sending a reminder, especially for bank transfers that take time to clear. Decide your window in advance, put a clear due date on the invoice, and send a polite reminder as soon as that date passes rather than waiting weeks.",
      },
      {
        q: "Can I charge a late fee on a due upon receipt invoice?",
        a: "Usually only if the customer agreed to the late fee before the work started and the fee is allowed under local law. Some countries also have statutory interest for late business payments. Print the late fee policy on the invoice so it is visible, but remember the invoice alone may not create a binding agreement. Check consumer rules separately, because they are often stricter.",
      },
      {
        q: "How do I set due upon receipt in a free invoice generator?",
        a: "In our invoice generator, set the due date to the same day as the invoice date and type Due upon receipt in the payment terms field. Add your bank details or payment link in the notes so the client can pay immediately, then download the PDF. The tool creates the document only; it does not send the invoice, track payment or chase the client for you.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Due upon receipt means the invoice must be paid as soon as the customer receives it, with no credit period such as 15 or 30 days. It suits small jobs, consumers and new clients, but it does not guarantee instant payment, so pair it with a printed due date and easy payment options.</p>

<p>This is one of the most common payment terms on small business invoices, and one of the most misunderstood. Some customers read it as "pay today," others as "pay soon," and some large companies ignore it and pay on their usual monthly cycle anyway. This guide explains what the term actually means, how it compares with Net 15 and Net 30, when it helps your cash flow and when it backfires, and exactly how to word it on an invoice. For the full menu of terms, see our overview of <a href="/blog/invoice-payment-terms">invoice payment terms</a>; this article stays focused on due upon receipt.</p>

<h2>What does due upon receipt mean?</h2>
<p>The term (also written "due on receipt" or "payable upon receipt") means the invoice balance is payable immediately, on the day the customer receives the invoice. There is no grace period. It is the opposite of a credit term such as Net 30, where the customer is allowed 30 days from the invoice date to pay.</p>
<p>Three practical points follow from that definition:</p>
<ul>
<li><strong>The clock starts when the customer gets the invoice.</strong> If you email it, that is usually the same day you issue it. If you post a paper invoice, receipt could be several days later.</li>
<li><strong>There is no fixed day count.</strong> Unlike "Net 7" or "Net 30," the phrase does not tell anyone how many days they have, which is exactly why interpretations vary.</li>
<li><strong>It is a request, not a guarantee.</strong> Writing the term does not make anyone pay faster unless the customer agreed to it and finds it easy to pay.</li>
</ul>

<h2>Due upon receipt vs other payment terms</h2>
<p>The table below compares it with the terms it is most often confused with. If you need help picking the deadline itself, our guide to setting an <a href="/blog/invoice-due-date">invoice due date</a> covers how to calculate and display it.</p>
<table><thead><tr><th>Term</th><th>When payment is due</th><th>Typical use</th><th>Cash flow effect for the seller</th></tr></thead><tbody>
<tr><td>Due upon receipt</td><td>When the customer receives the invoice</td><td>Consumers, one-off jobs, small amounts, new clients</td><td>Fastest in theory; depends on the customer complying</td></tr>
<tr><td>Net 0</td><td>On the invoice date</td><td>Same situations; more common in accounting software</td><td>Same in practice when the invoice is emailed the same day</td></tr>
<tr><td>Cash in advance (CIA)</td><td>Before work starts or goods ship</td><td>Custom orders, high-risk clients</td><td>Best protection; may lose price-sensitive buyers</td></tr>
<tr><td>Cash on delivery (COD)</td><td>When goods are delivered</td><td>Local deliveries, wholesale</td><td>Fast, but needs someone to collect payment</td></tr>
<tr><td>Net 15 / Net 30</td><td>15 or 30 days after the invoice date</td><td>Ongoing B2B relationships</td><td>Slower, but predictable and widely accepted</td></tr>
<tr><td>Net 60 / Net 90</td><td>60 or 90 days after the invoice date</td><td>Large corporate and retail buyers</td><td>Long wait; often negotiated by big customers</td></tr>
</tbody></table>
<p>Longer terms come with their own trade-offs, covered in our article on Net 60 and Net 90 payment terms.</p>

<h2>Pros of immediate payment terms</h2>
<ul>
<li><strong>Faster cash in theory.</strong> You are not formally extending credit, so there is no 30-day wait built into the agreement.</li>
<li><strong>Clear expectation for small jobs.</strong> For a $150 repair or a single design revision, waiting a month to be paid makes little sense, and most consumers expect to pay straight away.</li>
<li><strong>Lower credit risk with new clients.</strong> You have not checked their payment history, so you are not lending them money for a month.</li>
<li><strong>Simple to explain.</strong> Customers immediately understand that the bill is due now.</li>
<li><strong>Fits work that is already finished.</strong> When the job is complete and accepted, there is little reason to delay payment.</li>
</ul>

<h2>Cons and risks of this term</h2>
<ul>
<li><strong>It is vague.</strong> "Upon receipt" has no number attached. A customer can genuinely believe a week is fine, and you have no printed deadline to point to.</li>
<li><strong>Big companies may ignore it.</strong> Corporate accounts payable teams usually pay suppliers on fixed schedules set by their own policies. Your invoice term may not override that unless it is in the contract.</li>
<li><strong>It can feel abrupt.</strong> Some clients read immediate terms as a sign of distrust, especially if you previously gave them 30 days.</li>
<li><strong>Enforcement may be weaker than you think.</strong> A payment term that appears only on the invoice, and not in any prior agreement, may be disputed. In the UK, government guidance on <a href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery" target="_blank" rel="noopener noreferrer">late commercial payments</a> says that if no payment date was agreed, a payment is late 30 days after the customer receives the invoice or after delivery, whichever is later.</li>
<li><strong>It does not fix payment friction.</strong> If paying requires the client to find your bank details, set up a new payee and wait for approval, "due now" will still turn into "paid next week."</li>
</ul>

<h2>When immediate payment makes sense</h2>
<h3>Good fits</h3>
<ul>
<li>Consumer services: cleaning, tutoring, repairs, photography sessions and personal training.</li>
<li>One-off projects with clients you may never work with again.</li>
<li>Small invoices where chasing a 30-day balance costs more time than it is worth.</li>
<li>The final balance on a project where the client already paid a deposit and has approved the finished work.</li>
<li>Rush jobs or work completed on site, where the customer is present when the job ends.</li>
</ul>
<h3>Poor fits</h3>
<ul>
<li>Large corporate customers with formal purchase order and approval processes.</li>
<li>Public sector buyers, which usually have set payment procedures.</li>
<li>Long-running retainers where both sides already agreed monthly terms.</li>
<li>Large invoices where the client needs internal sign-off before releasing funds.</li>
</ul>
<p>For bigger projects, it is often smarter to collect money up front with a <a href="/blog/deposit-invoice">deposit invoice</a> and then bill the balance immediately once the work is delivered.</p>

<h2>How to write due upon receipt on an invoice</h2>
<p>The single best improvement you can make is to print an actual date next to the term. The phrase alone leaves room for interpretation; "Due upon receipt (by November 3, 2026)" does not. Here are wording examples you can adapt:</p>
<ul>
<li><strong>Short form:</strong> "Payment terms: Due upon receipt. Due date: November 3, 2026."</li>
<li><strong>With payment details:</strong> "Payment is due on receipt of this invoice. Please pay by bank transfer using invoice number INV-1042 as the reference."</li>
<li><strong>With a courtesy window:</strong> "Payment due now. Payments received within 3 business days are considered on time."</li>
<li><strong>With a late fee (only if agreed in advance):</strong> "Payable immediately. As agreed in our contract, balances unpaid after 14 days incur a late fee of 1.5% per month."</li>
<li><strong>Friendly version for consumers:</strong> "Thank you for your business. Payment is due today; you can pay by card using the link below."</li>
</ul>
<p>Put the term in two places: the payment terms or due date field near the top, and the notes or terms section near the total. If you charge late fees, read our guide to <a href="/blog/late-payment-fees">late payment fees on invoices</a> first, because what you can charge depends on what the customer agreed and on local law.</p>

<h2>Worked example: due upon receipt vs Net 30 cash flow</h2>
<p>Here is an illustrative example with made-up numbers. A freelance web designer completes four small website updates in October, each billed at $600, for a total of $2,400.</p>
<ul>
<li><strong>Option A, Net 30:</strong> The invoices are dated October 31. Payment is due November 30. If clients pay on the due date, the designer has $0 from this work for 30 days.</li>
<li><strong>Option B, immediate terms with a printed date:</strong> Each invoice is issued the day the update is approved, with the due date set to the same day and a card payment link included. Suppose three clients pay within two days and one pays after a reminder on day 9.</li>
</ul>
<p>Under Option B, average days to payment = (2 + 2 + 2 + 9) ÷ 4 = 15 ÷ 4 = <strong>3.75 days</strong>. Under Option A, if everyone paid exactly on the due date, the average would be about 30 days from the end of the month, and longer for work finished early in October.</p>
<p>Now add a cost. Suppose the card processor charges an illustrative 2.9% + $0.30 per payment. For one $600 invoice, the fee is 0.029 × $600 + $0.30 = $17.40 + $0.30 = <strong>$17.70</strong>. Across four invoices that is 4 × $17.70 = <strong>$70.80</strong>. The designer has to decide whether getting $2,400 roughly four weeks earlier is worth about $71. For many small businesses with tight cash, it is; for others, a free bank transfer with Net 7 terms is a better balance.</p>
<p>The lesson is that the term alone did little. What sped up payment was issuing the invoice immediately, printing a clear date and making payment one click away. Our guide on how to <a href="/blog/add-payment-link-to-invoice">add a payment link to an invoice</a> walks through that step.</p>

<h2>How to get paid faster on immediate terms</h2>
<ol>
<li><strong>Agree the term before you start.</strong> Put "payment due on receipt of invoice" in your quote, estimate or contract, so the invoice confirms something already agreed.</li>
<li><strong>Invoice the moment the work is accepted.</strong> An immediate-terms invoice sent two weeks late is effectively Net 14.</li>
<li><strong>Print a real due date.</strong> Set the due date field to the invoice date or the next business day.</li>
<li><strong>Make paying effortless.</strong> Include bank details, a payment reference and, if you accept cards, a payment link.</li>
<li><strong>Remind quickly and politely.</strong> If the date passes, send a short reminder within a few days. Our <a href="/blog/payment-reminder-emails">payment reminder email templates</a> include a first, friendly nudge.</li>
<li><strong>Consider an incentive instead of a demand.</strong> For B2B clients who resist immediate terms, an <a href="/blog/early-payment-discount">early payment discount</a> such as 2/10 Net 30 can pull payments forward without sounding abrupt.</li>
</ol>

<h2>Common mistakes with due upon receipt</h2>
<ul>
<li><strong>Leaving the due date blank.</strong> The most common cause of "I thought I had 30 days."</li>
<li><strong>Using it with clients who have already agreed Net 30.</strong> Your contract terms normally prevail over a new line on an invoice.</li>
<li><strong>Sending the invoice days after the work.</strong> Immediate terms only help if the invoice is immediate too.</li>
<li><strong>Adding late fees nobody agreed to.</strong> Penalties introduced only on the invoice are easy to dispute.</li>
<li><strong>Mixing terms on one document.</strong> Writing "Payable now" in one place and "Net 15" in another confuses accounts payable and delays everything.</li>
<li><strong>Forgetting the payment instructions.</strong> A customer who is willing to pay today but cannot find your bank details will pay later.</li>
<li><strong>Assuming it applies to deposits automatically.</strong> If you need money before starting, say so explicitly with a deposit invoice or cash in advance term.</li>
</ul>

<h2>Immediate-payment invoice checklist</h2>
<ul>
<li>The term was agreed in the quote, contract or order confirmation.</li>
<li>The invoice is dated and sent the day the work or delivery is complete.</li>
<li>The payment terms field says "Due upon receipt."</li>
<li>A specific due date is printed, matching the invoice date or next business day.</li>
<li>Bank details, payment reference and any payment link are on the invoice.</li>
<li>Any late fee or interest policy matches what the customer agreed.</li>
<li>No conflicting terms appear elsewhere on the invoice.</li>
<li>A reminder date is in your calendar for a few days after the due date.</li>
</ul>

<h2>Creating a due upon receipt invoice with our generator</h2>
<p>You can build an immediate-payment invoice in a few minutes with the <a href="/invoice-generator">free invoice generator</a>. Enter your business and client details, add line items, set the due date to the same day as the invoice date, and type "Due upon receipt" plus your payment instructions in the terms and notes fields. You can also record an amount already paid, such as a deposit, so the PDF shows the remaining balance due. The generator runs in your browser and downloads a PDF; it does not email the invoice, track whether it was paid or send reminders, so keep a simple log and follow up yourself.</p>
<p>If you work with UK clients, also read our summary of the <a href="/blog/uk-late-payment-law-2026">UK late payment rules</a>, since statutory interest can apply to business-to-business debts. For more foundations like this, browse the <a href="/blog/category/invoicing-basics">invoicing basics articles</a>.</p>
`,
  },
  {
    slug: "discount-on-invoice",
    title: "How to Show a Discount on an Invoice (With Examples)",
    description:
      "Learn how to show a discount on an invoice: line-item vs invoice-level, percentage vs fixed, tax before or after discount, with worked examples and wording.",
    category: "invoicing-basics",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["early-payment-discount", "itemized-invoice", "sales-tax-on-invoices-us"],
    faqs: [
      {
        q: "How do you show a discount on an invoice?",
        a: "List the items at their normal price, then show the discount as its own line, either beside the item it applies to or below the subtotal. Label it clearly, for example Discount (10% loyalty), show it as a negative amount, and calculate tax and the total after it. The customer should be able to see the original price, the reduction and the final amount without doing any math.",
      },
      {
        q: "Is a discount applied before or after tax?",
        a: "In most cases a discount the seller gives at the time of sale is applied before tax, so tax is charged on the reduced price. Rules vary for coupons, rebates and discounts given after the sale. In the US, treatment of manufacturer coupons and similar discounts depends on the state. In India and the UK, specific GST and VAT rules apply. Check local guidance or an accountant if you are unsure.",
      },
      {
        q: "Should a discount be a percentage or a fixed amount?",
        a: "Use a percentage when the discount should scale with the order, such as 10% off for repeat customers or volume deals. Use a fixed amount for a set concession, such as $50 off a first project or a goodwill credit for a delay. Both are fine on an invoice as long as the label explains the type and reason, and the dollar value of the reduction is shown.",
      },
      {
        q: "What is the difference between a line-item discount and an invoice-level discount?",
        a: "A line-item discount reduces the price of one product or service, so it appears on or directly under that line. An invoice-level discount reduces the whole subtotal, so it appears once between the subtotal and tax. Line-item discounts are better when only some items are on sale or when items carry different tax rates. Invoice-level discounts are simpler for order-wide deals.",
      },
      {
        q: "How do I show an early payment discount on an invoice?",
        a: "An early payment discount is not taken when you issue the invoice, because you do not know yet whether the customer will pay early. Bill the full amount and state the offer in the payment terms, for example 2/10 Net 30, meaning 2% off if paid within 10 days, otherwise the full amount in 30 days. In the UK, VAT rules for prompt payment discounts require specific wording or a credit note.",
      },
      {
        q: "Can I add a discount after an invoice is sent?",
        a: "Do not edit an issued invoice to add a discount. Instead, issue a credit note that references the original invoice number and shows the discount amount and any tax adjustment. This keeps your records consistent and gives both sides a clear audit trail. In some tax systems, such as Indian GST, discounts given after the supply must meet specific conditions to reduce the taxable value.",
      },
      {
        q: "Should I show the original price if I give a discount?",
        a: "Yes, in most cases. Showing the full price and the discount separately reminds the client of the real value of your work, makes it easier to remove the discount later, and gives your bookkeeper the information needed to record revenue and discounts correctly. Showing only a reduced price makes the discount invisible, which can make future price increases look like a sudden jump.",
      },
      {
        q: "How does the free invoice generator handle discounts?",
        a: "Our generator supports one invoice-level discount, entered as a percentage or a fixed amount. It is subtracted from the subtotal before tax, the single tax rate is applied to the discounted amount, and shipping is added afterward. For a discount on just one item, enter the reduced rate on that line and mention the regular price in the description. The tool builds a PDF; it does not send or track invoices.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> To show a discount on an invoice, list items at their regular price, then add a clearly labeled discount line, either under a specific item or below the subtotal. Show the reduction as a negative amount, calculate tax on the discounted total in most cases, and state why the discount was given.</p>

<p>Discounts are easy to give and surprisingly easy to show badly. A discount that is hidden inside a lower rate, calculated after tax when it should be before, or added to an invoice that was already sent creates confusion for the customer and for your bookkeeping. This guide covers the main ways to put a discount on an invoice, how tax interacts with it, worked examples with the arithmetic shown, and the wording to use. If you are offering a reward for paying quickly, the mechanics are different; see our separate guide to the <a href="/blog/early-payment-discount">early payment discount</a>.</p>

<h2>Why show a discount on an invoice at all?</h2>
<p>You could simply charge a lower price and say nothing. Showing the discount explicitly is usually better for four reasons:</p>
<ul>
<li><strong>It protects your pricing.</strong> The client sees your standard rate and understands the reduction is a concession, not your new price.</li>
<li><strong>It makes removal easy.</strong> When a promotional or first-project discount ends, the next invoice simply leaves out one line.</li>
<li><strong>It keeps tax correct.</strong> Tax authorities generally want to see how the taxable value was reached, especially when the discount reduces the tax base.</li>
<li><strong>It helps your books.</strong> Many businesses track discounts given as a separate figure so they can see what promotions really cost.</li>
</ul>

<h2>Types of discount on an invoice</h2>
<p>Discounts differ in two ways: what they apply to (one line or the whole invoice) and how they are calculated (percentage or fixed amount). Timing matters too.</p>
<table><thead><tr><th>Discount type</th><th>How it is shown</th><th>Best for</th><th>Example label</th></tr></thead><tbody>
<tr><td>Line-item percentage</td><td>On or under the item it reduces</td><td>Sale items, bundle deals, items with different tax rates</td><td>Desk chair, 15% off</td></tr>
<tr><td>Line-item fixed</td><td>On or under the item it reduces</td><td>Set reductions on one service</td><td>Logo design, $100 first-project discount</td></tr>
<tr><td>Invoice-level percentage</td><td>One line between subtotal and tax</td><td>Loyalty, volume and order-wide promotions</td><td>Discount (10% repeat client)</td></tr>
<tr><td>Invoice-level fixed</td><td>One line between subtotal and tax</td><td>Goodwill credits, coupons</td><td>Discount ($50 goodwill credit)</td></tr>
<tr><td>Early payment (cash) discount</td><td>In the payment terms, not deducted up front</td><td>B2B clients on credit terms</td><td>2/10 Net 30</td></tr>
<tr><td>After-the-fact discount</td><td>On a credit note, not the original invoice</td><td>Rebates, complaints, volume rebates at year end</td><td>Credit note CN-012 against INV-1043</td></tr>
</tbody></table>

<h2>Line-item discount vs invoice-level discount</h2>
<h3>When to use a line-item discount</h3>
<p>Put the discount on the line when only some items are discounted, when items carry different tax rates, or when the client needs to see the net price of each item for their own records. An <a href="/blog/itemized-invoice">itemized invoice</a> with a discount on one line might look like this:</p>
<ul>
<li>Website design, 1 × $2,000 = $2,000</li>
<li>Hosting setup, 1 × $300, less 50% launch offer = $150</li>
</ul>
<h3>When to use an invoice-level discount</h3>
<p>Use a single discount line under the subtotal when the reduction applies to the whole order, such as "10% off for repeat clients" or "$75 off your next order." It keeps the invoice short and makes the total easy to follow.</p>

<h2>Percentage vs fixed discounts</h2>
<p>A percentage discount scales with the order: 10% of $500 is $50, while 10% of $5,000 is $500. A fixed discount stays the same whatever the order value. Percentages suit loyalty and volume programs; fixed amounts suit one-off concessions where you want to control exactly what you give away. Whichever you choose, always show the money value of the reduction, not just the percentage, so nobody has to calculate it.</p>
<p>If you are deciding how much discount you can afford, remember that a discount comes straight out of profit, not revenue in general. Our explainer on markup vs margin shows why a 10% discount can cut a thin margin in half.</p>

<h2>Is a discount applied before or after tax?</h2>
<p>For an ordinary discount the seller gives at the time of sale, the usual approach is to subtract the discount first and charge tax on the reduced amount. That is what most invoicing tools do by default, including ours. But the rules depend on the type of discount and the country:</p>
<ul>
<li><strong>United States.</strong> Sales tax is set by states and local governments. A seller's own discount generally reduces the taxable price, while manufacturer coupons and some rebates may not, depending on the state. Our guide to <a href="/blog/sales-tax-on-invoices-us">sales tax on US invoices</a> explains the basics, and you should confirm your state's rules.</li>
<li><strong>India (GST).</strong> Under section 15(3) of the CGST Act, a discount given before or at the time of supply is excluded from the taxable value if it is recorded on the invoice. Discounts given after the supply can reduce the value only if conditions are met, such as being agreed in advance and linked to specific invoices. See our <a href="/blog/gst-invoice-guide">GST invoice guide</a> for invoice fields.</li>
<li><strong>United Kingdom (VAT).</strong> Since April 2015, VAT on prompt payment discounts is due on the amount the customer actually pays. HMRC allows either a credit note when the discount is taken or specific wording on the original invoice. HMRC's <a href="https://www.gov.uk/guidance/vat-guide-notice-700" target="_blank" rel="noopener noreferrer">VAT guide (Notice 700)</a> is the starting point for VAT on discounts.</li>
</ul>
<p>One useful fact: with a single tax rate, a percentage discount gives the same total whether you apply it before or after tax. A fixed discount does not, as the worked example below shows. The tax amount itself also differs, which matters because that is the figure you report.</p>

<h2>Worked examples with the arithmetic</h2>
<p>All figures below are illustrative. Assume a single sales tax rate of 8%.</p>
<h3>Example 1: invoice-level percentage discount</h3>
<p>A bookkeeping firm bills a repeat client for 12 hours at $75 and a $300 setup fee.</p>
<ul>
<li>Subtotal: (12 × $75) + $300 = $900 + $300 = <strong>$1,200.00</strong></li>
<li>Discount (10% repeat client): 0.10 × $1,200 = <strong>−$120.00</strong></li>
<li>Taxable amount: $1,200 − $120 = <strong>$1,080.00</strong></li>
<li>Tax (8%): 0.08 × $1,080 = <strong>$86.40</strong></li>
<li>Total: $1,080 + $86.40 = <strong>$1,166.40</strong></li>
</ul>
<p>Check: applying the 10% after tax gives $1,200 × 1.08 = $1,296.00, then $1,296 × 0.90 = $1,166.40. Same total, as expected for a percentage discount. But the tax line would show $96.00 before the discount instead of $86.40, which is why the order still matters for reporting.</p>
<h3>Example 2: fixed discount, before vs after tax</h3>
<p>Same $1,200 subtotal with a $100 goodwill credit.</p>
<ul>
<li><strong>Before tax:</strong> $1,200 − $100 = $1,100; tax 0.08 × $1,100 = $88.00; total = $1,188.00.</li>
<li><strong>After tax:</strong> tax 0.08 × $1,200 = $96.00; $1,200 + $96 = $1,296.00; minus $100 = $1,196.00.</li>
</ul>
<p>The difference is $1,196 − $1,188 = <strong>$8.00</strong>, which is exactly the tax on the $100 discount (0.08 × $100). If the discount legitimately reduces the price, charging tax on the undiscounted amount overcharges the customer by that $8. You can double-check figures like these with the <a href="/tools/sales-tax-calculator">sales tax calculator</a>.</p>
<h3>Example 3: line-item discount plus shipping</h3>
<p>An online shop sells 3 lamps at $60 with 20% off and 2 shades at $25 at full price, plus $15 shipping.</p>
<ul>
<li>Lamps: 3 × $60 = $180; discount 0.20 × $180 = $36; net $144.00</li>
<li>Shades: 2 × $25 = <strong>$50.00</strong></li>
<li>Subtotal after line discounts: $144 + $50 = <strong>$194.00</strong></li>
<li>Tax (8%): 0.08 × $194 = <strong>$15.52</strong></li>
<li>Shipping: <strong>$15.00</strong></li>
<li>Total: $194 + $15.52 + $15 = <strong>$224.52</strong></li>
</ul>
<p>Whether shipping is taxable varies by jurisdiction; this example treats it as untaxed.</p>

<h2>How to word a discount on an invoice</h2>
<p>Good discount labels say what the discount is and why. Examples:</p>
<ul>
<li>"Discount: 10% repeat client (−$120.00)"</li>
<li>"First-project discount (−$100.00)"</li>
<li>"Volume discount, orders over 50 units: 5% (−$62.50)"</li>
<li>"Goodwill credit for delayed delivery (−$40.00)"</li>
<li>"Nonprofit rate: 15% off standard fees (−$225.00)"</li>
</ul>
<p>Add a sentence in the notes when the discount has conditions, for example "This introductory discount applies to the first invoice only." Our collection of <a href="/blog/invoice-notes-examples">invoice notes examples</a> has more wording for terms and conditions.</p>

<h2>Early payment discounts are different</h2>
<p>An early payment discount is an offer, not a reduction you take up front. You bill the full amount and state the terms, such as "2/10 Net 30" (2% off if paid within 10 days, otherwise the full amount is due in 30 days). If the client pays early and takes the discount, you record the smaller payment and the discount in your books, and in some countries you issue a credit note to adjust the tax. Do not pre-deduct it on the invoice, because you do not yet know whether the client will qualify.</p>

<h2>Adding a discount after the invoice is issued</h2>
<p>If you agree a discount after sending the invoice, do not edit and resend the original under the same number. Issue a credit note that references the original invoice, shows the discount and any tax adjustment, and reduces the balance owed. Our <a href="/blog/credit-note-guide">credit note guide</a> covers the format. Editing issued invoices breaks your numbering and audit trail, and in VAT and GST systems the original may already have been reported.</p>

<h2>Common mistakes when showing a discount on an invoice</h2>
<ul>
<li><strong>Hiding the discount in the rate.</strong> Charging $68 an hour instead of showing $75 less 10% makes the discount invisible and your standard rate unclear.</li>
<li><strong>Taking the discount after tax.</strong> For seller-given discounts, this usually overcharges tax and overstates the tax you collected.</li>
<li><strong>Showing only a percentage.</strong> Always show the money amount of the reduction.</li>
<li><strong>Pre-deducting early payment discounts.</strong> Bill the full amount and state the condition instead.</li>
<li><strong>Discounting twice.</strong> Applying a line discount and an order-wide discount to the same item without meaning to.</li>
<li><strong>Editing a sent invoice.</strong> Use a credit note for discounts agreed later.</li>
<li><strong>Unexplained discounts.</strong> A reduction with no label invites questions and makes future full-price invoices look like errors.</li>
</ul>

<h2>Invoice discount checklist</h2>
<ul>
<li>Items are listed at their regular price.</li>
<li>The discount is on the correct line, or once below the subtotal for order-wide deals.</li>
<li>The label states the type, the percentage if any, and the reason.</li>
<li>The money value of the discount is shown as a negative amount.</li>
<li>Tax is calculated on the discounted amount where that is the correct treatment.</li>
<li>Early payment offers appear in the terms, not as a deduction.</li>
<li>Any conditions or expiry dates are written in the notes.</li>
<li>Discounts agreed after issue are handled with a credit note.</li>
</ul>

<h2>Adding a discount in our invoice generator</h2>
<p>The <a href="/invoice-generator">free invoice generator</a> has one discount field for the whole invoice. You choose a percentage or a fixed amount; the tool subtracts it from the subtotal, applies your single tax rate to the discounted amount, then adds any shipping, exactly like Example 1. For a discount on one item only, enter the reduced rate on that line and write the regular price and offer in the description, such as "Hosting setup (regular $300, 50% launch offer)." Because the generator uses one tax rate per invoice, invoices that mix tax rates need separate invoices or accounting software. The PDF is built in your browser; the tool does not send invoices or track payments. Pick a layout from the <a href="/invoice-templates">invoice templates</a> that leaves the totals block easy to read.</p>
`,
  },
];
