import type { PostDraft } from "../blog";

export const ORDERS_RECORDS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "goods-received-note",
    title: "Goods Received Note (GRN): Format and Example",
    description:
      "A goods received note (GRN) records what actually arrived against a purchase order. See the GRN format, required fields, a filled example and how to use it.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["stock-register-format", "three-way-match", "goods-return-note-format"],
    faqs: [
      {
        q: "What is a goods received note?",
        a: "A goods received note (GRN) is an internal document that a buyer's stores or receiving team fills in when a delivery arrives. It records the supplier, the purchase order number, the quantities received, accepted and rejected, and who checked the goods. Accounts payable then uses it to confirm that the supplier's invoice only charges for goods that actually arrived in acceptable condition.",
      },
      {
        q: "Who prepares a GRN, the buyer or the supplier?",
        a: "The buyer prepares the GRN. The supplier sends a delivery note or delivery challan with the goods, and the buyer's receiving clerk or storekeeper counts and inspects the delivery before writing the GRN. The supplier may receive a copy as acknowledgement, but the GRN is the buyer's own record of what came through the door, not a document the supplier issues.",
      },
      {
        q: "What is the difference between a GRN and a delivery note?",
        a: "A delivery note is written by the supplier and lists what they say they shipped. A GRN is written by the buyer and lists what was actually received and accepted after counting and inspection. When the two agree, the delivery was complete. When they differ, the GRN is the evidence for a shortage claim, a return or a reduced payment.",
      },
      {
        q: "Is a GRN required for paying a supplier invoice?",
        a: "No law generally requires a GRN, but most businesses that use purchase orders make it a condition of payment. In a three-way match, accounts payable compares the purchase order, the GRN and the supplier invoice, and only approves payment when quantities and prices agree. Without a GRN, you risk paying for goods that were short, damaged or never delivered.",
      },
      {
        q: "Should the GRN show prices?",
        a: "It can, but it does not have to. Many warehouses leave prices off so the receiving team counts objectively, and accounts adds values later from the purchase order. Small businesses often include the unit price from the PO because it lets them see the accepted value straight away and compare it with the supplier's invoice total without a separate step.",
      },
      {
        q: "How should GRNs be numbered?",
        a: "Use a separate sequential series such as GRN-2026-0001, never the supplier's delivery note number or your own invoice series. Each GRN should reference the purchase order number and the supplier's delivery note number, so anyone can trace a delivery in both directions. Do not reuse or skip numbers; cancel a wrong GRN and keep it on file instead.",
      },
    ],
    content: `
<p>A delivery van drops off 50 reams of paper, 8 toner cartridges and 40 box files. Your purchase order asked for 10 cartridges, and two reams are wet. The <strong>goods received note</strong> (GRN) is where you write that down: a short internal record of what arrived, what you accepted and what you rejected, signed by the person who checked it. It is the document that stops you paying for goods you never got.</p>

<p>This guide explains the GRN format, which fields to include, how the GRN fits between the purchase order and the supplier invoice, and how to fill one in using a worked example with real numbers. It also covers the most common mistakes receiving teams make, and what to do when the delivery does not match the order.</p>

<h2>What is a goods received note?</h2>
<p>A goods received note is a buyer-side document created when goods are delivered. It confirms three things: that a delivery happened on a given date, which items and quantities were physically received, and whether those items were accepted after inspection. In larger companies the GRN is generated in the purchasing or inventory system. In a small business it may be a paper form in a duplicate book or a simple spreadsheet row, and that is fine as long as it is consistent.</p>
<p>The GRN sits in the middle of the purchasing cycle:</p>
<ol>
<li>You raise a <a href="/blog/purchase-order-template">purchase order with agreed quantities and prices</a>.</li>
<li>The supplier ships the goods with a delivery note or challan.</li>
<li>Your receiving team counts and inspects the goods and records the result on a GRN.</li>
<li>The supplier sends an invoice.</li>
<li>Accounts compares PO, GRN and invoice before paying. This is the <a href="/blog/three-way-match">three-way match in accounts payable</a>.</li>
</ol>
<p>Because the GRN records accepted quantities, it is also the trigger for updating stock. Every accepted line on a GRN should become a receipt entry in your <a href="/blog/stock-register-format">stock register</a>.</p>

<h2>GRN format: fields to include</h2>
<p>A practical goods received note format has a header, an item table and a sign-off block. The table below lists the fields most businesses use.</p>
<table>
<thead><tr><th>Field</th><th>What to write</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>GRN number</td><td>Your own sequential number, e.g. GRN-2026-0311</td><td>Unique reference for audit and matching</td></tr>
<tr><td>Date and time received</td><td>12 Nov 2026, 10:40</td><td>Proves when risk and custody passed to you</td></tr>
<tr><td>Supplier name and code</td><td>Northgate Office Supplies, SUP-014</td><td>Links the GRN to the right supplier account</td></tr>
<tr><td>Purchase order number</td><td>PO-2026-0418</td><td>Lets accounts match the delivery to what was ordered</td></tr>
<tr><td>Supplier delivery note / challan no.</td><td>DN-88213</td><td>Shows what the supplier says it shipped</td></tr>
<tr><td>Carrier and vehicle details</td><td>Courier name, vehicle number, driver</td><td>Useful for transit damage claims</td></tr>
<tr><td>Item code and description</td><td>PAP-A4-80, A4 copier paper 80gsm</td><td>Identifies exactly what was received</td></tr>
<tr><td>Unit of measure</td><td>Ream, box, kg, piece</td><td>Avoids counting packs as units</td></tr>
<tr><td>Quantity ordered</td><td>From the PO</td><td>Baseline for shortages</td></tr>
<tr><td>Quantity received</td><td>Physically counted</td><td>What actually arrived</td></tr>
<tr><td>Quantity accepted / rejected</td><td>After inspection</td><td>Only accepted goods should be paid for</td></tr>
<tr><td>Reason for rejection</td><td>Damaged, wrong item, expired, excess</td><td>Basis for a return or claim</td></tr>
<tr><td>Storage location</td><td>Bin or shelf code</td><td>Helps the stock count later</td></tr>
<tr><td>Received by / inspected by</td><td>Names and signatures</td><td>Accountability</td></tr>
</tbody>
</table>
<p>Optional fields include unit price and line value (copied from the PO), batch or lot numbers, expiry dates for food and pharmaceuticals, and serial numbers for equipment.</p>

<h2>Goods received note example</h2>
<p>Here is a filled-in GRN sample for the delivery described at the top of this article. Prices are taken from the purchase order so the accepted value can be checked against the invoice.</p>
<table>
<thead><tr><th>Item</th><th>Unit</th><th>Ordered</th><th>Received</th><th>Accepted</th><th>Rejected</th><th>Unit price</th><th>Accepted value</th><th>Remarks</th></tr></thead>
<tbody>
<tr><td>A4 copier paper 80gsm</td><td>Ream</td><td>50</td><td>50</td><td>48</td><td>2</td><td>4.20</td><td>201.60</td><td>2 reams water damaged</td></tr>
<tr><td>Toner cartridge TN-2420</td><td>Piece</td><td>10</td><td>8</td><td>8</td><td>0</td><td>38.00</td><td>304.00</td><td>2 short, back-ordered</td></tr>
<tr><td>Box file, foolscap</td><td>Piece</td><td>40</td><td>40</td><td>40</td><td>0</td><td>2.75</td><td>110.00</td><td>OK</td></tr>
<tr><td colspan="7"><strong>Total accepted value (before tax)</strong></td><td><strong>615.60</strong></td><td></td></tr>
</tbody>
</table>
<p>Header: GRN-2026-0311, received 12 Nov 2026 at 10:40, supplier Northgate Office Supplies, PO-2026-0418, delivery note DN-88213. Received by the storekeeper, inspected by the office manager.</p>
<p>Now suppose the supplier invoice charges for the full order: 50 reams (210.00), 10 cartridges (380.00) and 40 box files (110.00), a total of 700.00 before tax. The GRN shows the difference immediately:</p>
<ul>
<li>Paper: 2 rejected reams x 4.20 = 8.40</li>
<li>Toner: 2 undelivered cartridges x 38.00 = 76.00</li>
<li>Total over-billed: 8.40 + 76.00 = 84.40 (700.00 - 615.60)</li>
</ul>
<p>Accounts should either ask the supplier for a credit note or a corrected invoice, or hold the 84.40 until the back-ordered cartridges arrive on a second GRN. The two wet reams go back to the supplier with a <a href="/blog/goods-return-note-format">goods return note</a>. Before releasing payment, run through a quick <a href="/blog/check-supplier-invoice-before-paying">checklist for supplier invoices</a> so short deliveries are never paid in full by accident.</p>

<h2>How to fill in a GRN step by step</h2>
<ol>
<li><strong>Have the PO ready before the van arrives.</strong> The receiver should know what was ordered. Some businesses deliberately hide quantities (a "blind receipt") so the count is not influenced, then compare afterwards.</li>
<li><strong>Check the paperwork.</strong> Compare the supplier's delivery note with your PO number and the address. Refuse deliveries addressed to someone else.</li>
<li><strong>Count every line.</strong> Count outer cartons and, where practical, open them to count inner units. Note the unit of measure clearly.</li>
<li><strong>Inspect quality.</strong> Look for damage, wrong specifications, expiry dates and broken seals. Photograph any damage before signing anything.</li>
<li><strong>Record received, accepted and rejected quantities separately.</strong> Never write only one number. A received-but-rejected item still needs a return and a credit.</li>
<li><strong>Sign the carrier's proof of delivery with qualifications.</strong> If cartons are damaged, write "received 12 cartons, 1 damaged, subject to inspection" rather than a clean signature.</li>
<li><strong>Issue the GRN number and file it.</strong> Send one copy to accounts, keep one in stores, and give one to the supplier if they request acknowledgement.</li>
<li><strong>Update stock.</strong> Post accepted quantities to the stock register the same day.</li>
</ol>

<h2>GRN variations by business type</h2>
<h3>Retail and wholesale</h3>
<p>High-volume shops usually receive against a PO in their point-of-sale or inventory system, which prints the GRN. Key extras are barcodes and the selling price, so shelf labels can be updated at receipt.</p>
<h3>Food, pharmacy and cosmetics</h3>
<p>Add batch number, manufacturing date, expiry date and storage temperature on arrival. Reject chilled goods that arrive above the required temperature and write the reading on the GRN.</p>
<h3>Construction and building materials</h3>
<p>Deliveries are often made to a site, not a warehouse. The site supervisor signs the GRN, and quantities may be in tonnes, cubic metres or running metres. Weighbridge slips should be attached.</p>
<h3>India and Pakistan</h3>
<p>In South Asia the supplier usually sends goods with a delivery challan, and in India larger consignments travel with an e-way bill. The GRN should record the challan number and, where relevant, the e-way bill number so the purchase can be reconciled with the supplier's tax invoice later. Many businesses also note the vehicle number from the challan.</p>

<h2>GRN in Excel or on paper</h2>
<p>A goods received note format in Excel works well for small teams. Use one sheet per month with one row per item line, and include columns for GRN number, date, supplier, PO number, item, ordered, received, accepted, rejected, reason, unit price and accepted value. A simple formula (accepted x unit price) gives the value, and a filter by PO number shows whether an order is complete. Lock the GRN number column so numbers cannot be edited after entry.</p>
<p>Paper GRN books in duplicate or triplicate are still common in warehouses without computers at the dock. If you use paper, enter the GRN into a spreadsheet or accounting system weekly so it can be matched to invoices.</p>

<h2>Common GRN mistakes</h2>
<ul>
<li><strong>Copying the delivery note instead of counting.</strong> The GRN is worthless if it just repeats the supplier's figures.</li>
<li><strong>One quantity column.</strong> Without separate received and accepted figures, rejected goods slip into stock and get paid for.</li>
<li><strong>No PO reference.</strong> Accounts cannot match the delivery, so invoices sit unpaid or get paid without checks.</li>
<li><strong>Clean signatures on damaged deliveries.</strong> Signing "received in good condition" weakens a later damage claim against the carrier.</li>
<li><strong>Late entry.</strong> A GRN written days later is guesswork. Record it at the dock.</li>
<li><strong>Mixing up partial deliveries.</strong> Each delivery gets its own GRN, even against the same PO.</li>
</ul>

<h2>How the GRN links to your other records</h2>
<p>Once a GRN is accepted, three records change. Stock goes up in the stock register. The supplier invoice, once matched, is entered in your <a href="/blog/purchase-register-format">purchase register</a>. And any rejected goods start a return, which usually ends with a supplier credit note or your own debit note. Keeping these links tidy means your stock count, payables balance and supplier statements all agree at month end.</p>
<p>If you sell goods as well as buy them, your customers will expect the same discipline from you: a clear delivery note with the goods and an invoice that matches what they accepted. You can build that invoice free in our <a href="/invoice-generator">online invoice generator</a>, with no account required, and download it as a PDF to send alongside the delivery.</p>
`,
  },
  {
    slug: "gate-pass-format",
    title: "Gate Pass Format: Returnable and Non-Returnable",
    description:
      "Gate pass format for returnable and non-returnable material: required fields, filled examples, how to track items sent out for repair, and common control gaps.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["delivery-order-format", "delivery-challan-format", "goods-received-note"],
    faqs: [
      {
        q: "What is a gate pass?",
        a: "A gate pass is a written authorisation that lets goods, equipment or vehicles leave (or sometimes enter) a factory, warehouse or office. Security at the gate checks the pass against the items before letting them through. It is an internal control document: it proves that someone with authority approved the movement, and it creates a record of what left the premises and why.",
      },
      {
        q: "What is the difference between a returnable and non-returnable gate pass?",
        a: "A returnable gate pass covers items that are expected to come back, such as a machine part sent for repair, tools taken to a site or samples lent to a customer. It has an expected return date and is closed only when the item returns. A non-returnable gate pass covers items leaving permanently, such as sold goods, scrap or disposed assets, and is closed when the goods exit.",
      },
      {
        q: "Is a gate pass the same as a delivery challan?",
        a: "No. A delivery challan or delivery note travels with the goods to the recipient and describes the consignment for the customer, transporter or tax authorities. A gate pass stays inside your business and is checked by your own security. Many companies issue both: the challan for the outside world and the gate pass to control what leaves the gate. The gate pass usually quotes the challan number.",
      },
      {
        q: "Who should sign a gate pass?",
        a: "At least two people: the person requesting the movement and an authorised approver, typically a store manager, department head or admin manager. Security signs or stamps when the items physically leave, and again when returnable items come back. Keeping the requester and approver separate is the main point of the control, so one person cannot remove goods on their own authority.",
      },
      {
        q: "How do you track overdue returnable gate passes?",
        a: "Keep a gate pass register with the pass number, items, recipient, out date, expected return date and actual return date. Each week, filter for passes with no return date that are past the expected date and send a reminder to the requester and the recipient. Escalate anything more than a few weeks overdue, because unreturned items are often lost assets.",
      },
    ],
    content: `
<p>A gate pass format is a one-page authorisation that security checks before any goods, tools or equipment leave your premises. The returnable version tracks items that must come back, like a motor sent for rewinding, while the non-returnable version covers items leaving for good, like sold stock or scrap. Both serve the same purpose: nothing walks out of the gate without a signed record of what it is, where it is going and who approved it.</p>

<p>This guide gives you a complete gate pass format with every field explained, filled-in examples for both types, a simple register for tracking returnable items, and the control gaps that make gate passes fail in practice.</p>

<h2>What a gate pass is for</h2>
<p>Factories, warehouses, hospitals, schools and offices use gate passes because the gate is the last place a loss can be stopped. A gate pass does three jobs:</p>
<ul>
<li><strong>Authorisation.</strong> Someone with authority approved the movement in advance.</li>
<li><strong>Identification.</strong> Security can compare the physical items with a written description and quantity.</li>
<li><strong>Traceability.</strong> The business keeps a numbered record of every item that left, which is essential for assets out on repair or loan.</li>
</ul>
<p>A gate pass does not replace customer-facing paperwork. Goods sold to a customer still need a <a href="/blog/delivery-challan-format">delivery challan</a> or a <a href="/blog/delivery-note-template">delivery note with proof of delivery</a>, plus an invoice. The gate pass references those documents so security can see the movement is legitimate.</p>

<h2>Gate pass format: fields to include</h2>
<table>
<thead><tr><th>Section</th><th>Field</th><th>Notes</th></tr></thead>
<tbody>
<tr><td rowspan="4">Header</td><td>Business name and site</td><td>Which gate or unit the pass is valid for</td></tr>
<tr><td>Gate pass number</td><td>Pre-printed or system-generated, separate series for RGP and NRGP</td></tr>
<tr><td>Type</td><td>Returnable (RGP) or Non-returnable (NRGP)</td></tr>
<tr><td>Date and time of issue</td><td>Pass is valid only for that day unless stated</td></tr>
<tr><td rowspan="3">Movement</td><td>Issued to / carried by</td><td>Person or transporter, with ID or phone</td></tr>
<tr><td>Destination</td><td>Vendor, customer, site or branch address</td></tr>
<tr><td>Vehicle number</td><td>If goods leave by vehicle</td></tr>
<tr><td rowspan="5">Items</td><td>Item description</td><td>Make, model, size; avoid vague words like "material"</td></tr>
<tr><td>Serial or asset tag</td><td>Essential for equipment on a returnable pass</td></tr>
<tr><td>Quantity and unit</td><td>Pieces, kg, cartons</td></tr>
<tr><td>Purpose</td><td>Repair, sale, sample, scrap, transfer, demo</td></tr>
<tr><td>Reference document</td><td>Invoice, challan, repair order or <a href="/blog/job-sheet-template">job sheet</a> number</td></tr>
<tr><td rowspan="2">Return (RGP only)</td><td>Expected return date</td><td>Required for every returnable line</td></tr>
<tr><td>Actual return date and received by</td><td>Filled when the item comes back</td></tr>
<tr><td rowspan="3">Sign-off</td><td>Requested by</td><td>Department and signature</td></tr>
<tr><td>Approved by</td><td>Authorised signatory, not the requester</td></tr>
<tr><td>Security check</td><td>Guard name, signature, time out</td></tr>
</tbody>
</table>

<h2>Returnable gate pass example</h2>
<p>A packaging factory sends a gearbox and a set of cutting blades to an outside workshop for repair and sharpening.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Gate pass no.</td><td>RGP-2026-0147</td></tr>
<tr><td>Date / time out</td><td>12 Nov 2026, 14:15</td></tr>
<tr><td>Issued to</td><td>Precision Rewinding Works, Unit 7, Industrial Estate Road</td></tr>
<tr><td>Vehicle</td><td>Workshop pickup van, plate as on challan</td></tr>
<tr><td>Item 1</td><td>Gearbox, helical, 5.5 kW, serial GB-55-20931, asset tag FA-0412, qty 1</td></tr>
<tr><td>Item 2</td><td>Cutting blades, 600 mm, qty 4 (set)</td></tr>
<tr><td>Purpose</td><td>Item 1 repair (bearing noise); item 2 sharpening</td></tr>
<tr><td>Reference</td><td>Repair order RO-2026-088, delivery challan DC-0932</td></tr>
<tr><td>Expected return</td><td>26 Nov 2026</td></tr>
<tr><td>Requested by</td><td>Maintenance supervisor</td></tr>
<tr><td>Approved by</td><td>Plant manager</td></tr>
<tr><td>Security</td><td>Checked serial number against pass, 14:15</td></tr>
<tr><td>Returned</td><td>(blank until return; then date, qty and receiver's signature)</td></tr>
</tbody>
</table>
<p>When the items return, stores receive them like any other delivery and note the return on both the gate pass and the register. If only the blades come back, the pass stays open for the gearbox. When the repair invoice arrives, accounts can match it against the repair order and the closed gate pass. Because the gearbox carries an asset tag, the movement can also be noted in the <a href="/blog/fixed-asset-register">fixed asset register</a> so the asset is never written off by mistake.</p>

<h2>Non-returnable gate pass example</h2>
<p>The same factory sells 1,200 kg of offcut cardboard as scrap to a recycler.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Gate pass no.</td><td>NRGP-2026-0389</td></tr>
<tr><td>Date / time out</td><td>12 Nov 2026, 16:40</td></tr>
<tr><td>Issued to</td><td>City Paper Recyclers</td></tr>
<tr><td>Items</td><td>Cardboard scrap, baled, 1,200 kg (weighbridge slip WB-5512)</td></tr>
<tr><td>Purpose</td><td>Scrap sale</td></tr>
<tr><td>Reference</td><td>Invoice INV-2026-1180, rate 0.18 per kg, value 216.00 before tax</td></tr>
<tr><td>Approved by</td><td>Admin manager</td></tr>
<tr><td>Security</td><td>Weight verified against slip, vehicle sealed</td></tr>
</tbody>
</table>
<p>The math on the invoice is simple: 1,200 kg x 0.18 = 216.00. Security's job is to check that the weight on the weighbridge slip matches the pass and the invoice. Scrap sales are a classic leak, because scrap is easy to under-weigh and rarely counted, so a non-returnable pass with a weight check is worth the effort.</p>

<h2>Gate pass register for returnable items</h2>
<p>The pass itself controls the exit. The register controls the return. Keep a simple register in a spreadsheet:</p>
<table>
<thead><tr><th>RGP no.</th><th>Date out</th><th>Item</th><th>Party</th><th>Expected back</th><th>Returned on</th><th>Status</th></tr></thead>
<tbody>
<tr><td>RGP-2026-0145</td><td>3 Nov</td><td>Laptop, serial LT-7741</td><td>IT repair vendor</td><td>10 Nov</td><td>9 Nov</td><td>Closed</td></tr>
<tr><td>RGP-2026-0146</td><td>5 Nov</td><td>Survey instrument, tag FA-0388</td><td>Site team B</td><td>8 Nov</td><td></td><td>Overdue 4 days</td></tr>
<tr><td>RGP-2026-0147</td><td>12 Nov</td><td>Gearbox + 4 blades</td><td>Precision Rewinding</td><td>26 Nov</td><td></td><td>Open</td></tr>
</tbody>
</table>
<p>Review it weekly. Anything overdue gets a reminder to the requester and the outside party. Anything still out at month end should be listed in the stock or asset count so it is not reported missing.</p>

<h2>How to set up a gate pass system</h2>
<ol>
<li><strong>Use pre-numbered passes.</strong> Two series, RGP and NRGP, make overdue tracking easy. Paper books in triplicate (requester, security, stores) work well; a shared form in a spreadsheet or app works too.</li>
<li><strong>Define who can approve.</strong> List authorised signatories and limits. A supervisor might approve tools; only a manager approves equipment or scrap.</li>
<li><strong>Brief security.</strong> Guards should check descriptions, counts and serial numbers, not just look for a signature, and should refuse passes with crossings-out or missing approvals.</li>
<li><strong>Link passes to other documents.</strong> Sales need an invoice or challan number; repairs need a repair order; transfers need an internal transfer note.</li>
<li><strong>Close the loop.</strong> Security keeps their copy; stores update the register and the stock record when items leave and return.</li>
</ol>

<h2>Gate pass for incoming material and visitors</h2>
<p>Some sites also use an inward gate pass, written by security when goods arrive, before stores complete a <a href="/blog/goods-received-note">goods received note</a>. The inward pass records the time, vehicle, supplier and number of packages, so there is evidence of arrival even if the delivery is checked later. Visitor and vehicle passes are separate documents with their own formats; keep them out of the material register.</p>

<h2>Designing a printable gate pass format</h2>
<p>A gate pass is filled in quickly, often by hand, and read in poor light at a security cabin. Design it for that:</p>
<ul>
<li><strong>Put the type in large print at the top.</strong> "RETURNABLE" or "NON-RETURNABLE" in bold, ideally on different coloured paper (for example white for RGP, yellow for NRGP), so a guard can tell them apart at a glance.</li>
<li><strong>Pre-print the number.</strong> Numbered books stop people writing their own passes on blank paper.</li>
<li><strong>Use a ruled item table</strong> with at least six lines and columns for description, serial or tag, quantity, unit and purpose. Draw a line through unused rows so nothing can be added after approval.</li>
<li><strong>Print the sign-off boxes in a fixed order</strong>: requested, approved, security out, and (for RGP) security in and stores received.</li>
<li><strong>Size it A5 in triplicate.</strong> Half an A4 page is enough and fits standard carbonless books. Copy 1 goes with the carrier, copy 2 stays with security, copy 3 stays with stores.</li>
</ul>
<p>If you keep a digital version, a simple form in a spreadsheet or office app works: generate the number automatically, require the approver field before printing, and save each pass as a PDF named with its number.</p>

<h2>Digital gate passes and QR codes</h2>
<p>Larger sites increasingly issue gate passes from their inventory or facility system. The requester raises the pass, the approver approves it on a phone, and security scans a QR code at the gate to see the approved items. The principles are unchanged: separate requester and approver, a clear item list with serial numbers, a timestamp at exit and, for returnable items, a reminder when the expected return date passes. If you move to a digital system, keep exporting the register monthly so you still have a readable record if the system changes.</p>

<h2>Gate pass vs delivery order vs challan</h2>
<p>It helps to be clear about which document does what:</p>
<ul>
<li><strong>Gate pass:</strong> internal permission for goods to leave the gate.</li>
<li><strong>Delivery challan or delivery note:</strong> travels with the goods to the recipient.</li>
<li><strong><a href="/blog/delivery-order-format">Delivery order</a>:</strong> an instruction to a warehouse or carrier to release goods to a named party.</li>
<li><strong>Invoice:</strong> the request for payment.</li>
</ul>

<h2>Common mistakes with gate passes</h2>
<ul>
<li><strong>Vague descriptions</strong> such as "old material" or "tools", which let anything pass.</li>
<li><strong>No serial numbers</strong> on returnable equipment, so a cheaper item can come back in its place.</li>
<li><strong>Self-approval</strong>, where the requester signs as approver.</li>
<li><strong>No expected return date</strong>, so overdue items are never chased.</li>
<li><strong>Blank passes signed in advance</strong> and left at the gate.</li>
<li><strong>Not keeping an <a href="/blog/audit-trail">audit trail</a></strong> of cancelled or voided passes; keep them in the book, marked cancelled.</li>
</ul>
<p>When goods leave because they have been sold, the gate pass should always point to an invoice. If you need one quickly, create it in our <a href="/invoice-generator">free invoice generator</a>, add the gate pass number in the notes, and download a PDF in a couple of minutes without signing up.</p>
`,
  },
  {
    slug: "sales-register-format",
    title: "Sales Register Format: Record Every Invoice",
    description:
      "Sales register format with columns for invoices, tax, credit notes and payment status, plus a filled example, totals check, Excel tips and GST/VAT variations.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["customer-ledger-format", "purchase-register-format", "invoice-numbering-system"],
    faqs: [
      {
        q: "What is a sales register?",
        a: "A sales register, also called a sales book or sales day book, is a chronological list of every sales invoice and credit note a business issues. Each row shows the date, document number, customer, net amount, tax and gross total. It gives you total sales for any period, the output tax you owe, and a check that no invoice numbers are missing or duplicated.",
      },
      {
        q: "Should cash sales go in the sales register?",
        a: "Yes, if you issue an invoice or bill for them. Many businesses record both cash and credit sales in the sales register, with a column showing the payment mode, because the register is the complete list of sales for tax purposes. Traditional bookkeeping records only credit sales in the sales book and cash sales in the cash book; either works if you are consistent.",
      },
      {
        q: "How do credit notes appear in a sales register?",
        a: "Enter credit notes in date order as negative amounts, with their own number series and a reference to the original invoice. That way the register totals give net sales after returns and allowances. Some businesses keep a separate sales returns register instead; if you do, deduct its totals from the sales register when you report sales or file a tax return.",
      },
      {
        q: "Can I keep a sales register in Excel?",
        a: "Yes. Use one row per invoice or credit note, with columns for date, number, customer, tax ID, net, tax rate, tax, gross, payment mode and status. Format amounts as numbers, use SUM for monthly totals and a formula to check that net plus tax equals gross. Protect old months once a tax return has been filed so the figures cannot change.",
      },
      {
        q: "How long should I keep a sales register?",
        a: "Keep it as long as your tax records. In the UK, self-employed people generally keep records for at least five years after the 31 January Self Assessment deadline, and limited companies for six years. In the US, the IRS generally expects records for at least three years, and longer in some situations. Check the rules for your country and business type.",
      },
    ],
    content: `
<p>A sales register is the running list of every invoice and credit note you issue, in date order, with the net amount, tax and total on each line. If your accountant asks "what were your sales in October?" or your tax return needs the output tax figure, the sales register answers it in one sum. This guide gives you a practical sales register format, a filled example with totals you can check, and the variations you need for VAT and GST.</p>

<p>It is written for small businesses that invoice from a template or a simple tool and want a record that holds up when the books are reviewed. Nothing here is tied to one accounting package; the same layout works on paper, in Excel or in Google Sheets.</p>

<h2>What is a sales register?</h2>
<p>The sales register (also called the sales book, sales journal or sales day book) is a book of original entry. Each invoice is recorded once, in the order it was issued, before the totals are posted to the general ledger. It does three jobs:</p>
<ul>
<li><strong>Totals.</strong> It gives total net sales and output tax for any month or quarter.</li>
<li><strong>Completeness.</strong> Because invoice numbers run in sequence, gaps and duplicates stand out. A good <a href="/blog/invoice-numbering-system">invoice numbering system</a> makes this check easy.</li>
<li><strong>Follow-up.</strong> With a status column, it shows which invoices are still unpaid. The detail per customer lives in the <a href="/blog/customer-ledger-format">customer ledger</a>.</li>
</ul>
<p>Tax authorities expect you to be able to produce this kind of record. For example, HMRC's guidance on <a href="https://www.gov.uk/self-employed-records/what-records-to-keep" target="_blank" rel="noopener noreferrer">what records the self-employed must keep</a> includes all sales and income, and the IRS page on <a href="https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" target="_blank" rel="noopener noreferrer">what kind of records to keep</a> says your books must show gross receipts, supported by documents such as invoices. This article is general information, not tax or legal advice.</p>

<h2>Sales register format: the columns</h2>
<table>
<thead><tr><th>Column</th><th>Example</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td>Date</td><td>03-11-2026</td><td>Invoice or tax point date</td></tr>
<tr><td>Document type</td><td>Invoice / Credit note</td><td>Separates sales from returns</td></tr>
<tr><td>Document number</td><td>INV-1042</td><td>Sequential, checked for gaps</td></tr>
<tr><td>Customer name</td><td>Kessler Interiors</td><td>Links to the customer ledger</td></tr>
<tr><td>Customer tax ID</td><td>VAT/GST number if registered</td><td>Needed for B2B tax reporting in many countries</td></tr>
<tr><td>Net amount</td><td>1,250.00</td><td>Sales before tax</td></tr>
<tr><td>Tax rate</td><td>20%</td><td>Supports rate-wise totals</td></tr>
<tr><td>Tax amount</td><td>250.00</td><td>Output tax</td></tr>
<tr><td>Gross total</td><td>1,500.00</td><td>Amount the customer owes</td></tr>
<tr><td>Payment mode</td><td>Cash / Credit / Card</td><td>Separates cash sales from receivables</td></tr>
<tr><td>Due date</td><td>03-12-2026</td><td>From your payment terms</td></tr>
<tr><td>Status</td><td>Unpaid / Part-paid / Paid</td><td>Quick view of outstanding invoices</td></tr>
</tbody>
</table>
<p>Optional columns: sales category (products vs services), salesperson, region, or currency and exchange rate if you invoice in more than one currency.</p>

<h2>Sales register example with totals</h2>
<p>Here is a November sample for a small supplier charging UK-style VAT at 20%. It includes four invoices and one credit note.</p>
<table>
<thead><tr><th>Date</th><th>No.</th><th>Customer</th><th>Net</th><th>VAT 20%</th><th>Gross</th><th>Mode</th><th>Status</th></tr></thead>
<tbody>
<tr><td>01-11</td><td>INV-1041</td><td>Brightwell Cafe</td><td>450.00</td><td>90.00</td><td>540.00</td><td>Credit</td><td>Paid 20-11</td></tr>
<tr><td>03-11</td><td>INV-1042</td><td>Kessler Interiors</td><td>1,250.00</td><td>250.00</td><td>1,500.00</td><td>Credit</td><td>Unpaid</td></tr>
<tr><td>05-11</td><td>INV-1043</td><td>Cash customer</td><td>85.00</td><td>17.00</td><td>102.00</td><td>Cash</td><td>Paid</td></tr>
<tr><td>08-11</td><td>INV-1044</td><td>Brightwell Cafe</td><td>320.00</td><td>64.00</td><td>384.00</td><td>Credit</td><td>Unpaid</td></tr>
<tr><td>10-11</td><td>CN-0012</td><td>Kessler Interiors (against INV-1042)</td><td>-150.00</td><td>-30.00</td><td>-180.00</td><td>Credit</td><td>Applied</td></tr>
<tr><td colspan="3"><strong>Totals</strong></td><td><strong>1,955.00</strong></td><td><strong>391.00</strong></td><td><strong>2,346.00</strong></td><td></td><td></td></tr>
</tbody>
</table>
<p>Check the totals before relying on them:</p>
<ul>
<li>Net: 450 + 1,250 + 85 + 320 - 150 = 1,955.00</li>
<li>VAT: 1,955.00 x 20% = 391.00, which matches the column sum (90 + 250 + 17 + 64 - 30)</li>
<li>Gross: 1,955.00 + 391.00 = 2,346.00</li>
</ul>
<p>The credit note is entered as a negative line on the date it was issued, so net sales for November are 1,955.00, not 2,105.00. If you want to understand when to use one, our guide to <a href="/blog/credit-note-guide">issuing a credit note</a> covers it. Notice the cash sale too: it is in the sales register because an invoice was issued, and the money also appears in the <a href="/blog/cash-book-format">cash book</a>.</p>

<h2>How to keep a sales register step by step</h2>
<ol>
<li><strong>Record each invoice the day you issue it.</strong> Copy the number, date, customer, net, tax and total exactly as they appear on the invoice.</li>
<li><strong>Record cancelled numbers.</strong> If an invoice is voided, keep the row with zero amounts and the word "Cancelled". Deleting it leaves a gap that looks suspicious.</li>
<li><strong>Enter credit notes as negatives</strong>, with a reference to the original invoice.</li>
<li><strong>Update the status</strong> when payments arrive, and post each payment to the customer ledger.</li>
<li><strong>Total monthly.</strong> Net, tax and gross totals feed your general ledger and your tax return.</li>
<li><strong>Reconcile.</strong> Compare the output tax total with the tax return, and the closing unpaid total with the sum of customer ledger balances.</li>
</ol>

<h2>Sales register format in Excel</h2>
<p>A sales register format in Excel needs only a few formulas:</p>
<ul>
<li>Tax: <strong>=ROUND(F2*G2,2)</strong>, where F is net and G is the tax rate.</li>
<li>Gross: <strong>=F2+H2</strong>.</li>
<li>Monthly totals with SUMIFS by month, or a pivot table by month and tax rate.</li>
<li>Gap check: sort by number and add a column <strong>=C3-C2</strong> on the numeric part of the invoice number; any result other than 1 is a gap or duplicate.</li>
</ul>
<p>Use data validation for the Status and Mode columns so entries stay consistent, and freeze the header row. Save a PDF copy of each month's register once your return is filed.</p>

<h2>Reconciling the sales register at month end</h2>
<p>A sales register that nobody checks drifts. Spend fifteen minutes at month end on three reconciliations, using the November example above:</p>
<ol>
<li><strong>Sequence check.</strong> Invoices INV-1041 to INV-1044 run without gaps, and credit notes have their own series (CN-0012). If INV-1045 had been issued on 30 November but missed, the gap would show up when December starts at INV-1046.</li>
<li><strong>Receivables check.</strong> Unpaid gross amounts are INV-1042 (1,500.00 less the 180.00 credit note = 1,320.00) and INV-1044 (384.00), a total of 1,704.00. That should equal the sum of customer ledger balances for these sales, plus any older open invoices.</li>
<li><strong>Cash check.</strong> The cash sale of 102.00 should appear in the cash book on 5 November, and the 540.00 payment for INV-1041 on 20 November should appear in the bank column.</li>
</ol>
<p>If all three agree, your sales figure for the month is reliable enough to use in a tax return or to share with a lender.</p>

<h2>Using the sales register for business insight</h2>
<p>The register is not only a compliance record. With a couple of extra columns it answers practical questions:</p>
<ul>
<li><strong>Who are your biggest customers?</strong> A pivot by customer shows that Kessler Interiors accounted for 1,100.00 of the 1,955.00 net sales in the example, about 56%. That is a concentration risk worth knowing about.</li>
<li><strong>How fast do you get paid?</strong> Adding a "date paid" column lets you calculate days to pay per customer.</li>
<li><strong>What sells?</strong> A category column (products, services, delivery charges) shows where revenue actually comes from.</li>
<li><strong>Seasonality.</strong> Twelve monthly totals side by side show quiet months you can plan around.</li>
</ul>

<h2>Variations by country</h2>
<h3>GST sales register (India)</h3>
<p>Under GST, the register usually splits tax into CGST and SGST for sales within a state and IGST for sales to another state. Add columns for customer GSTIN, place of supply, HSN or SAC code and taxable value. Separating B2B (with GSTIN) from B2C sales matters because GSTR-1 reports them differently. Our guide to <a href="/blog/gst-return-filing-india">GSTR-1 and GSTR-3B filing</a> explains how the register totals flow into the returns.</p>
<h3>Pakistan sales tax register</h3>
<p>Registered businesses typically record the buyer's NTN or CNIC and STRN, the value excluding sales tax, the sales tax rate and amount, and any further tax. Keep the register in the same order as your sales tax invoices so it can be reconciled with the monthly return.</p>
<h3>UK and EU VAT</h3>
<p>Keep columns for each VAT rate (standard, reduced, zero) and for exempt and outside-scope sales, plus EU or export sales where relevant. If you use Making Tax Digital software, the register effectively becomes your digital record.</p>
<h3>US sales tax</h3>
<p>Add a column for the ship-to state and local jurisdiction, and separate taxable from exempt sales (with the exemption certificate reference). That is what you need when you file state returns.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Recording sales when paid instead of when invoiced</strong>, if you use accrual accounting. The register should follow the invoice date.</li>
<li><strong>Netting credit notes against new invoices</strong> instead of recording them separately.</li>
<li><strong>Typing totals instead of using formulas</strong>, which hides arithmetic errors.</li>
<li><strong>Deleting cancelled invoices</strong>, leaving unexplained gaps.</li>
<li><strong>Mixing purchases into the same sheet.</strong> Keep a separate <a href="/blog/purchase-register-format">purchase register</a> for supplier bills.</li>
</ul>
<p>A sales register is only as good as the invoices behind it. If each invoice is numbered, dated and totalled correctly, the register almost fills itself. You can create invoices like the ones in this example in our <a href="/invoice-generator">free invoice generator</a>, which calculates tax and totals for you, needs no sign-up and saves straight to PDF.</p>
`,
  },
  {
    slug: "customer-ledger-format",
    title: "Customer Ledger Format With Example",
    description:
      "Customer ledger format with a worked example: columns, running balance, how invoices, payments and credit notes post, plus Excel tips and reconciliation steps.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["account-statement-email-template", "sales-register-format", "accounts-receivable-aging-report"],
    faqs: [
      {
        q: "What is a customer ledger?",
        a: "A customer ledger is an account for one customer that lists every invoice, payment, credit note and adjustment in date order, with a running balance. It shows exactly how much that customer owes at any moment and how the balance was built up. Together, all customer ledgers make up the accounts receivable or debtors ledger, which should equal the receivables balance in your general ledger.",
      },
      {
        q: "Is a customer ledger the same as a statement of account?",
        a: "They hold the same information but serve different readers. The customer ledger is your internal record, usually covering all history and sometimes including internal notes. A statement of account is a document you send to the customer, typically covering one period, showing the opening balance, transactions and closing balance due. You produce the statement from the ledger.",
      },
      {
        q: "Are invoices debits or credits in a customer ledger?",
        a: "Invoices are debits, because they increase what the customer owes you. Payments received and credit notes are credits, because they reduce the balance. A normal customer balance is therefore a debit balance. A credit balance means the customer has overpaid or has an unused credit note, and you should either refund it or apply it to the next invoice.",
      },
      {
        q: "How do I reconcile a customer ledger?",
        a: "Add up the closing balances of all customer ledgers and compare the total with the accounts receivable balance in your general ledger. They should match. For a single customer, compare your ledger with their supplier statement or payment remittances and list any differences, such as payments in transit, unapplied credit notes or invoices they have not recorded yet.",
      },
      {
        q: "Can I keep customer ledgers in Excel?",
        a: "Yes, for a modest number of customers. Use one sheet per customer or a single transaction table with a customer column and a filter. Include date, document type, reference, debit, credit and a running balance formula. Once you have dozens of active credit customers, accounting software becomes less error-prone, because it posts invoices and payments to the ledger automatically.",
      },
    ],
    content: `
<p>A customer ledger is a running account for one customer. Every invoice you raise is a debit, every payment and credit note is a credit, and the last figure in the balance column tells you exactly what they owe today. If a client disputes an amount, the ledger is how you show where the number came from. This guide gives you a clear customer ledger format, a worked example you can check line by line, and the steps to keep it reconciled.</p>

<h2>What a customer ledger contains</h2>
<p>In bookkeeping terms, each customer ledger is a subsidiary account. The total of all customer ledgers forms the debtors or receivables ledger, and that total should equal the accounts receivable control account in the <a href="/blog/general-ledger">general ledger</a>. The customer ledger is where detail lives: which invoice, which payment, which credit note.</p>
<p>Entries come from three places:</p>
<ul>
<li><strong>Sales invoices</strong>, recorded first in your <a href="/blog/sales-register-format">sales register</a> and then posted to the customer's account.</li>
<li><strong>Payments received</strong>, from the cash book or bank statement.</li>
<li><strong>Credit notes and adjustments</strong>, such as returns, discounts or write-offs.</li>
</ul>

<h2>Customer ledger format: columns</h2>
<table>
<thead><tr><th>Column</th><th>What to record</th></tr></thead>
<tbody>
<tr><td>Date</td><td>Date of the invoice, payment or credit note</td></tr>
<tr><td>Type</td><td>Invoice, Payment, Credit note, Adjustment, Opening balance</td></tr>
<tr><td>Reference</td><td>Invoice number, receipt number, credit note number</td></tr>
<tr><td>Description</td><td>Short narration, e.g. "Bank transfer, ref BRT-6612"</td></tr>
<tr><td>Debit</td><td>Amounts that increase what the customer owes</td></tr>
<tr><td>Credit</td><td>Amounts that reduce it</td></tr>
<tr><td>Balance</td><td>Previous balance + debit - credit</td></tr>
<tr><td>Dr/Cr</td><td>Whether the balance is owed to you (Dr) or by you (Cr)</td></tr>
</tbody>
</table>
<p>At the top of each ledger, record the customer's master details: legal name, account code, billing address, contact for accounts payable, tax ID, credit limit and payment terms. Keeping the credit limit visible helps you apply a consistent credit policy before a customer's balance gets out of hand.</p>

<h2>Customer ledger example</h2>
<p>Customer: Brightwell Cafe, account code C-0107, terms 30 days, credit limit 2,000.00. Period: November 2026.</p>
<table>
<thead><tr><th>Date</th><th>Type</th><th>Reference</th><th>Description</th><th>Debit</th><th>Credit</th><th>Balance</th></tr></thead>
<tbody>
<tr><td>01-11</td><td>Opening</td><td></td><td>Balance brought forward (INV-1029)</td><td></td><td></td><td>600.00 Dr</td></tr>
<tr><td>01-11</td><td>Invoice</td><td>INV-1041</td><td>Coffee beans and syrups</td><td>540.00</td><td></td><td>1,140.00 Dr</td></tr>
<tr><td>06-11</td><td>Payment</td><td>RCPT-221</td><td>Bank transfer, settles INV-1029</td><td></td><td>600.00</td><td>540.00 Dr</td></tr>
<tr><td>08-11</td><td>Invoice</td><td>INV-1044</td><td>Paper cups and lids</td><td>384.00</td><td></td><td>924.00 Dr</td></tr>
<tr><td>15-11</td><td>Credit note</td><td>CN-0013</td><td>Damaged carton, against INV-1044</td><td></td><td>48.00</td><td>876.00 Dr</td></tr>
<tr><td>20-11</td><td>Payment</td><td>RCPT-230</td><td>Bank transfer, settles INV-1041</td><td></td><td>540.00</td><td>336.00 Dr</td></tr>
<tr><td colspan="4"><strong>Totals for November</strong></td><td><strong>924.00</strong></td><td><strong>1,188.00</strong></td><td><strong>336.00 Dr</strong></td></tr>
</tbody>
</table>
<p>Check: opening 600.00 + debits 924.00 - credits 1,188.00 = 336.00. That closing balance is exactly what is left of INV-1044 after the credit note: 384.00 - 48.00 = 336.00. When the ledger is clean like this, every balance can be traced to specific open documents, which is what a customer will ask for if they query it.</p>

<h2>How to post entries step by step</h2>
<ol>
<li><strong>Open the account</strong> with the customer's details and any opening balance, listing which invoices make it up.</li>
<li><strong>Post each invoice as a debit</strong> on its invoice date, using the gross amount the customer must pay (including tax).</li>
<li><strong>Post each payment as a credit</strong> on the date it reaches your bank. Note which invoices it settles. Matching payments to invoices is the core of <a href="/blog/cash-application">cash application</a>.</li>
<li><strong>Post credit notes as credits</strong>, referencing the invoice they reduce.</li>
<li><strong>Post bank charges or short payments carefully.</strong> If a customer pays 535.00 for a 540.00 invoice because their bank took a fee, either chase the 5.00 or post a separate adjustment so the reason is recorded.</li>
<li><strong>Recalculate the running balance</strong> after every line.</li>
</ol>

<h2>Customer ledger in Excel</h2>
<p>For a customer ledger format in Excel, put headings in row 1 and the opening balance in G2. From row 3 down, use <strong>=G2+E3-F3</strong> in the balance column, where E is debit and F is credit, then fill down. Add a column with <strong>=IF(G3&gt;=0,"Dr","Cr")</strong> to label the balance side.</p>
<p>If you prefer one sheet for all customers, keep a transaction table with a Customer column, then use SUMIFS to calculate each customer's balance and a filter or pivot table to view one account. Either way, never overwrite old rows; correct mistakes with a new adjusting line so the history stays intact.</p>

<h2>Reconciling customer ledgers</h2>
<p>Do two checks every month:</p>
<ul>
<li><strong>Control check.</strong> Add all customer closing balances. The total must equal the receivables figure in your general ledger and the unpaid total in your sales register. A difference usually means a payment posted to the bank but not to the customer, or an invoice entered twice.</li>
<li><strong>Customer check.</strong> For larger accounts, send a statement and ask the customer to confirm the balance. The <a href="/blog/account-statement-email-template">account statement email templates</a> in our companion guide cover routine, overdue and balance-confirmation versions.</li>
</ul>
<p>Customer ledgers also feed your <a href="/blog/accounts-receivable-aging-report">accounts receivable aging report</a>, which groups each open invoice by how many days it is past due. In the example above, INV-1044 is dated 8 November with 30-day terms, so on 12 December it would sit in the 1 to 30 days overdue bucket.</p>

<h2>Handling tricky entries in the ledger</h2>
<h3>Part payments</h3>
<p>If Brightwell Cafe pays 200.00 towards the 336.00 balance, post a 200.00 credit and note "part payment, INV-1044". The ledger balance becomes 136.00 Dr, and the narration tells anyone reading the account which invoice is still partly open. Do not mark the invoice as paid in the sales register until the full amount arrives.</p>
<h3>Payments on account</h3>
<p>Some customers send a round amount, such as 1,000.00, without saying which invoices it covers. Post it as a credit with the narration "payment on account, unallocated" and ask the customer for a remittance advice. Until it is allocated, apply it to the oldest invoices first, which is the usual default, and tell the customer you have done so.</p>
<h3>Deposits and advances</h3>
<p>A deposit received before any invoice is a credit on the ledger, leaving the account in credit until the invoice is raised. Give the customer an <a href="/blog/advance-payment-receipt">advance payment receipt</a> and refer to it on the final invoice so the deduction is clear.</p>
<h3>Write-offs</h3>
<p>If an invoice will never be paid, post a credit with the narration "bad debt written off, INV-xxxx", approved by the owner or finance manager. The balance is cleared from the customer ledger, and the expense goes to a bad debts account. The steps and tax treatment are covered in our guide to a <a href="/blog/bad-debt-write-off">bad debt write-off</a>.</p>
<h3>Interest and late fees</h3>
<p>Only post late payment charges if your terms allow them and you actually invoice them. Raise a separate invoice or debit note for the fee so it has its own reference, rather than quietly increasing the balance.</p>

<h2>Customer ledger vs sales register</h2>
<p>New bookkeepers often wonder why they need both. The sales register is organised by date and answers "what did we sell this month?". The customer ledger is organised by customer and answers "what does this customer owe, and why?". The same invoice appears in both: once as a line in the register, once as a debit in the customer's account. Payments appear only in the ledger (and the cash book), never in the sales register, because a payment is not a sale. Keeping the two separate is what lets you reconcile them: total register sales on credit, less payments and credit notes, should explain the movement in total customer balances for the month.</p>

<h2>Variations you may see</h2>
<h3>Debtors ledger or party ledger</h3>
<p>In the UK it is often called the sales ledger or debtors ledger. In India and Pakistan, accountants commonly call it a party ledger, and the same format is used for suppliers (creditors) with the debit and credit sides reversed.</p>
<h3>Ledger with invoice-level matching</h3>
<p>Some businesses add an "Applied to" column for payments and credit notes, so each one is linked to the invoice it settles. This makes the ledger longer but disputes much shorter.</p>
<h3>Multi-currency customers</h3>
<p>If you invoice a customer in USD but keep books in another currency, record both the foreign amount and the local amount at the exchange rate used. Differences when payment arrives are exchange gains or losses, not customer short payments.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Posting payments to the wrong customer</strong> with a similar name. Always use the account code.</li>
<li><strong>Leaving unapplied credits</strong> that make one invoice look overdue while a credit sits unused.</li>
<li><strong>Deleting lines</strong> instead of reversing them.</li>
<li><strong>Ignoring credit balances.</strong> A customer who overpaid is owed money; refund it or agree to apply it.</li>
<li><strong>Not recording opening balances by invoice</strong>, which makes old balances impossible to explain later.</li>
</ul>
<p>A tidy ledger starts with tidy invoices: clear numbers, dates, terms and totals. You can produce those free in our <a href="/invoice-generator">invoice generator</a>, without creating an account, and download each one as a PDF ready to post to the customer's ledger.</p>
`,
  },
  {
    slug: "account-statement-email-template",
    title: "Customer Account Statement Email Template",
    description:
      "Customer account statement email templates for monthly statements, overdue balances, year-end balance confirmation and credit balances, with subject lines.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["customer-ledger-format", "statement-of-account", "friendly-payment-reminder"],
    faqs: [
      {
        q: "How do I write an email to send a statement of account?",
        a: "Keep it short. Use a subject line with your business name, the customer's account name and the statement date. In the body, state the period covered, the closing balance and how much of it is due or overdue, list the open invoices if there are only a few, and say how to pay or raise a query. Attach the statement as a PDF.",
      },
      {
        q: "How often should I send customer account statements?",
        a: "Monthly is the most common rhythm for credit customers, usually in the first few working days after month end. Customers with only one or two invoices may not need statements at all; invoice reminders are enough. Larger accounts or customers with frequent transactions benefit most, because the statement helps their accounts payable team spot missing invoices and unapplied payments.",
      },
      {
        q: "What is a balance confirmation email?",
        a: "A balance confirmation email asks the customer to confirm that the balance on your statement matches their records at a specific date, usually the financial year end. Auditors often request these. The email should state the balance and date, attach the statement, and ask the customer to either confirm or list any differences by a stated deadline.",
      },
      {
        q: "Should a statement email include a payment reminder?",
        a: "Only if part of the balance is overdue. For a routine statement where nothing is late, a payment demand sounds pushy. When invoices are overdue, mention the overdue amount and the oldest invoice clearly, and give a payment date. Keep detailed collection wording for a separate reminder email so the statement email stays informative.",
      },
      {
        q: "What should I do if a customer disputes their statement?",
        a: "Ask them to list the specific invoices or payments they disagree with, then check each item against your customer ledger. Common causes are payments in transit, credit notes they have not recorded, invoices sent to the wrong person, or a payment posted to the wrong account. Reply with the documents for each item and issue a corrected statement if you find an error.",
      },
    ],
    content: `
<p>Most customers will not read a statement of account unless the email it comes with tells them, in two lines, what they owe and what to do. Below are five ready-to-use customer account statement email templates, for a routine monthly statement, an overdue balance, a year-end balance confirmation, a customer in credit and a reply to a disputed statement. Each one comes with a subject line and notes on when to use it.</p>

<p>All templates use the same example: Brightwell Cafe, whose <a href="/blog/customer-ledger-format">customer ledger</a> shows a closing balance of 336.00 at 30 November 2026, made up of invoice INV-1044 (384.00) less credit note CN-0013 (48.00).</p>

<h2>What an account statement email should do</h2>
<p>A statement email is not the statement itself. The attached PDF holds the detail: opening balance, invoices, payments, credit notes and closing balance. The email has three jobs:</p>
<ul>
<li>Tell the reader the <strong>closing balance</strong> and the <strong>statement date</strong>.</li>
<li>Say whether anything is <strong>overdue</strong>, and if so, how much.</li>
<li>Explain how to <strong>pay or query</strong> it.</li>
</ul>
<p>If you are unsure how a statement differs from an invoice, our explainer on <a href="/blog/invoice-vs-statement">invoice vs statement</a> covers it, and the guide to <a href="/blog/statement-of-account">making a statement of account</a> shows the document layout.</p>

<h2>Subject lines that get opened</h2>
<p>Accounts payable inboxes are busy. Put the information they search by in the subject:</p>
<ul>
<li>Statement of account - Brightwell Cafe - 30 Nov 2026</li>
<li>November statement: balance 336.00 - [Your business name]</li>
<li>Overdue balance on account C-0107 - statement attached</li>
<li>Balance confirmation request as at 31 Dec 2026 - [Your business name]</li>
</ul>
<p>Avoid "Urgent!!" or all capitals; they get filtered and do not speed up payment.</p>

<h2>Template 1: Routine monthly statement</h2>
<p>Use when the balance is current and nothing is overdue.</p>
<p><strong>Subject:</strong> Statement of account - Brightwell Cafe - 30 Nov 2026</p>
<p>Hi Priya,</p>
<p>Please find attached your statement of account for November 2026.</p>
<p>Closing balance at 30 November: <strong>336.00</strong><br>
This is invoice INV-1044 (384.00) less credit note CN-0013 (48.00), due on 8 December 2026.</p>
<p>Nothing is overdue, so there is no action needed other than paying INV-1044 by its due date. Our bank details are on the statement.</p>
<p>If anything on the statement does not match your records, just reply to this email and we will look into it.</p>
<p>Thanks,<br>Sam<br>Accounts, [Business name]</p>

<h2>Template 2: Statement with an overdue balance</h2>
<p>Use when part of the balance is past due. State the overdue amount separately from the total, because that is the figure you want paid first.</p>
<p><strong>Subject:</strong> Overdue balance on account C-0107 - statement attached</p>
<p>Hi Priya,</p>
<p>Attached is your statement of account at 31 December 2026.</p>
<ul>
<li>Total balance: <strong>1,116.00</strong></li>
<li>Overdue: <strong>336.00</strong> (INV-1044, due 8 December 2026, now 23 days overdue)</li>
<li>Not yet due: 780.00 (INV-1052, due 18 January 2027)</li>
</ul>
<p>Could you let me know when the 336.00 will be paid? If it has already been sent, please share the payment date and reference so we can match it.</p>
<p>Kind regards,<br>Sam</p>
<p>The figures add up: 336.00 overdue + 780.00 not yet due = 1,116.00. If the overdue amount is still unpaid a week later, move on to a dedicated reminder; our <a href="/blog/friendly-payment-reminder">friendly payment reminder templates</a> and the guide to <a href="/blog/overdue-invoice">handling an overdue invoice</a> take it from there.</p>

<h2>Template 3: Year-end balance confirmation</h2>
<p>Use at the financial year end, or when your auditor asks for confirmations.</p>
<p><strong>Subject:</strong> Balance confirmation request as at 31 Dec 2026 - [Business name]</p>
<p>Dear Accounts Team,</p>
<p>As part of our year-end closing, we would be grateful if you could confirm the balance of your account with us.</p>
<p>According to our records, the balance owed by Brightwell Cafe to [Business name] at 31 December 2026 is <strong>1,116.00</strong>. A statement listing the open invoices is attached.</p>
<p>Please reply by 15 January 2027 either confirming this balance or listing any differences (for example payments in transit or invoices you have not received).</p>
<p>This is a confirmation request only, not a demand for payment.</p>
<p>Thank you,<br>Sam<br>Accounts, [Business name]</p>

<h2>Template 4: Customer account in credit</h2>
<p>Use when the customer has overpaid or holds an unused credit note. Offer a clear choice.</p>
<p><strong>Subject:</strong> Your account is in credit - statement attached</p>
<p>Hi Daniel,</p>
<p>Your November statement is attached. Your account shows a <strong>credit balance of 120.00</strong>, because payment RCPT-238 of 1,500.00 was received against invoice INV-1042, which was reduced to 1,320.00 by credit note CN-0012, leaving 180.00 extra, of which 60.00 was applied to INV-1049.</p>
<p>We can either refund the 120.00 to your bank account or keep it on account against your next invoice. Which would you prefer?</p>
<p>Best,<br>Sam</p>
<p>Check the math before you send it: 1,500.00 - 1,320.00 = 180.00 overpaid, less 60.00 applied = 120.00 credit. Explaining it in one sentence prevents a round of follow-up emails.</p>

<h2>Template 5: Reply to a disputed statement</h2>
<p><strong>Subject:</strong> RE: Statement of account - Brightwell Cafe</p>
<p>Hi Priya,</p>
<p>Thanks for flagging this. I have checked each item you mentioned:</p>
<ul>
<li>INV-1044: we sent it on 8 November to accounts@ (copy attached).</li>
<li>Your payment of 336.00 on 9 December: we have found it. It was posted to another account in error and has now been corrected.</li>
</ul>
<p>A corrected statement is attached, showing a balance of 780.00, not yet due.</p>
<p>Apologies for the confusion,<br>Sam</p>
<p>If the dispute involves a missing invoice, resend it with a short covering note; our <a href="/blog/please-find-attached-invoice">"please find attached" invoice email examples</a> show a few clean ways to phrase it.</p>

<h2>Template 6: First statement to a new customer</h2>
<p>Use the first time you send a statement to a new credit customer. It sets expectations for every statement after it.</p>
<p><strong>Subject:</strong> Your first statement of account - [Business name]</p>
<p>Hi Daniel,</p>
<p>Welcome aboard. From now on we will email a statement of account in the first week of each month, showing all invoices, payments and credit notes on your account for the previous month.</p>
<p>Your first statement, for November 2026, is attached. Closing balance: <strong>1,320.00</strong>, due on 3 December 2026 under our 30-day terms.</p>
<p>Could you tell me if statements should go to a different address, such as your accounts payable inbox? It helps us make sure they reach the right person.</p>
<p>Thanks,<br>Sam</p>

<h2>What the attached statement should show</h2>
<p>The email does the talking, but the attachment has to back it up. A clear statement PDF includes:</p>
<ul>
<li>Your business name, address and contact details, and the customer's name and account code.</li>
<li>The statement date and the period it covers.</li>
<li>The opening balance, then each invoice, payment and credit note with date, reference and amount.</li>
<li>A running balance and the closing balance due.</li>
<li>An aging summary: current, 1 to 30 days, 31 to 60 days and over 60 days overdue.</li>
<li>Payment instructions, including bank details and the reference to quote.</li>
</ul>
<p>Generate the statement from the same ledger you use to track balances, so the figures in the email, the PDF and your books always agree.</p>

<h2>Step by step: sending statements each month</h2>
<ol>
<li><strong>Close the month in your ledger.</strong> Post every invoice, payment and credit note up to the statement date.</li>
<li><strong>Run statements</strong> for every customer with a balance, or only for those with activity or overdue items.</li>
<li><strong>Check a sample.</strong> Pick the three largest balances and make sure each closing figure ties to open invoices.</li>
<li><strong>Pick the right template</strong>: routine, overdue or credit.</li>
<li><strong>Attach a PDF</strong> named clearly, for example Statement-C0107-2026-11.pdf.</li>
<li><strong>Send to the accounts payable address</strong>, with your usual contact copied.</li>
<li><strong>Log replies</strong> and act on any disputes within a few days.</li>
</ol>

<h2>Tone: matching the email to the account</h2>
<p>The same statement can be sent in very different ways. For a long-standing customer who always pays, keep it to three lines and a thank-you. For a customer who is regularly late, be equally polite but more specific: name the overdue invoices, give a date, and ask for a reply. For a disputed account, stop sending automated statements until the issue is resolved, because each new statement repeating a disputed balance makes the customer less willing to engage. Whatever the situation, sign with a real name and a direct contact, since a "no-reply" sender address turns a simple query into a delay.</p>

<h2>Common mistakes in statement emails</h2>
<ul>
<li><strong>Only saying "please see attached".</strong> Many recipients never open the attachment. Put the balance in the email.</li>
<li><strong>Mixing up total and overdue amounts</strong>, which makes customers think everything is late.</li>
<li><strong>Sending statements before posting payments</strong>, so customers receive a balance they have already paid.</li>
<li><strong>Threatening language in a routine statement.</strong> Save firmness for real collections.</li>
<li><strong>Sending to a general inbox only</strong> when you know the name of the person who pays.</li>
</ul>
<p>Statements work best when every invoice behind them is clear and easy to find. You can make professional invoices in our <a href="/invoice-generator">free invoice maker</a>, with no sign-up needed, download them as PDFs, and attach the same files when a customer asks for a copy.</p>
`,
  },
];
