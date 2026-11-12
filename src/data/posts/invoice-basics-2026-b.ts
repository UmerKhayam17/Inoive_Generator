import type { PostDraft } from "../blog";

export const INVOICE_BASICS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "refund-invoice",
    title: "Refund Invoice: How to Show a Refund Correctly",
    description:
      "Refund invoice explained: why a refund is shown on a credit note, how to document full and partial refunds, tax reversal, a worked sample and common mistakes.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "credit-memo-vs-credit-note",
      "credit-note-guide",
      "customer-overpayment",
    ],
    faqs: [
      {
        q: "What is a refund invoice?",
        a: "\"Refund invoice\" is the everyday name for the document that records money being returned to a customer. In proper bookkeeping it is a credit note (or credit memo in the US) that references the original invoice, shows what is being refunded and reverses any tax. The refund payment itself is then recorded against that credit note, so the paper trail runs invoice, payment, credit note, refund.",
      },
      {
        q: "Can I just edit the original invoice to show a refund?",
        a: "No. Once an invoice has been sent and recorded, it should not be changed or deleted. Editing it destroys the audit trail, can put your tax returns out of line with your records and confuses the customer, whose books still show the original amount. Leave the original invoice as it was and issue a separate credit note for the refunded amount.",
      },
      {
        q: "How do I show a partial refund on an invoice?",
        a: "Issue a credit note for only the part being refunded. List the specific items or the agreed reduction, the quantity and price, and the tax on that portion at the original rate. For example, refunding 2 of 10 items at 30.00 plus 20% VAT gives a credit of 60.00 plus 12.00 VAT, 72.00 in total. The original invoice stays unchanged.",
      },
      {
        q: "Do I need to refund the tax as well?",
        a: "Usually yes. If you charged VAT, GST or sales tax on the original sale and you refund the price, the tax on the refunded portion is normally refunded too, and you reduce the tax you owe the authority through the credit note. The rules on timing and documentation vary by country, so check local guidance. This is general information, not tax advice.",
      },
      {
        q: "What is the difference between a refund and a credit?",
        a: "A refund returns money to the customer, by bank transfer, card reversal or cash. A credit leaves the money with you as a balance the customer can use against future invoices. Both start with a credit note. The difference is what happens next: a refund payment goes out, or the credit is applied to the next invoice. Agree which the customer wants before you process it.",
      },
      {
        q: "Should a refund be shown as a negative invoice?",
        a: "Some software lets you raise an invoice with minus amounts, and some tax systems accept it if it references the original invoice. But a document titled \"Credit Note\" is clearer for customers and accountants, and it is the format VAT and GST rules are written around. If you do use a negative invoice, make sure it references the original invoice number and date.",
      },
    ],
    content: `
<p>There is no special "refund invoice" in accounting. When you give money back to a customer, you leave the original invoice untouched, issue a credit note (called a credit memo in the US) that references it, and then record the refund payment against that credit note. That is how you show a refund correctly: the invoice records the sale, the credit note reverses part or all of it, and your bank record shows the money going back.</p>

<p>People search for a refund invoice because the customer, a marketplace or their own bookkeeping needs a document showing the money went back. This guide covers full refunds, partial refunds, how tax is reversed, a worked sample with the math, and the mistakes that leave your books out of balance. It is general information, not tax advice.</p>

<h2>Why a refund needs a credit note, not an edited invoice</h2>
<p>Once an invoice is sent, it is part of your records and usually part of a tax return. If you edit it to a lower figure or delete it:</p>
<ul>
<li>your invoice numbering has a gap or an altered entry, which auditors and tax inspectors notice;</li>
<li>tax already reported on the original amount no longer matches your records;</li>
<li>the customer's books still show the original invoice, so their records and yours disagree.</li>
</ul>
<p>A credit note fixes all three. It has its own number, its own date, and a clear reference to the invoice it adjusts. In VAT systems it is also the document that allows both sides to adjust the tax. <a href="https://www.gov.uk/guidance/vat-guide-notice-700" target="_blank" rel="noopener noreferrer">HMRC's VAT guide</a>, for example, sets out what a UK credit note must show, including the original invoice number and date. If you are unsure whether to call it a credit note or credit memo, they are the same document; see <a href="/blog/credit-memo-vs-credit-note">credit memo vs credit note</a>.</p>

<h2>The refund paper trail, step by step</h2>
<ol>
<li><strong>Original invoice.</strong> Already issued and recorded, for example INV-2026-0410.</li>
<li><strong>Payment received.</strong> The customer paid, so the invoice shows a zero balance.</li>
<li><strong>Refund agreed.</strong> Goods returned, service cancelled, or a price reduction agreed. Note the reason.</li>
<li><strong>Credit note issued.</strong> CN-2026-0032, referencing INV-2026-0410, for the refunded amount plus tax.</li>
<li><strong>Refund paid.</strong> Money goes back by the same method where possible, and the payment is recorded against the credit note.</li>
<li><strong>Balance check.</strong> The customer's account is back to zero: invoice minus payment, minus credit note, plus refund equals zero.</li>
</ol>
<p>If you skip step 4 and just send money back, your books show a sale that never reversed and an unexplained payment out. If you do step 4 but not step 5, the customer has a credit balance on account, which is fine only if that is what was agreed.</p>

<h2>Full refund: worked example</h2>
<p>A customer paid invoice INV-2026-0410 for a training course: £400.00 plus 20% VAT = £480.00. The course is cancelled and the customer wants all their money back.</p>
<p><strong>CREDIT NOTE CN-2026-0032</strong> | Date: 6 November 2026 | Relates to invoice INV-2026-0410 dated 12 October 2026<br>
Reason: Course cancelled by supplier. Full refund.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>One-day bookkeeping course, 20 November (cancelled)</td><td>1</td><td>£400.00</td><td>£400.00</td></tr>
<tr><td colspan="3">VAT 20%</td><td>£80.00</td></tr>
<tr><td colspan="3"><strong>Total credited</strong></td><td><strong>£480.00</strong></td></tr>
<tr><td colspan="3">Refunded by bank transfer on 7 November 2026</td><td>£480.00</td></tr>
<tr><td colspan="3"><strong>Balance</strong></td><td><strong>£0.00</strong></td></tr>
</tbody></table>
<p>The supplier's output VAT falls by £80 in the period the credit note is issued, and a VAT-registered customer reduces the input VAT they reclaimed by the same £80.</p>

<h2>Partial refund: worked example</h2>
<p>An online shop invoiced 10 ceramic mugs at $18.00 each plus 7% sales tax: 10 x $18 = $180.00, tax $12.60, total $192.60. Two arrive broken and the customer wants a refund for those two only.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>Ceramic mug, speckled glaze (arrived broken)</td><td>2</td><td>$18.00</td><td>$36.00</td></tr>
<tr><td colspan="3">Sales tax 7%</td><td>$2.52</td></tr>
<tr><td colspan="3"><strong>Total refund</strong></td><td><strong>$38.52</strong></td></tr>
</tbody></table>
<p>Check: the corrected sale is 8 mugs, 8 x $18 = $144.00, tax $10.08, total $154.08. $192.60 minus $38.52 = $154.08. When the remaining balance equals what the corrected invoice would have been, the refund is right.</p>

<h3>Refunding a goodwill amount, not specific items</h3>
<p>Sometimes you refund a flat amount as compensation, say $25 off a late job. Describe it plainly on the credit note ("Goodwill reduction for late delivery, agreed 5 November") and work out the tax portion. If the $25 is the tax-inclusive figure and the rate is 20%, the net is $25 / 1.20 = $20.83 and the tax is $4.17. Whether tax is adjusted on goodwill payments depends on whether it is a genuine reduction in the price of the supply, so check local rules for larger amounts.</p>

<h2>Refund vs credit on account</h2>
<table><thead><tr><th>Option</th><th>What happens</th><th>Best for</th></tr></thead><tbody>
<tr><td>Refund</td><td>Money goes back to the customer</td><td>One-off buyers, cancelled orders, consumer sales</td></tr>
<tr><td>Credit on account</td><td>Credit note is applied to the next invoice</td><td>Regular B2B customers who will order again</td></tr>
<tr><td>Partial of each</td><td>Some refunded, rest held as credit</td><td>Negotiated settlements</td></tr>
</tbody></table>
<p>Always confirm in writing which one the customer wants. When a customer has simply paid too much, rather than returned something, the process is slightly different; see <a href="/blog/customer-overpayment">customer overpayment: refund or credit</a>.</p>

<h2>Card refunds, marketplaces and chargebacks</h2>
<ul>
<li><strong>Card payments.</strong> Refund to the same card where possible. Processing fees on the original payment are often not returned by the card processor, so the refund costs you the fee; build that into your <a href="/blog/return-policy-template">return policy</a>.</li>
<li><strong>Marketplaces.</strong> Platforms usually generate their own refund records. You still need a credit note in your own books if you issued your own invoice.</li>
<li><strong>Chargebacks.</strong> A chargeback is a forced reversal by the card issuer, not a refund you chose. Do not also refund the customer directly, or you pay twice. Our guide on <a href="/blog/how-to-handle-chargebacks">handling chargebacks</a> explains the process.</li>
</ul>

<h2>What to include on a refund credit note</h2>
<ul>
<li>Title "Credit Note" (or "Credit Memo")</li>
<li>Credit note number from a separate series, and the date</li>
<li>Your details and the customer's details, with tax IDs if required</li>
<li>Original invoice number and date</li>
<li>Reason for the refund</li>
<li>Items or amount refunded, quantity, unit price</li>
<li>Tax reversed, at the original rate</li>
<li>Total refunded, method and date of refund</li>
</ul>
<p>Some businesses prefer to show these figures as minus amounts on an invoice-style layout. It can work, but it has drawbacks; our guide to <a href="/blog/negative-invoice">negative invoices</a> explains when that format is acceptable.</p>

<h2>Refund wording you can use</h2>
<p>A short, plain reason on the credit note and in the covering email prevents follow-up questions. Some examples:</p>
<ul>
<li>"Full refund: order cancelled by customer within the cancellation period."</li>
<li>"Partial refund for 2 items returned damaged in transit (see photos received 4 Nov)."</li>
<li>"Refund of overcharge: hourly rate billed at $85 instead of agreed $75 for 12 hours (12 x $10 = $120)."</li>
<li>"Refund of unused prepaid sessions: 3 of 10 sessions at $50."</li>
</ul>
<p>Covering email: "Hi Sam, as agreed, we have issued credit note CN-2026-0032 against invoice INV-2026-0410 and refunded £480.00 to your account today. It may take one to three working days to appear. Please let us know if you need anything else."</p>

<h2>Refunds across accounting periods</h2>
<p>If the original sale was in one month or VAT quarter and the refund happens in the next, do not go back and change the earlier period. The credit note is dated when it is issued, and the reduction in sales and tax is recorded in the period the credit note falls in. The earlier return stays as filed. This keeps your filed returns consistent with your records and is the approach most VAT and GST systems expect, though some have time limits for issuing credit notes, so check local guidance.</p>

<h2>Common mistakes</h2>
<ul>
<li>Deleting or editing the original invoice.</li>
<li>Refunding the net price but forgetting the tax, or reversing tax at today's rate instead of the rate on the original invoice.</li>
<li>Issuing the credit note but never recording the refund payment, leaving a phantom credit on the customer's account.</li>
<li>Refunding a customer who also filed a chargeback.</li>
<li>No reason on the credit note, so nobody remembers why six months later.</li>
<li>Reusing the invoice number for the credit note. Credit notes need their own sequence.</li>
</ul>

<p>To produce the credit note, open our <a href="/invoice-generator">invoice generator</a>, set the title to "Credit Note," add the original invoice reference and the refunded lines, then download it as a PDF. It is free and there is no account to create.</p>
`,
  },
  {
    slug: "negative-invoice",
    title: "Negative Invoice: Can an Invoice Have a Minus Total?",
    description:
      "Negative invoice explained: when an invoice can show a minus total, why a credit note is usually better, negative line items, a worked sample and tax rules.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "refund-invoice",
      "credit-note-guide",
      "zero-dollar-invoice",
    ],
    faqs: [
      {
        q: "Can an invoice have a negative total?",
        a: "Technically yes, many invoicing systems will produce one, and it means the seller owes the customer money. But an invoice is a request for payment, so a minus total is confusing for most customers and their accounts payable systems. When the overall amount is in the customer's favour, the clearer document is a credit note that references the original invoice.",
      },
      {
        q: "Is a negative invoice the same as a credit note?",
        a: "They do the same job, reducing what a customer owes, but they are formatted differently. A credit note is titled as a credit and normally shows positive figures that are understood as reductions. A negative invoice is titled as an invoice and shows minus figures. Many tax systems treat a document that amends and specifically refers to an earlier invoice as a valid correction, but a credit note is the format most rules and buyers expect.",
      },
      {
        q: "Can I have negative line items on an invoice?",
        a: "Yes, and it is common. Discounts, deposits already paid, trade-in allowances and credits carried forward are often shown as negative lines on an invoice whose overall total is still positive. That is perfectly normal. The problem only arises when the negatives outweigh the positives and the invoice total itself goes below zero.",
      },
      {
        q: "What should I do if a customer's credits exceed the next invoice?",
        a: "Apply credits up to the value of the invoice so the balance due is zero, and carry the remaining credit forward on the customer's statement, or refund it if the customer prefers. For example, a 300.00 credit against a 220.00 invoice leaves 0.00 due and 80.00 of credit remaining. This avoids issuing an invoice with a minus total.",
      },
      {
        q: "How does accounting software handle negative invoices?",
        a: "Some packages block invoices with a negative total and ask you to create a credit note instead. Others allow them and record them like a credit note, reducing receivables and revenue. If your software allows both, use the credit note function; it keeps credit notes in their own numbering series and makes the customer's statement easier to read.",
      },
    ],
    content: `
<p>An invoice can have a minus total, and plenty of software will let you create one, but it is rarely the best choice. A negative invoice means the seller owes the customer money, which contradicts what an invoice is: a request for payment. In almost every situation where the total would be below zero, the cleaner document is a credit note that references the original invoice.</p>

<p>That said, negative <em>line items</em> on an invoice with a positive total are completely normal. This guide separates the two, explains when a negative invoice is acceptable, how tax rules treat it, and shows worked samples of both formats so you can pick the one your customer and accountant will accept.</p>

<h2>Negative line items vs a negative invoice total</h2>
<table><thead><tr><th>Situation</th><th>Normal?</th><th>Example</th></tr></thead><tbody>
<tr><td>Discount line</td><td>Yes</td><td>"Loyalty discount 10%: -$45.00"</td></tr>
<tr><td>Deposit already paid</td><td>Yes</td><td>"Less deposit received 1 Sept: -$500.00"</td></tr>
<tr><td>Credit from an earlier credit note</td><td>Yes</td><td>"Credit applied, CN-0031: -$60.00"</td></tr>
<tr><td>Trade-in or part-exchange</td><td>Yes</td><td>"Part-exchange allowance: -$1,200.00"</td></tr>
<tr><td>Overall total below zero</td><td>Possible, but usually better as a credit note</td><td>Returns of $800 against new sales of $300, total -$500</td></tr>
</tbody></table>
<p>For layouts of the first two, see our guides on <a href="/blog/discount-on-invoice">showing a discount on an invoice</a> and on <a href="/blog/deposit-invoice">deposit invoices</a>.</p>

<h2>Why a minus total causes problems</h2>
<ul>
<li><strong>Accounts payable systems</strong> are built to pay invoices, not receive money from them. A negative invoice may be rejected, keyed as positive by mistake, or sit in an exceptions queue.</li>
<li><strong>Customer confusion.</strong> "Invoice" at the top with "Total due: -$500" leaves people unsure whether they owe money or are owed it.</li>
<li><strong>Numbering.</strong> If the negative invoice uses your invoice sequence, your sales ledger mixes sales and reversals, which makes reporting harder.</li>
<li><strong>Tax documentation.</strong> VAT and GST rules are written around credit notes. In the UK, <a href="https://www.gov.uk/guidance/vat-guide-notice-700" target="_blank" rel="noopener noreferrer">HMRC's VAT guide</a> describes what a credit note must contain to adjust VAT. EU rules treat a document that amends and specifically refers to the original invoice as part of the invoicing record, so a negative invoice can work there, but only if it clearly references the invoice it corrects.</li>
</ul>
<p>The practical rule: if the total is below zero, issue a credit note. Our <a href="/blog/credit-note-guide">credit note guide</a> covers every field.</p>

<h2>When a negative invoice is acceptable</h2>
<ul>
<li><strong>Your software only supports invoices,</strong> not credit notes, and your accountant agrees. Title it clearly, for example "Credit invoice," and reference the original.</li>
<li><strong>Self-billing or platform statements,</strong> where the buyer or platform generates the document and their system uses negative entries for reversals.</li>
<li><strong>Some EU and Nordic practice,</strong> where a "credit invoice" with minus amounts is a familiar format to accountants.</li>
<li><strong>Consolidated monthly billing,</strong> where returns in one month exceed new orders, and both parties have agreed that the net figure will be carried as a credit.</li>
</ul>
<p>Even then, the document should say what it corrects, why, and whether the money will be refunded or credited.</p>

<h2>Worked example: the same correction two ways</h2>
<p>A wholesaler invoiced a retailer on invoice INV-2026-0877: 50 units at $24.00 = $1,200.00 plus 5% tax $60.00 = $1,260.00. The retailer returns 20 units.</p>

<h3>Option A: credit note (recommended)</h3>
<p><strong>CREDIT NOTE CN-2026-0045</strong>, referencing INV-2026-0877</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>Returned units, item SKU 4410</td><td>20</td><td>$24.00</td><td>$480.00</td></tr>
<tr><td colspan="3">Tax 5%</td><td>$24.00</td></tr>
<tr><td colspan="3"><strong>Total credit</strong></td><td><strong>$504.00</strong></td></tr>
</tbody></table>

<h3>Option B: negative invoice</h3>
<p><strong>CREDIT INVOICE INV-2026-0912</strong>, "Correction to invoice INV-2026-0877 dated 3 October 2026"</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>Returned units, item SKU 4410</td><td>-20</td><td>$24.00</td><td>-$480.00</td></tr>
<tr><td colspan="3">Tax 5%</td><td>-$24.00</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>-$504.00</strong></td></tr>
</tbody></table>
<p>Both give the same result: $1,260.00 minus $504.00 leaves $756.00, which equals 30 units x $24 = $720 plus $36 tax. Option A is clearer to most buyers and keeps your invoice sequence for sales only.</p>

<h2>When credits exceed the next invoice</h2>
<p>A common trigger for negative totals is applying a large credit to a small invoice. Say a customer holds a $300 credit and your next invoice is $220. Instead of a total of -$80:</p>
<table><thead><tr><th>Line</th><th>Amount</th></tr></thead><tbody>
<tr><td>Services, November</td><td>$220.00</td></tr>
<tr><td>Credit applied from CN-2026-0040 (partial)</td><td>-$220.00</td></tr>
<tr><td><strong>Balance due</strong></td><td><strong>$0.00</strong></td></tr>
<tr><td>Remaining credit on account</td><td>$80.00</td></tr>
</tbody></table>
<p>The invoice shows nothing to pay, and the remaining $80 stays on the customer's statement or is refunded. That kind of invoice is a valid zero-total invoice; see <a href="/blog/zero-dollar-invoice">when to send a $0 invoice</a>. If the customer wants the $80 back, follow the steps in our guide to <a href="/blog/refund-invoice">showing a refund</a>.</p>

<h2>How it is recorded</h2>
<p>Whether you issue a credit note or a negative invoice, the accounting entry is the same: reduce sales (or sales returns), reduce tax payable and reduce accounts receivable. The difference is only in presentation and numbering. Keeping credit notes in their own series (CN-) means your reports can show gross sales and returns separately, which is useful for spotting product or service problems.</p>

<h2>Negative invoices in self-billing and marketplace statements</h2>
<p>Negative totals appear most often on documents the seller did not write. Under self-billing, the customer prepares the invoice on the supplier's behalf, and its system may use negative lines for returns or deductions. Marketplaces and delivery platforms issue statements where fees, refunds and chargebacks are shown as minus figures, and in a quiet week the net figure can go below zero. If you receive one of these, do not treat it as an error automatically: check the agreement that governs it, reconcile each negative line to an order or fee, and record the net effect as a reduction of income or an expense, as your accountant advises.</p>

<h2>Quantities, prices and signs: getting the math right</h2>
<p>A frequent error on credit documents is the double negative. If you enter a quantity of -20 and a price of -$24.00, the line amount becomes +$480.00, and your "credit" actually increases the customer's bill. The rule is to put the minus sign in one place only:</p>
<table><thead><tr><th>Quantity</th><th>Unit price</th><th>Line amount</th><th>Correct?</th></tr></thead><tbody>
<tr><td>-20</td><td>$24.00</td><td>-$480.00</td><td>Yes</td></tr>
<tr><td>20</td><td>-$24.00</td><td>-$480.00</td><td>Yes, but less clear</td></tr>
<tr><td>-20</td><td>-$24.00</td><td>+$480.00</td><td>No</td></tr>
</tbody></table>
<p>On a document titled "Credit Note," you can avoid signs completely: positive quantities and prices, with the title explaining that the total is a credit. Tax should follow the same sign as the line it relates to, and should use the rate on the original invoice even if the rate has since changed.</p>

<h2>What to tell the customer</h2>
<p>Whichever format you use, send a short covering note: "We have issued a credit of $504.00 against invoice INV-2026-0877 for the 20 returned units. Your revised balance is $756.00." Customers act on the explanation, not on the sign of a number in a PDF.</p>

<h2>Negative invoice or debit note from the customer?</h2>
<p>Sometimes the customer, not the seller, starts the process. A buyer who receives short delivery or damaged goods may send the supplier a debit note claiming a reduction. The supplier checks the claim and, if it agrees, issues a credit note in response. Neither side should issue a negative invoice in this situation. The debit note is the buyer's claim; the credit note is the seller's acceptance, and the two documents together give both sets of books a clean record. If the supplier disagrees, the debit note simply remains a disputed claim until resolved, and the original invoice stands.</p>
<p>The same logic applies to deductions taken without notice: if a customer pays $756 against a $1,260 invoice and says "we deducted the returns," issue the credit note so your ledger matches theirs.</p>

<h2>Common mistakes</h2>
<ul>
<li>Sending a negative invoice with no reference to the original invoice.</li>
<li>Using negative quantities and negative prices on the same line, which produces a positive amount.</li>
<li>Applying more credit than the invoice total and leaving a minus balance due.</li>
<li>Correcting a mistake with a negative invoice when the original should be credited in full and reissued; our guide on <a href="/blog/how-to-correct-an-invoice">correcting an invoice mistake</a> covers when to do each.</li>
<li>Confusing a negative invoice with a <a href="/blog/debit-note-vs-credit-note">debit note</a>, which increases rather than reduces the amount owed.</li>
</ul>

<p>Our <a href="/invoice-generator">invoice generator</a> handles both formats: add negative lines for discounts or credits applied, or retitle the document "Credit Note" for a full reversal. It is free, needs no sign-up, and exports straight to PDF.</p>
`,
  },
  {
    slug: "zero-dollar-invoice",
    title: "Zero-Dollar Invoice: When to Send a $0 Invoice",
    description:
      "Zero-dollar invoice guide: when a $0 invoice makes sense (free work, warranty, prepaid, credits), how to word it, a sample layout and records to keep.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "negative-invoice",
      "paid-invoice-template",
      "discount-on-invoice",
    ],
    faqs: [
      {
        q: "Why would anyone send a zero-dollar invoice?",
        a: "To document work or goods supplied without charge. Typical reasons are warranty repairs, free samples, pro bono work, a trial period, a job fully prepaid by deposit, or an invoice fully offset by a credit. The $0 invoice shows what was delivered and what it would normally cost, keeps your numbering and job records complete, and tells the client nothing is due.",
      },
      {
        q: "Should a $0 invoice show the full price?",
        a: "Usually yes. Showing the normal price and then a matching discount or credit line, such as \"Pro bono discount 100%\", communicates the value of what you gave. It also supports future pricing conversations and makes it easier to track how much free work you do. A blank invoice with only 0.00 lines tells the client very little.",
      },
      {
        q: "Does a zero-dollar invoice need an invoice number?",
        a: "Yes. Give it the next number in your normal sequence. Skipping zero-value jobs creates gaps between your job records and invoices, and keeping every invoice in one sequence is simpler to audit. Some businesses use a separate prefix for no-charge documents, but the main point is that every number is accounted for.",
      },
      {
        q: "Is there tax on a free item or service?",
        a: "It depends on the jurisdiction and the circumstances. Free samples, gifts and warranty work can have specific VAT, GST or sales tax rules, and in some systems giving away goods that you bought with tax reclaimed can trigger a tax charge above certain values. Check your local tax guidance or an accountant. This is general information, not tax advice.",
      },
      {
        q: "Should I mark a $0 invoice as paid?",
        a: "It is clearer to write \"No payment due\" or \"Balance due: 0.00\" than \"Paid\", because no money changed hands. The exception is a job that was fully prepaid: there, the invoice shows the full price, the prepayment as a deduction, and a zero balance, and marking it \"Paid in full by deposit on [date]\" is accurate.",
      },
    ],
    content: `
<p>A zero-dollar invoice records goods or services delivered with nothing left to pay. You send a $0 invoice when the work was free (warranty, pro bono, a trial or a sample), when it was fully prepaid, or when a credit covers the whole amount. It is not a pointless document: it records what was delivered, keeps your invoice numbers and job records in step, and gives the client a clear statement that no payment is due.</p>

<p>This guide covers the common reasons to send a $0 invoice, how to word it so it shows the value you gave, a filled-in sample, tax and record-keeping points, and the mistakes to avoid.</p>

<h2>When a zero-dollar invoice makes sense</h2>
<table><thead><tr><th>Situation</th><th>Why send a $0 invoice</th><th>Typical line wording</th></tr></thead><tbody>
<tr><td>Warranty repair</td><td>Records the work under warranty and the parts used</td><td>"Replacement pump, covered by 12-month warranty"</td></tr>
<tr><td>Pro bono or charity work</td><td>Shows the value donated</td><td>"Pro bono discount 100%"</td></tr>
<tr><td>Free trial or first session</td><td>Sets the price expectation for paid work</td><td>"Introductory session, no charge"</td></tr>
<tr><td>Free samples</td><td>Documents what was sent; may be needed for shipping</td><td>"Samples, no commercial value"</td></tr>
<tr><td>Fully prepaid job</td><td>Final invoice for the supply, showing the deposit</td><td>"Less payment received in advance"</td></tr>
<tr><td>Credit covers the invoice</td><td>Applies a credit note without leaving a balance</td><td>"Credit applied from CN-0040"</td></tr>
<tr><td>Fixing a billing error goodwill</td><td>Waives a charge while documenting it</td><td>"Charge waived as goodwill"</td></tr>
<tr><td>Retainer month with no extra work</td><td>Monthly record for clients who want one per period</td><td>"Covered by annual retainer"</td></tr>
</tbody></table>

<h2>How to word it: show the value, then the reduction</h2>
<p>The most useful $0 invoices list the normal price and then cancel it with a clear line. Compare:</p>
<ul>
<li><strong>Weak:</strong> "Logo consultation: $0.00." The client learns nothing about what it is worth.</li>
<li><strong>Strong:</strong> "Logo consultation, 2 hours at $90: $180.00. Introductory discount 100%: -$180.00. Balance due: $0.00."</li>
</ul>
<p>The strong version tells the client the work has a real price, makes future invoices less of a surprise and gives you an accurate record of how much free work you are doing. For other ways to present reductions, see <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a>.</p>

<h2>Sample zero-dollar invoice: warranty call-out</h2>
<p><strong>INVOICE INV-2026-0533</strong> | Date: 9 November 2026<br>
Job: Boiler fault, 18 Park Lane. Original installation invoice INV-2026-0198, dated 2 May 2026. Warranty: 12 months parts and labour.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Call-out and diagnosis</td><td>1</td><td>$85.00</td><td>$85.00</td></tr>
<tr><td>Labour, replace diverter valve</td><td>1.5 hrs</td><td>$70.00</td><td>$105.00</td></tr>
<tr><td>Diverter valve (part no. DV-22)</td><td>1</td><td>$64.00</td><td>$64.00</td></tr>
<tr><td>Warranty cover, INV-2026-0198</td><td></td><td></td><td>-$254.00</td></tr>
<tr><td colspan="3"><strong>Balance due</strong></td><td><strong>$0.00</strong></td></tr>
</tbody></table>
<p>The math: 1.5 x $70 = $105; $85 + $105 + $64 = $254; minus $254 warranty cover = $0.00. Footer: "No payment due. Work carried out under warranty." This record is useful later: if the same fault recurs after the warranty ends, you and the client both have the history.</p>

<h3>Sample: fully prepaid job</h3>
<p>A photographer took a $1,200 payment upfront for a shoot. After delivery, the final invoice shows "Event photography, 6 hours: $1,200.00. Less payment received 1 October: -$1,200.00. Balance due: $0.00. Paid in full." Here "paid" is accurate because money did change hands; our <a href="/blog/paid-invoice-template">paid invoice template</a> shows that layout in full.</p>

<h2>Step by step: creating a $0 invoice</h2>
<ol>
<li><strong>Use your normal invoice number sequence,</strong> so every job has a number.</li>
<li><strong>List items at their normal price</strong> with quantities and rates.</li>
<li><strong>Add the reducing line:</strong> warranty, discount, deposit received or credit applied, with a reference where one exists.</li>
<li><strong>Check tax.</strong> If tax applies to the supply despite it being free, or to a fully prepaid supply, show it correctly. Otherwise show no tax.</li>
<li><strong>Make the status clear:</strong> "Balance due: $0.00" and "No payment due."</li>
<li><strong>Send and file it</strong> with the job record.</li>
</ol>
<p>Before sending, a quick pass through our <a href="/blog/invoice-checklist">invoice checklist</a> catches missing client details or dates, which matter just as much on a $0 invoice.</p>

<h2>Tax points to check</h2>
<p>Free supplies are a grey area in many tax systems. Some points worth checking with your local guidance or accountant:</p>
<ul>
<li><strong>Gifts and samples of goods.</strong> Some VAT and GST systems charge tax on business gifts above a value limit, or on goods taken from stock for free use.</li>
<li><strong>Warranty work.</strong> Often treated as part of the original sale, so no new tax arises, but manufacturer-reimbursed warranty work can be different.</li>
<li><strong>Prepaid jobs.</strong> Tax is usually due when payment was received or when the supply happened, whichever rule applies locally. The $0 balance does not mean $0 tax.</li>
<li><strong>Customs.</strong> Free samples shipped abroad still need a value on customs paperwork, usually a commercial or proforma invoice stating "no commercial value" alongside a declared value.</li>
</ul>
<p>The IRS lists invoices among the <a href="https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" target="_blank" rel="noopener noreferrer">supporting documents businesses should keep</a>, so a $0 invoice is a useful part of the record even when no income results. This section is general information, not tax advice.</p>

<h2>$0 invoice vs negative invoice vs credit note</h2>
<p>A $0 invoice says "nothing to pay." A credit note says "we are reducing what you owe on an earlier invoice." A negative invoice says "we owe you." If applying a credit would take an invoice below zero, cap it at zero and carry the rest forward, as shown in our guide to <a href="/blog/negative-invoice">negative invoices</a>. If you are cancelling an invoice you already sent, use a credit note, not a new $0 invoice; see <a href="/blog/how-to-void-an-invoice">how to void an invoice</a>.</p>

<h2>Why sending a $0 invoice is worth the effort</h2>
<p>It can feel unnecessary to send paperwork for free work, but there are solid reasons to do it:</p>
<ul>
<li><strong>Complete job records.</strong> Every job, visit or delivery has an invoice number, so you can look up any job by number and nothing falls through the cracks.</li>
<li><strong>Perceived value.</strong> Clients who see "Value $254.00, covered by warranty" understand what they received. Clients who see nothing assume it cost you nothing.</li>
<li><strong>Warranty and liability history.</strong> A dated record of what was done, with parts and serial numbers, protects you if there is a later claim.</li>
<li><strong>Tracking your give-aways.</strong> Totalling the discount lines on $0 invoices shows how much free or goodwill work you do each year, which helps with pricing decisions.</li>
<li><strong>Client systems.</strong> Some business clients need an invoice for every delivery, even free ones, to receive items into stock or close a purchase order.</li>
</ul>

<h2>Covering email for a $0 invoice</h2>
<p>Keep it short and make the zero balance obvious so nobody tries to pay it: "Hi Jordan, attached is invoice INV-2026-0533 for yesterday's boiler repair. This was covered in full under the 12-month warranty on your May installation, so there is nothing to pay. The invoice shows the parts and work for your records." If the email subject says "Invoice," add "no payment due" to it as well, for example "Invoice INV-2026-0533 (warranty, no payment due)."</p>

<h2>$0 invoices for subscriptions and retainers</h2>
<p>Subscription and retainer businesses often produce $0 invoices automatically, for a free trial month, a period fully covered by credits, or a paused plan. That is fine as long as the invoice explains why the amount is zero. A line such as "Plan paused 1 to 30 November at customer request" prevents a support ticket asking whether billing has broken.</p>

<p>Pro bono work deserves a special mention. Charities and community groups often appreciate an invoice showing the full value with a 100% discount, because it lets them report the donated services to their board or funders. Ask whether they want one; some prefer a short letter confirming the value instead.</p>

<h2>Common mistakes</h2>
<ul>
<li>Skipping the invoice number because "it's free," leaving a gap between jobs and invoices.</li>
<li>Showing all lines at $0.00 so the value of the work is invisible.</li>
<li>Marking a free job "paid," which implies money was received.</li>
<li>Assuming there is no tax on any free supply.</li>
<li>Using a $0 invoice to cancel a previous invoice instead of a credit note.</li>
</ul>

<p>You can build a $0 invoice in our <a href="/invoice-generator">free invoice generator</a> by adding your normal lines and a matching discount or deposit line, then download it as a PDF. No account or sign-up is needed.</p>
`,
  },
  {
    slug: "invoicing-individual-vs-company",
    title: "Invoicing an Individual vs a Company: Key Differences",
    description:
      "Invoicing an individual vs a company: what changes in customer details, tax, PO numbers, payment terms and consumer rules, with side-by-side sample invoices.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "invoicing-in-usd-pakistan-india",
      "po-number-on-invoice",
      "how-to-invoice-without-a-business",
    ],
    faqs: [
      {
        q: "What details do I need to invoice an individual?",
        a: "The person's full name and a postal or billing address are enough in most cases, along with an email for delivery. You do not need a tax ID. Make the description easy for a non-specialist to understand, state the payment methods you accept clearly, and show prices including any tax, because consumers think in total prices rather than net amounts.",
      },
      {
        q: "What extra details does a company invoice need?",
        a: "Use the company's full legal name, not a trading or brand name, plus its billing address. Add the customer's purchase order number if they gave one, the name or department of the person who ordered, and their tax ID where your tax system requires it, for example a VAT number for EU cross-border services or a GSTIN in India. Missing a PO number is one of the most common reasons company invoices are paid late.",
      },
      {
        q: "Should I invoice the employee or the company?",
        a: "Invoice the company if the company is your customer, even if an individual employee booked the work. Put the employee's name as \"Attention\" or contact. Invoicing the employee personally makes it harder for them to get reimbursed and may mean the company's finance team will not process it. Only invoice the individual if they are personally responsible for paying.",
      },
      {
        q: "Do I charge VAT differently to individuals and companies?",
        a: "Within one country, usually not: a VAT-registered business charges VAT to both. The difference appears in cross-border services. Supplies of many services to a business customer in another country fall under reverse charge rules, so you do not charge your VAT, while the same service to a private individual abroad may be taxed differently. The rules are country-specific, so check before you invoice.",
      },
      {
        q: "Can I use Net 30 payment terms with individual customers?",
        a: "You can, but it is less common and riskier. Individuals usually expect to pay on receipt, by card or at the time of the service, and collecting from them is harder than from a business. Many small businesses take a deposit and use due-on-receipt terms for individuals, while offering Net 15 or Net 30 to established company customers.",
      },
    ],
    content: `
<p>Picture two invoices for the same work: a website refresh for Maria Gomez, a self-employed yoga teacher paying from her own pocket, and the same job for Northbay Wellness Ltd, a clinic with an accounts payable team. The work is identical, but the invoices should not be. Invoicing an individual vs a company changes the customer details you need, how tax is shown, whether a purchase order is required, the payment terms you can expect and the consumer rules that may apply.</p>

<p>This guide sets out those differences field by field, shows side-by-side sample invoices, and covers the edge cases, such as an employee booking on behalf of their company, or a sole trader who is legally both a person and a business.</p>

<h2>Invoicing an individual vs a company at a glance</h2>
<table><thead><tr><th>Field or practice</th><th>Individual (consumer)</th><th>Company (business)</th></tr></thead><tbody>
<tr><td>Customer name</td><td>Full personal name</td><td>Full legal company name, plus contact person</td></tr>
<tr><td>Address</td><td>Home or billing address</td><td>Registered or billing address (ask which)</td></tr>
<tr><td>Customer tax ID</td><td>Not needed</td><td>Often needed (VAT number, GSTIN, NTN/STRN, TRN)</td></tr>
<tr><td>PO number</td><td>Rare</td><td>Often mandatory</td></tr>
<tr><td>Price display</td><td>Tax-inclusive total front and centre</td><td>Net, tax and gross shown separately</td></tr>
<tr><td>Payment terms</td><td>Due on receipt, deposit upfront</td><td>Net 15, Net 30 or as per contract</td></tr>
<tr><td>Payment methods</td><td>Card, payment link, mobile wallet</td><td>Bank transfer, ACH, sometimes card</td></tr>
<tr><td>Consumer protection rules</td><td>Often apply (cancellation, refunds)</td><td>Generally do not</td></tr>
<tr><td>Delivery</td><td>Email to the person</td><td>Email to an AP inbox or upload to a supplier portal</td></tr>
</tbody></table>

<h2>Invoicing an individual</h2>
<h3>Customer details</h3>
<p>A full name and billing address are enough. Do not ask for an ID number unless the law in your country requires it for a specific transaction. An email address or phone number makes delivery and reminders easier.</p>
<h3>Price and tax presentation</h3>
<p>Consumers focus on the total. Show the amount payable clearly and, if you are registered for VAT or GST, make sure the tax is included in that figure. In many countries, including the UK and EU states, prices displayed to consumers are expected to include VAT, so a quote of "£500" that turns into "£500 plus VAT" on the invoice will cause a dispute.</p>
<h3>Payment terms and methods</h3>
<p>Individuals rarely run payment cycles. Due on receipt, or payment at the time of service, is normal, and a deposit before work starts reduces risk. Offer a card link or local instant payment so paying takes a minute. See <a href="/blog/due-upon-receipt">due upon receipt terms and wording</a> for examples.</p>
<h3>Consumer rights</h3>
<p>Selling to consumers often brings legal obligations that do not apply to business sales, such as cancellation periods for distance sales or rules on refunds for faulty goods. Your invoice terms cannot override statutory consumer rights, so keep them simple and fair.</p>

<h2>Invoicing a company</h2>
<h3>Legal name and the right address</h3>
<p>Use the full legal name, for example "Northbay Wellness Ltd," not the brand "Northbay Clinic." Ask whether invoices should go to the registered office or a separate billing address; large companies often centralise accounts payable elsewhere.</p>
<h3>Purchase orders and approval</h3>
<p>Many companies cannot pay an invoice without a matching purchase order. If they give you a PO number, put it on the invoice exactly as issued. Our guide on <a href="/blog/po-number-on-invoice">PO numbers on invoices</a> explains why missing ones delay payment. Some will also need you set up as a supplier first, with bank details and tax forms; in the US, business payers commonly ask contractors for <a href="https://www.irs.gov/forms-pubs/about-form-w-9" target="_blank" rel="noopener noreferrer">IRS Form W-9</a>, which gives them your taxpayer identification number for reporting payments.</p>
<h3>Tax IDs and tax treatment</h3>
<p>In many systems, a business customer's tax ID must appear on your invoice: for example, the customer's VAT number for cross-border B2B services in the EU and UK, or the recipient's GSTIN on an Indian B2B tax invoice so they can claim input tax credit. For services to a business abroad, the reverse charge often applies, meaning you do not charge your local VAT and add a note instead; see our <a href="/blog/reverse-charge-invoice">reverse charge invoice guide</a>. The same service sold to a private individual abroad may be taxed differently. This is general information, not tax advice.</p>
<h3>Payment terms</h3>
<p>Net 30 is common for business customers, sometimes longer for large companies. Agree terms before you start, and state the due date as a date, not only "Net 30."</p>

<h2>Side-by-side sample</h2>
<p>A UK web designer, VAT registered, does a £1,000 website refresh at 20% VAT.</p>
<table><thead><tr><th>Element</th><th>Invoice to individual</th><th>Invoice to company</th></tr></thead><tbody>
<tr><td>Bill to</td><td>Maria Gomez, 7 Hill Street, Leeds LS6 1AB</td><td>Northbay Wellness Ltd, Attn: Accounts Payable (ordered by Sam Lee), Unit 4, Kirkstall Road, Leeds LS3 1HS</td></tr>
<tr><td>Customer tax ID</td><td>None</td><td>Customer VAT number if their process asks for it</td></tr>
<tr><td>PO</td><td>None</td><td>PO-77821</td></tr>
<tr><td>Line</td><td>Website refresh, 5 pages: £1,200.00 inc. VAT</td><td>Website refresh, 5 pages: £1,000.00</td></tr>
<tr><td>VAT</td><td>Includes VAT of £200.00</td><td>VAT 20%: £200.00</td></tr>
<tr><td>Total</td><td>£1,200.00</td><td>£1,200.00</td></tr>
<tr><td>Terms</td><td>Due on receipt; card link included</td><td>Due 30 days from invoice date (11 December 2026)</td></tr>
<tr><td>Deposit</td><td>50% paid upfront, £600 balance due</td><td>None; invoiced on completion</td></tr>
</tbody></table>
<p>The money is identical: £1,000 + 20% = £1,200. What changes is presentation, terms and the details the customer needs to process payment.</p>

<h2>Edge cases</h2>
<ul>
<li><strong>Employee books, company pays.</strong> Invoice the company and name the employee as contact. Invoicing the employee personally makes reimbursement harder.</li>
<li><strong>Sole traders and freelancers as customers.</strong> Legally they are individuals, but they buy for their business. Treat them as business customers for tax ID and terms, and use their trading name with their own name, for example "Ali Khan t/a Khan Media."</li>
<li><strong>A family business with no registration.</strong> Address it to the owner by name, with the business name as a trading name.</li>
<li><strong>Overseas customers.</strong> Currency and tax change too; for billing clients abroad from South Asia, see our guide to <a href="/blog/invoicing-in-usd-pakistan-india">invoicing in USD from Pakistan or India</a>.</li>
<li><strong>You are the individual.</strong> If you are invoicing without a registered business, our guide on <a href="/blog/how-to-invoice-without-a-business">how to invoice as an individual</a> covers what to put in the "from" section.</li>
</ul>

<h2>Getting the right details before you invoice</h2>
<p>Most invoicing problems with company customers come from missing information at the start. Before the first invoice to a business, ask for:</p>
<ol>
<li>Full legal entity name and billing address</li>
<li>Accounts payable email address, or the supplier portal they use</li>
<li>Whether a PO number is required, and who issues it</li>
<li>Their tax ID if your tax rules require it on the invoice</li>
<li>Any supplier forms they need from you, such as a bank details form or tax form</li>
<li>Their payment run dates, so you know when to expect money</li>
</ol>
<p>For individuals, the list is shorter: full name, billing address, best email or phone number, and how they prefer to pay. Collecting this on your quote acceptance form or booking form saves a round of emails later.</p>

<h2>Collecting payment: what differs</h2>
<p>When a company pays late, the cause is usually process: a missing PO, an invoice sent to the wrong inbox, or approval stuck with a manager. A polite email to accounts payable with the invoice number and PO usually solves it. When an individual pays late, the cause is more often cash flow or a dispute about the work, so a direct, friendly conversation works better than a formal statement. In both cases, a clear due date on the invoice is what gives your reminder its authority.</p>

<p>One more difference worth noting: individuals rarely keep invoices for long, while companies must keep them for several years for tax and audit. If a business customer asks for a copy months later, they need an exact copy with the same number and date, so keep a PDF archive of everything you send to both types of customer.</p>

<h2>Common mistakes</h2>
<ul>
<li>Using a company's brand name instead of its legal name, so the invoice cannot be matched to a supplier record.</li>
<li>Leaving off the PO number a company gave you.</li>
<li>Quoting consumers net of VAT and then adding tax on the invoice.</li>
<li>Giving individuals long credit terms with no deposit.</li>
<li>Charging local VAT on services to a business abroad when the reverse charge applies.</li>
<li>Missing basic fields on either type; run through our <a href="/blog/invoice-checklist">invoice checklist</a> before sending.</li>
</ul>

<p>Whichever kind of customer you are billing, you can fill in the right details in our <a href="/invoice-generator">invoice generator</a> and download a finished PDF. It costs nothing and there is no sign-up.</p>
`,
  },
  {
    slug: "invoicing-in-usd-pakistan-india",
    title: "Invoicing in USD From Pakistan or India: A Practical Guide",
    description:
      "Invoicing in USD from Pakistan or India: required fields, GST export wording, bank details for foreign clients, a sample and proof of remittance.",
    category: "payments",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "Pakistan and India",
    related: [
      "foreign-currency-invoice",
      "receive-payment-from-abroad-pakistan",
      "receive-money-from-abroad-india",
    ],
    faqs: [
      {
        q: "Can I invoice a foreign client in USD from India?",
        a: "Yes. Indian exporters of services commonly invoice in US dollars. If you are GST registered, the export invoice also needs the endorsement required by the GST rules, such as \"SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF IGST\" if you export under an LUT. For your own GST and income tax records, the USD value is converted into rupees at the applicable rate.",
      },
      {
        q: "Can freelancers in Pakistan invoice in dollars?",
        a: "Yes. Pakistani freelancers and IT exporters routinely invoice foreign clients in USD and receive payment through banks or approved channels. Receiving the money through formal banking channels matters, because the bank's remittance record and proceeds certificate are what support your export income for tax purposes. See our Pakistan freelancer tax guide for the current treatment of IT export remittances.",
      },
      {
        q: "What bank details should I put on a USD invoice?",
        a: "Give the account title exactly as the bank holds it, the bank name and branch address, your IBAN (Pakistan) or account number and IFSC (India), and the bank's SWIFT/BIC code. If you receive USD through a payment platform or a virtual US account, give those receiving details instead. Ask your bank whether they want the client to quote a purpose or reference on the transfer.",
      },
      {
        q: "Should I charge GST or sales tax to a foreign client?",
        a: "Exports of services are generally zero-rated under India's GST, either under an LUT without paying IGST or by paying IGST and claiming a refund. In Pakistan, provincial sales tax on services and export treatment depend on the province and the service. Do not add local tax to a foreign client's invoice until you have confirmed the rule. This is general information, not tax advice.",
      },
      {
        q: "What exchange rate should I use for my records?",
        a: "Invoice the client in USD and record the rupee value in your books using the rate your tax rules require, often the rate on the invoice date for the invoice and the actual bank conversion rate when the money arrives. The difference is an exchange gain or loss. In India, GST rules on valuation specify the rate to use, so ask your accountant which one applies to your filings.",
      },
      {
        q: "What is a FIRC or PRC and do I need one?",
        a: "In India, banks issue a Foreign Inward Remittance Certificate (FIRC or e-FIRA) as proof that foreign currency was received for an export. In Pakistan, banks issue a Proceeds Realization Certificate (PRC) for export remittances. These documents link your invoice to the money received and are often needed for tax concessions, GST refunds or proving export income, so request them and keep them with each invoice.",
      },
    ],
    content: `
<p>Most clients in the US, UK, Europe or the Gulf expect to be billed in US dollars, so invoicing in USD from Pakistan or India is normal and allowed for freelancers, agencies and software exporters. The invoice itself looks much like a domestic one, but a few things change: the currency must be stated clearly, the bank details must work for an international transfer, Indian GST-registered exporters need specific export wording, and you need to collect proof of remittance so the payment counts as export income.</p>

<p>This guide walks through the fields, shows a filled-in USD invoice, covers the India-specific GST points and the Pakistan-specific banking points, and lists the mistakes that cause stuck payments. Tax and foreign exchange rules change often, so treat this as general information, not tax advice, and confirm details with your bank and accountant.</p>

<h2>What a USD invoice from Pakistan or India should include</h2>
<ul>
<li><strong>Your details:</strong> legal name (and business name if any), full address with city and country, email, and your tax ID where relevant (NTN in Pakistan; PAN and GSTIN in India).</li>
<li><strong>Client details:</strong> full legal name, address including country, and contact person. A foreign client's tax ID is optional unless their process asks for it.</li>
<li><strong>Invoice number and date,</strong> plus the service period.</li>
<li><strong>Currency stated explicitly:</strong> write "USD" or "US$" in the column headings and at the total. "$" alone can be confused with other dollar currencies.</li>
<li><strong>Description of services</strong> specific enough for a foreign accounts team and for your bank to recognise as a service export.</li>
<li><strong>Payment terms</strong> with a due date, and who pays transfer fees.</li>
<li><strong>International bank details</strong> or the platform details through which you receive USD.</li>
<li><strong>Export wording</strong> where your tax rules require it (see the India section).</li>
</ul>
<p>For a broader look at choosing between USD, the client's currency and your own, see our guide on <a href="/blog/foreign-currency-invoice">which currency to bill in</a>. Billing in USD also protects you from the client converting at a poor rate and paying you short: the amount owed is fixed in the currency both sides agreed.</p>

<h2>Sample USD invoice for a service export</h2>
<p><strong>INVOICE</strong> No. EXP-2026-018 | Date: 2 November 2026 | Due: 17 November 2026<br>
From: Ayesha Raza, Raza Digital, 45-B Gulberg III, Lahore 54660, Pakistan. NTN: [your NTN]<br>
To: Brightline Analytics LLC, 900 Market Street, Suite 300, Wilmington, DE 19801, USA. Attn: Finance</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate (USD)</th><th>Amount (USD)</th></tr></thead><tbody>
<tr><td>Dashboard development, October sprint (React, API integration)</td><td>62 hrs</td><td>35.00</td><td>2,170.00</td></tr>
<tr><td>Monthly maintenance retainer, October</td><td>1</td><td>300.00</td><td>300.00</td></tr>
<tr><td>Discount, agreed 5% on development hours</td><td></td><td></td><td>-108.50</td></tr>
<tr><td colspan="3"><strong>Total due (USD)</strong></td><td><strong>2,361.50</strong></td></tr>
</tbody></table>
<p>The math: 62 x 35.00 = 2,170.00; 5% of 2,170.00 = 108.50; 2,170.00 + 300.00 - 108.50 = 2,361.50. Our guide to <a href="/blog/how-to-calculate-invoice-total">calculating invoice totals</a> explains the order for discounts and tax.</p>
<p>Footer: "Payment in USD by SWIFT transfer to: Account title: Ayesha Raza; Bank: [bank name, branch address]; IBAN: PK00XXXX0000000000000000; SWIFT: XXXXPKKA. Please select OUR for transfer charges so the full amount is received. Purpose: export of IT services."</p>
<p>An Indian version would replace NTN with PAN and GSTIN, use account number and IFSC alongside the SWIFT code, and add the GST export endorsement described below.</p>

<h2>India: GST export invoice points</h2>
<p>For a GST-registered supplier, an export of services is a zero-rated supply. You can export under a Letter of Undertaking (LUT) without paying IGST, or pay IGST and claim a refund. Our guide to <a href="/blog/lut-under-gst">LUT under GST</a> covers filing it. According to the <a href="https://cbic-gst.gov.in/gst-invoice-rules.html" target="_blank" rel="noopener noreferrer">CBIC's GST invoice rules</a>, an export invoice must carry one of these endorsements:</p>
<ul>
<li>"SUPPLY MEANT FOR EXPORT ON PAYMENT OF IGST," or</li>
<li>"SUPPLY MEANT FOR EXPORT UNDER BOND OR LETTER OF UNDERTAKING WITHOUT PAYMENT OF IGST."</li>
</ul>
<p>The same rules require services invoices to be prepared in duplicate, marked "ORIGINAL FOR RECIPIENT" and "DUPLICATE FOR SUPPLIER." Other practical points:</p>
<ul>
<li><strong>Rupee value.</strong> Your GST return and books need the INR value; many exporters print the conversion rate and INR equivalent on their own copy or in an internal note.</li>
<li><strong>Proof of receipt.</strong> Your bank issues an e-FIRA or FIRC showing the foreign currency received. Keep it with the invoice; it is the evidence used for export benefits and refunds.</li>
<li><strong>Purpose codes.</strong> Banks ask for a purpose code describing the remittance, such as software or consultancy services. Using the right one avoids the payment being treated as something else.</li>
<li><strong>Realisation period.</strong> RBI rules set a period within which export proceeds should be received. It has been revised more than once recently, so check the current period with your bank rather than relying on an old figure.</li>
</ul>
<p>Our guide to <a href="/blog/receive-money-from-abroad-india">receiving money from abroad in India</a> covers FIRA, purpose codes and fees in detail.</p>

<h2>Pakistan: banking and tax points</h2>
<ul>
<li><strong>Use formal channels.</strong> Receive USD through your bank, a freelancer digital account, or a platform that pays out to a Pakistani bank. The bank's records of the inward remittance are what support your export income.</li>
<li><strong>Proceeds Realization Certificate (PRC).</strong> Request a PRC from your bank for export remittances. It links the payment to export of services and is commonly needed for concessionary tax treatment.</li>
<li><strong>Retention in foreign currency.</strong> IT exporters and freelancers can keep part of their proceeds in a foreign currency account under State Bank rules; ask your bank for the current limit.</li>
<li><strong>Tax.</strong> IT and IT-enabled service export income has its own tax treatment, linked to registration with PSEB and receipt through banking channels; see our guide on <a href="/blog/freelancer-tax-pakistan-2026">freelancer tax in Pakistan</a>.</li>
</ul>
<p>For step-by-step options (bank transfer, Payoneer, Wise and others), see our guide on <a href="/blog/receive-payment-from-abroad-pakistan">receiving payment from abroad in Pakistan</a>.</p>

<h2>Getting the bank details right</h2>
<table><thead><tr><th>Detail</th><th>Pakistan</th><th>India</th></tr></thead><tbody>
<tr><td>Account identifier</td><td>IBAN (24 characters, starts PK)</td><td>Account number + IFSC</td></tr>
<tr><td>International routing</td><td>Bank SWIFT/BIC</td><td>Bank SWIFT/BIC</td></tr>
<tr><td>Account title</td><td>Exactly as the bank holds it</td><td>Exactly as the bank holds it</td></tr>
<tr><td>Intermediary bank</td><td>Some banks give a US correspondent bank for USD</td><td>Same; ask your branch</td></tr>
<tr><td>Proof of receipt</td><td>PRC</td><td>e-FIRA / FIRC</td></tr>
</tbody></table>
<p>A mismatch between the account title on the invoice and the bank's records is a common reason for returned transfers. Our guide to <a href="/blog/bank-details-on-invoice">bank details on an invoice</a> explains each field.</p>

<h2>Who pays the transfer fees?</h2>
<p>International wires can lose $15 to $40 or more in sender, intermediary and receiving fees. If you invoice $2,361.50 and the client sends with fees shared, you might receive $2,330 or less. State your expectation on the invoice ("transfer charges: OUR" means the sender pays all) or price fees into your rate. If a client is a private individual rather than a company, card or payment-link options may suit them better; see <a href="/blog/invoicing-individual-vs-company">invoicing an individual vs a company</a>.</p>

<h2>Step by step: sending your first USD invoice</h2>
<ol>
<li><strong>Agree the currency and rate in writing</strong> before you start, ideally in the contract or proposal.</li>
<li><strong>Confirm your receiving method:</strong> direct bank transfer, a freelancer platform, or a USD receiving account through a payment provider.</li>
<li><strong>Prepare the invoice</strong> with USD in every amount column, your full bank or platform details, and any export endorsement your tax rules require.</li>
<li><strong>Send it as a PDF</strong> to the client's accounts contact, with the invoice number in the email subject.</li>
<li><strong>Track the transfer:</strong> ask the client for the SWIFT confirmation (often called an MT103) if the money has not arrived within a few working days.</li>
<li><strong>Collect proof of receipt</strong> from your bank (FIRC or e-FIRA in India, PRC in Pakistan) and file it with the invoice.</li>
<li><strong>Record the rupee value</strong> in your books using the rate your accountant advises.</li>
</ol>

<p>Once this routine is set up, later invoices take minutes: duplicate the last one, update the number, period and hours, and send.</p>

<h2>Common mistakes</h2>
<ul>
<li>Writing "$" without "USD," which can confuse clients in Canada, Australia or Singapore.</li>
<li>Adding Indian GST or Pakistani sales tax to an export invoice without checking whether it applies.</li>
<li>Missing the GST export endorsement on an Indian export invoice.</li>
<li>Account title on the invoice not matching the bank account exactly.</li>
<li>Not collecting the FIRC or PRC for each payment, leaving no proof of export income.</li>
<li>Vague descriptions like "work done," which make it harder for your bank to classify the payment.</li>
</ul>

<p>Our <a href="/invoice-generator/pakistan">Pakistan invoice generator</a> lets you set the currency to USD, add your IBAN and SWIFT details and download the finished invoice as a PDF; Indian freelancers can do the same in the main <a href="/invoice-generator">invoice generator</a>. Both are free to use, with no sign-up required.</p>
`,
  },
];
