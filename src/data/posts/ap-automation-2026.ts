import type { PostDraft } from "../blog";

export const AP_AUTOMATION_2026_POSTS: PostDraft[] = [
  {
    slug: "three-way-match",
    title: "Three-Way Match in Accounts Payable: PO, Receipt and Invoice",
    description:
      "Three-way match explained: how AP compares the purchase order, goods receipt and invoice, how to set tolerances, handle exceptions and when 2-way is enough.",
    category: "business-finance",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: [],
    faqs: [
      {
        q: "What is a three-way match in accounts payable?",
        a: "A three-way match is an accounts payable control that compares three documents before an invoice is paid: the purchase order (what you agreed to buy), the goods receipt or receiving report (what actually arrived) and the supplier invoice (what you are being charged). If quantities, prices and terms agree within set tolerances, the invoice is approved for payment. If not, it goes to a person to resolve.",
      },
      {
        q: "What is the difference between 2-way and 3-way matching?",
        a: "Two-way matching compares only the purchase order and the invoice, checking that the price and quantity billed agree with what was ordered. Three-way matching adds the goods receipt, so you also confirm the items were actually delivered. Two-way is common for services and low-value purchases; three-way is standard for physical goods where partial or short deliveries are possible.",
      },
      {
        q: "What is a 4-way match?",
        a: "A four-way match adds a fourth check, usually an inspection or quality acceptance record, to the purchase order, goods receipt and invoice. It confirms that the goods not only arrived but also passed inspection before payment. It is used in manufacturing, pharmaceuticals and other settings where accepting faulty goods is costly or regulated.",
      },
      {
        q: "What is a matching tolerance?",
        a: "A tolerance is the allowed difference between documents before an invoice is flagged as an exception. For example, a price tolerance of 2% or $25, whichever is lower, lets small rounding or freight differences pass automatically. Tolerances should be set by category, kept tight for high-value items and reviewed regularly so they do not hide systematic over-billing.",
      },
      {
        q: "What happens when a three-way match fails?",
        a: "The invoice is put on hold and routed to someone who can resolve the difference. Common fixes include recording a missing goods receipt, paying only for the quantity received, asking the supplier for a credit note for a price difference, or having the buyer approve a price change and update the PO. The invoice is paid once the documents agree.",
      },
      {
        q: "Can you do three-way matching without software?",
        a: "Yes, at low volumes. Keep a numbered PO for each order, have whoever receives goods sign and date the packing slip or delivery note with quantities, and compare both with the invoice before paying. A simple spreadsheet listing PO, receipt and invoice figures side by side works for a small business. Software becomes worthwhile when volume or the number of buyers grows.",
      },
      {
        q: "Does three-way matching apply to services?",
        a: "Not in the classic form, because there is no physical delivery to receive. Many businesses use two-way matching for services, or replace the goods receipt with a service confirmation, timesheet approval or milestone sign-off from the person who used the service. The principle is the same: someone independent of the payment confirms the work was done.",
      },
      {
        q: "Who is responsible for three-way matching?",
        a: "Accounts payable usually runs the match, but each document has a different owner. Purchasing raises and maintains the PO, the receiving team or requester records the goods receipt, and AP compares both with the invoice. Keeping these roles separate is the point of the control, because no single person can order, receive and pay for goods alone.",
      },
      {
        q: "How do suppliers make sure their invoice matches the PO?",
        a: "Quote the PO number exactly, use the same item descriptions, units and unit prices as the PO, invoice only what you have delivered, and reference the delivery note or packing slip. If the price or quantity has changed, get the customer to amend the PO before invoicing. Invoices that match first time are paid much faster.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A three-way match compares the purchase order, the goods receipt and the supplier invoice before payment. If item, quantity and price agree within set tolerances, the invoice is approved automatically; if not, it is held as an exception. The 3-way match ensures you pay only for what you ordered, at the agreed price, and actually received.</p>

<p>Three-way matching is one of the oldest and most effective controls in accounts payable. It stops you paying for goods that never arrived, catches price creep and over-billing, and makes duplicate invoices for the same order easy to spot. It is also the engine behind most AP automation, because a fully matched invoice is the safest kind to approve without a person. This guide explains the three documents, compares 2-way, 3-way and 4-way matching, walks through the process and tolerance arithmetic, and shows how to handle the exceptions that inevitably come up. It ends with advice for suppliers who want their invoices to match the first time.</p>

<h2>The three documents in a 3-way match</h2>
<table><thead><tr><th>Document</th><th>Who creates it</th><th>What it proves</th><th>Key fields</th></tr></thead><tbody>
<tr><td>Purchase order (PO)</td><td>The buyer's purchasing team or requester</td><td>What was agreed: items, quantities, prices and terms</td><td>PO number, supplier, items, quantity, unit price, delivery terms</td></tr>
<tr><td>Goods receipt (GRN or receiving report)</td><td>Whoever receives the goods</td><td>What actually arrived, and when</td><td>PO reference, items, quantity received, date, condition</td></tr>
<tr><td>Supplier invoice</td><td>The supplier</td><td>What the supplier is charging</td><td>Invoice number, PO number, items, quantity billed, unit price, tax, total</td></tr>
</tbody></table>
<p>The goods receipt is usually based on the supplier's packing slip or delivery note, checked and signed by the person who unpacked the delivery. If you are unsure how these documents differ, see invoice vs purchase order and packing slip vs invoice. In South Asia the delivery document is often called a challan; our delivery challan format guide covers it.</p>

<h2>2-way vs 3-way vs 4-way matching</h2>
<table><thead><tr><th>Type</th><th>Documents compared</th><th>Best for</th><th>Main risk it controls</th></tr></thead><tbody>
<tr><td>2-way match</td><td>PO and invoice</td><td>Services, subscriptions, low-value items</td><td>Being billed more than the agreed price or quantity</td></tr>
<tr><td>3-way match</td><td>PO, goods receipt and invoice</td><td>Physical goods, inventory, materials</td><td>Paying for goods that were not delivered or were short-shipped</td></tr>
<tr><td>4-way match</td><td>PO, goods receipt, inspection record and invoice</td><td>Regulated or quality-critical goods</td><td>Paying for goods that arrived but failed inspection</td></tr>
</tbody></table>
<p>Most businesses use a mix: 3-way matching for goods, 2-way for services and contracts, and no match at all (but a separate approval) for one-off non-PO expenses such as a conference ticket.</p>

<h2>How the three-way match process works</h2>
<ol>
<li><strong>Raise the PO.</strong> The buyer creates a purchase order with items, quantities, unit prices and a PO number, and sends it to the supplier. A <a href="/blog/purchase-order-template">purchase order template</a> works if you do not have a purchasing system.</li>
<li><strong>Receive the goods.</strong> When the delivery arrives, the receiver counts and inspects it and records a goods receipt against the PO, noting any shortages or damage.</li>
<li><strong>Receive the invoice.</strong> The supplier invoice arrives in AP and its data is captured, either keyed in or extracted.</li>
<li><strong>Match.</strong> AP or the system finds the PO and receipt using the PO number, then compares each invoice line with the matching PO line and received quantity.</li>
<li><strong>Apply tolerances.</strong> Differences within agreed limits pass; differences outside them create an exception.</li>
<li><strong>Approve or hold.</strong> Matched invoices move to payment. Exceptions go to the right person: purchasing for price issues, the receiver for missing receipts.</li>
<li><strong>Pay and close.</strong> Once paid, the PO line is marked as invoiced, so a second invoice for the same goods cannot match again.</li>
</ol>
<p>Step 7 is why three-way matching is such a strong defense against duplicate invoice payments: a PO line can only be fully consumed once.</p>

<h2>What is compared in each match</h2>
<ul>
<li><strong>Supplier:</strong> the invoice comes from the supplier on the PO.</li>
<li><strong>Item:</strong> each invoice line maps to a PO line.</li>
<li><strong>Quantity:</strong> quantity billed is not more than quantity received, which is not more than quantity ordered.</li>
<li><strong>Unit price:</strong> price billed equals the PO price, within tolerance.</li>
<li><strong>Totals and tax:</strong> line totals, tax and the invoice total recalculate correctly.</li>
<li><strong>Terms:</strong> currency, payment terms and any agreed discounts match the PO.</li>
</ul>
<p>Tax deserves a separate check. The PO is often raised net of tax, and the invoice adds tax at the rate the supplier applies. Confirm the rate is right for the item and location; the <a href="/tools/sales-tax-calculator">sales tax calculator</a> is handy for quick checks.</p>

<h2>Setting matching tolerances</h2>
<p>A zero-tolerance rule sends every one-cent rounding difference to a person. A loose rule lets over-billing slip through. Most teams set price and quantity tolerances as a percentage, an absolute amount, or the lower of both.</p>
<h3>Worked example: price tolerance</h3>
<p>Rule: price tolerance of 2% or $50 per invoice, whichever is lower. The PO is for 200 units at $12.50.</p>
<ul>
<li>PO value: 200 × $12.50 = $2,500.00.</li>
<li>2% of $2,500 = $50.00; the absolute cap is also $50.00, so the tolerance is $50.00.</li>
<li>Invoice A bills 200 units at $12.70: 200 × $12.70 = $2,540.00. Difference: $2,540 − $2,500 = $40. Within $50, so it passes.</li>
<li>Invoice B bills 200 units at $12.90: 200 × $12.90 = $2,580.00. Difference: $80. Outside tolerance, so it is held.</li>
</ul>
<p>Now take a larger PO of 2,000 units at $12.50 = $25,000. Two percent would be $500, but the $50 cap still applies, so a $0.20 increase per unit (2,000 × $0.20 = $400) is held for review. This is why combining a percentage with an absolute cap is safer than a percentage alone on large orders.</p>
<p>Even an invoice that passes still costs you $40 more than agreed. Review tolerance pass-throughs by supplier every quarter; a supplier who always bills just inside the limit is using your tolerance as a price rise.</p>

<h2>Common three-way match exceptions and how to resolve them</h2>
<table><thead><tr><th>Exception</th><th>Likely cause</th><th>Resolution</th></tr></thead><tbody>
<tr><td>No goods receipt</td><td>Goods arrived but nobody recorded it, or goods have not arrived yet</td><td>Ask the receiver to confirm and record the receipt; hold until they do</td></tr>
<tr><td>Quantity billed above quantity received</td><td>Partial delivery invoiced in full, or a short shipment</td><td>Pay only for received quantity; ask supplier to rebill or issue a credit note</td></tr>
<tr><td>Price above PO</td><td>Price increase not reflected on the PO, or billing error</td><td>Buyer either approves and amends the PO, or requests a credit note</td></tr>
<tr><td>Item not on PO</td><td>Substitute product, extra charges such as freight</td><td>Buyer confirms whether it was agreed; amend PO or reject the line</td></tr>
<tr><td>No PO number on invoice</td><td>Supplier omitted it</td><td>Look it up, then ask the supplier to include it on future invoices</td></tr>
<tr><td>Tax difference</td><td>Wrong rate or tax not anticipated on PO</td><td>Confirm the correct rate; ask for a corrected invoice if wrong</td></tr>
</tbody></table>
<h3>Worked example: partial delivery</h3>
<p>A PO orders 500 cartons at $8.00 each, total 500 × $8.00 = $4,000. The first delivery brings 320 cartons, recorded on the goods receipt. The supplier invoices the full 500 cartons for $4,000.</p>
<ul>
<li>Quantity matched: 320 cartons (the lower of ordered and received).</li>
<li>Amount approved: 320 × $8.00 = $2,560.</li>
<li>Amount on hold: $4,000 − $2,560 = $1,440, equal to 180 cartons × $8.00.</li>
</ul>
<p>You can either pay $2,560 now and hold the balance until the remaining 180 cartons arrive, or ask the supplier for a corrected invoice for 320 cartons. Many businesses prefer the corrected invoice because it keeps the supplier's records and yours aligned. Where a supplier overbills, a credit note or debit note documents the adjustment; see debit note vs credit note.</p>

<h2>Three-way matching for small businesses</h2>
<p>You do not need an ERP system to benefit. A small business can run a light version:</p>
<ul>
<li>Issue a numbered PO, even a simple one, for every purchase of goods above a set amount.</li>
<li>Ask whoever receives deliveries to sign and date the packing slip, write the received quantity and file it with the PO.</li>
<li>Before paying, put the PO, the signed slip and the invoice side by side, or list them in a spreadsheet with columns for ordered, received and billed quantities and prices.</li>
<li>Pay only the lower of ordered, received and billed quantities at the PO price.</li>
</ul>
<p>Matching is a control built on separation of duties: the person who orders should not be the only person who confirms receipt and approves payment. Internal control frameworks such as the one published by <a href="https://www.coso.org/" target="_blank" rel="noopener noreferrer">COSO</a> describe this principle. As volume grows, accounting software with purchase orders and bill matching, or a dedicated AP tool, can automate the comparison. Our guide to touchless invoice processing shows how matched invoices can be approved with no manual step. For the wider picture of the payables side, see accounts payable vs accounts receivable.</p>

<h2>For suppliers: how to send invoices that match</h2>
<p>When your customer runs a three-way match, an invoice that does not match waits in a queue. To get paid on time:</p>
<ul>
<li>Show the PO number in its own labeled field, exactly as the customer wrote it.</li>
<li>Use the PO's item descriptions, units of measure and unit prices.</li>
<li>Invoice only what you have delivered; for partial shipments, invoice each delivery separately.</li>
<li>Reference the delivery note or packing slip number.</li>
<li>If prices changed, ask the customer to amend the PO before you invoice.</li>
<li>Show tax as a separate line with the rate.</li>
</ul>
<p>The <a href="/invoice-generator">free invoice generator</a> lets you add a PO reference, itemized lines with quantity and unit price, and tax, then download a PDF to email to your customer. It does not perform matching itself; that happens in your customer's AP system.</p>

<h2>Three-way match checklist</h2>
<ul>
<li>Every goods purchase above your threshold has a numbered PO.</li>
<li>Goods receipts are recorded promptly with actual quantities and condition.</li>
<li>Invoices quote the PO number and are matched line by line.</li>
<li>Price and quantity tolerances are set by category, with absolute caps.</li>
<li>Invoices are paid only for the lower of ordered, received and billed quantities.</li>
<li>Tax rate and calculation are checked separately.</li>
<li>Exceptions are routed to the document owner, not resolved by AP alone.</li>
<li>Ordering, receiving and payment approval are done by different people.</li>
<li>PO lines are closed once fully invoiced.</li>
<li>Tolerance pass-throughs are reviewed by supplier each quarter.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><strong>Recording receipts late.</strong> Invoices arrive before receipts are logged and pile up as false exceptions.</li>
<li><strong>Raising POs after the invoice arrives.</strong> A PO created to match an invoice controls nothing; it just copies the bill.</li>
<li><strong>Using percentage tolerances alone.</strong> On large orders a small percentage is a lot of money.</li>
<li><strong>Letting AP approve price changes.</strong> Price exceptions belong with the buyer who negotiated the price.</li>
<li><strong>Forcing 3-way matching on services.</strong> Use 2-way matching or a service confirmation instead of inventing fake receipts.</li>
<li><strong>Paying the full invoice on a partial delivery.</strong> Pay for what arrived and hold the rest.</li>
<li><strong>Not closing PO lines.</strong> An open, fully invoiced PO line can match a duplicate invoice.</li>
</ul>

<h2>Bottom line</h2>
<p>The three-way match is simple in principle: pay only for what you ordered, at the agreed price, and actually received. Its strength depends on prompt goods receipts, sensible tolerances with absolute caps, clear exception ownership and separated duties. Set it up well and it becomes both your best control against overpayment and the foundation for automating the rest of accounts payable.</p>
`,
  },
];
