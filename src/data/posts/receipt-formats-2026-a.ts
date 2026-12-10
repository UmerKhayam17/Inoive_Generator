import type { PostDraft } from "../blog";

export const RECEIPT_FORMATS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "advance-payment-receipt",
    title: "Advance Payment Receipt Template: Format and Wording",
    description:
      "Advance payment receipt template: what to include, refund and adjustment wording, a filled sample, India GST receipt voucher rules and how to account for it.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["deposit-invoice"],
    faqs: [
      {
        q: "What is an advance payment receipt?",
        a: "An advance payment receipt confirms that a customer has paid money before goods are delivered or services are performed. It records the amount, the date, what the advance relates to, and how it will be adjusted against the final bill. It protects both sides: the customer can prove they paid, and the business has a clear record that the money is a prepayment rather than final income.",
      },
      {
        q: "Is an advance payment refundable?",
        a: "It depends on what you agreed. An advance is usually adjusted against the final price, and whether it is refundable if the order is cancelled depends on your contract or terms. Some businesses make advances non-refundable after a certain date to cover materials or booked time. Whatever you decide, write the refund terms on the receipt itself so there is no argument later.",
      },
      {
        q: "Do I need to charge GST on an advance in India?",
        a: "For services, GST is generally payable when the advance is received, and the supplier issues a receipt voucher under section 31(3)(d) of the CGST Act with the particulars in Rule 50. For goods, registered suppliers other than composition dealers have been exempted from paying tax on advances since 2017, with tax due at the time of supply. This is general information, not tax advice.",
      },
      {
        q: "What is the difference between an advance receipt and a deposit invoice?",
        a: "A deposit invoice asks the customer to pay an advance; it is issued before the money arrives. An advance payment receipt confirms the advance has been received. In practice many businesses send a deposit invoice first, then a receipt when paid, and finally an invoice for the full price showing the advance deducted. Each document has its own number in its own series.",
      },
      {
        q: "How is an advance payment recorded in accounts?",
        a: "Under accrual accounting, an advance received is recorded as a liability, often called customer advances or deferred revenue, because you still owe the customer the goods or services. When you deliver and issue the final invoice, you move the amount to revenue. Under cash accounting, small businesses often treat it as income when received, depending on local tax rules.",
      },
    ],
    content: `
<p>A customer has paid 30% upfront for a custom order and wants proof. An advance payment receipt is that proof: a numbered document that says how much was paid, when, for which order, and how the money will be treated when the final bill comes. The key difference from an ordinary receipt is the wording about adjustment and refunds, which is where most disputes over advances start.</p>

<p>This guide covers the fields, sample wording, a filled-in example, India's GST receipt voucher rules, and how the advance flows through to your final invoice and your books.</p>

<h2>When you need an advance payment receipt</h2>

<ul>
<li><strong>Custom or made-to-order goods:</strong> furniture, tailoring, printing, signage.</li>
<li><strong>Booked services:</strong> events, photography, travel, training courses.</li>
<li><strong>Projects with upfront materials:</strong> renovation, fabrication, IT hardware.</li>
<li><strong>New customers on prepayment terms:</strong> see cash in advance payment terms for when to require them.</li>
</ul>

<p>If you have not collected the money yet, start with a <a href="/blog/deposit-invoice">deposit invoice</a> to request it. The receipt follows once the payment arrives.</p>

<h2>Advance payment receipt format: fields</h2>

<table>
<thead><tr><th>Field</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td>Business name, address, tax number</td><td>Identifies who received the money</td></tr>
<tr><td>Receipt number and date</td><td>Unique reference; a separate series such as ADV-2026-001 helps</td></tr>
<tr><td>Customer name and contact</td><td>Who paid</td></tr>
<tr><td>Order, quote or contract reference</td><td>Links the advance to a specific job</td></tr>
<tr><td>Description of goods or services</td><td>What the advance is for</td></tr>
<tr><td>Total agreed price</td><td>Context for the advance</td></tr>
<tr><td>Advance amount (figures and words)</td><td>Amount received now</td></tr>
<tr><td>Balance payable and when</td><td>e.g. on delivery, on completion</td></tr>
<tr><td>Payment method and reference</td><td>Bank transfer reference, cheque number, cash</td></tr>
<tr><td>Adjustment clause</td><td>"Will be deducted from the final invoice"</td></tr>
<tr><td>Refund and cancellation terms</td><td>When the advance is or is not refundable</td></tr>
<tr><td>Tax details</td><td>Where tax applies to advances (see India section)</td></tr>
<tr><td>Signature</td><td>Person receiving payment</td></tr>
</tbody>
</table>

<h2>Sample advance payment receipt (filled-in)</h2>

<table>
<tbody>
<tr><th>Receipt no.</th><td>ADV-2026-018</td><th>Date</th><td>12 Nov 2026</td></tr>
<tr><th>Received from</th><td colspan="3">Hillcrest Dental Clinic (fictional)</td></tr>
<tr><th>For</th><td colspan="3">Custom reception desk and storage unit, Quote Q-2026-077</td></tr>
<tr><th>Total agreed price</th><td colspan="3">$4,800.00 (excluding tax)</td></tr>
<tr><th>Advance received</th><td colspan="3">$1,440.00 (One thousand four hundred forty dollars only), 30% of the agreed price</td></tr>
<tr><th>Payment method</th><td colspan="3">Bank transfer, reference HDC-77120</td></tr>
<tr><th>Balance</th><td colspan="3">$3,360.00 plus applicable tax, payable on installation</td></tr>
<tr><th>Terms</th><td colspan="3">This advance will be deducted from the final invoice. It is refundable in full if the order is cancelled within 5 days of this receipt. After materials are ordered, it is non-refundable up to the cost of materials purchased.</td></tr>
<tr><th>Received by</th><td colspan="3">Signature and name</td></tr>
</tbody>
</table>

<p>The math: 30% of $4,800.00 is $1,440.00, and $4,800.00 - $1,440.00 = $3,360.00 balance before tax. Tax on the final invoice is calculated on the full price, then the advance is deducted from the total. If the local sales tax were 7%, for example, the final invoice would show $4,800.00 + $336.00 tax = $5,136.00, less the $1,440.00 advance, leaving $3,696.00 to pay.</p>

<h2>Wording for adjustment and refunds</h2>

<p>Pick wording that matches your actual policy. Some tested phrases:</p>

<ul>
<li><strong>Fully refundable:</strong> "This advance is refundable in full if the order is cancelled before [date]."</li>
<li><strong>Partly refundable:</strong> "If cancelled after work begins, the advance is refundable less the cost of materials purchased and time spent, as itemised."</li>
<li><strong>Non-refundable booking fee:</strong> "This payment secures the booking date and is non-refundable." If you charge cancellation fees, the guide to a <a href="/blog/cancellation-fee-invoice">cancellation fee invoice</a> shows how to bill them clearly.</li>
<li><strong>Adjustment:</strong> "This amount will be adjusted against invoice [number] on completion."</li>
</ul>

<p>Consumer protection rules in some countries limit how much of an advance can be kept on cancellation, so do not rely on "non-refundable" wording alone for consumer sales. If the money is meant to be returned at the end of an arrangement rather than used toward the price, it is a security deposit, not an advance; use a security deposit receipt instead.</p>

<h2>India: GST receipt voucher for advances</h2>

<p>In India, a registered supplier who receives an advance must issue a receipt voucher under <a href="https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter7/section31_v1.00.html" target="_blank" rel="noopener noreferrer">section 31(3)(d) of the CGST Act</a>. Rule 50 of the CGST Rules lists its contents, including:</p>

<ul>
<li>Supplier's name, address and GSTIN</li>
<li>A consecutive serial number of up to 16 characters, unique for the financial year</li>
<li>Date of issue</li>
<li>Recipient's name, address and GSTIN or UIN if registered</li>
<li>Description of goods or services</li>
<li>Amount of advance, rate of tax and amount of tax charged</li>
<li>Place of supply for inter-state supplies and whether tax is payable on reverse charge</li>
<li>Signature or digital signature of the supplier</li>
</ul>

<p>Rule 50 also says that if the tax rate cannot be determined when the advance is received, tax is paid at 18%, and if the nature of supply is unclear it is treated as inter-state. For services, GST is generally payable on the advance when it is received. For goods, registered suppliers (other than composition taxpayers) have not had to pay tax on advances since 2017, with tax paid at the time of supply instead. A receipt voucher is still commonly issued for goods advances as proof of payment. Our receipt voucher format post shows a full layout. This is general information, not tax advice; confirm with a GST practitioner.</p>

<h2>Advance receipts outside India</h2>

<p>Elsewhere, the rules on tax and advances differ. Under UK VAT, a payment received before the goods or services are supplied generally creates a tax point when it is received, so VAT is usually due on the advance at that time. In US states, sales tax is usually collected on the sale, so the tax line appears on the final invoice. Check the rules where you are registered before you decide whether the receipt shows tax.</p>

<h2>From advance to final invoice</h2>

<ol>
<li><strong>Quote or contract</strong> states the price and advance percentage.</li>
<li><strong>Deposit invoice</strong> (optional) requests the advance.</li>
<li><strong>Advance receipt</strong> confirms payment.</li>
<li><strong>Final invoice</strong> shows the full price, tax, then "Less: advance received, receipt ADV-2026-018" and the balance due.</li>
<li><strong>Payment receipt</strong> for the balance closes the job. Our <a href="/blog/payment-receipt-template">payment receipt template</a> covers this step.</li>
</ol>

<p>For ongoing work paid ahead each month, a <a href="/blog/retainer-invoice">retainer invoice</a> is usually a better fit than repeated advances.</p>

<h2>Advance receipts for partial and multiple advances</h2>

<p>Larger projects often take more than one advance: for example 30% on order, 40% when materials arrive and 30% on completion. Issue a separate receipt for each payment, and show the running position on each one so the customer always knows where they stand.</p>

<table>
<thead><tr><th>Receipt</th><th>Stage</th><th>Amount</th><th>Total received to date</th><th>Remaining (pre-tax)</th></tr></thead>
<tbody>
<tr><td>ADV-2026-018</td><td>On order (30%)</td><td>$1,440.00</td><td>$1,440.00</td><td>$3,360.00</td></tr>
<tr><td>ADV-2026-024</td><td>Materials delivered (40%)</td><td>$1,920.00</td><td>$3,360.00</td><td>$1,440.00</td></tr>
</tbody>
</table>

<p>Check: 40% of $4,800.00 is $1,920.00, and $1,440.00 + $1,920.00 = $3,360.00. The final invoice then lists both receipt numbers under "Less: advances received". If the scope changes and the price rises, update the quote first, then show the new total on the next receipt so the percentages still make sense.</p>

<h2>Accounting for advances</h2>

<p>Under accrual accounting, an advance is a liability (customer advances or deferred revenue) until you deliver, because you still owe the customer the goods or service. When you issue the final invoice, the advance moves to revenue. Small businesses on cash accounting may record it as income when received, depending on local tax rules. Either way, keep the receipt number on the final invoice so anyone checking your books can trace the money.</p>

<h2>Refunding an advance</h2>

<p>When an order is cancelled and some or all of the advance goes back, document the refund as carefully as the original receipt. Issue a refund note or credit note that references the advance receipt number, shows the amount received, any amount retained with the reason, and the amount refunded. Example: the clinic cancels after $600.00 of timber has been ordered. The refund note shows $1,440.00 received, $600.00 retained for materials (supplier invoice attached), and $840.00 refunded by bank transfer. In India, a registered supplier who received an advance for services and paid GST on it would issue a refund voucher under the GST rules so the tax paid can be adjusted. Pay refunds by a traceable method and keep the confirmation.</p>

<h2>Common advance receipt mistakes</h2>

<ul>
<li>No order or quote reference, so the advance cannot be matched to a job.</li>
<li>No refund terms, leaving the outcome of a cancellation unclear.</li>
<li>Forgetting to deduct the advance on the final invoice, leading to overbilling.</li>
<li>Calculating tax only on the balance instead of the full price where tax is due on supply.</li>
<li>Using the same number series as invoices, which confuses your records.</li>
<li>Calling a refundable security deposit an advance.</li>
</ul>

<p>You can produce a numbered advance receipt, and later the final invoice with the advance deducted, in our <a href="/invoice-generator">invoice generator</a>. Both download as PDFs, free and with no account required.</p>
`,
  },
];
