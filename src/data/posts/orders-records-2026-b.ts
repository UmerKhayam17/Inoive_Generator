import type { PostDraft } from "../blog";

export const ORDERS_RECORDS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "delivery-order-format",
    title: "Delivery Order Format",
    description:
      "Delivery order format explained: the seller's release order to a warehouse and the shipping line DO for import cargo, with fields, a filled example and steps.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["gate-pass-format", "delivery-note-template", "sales-order-template"],
    faqs: [
      {
        q: "What is a delivery order?",
        a: "A delivery order (DO) is a written instruction that authorises the holder of goods, such as a warehouse, depot or shipping line, to release them to a named party. In trading, a seller issues it to its own warehouse or a third-party store. In shipping, the carrier or its agent issues it to the consignee so they can collect imported cargo from the port or container terminal.",
      },
      {
        q: "What is the difference between a delivery order and a delivery note?",
        a: "A delivery order is an instruction to release goods, issued before they move. A delivery note travels with the goods and is signed by the recipient as proof that they arrived. In a typical sale, the sales team raises a delivery order to the warehouse, the warehouse picks and dispatches the goods with a delivery note, and the customer signs the delivery note on receipt.",
      },
      {
        q: "Who issues a delivery order in shipping?",
        a: "The shipping line or its local agent issues the delivery order once the consignee has surrendered the original bill of lading (or the cargo has been released under a sea waybill or telex release) and paid the destination charges due to the carrier. The consignee or their clearing agent then presents the DO, together with customs clearance documents, to the terminal to collect the container.",
      },
      {
        q: "Is a delivery order a legal document?",
        a: "It is a commercial document that carries legal weight because it authorises release of goods. A warehouse that releases goods against a valid DO is protected; one that releases without it may be liable to the owner. That is why delivery orders should be numbered, signed by an authorised person, and checked carefully for the consignee name, quantity and validity date.",
      },
      {
        q: "Does a delivery order show prices?",
        a: "Usually not. A delivery order is about what to release and to whom, so it lists items, quantities, marks and references. Prices belong on the invoice. Leaving them off is also practical, because warehouse staff and drivers handle the DO and do not need to see selling prices. Some internal DOs include a value only for insurance purposes.",
      },
    ],
    content: `
<p>A delivery order format tells someone who holds your goods to hand them over to a named person. It shows up in two places: a seller's order instructing its warehouse to release stock to a customer, and a shipping line's DO that lets an importer collect cargo from the port. Both need the same core details: who releases, who collects, exactly what, against which reference, and until when the order is valid.</p>

<p>This guide covers both types, lists the fields you need, gives a filled-in sample for each, and explains how the delivery order fits with sales orders, gate passes, delivery notes and invoices.</p>

<h2>What is a delivery order?</h2>
<p>A delivery order (DO) is a release instruction. The person who controls the goods (a warehouse keeper, depot or carrier) will not hand them over on someone's word alone; they need a signed, numbered document from the owner or the party with the right to release. The DO is that document.</p>
<p>The two common meanings:</p>
<ul>
<li><strong>Commercial or warehouse delivery order.</strong> Issued by a seller or distributor after a sale is confirmed. It instructs the warehouse to release specific goods to the customer or the customer's transporter.</li>
<li><strong>Shipping (import) delivery order.</strong> Issued by the shipping line or its agent to the consignee once the bill of lading has been surrendered and freight and local charges are settled. The consignee presents it to the terminal to collect the cargo. Our explainers on the <a href="/blog/bill-of-lading-vs-commercial-invoice">bill of lading vs commercial invoice</a> and <a href="/blog/waybill-vs-bill-of-lading">waybill vs bill of lading</a> cover the documents that come before the DO.</li>
</ul>

<h2>Where the delivery order sits in a sale</h2>
<ol>
<li>The customer places an order, and you confirm it with a <a href="/blog/sales-order-template">sales order</a>.</li>
<li>You issue a delivery order to the warehouse.</li>
<li>The warehouse picks the goods, and security checks them out against a <a href="/blog/gate-pass-format">gate pass</a>.</li>
<li>Goods travel with a <a href="/blog/delivery-note-template">delivery note</a> or, in India and Pakistan, a <a href="/blog/delivery-challan-format">delivery challan</a>.</li>
<li>The customer signs for receipt and records a goods received note on their side.</li>
<li>You send the invoice.</li>
</ol>
<p>Smaller businesses often merge steps 2 and 4 into a single delivery note. Once you use an outside warehouse, or have several branches, a separate DO becomes useful because it creates an auditable release instruction before anything moves.</p>

<h2>Delivery order format: warehouse version</h2>
<table>
<thead><tr><th>Field</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Issuer name and address</td><td>Seller or distributor</td></tr>
<tr><td>DO number</td><td>DO-2026-0577 (own sequential series)</td></tr>
<tr><td>Date of issue</td><td>12 Nov 2026</td></tr>
<tr><td>Valid until</td><td>19 Nov 2026</td></tr>
<tr><td>To (warehouse)</td><td>Warehouse name, address, contact</td></tr>
<tr><td>Release to (party)</td><td>Customer name, or named transporter</td></tr>
<tr><td>Authorised collector</td><td>Driver name, ID, vehicle number if known</td></tr>
<tr><td>Delivery address</td><td>If the warehouse arranges transport</td></tr>
<tr><td>Reference</td><td>Sales order, customer PO, invoice (if issued)</td></tr>
<tr><td>Item code, description, unit</td><td>One line per product</td></tr>
<tr><td>Quantity to release</td><td>Exact quantity, in words too for high-value goods</td></tr>
<tr><td>Batch, lot or serial</td><td>Where traceability matters</td></tr>
<tr><td>Special instructions</td><td>Loading, packaging, partial release allowed or not</td></tr>
<tr><td>Authorised signature</td><td>Name, designation, stamp</td></tr>
<tr><td>Released by / received by</td><td>Completed by warehouse and collector at release</td></tr>
</tbody>
</table>

<h2>Delivery order example (warehouse)</h2>
<p>A building materials distributor sells cement and steel to a contractor. The goods sit in a third-party warehouse.</p>
<table>
<thead><tr><th>Line</th><th>Item</th><th>Unit</th><th>Qty to release</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>1</td><td>Ordinary Portland cement, 50 kg bag</td><td>Bag</td><td>200</td><td>Batch dated Oct 2026 or later</td></tr>
<tr><td>2</td><td>Deformed steel bar, 12 mm</td><td>Tonne</td><td>1.5</td><td>Weigh on release, attach weighbridge slip</td></tr>
<tr><td>3</td><td>Binding wire, 25 kg coil</td><td>Coil</td><td>4</td><td></td></tr>
</tbody>
</table>
<p>Header: DO-2026-0577, issued 12 Nov 2026, valid until 19 Nov 2026, to Eastside Logistics Warehouse, release to Rafiq Builders or its transporter. Reference sales order SO-2026-0912. Partial release allowed. Signed by the sales manager.</p>
<p>Check the weight: 200 bags x 50 kg = 10,000 kg (10 tonnes) of cement plus 1.5 tonnes of steel and 4 x 25 kg = 100 kg of wire, about 11.6 tonnes in total. That tells the customer whether one truck is enough, which is exactly the kind of detail that prevents a wasted trip.</p>
<p>If the contractor collects only 120 bags on the first trip, the warehouse records the partial release on the DO and the remaining 80 bags stay authorised until the expiry date. Each trip gets its own delivery note.</p>

<h2>Shipping delivery order: fields</h2>
<p>A carrier's delivery order typically includes:</p>
<ul>
<li>Shipping line or agent name and DO number</li>
<li>Bill of lading number and date</li>
<li>Vessel name and voyage number, port of loading and discharge</li>
<li>Consignee name and notify party</li>
<li>Container numbers, seal numbers, size and type</li>
<li>Number of packages, description and gross weight</li>
<li>Validity date and free time for container return</li>
<li>Name of clearing agent authorised to collect, if any</li>
</ul>
<p>The importer usually needs customs clearance as well as the DO before the terminal releases cargo. Check charges and free days with the shipping line before the vessel arrives, because detention and demurrage can build up quickly once free time runs out.</p>

<h2>Shipping delivery order example</h2>
<p>Here is how a carrier's DO for an imported container might read. All names and numbers are illustrative.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>DO number / date</td><td>DO/IMP/26/08841, 12 Nov 2026</td></tr>
<tr><td>Bill of lading</td><td>B/L no. as issued at origin, dated 18 Oct 2026</td></tr>
<tr><td>Vessel / voyage</td><td>Vessel name and voyage number from the B/L</td></tr>
<tr><td>Port of loading / discharge</td><td>Origin port / destination port</td></tr>
<tr><td>Consignee</td><td>Importer's legal name and address</td></tr>
<tr><td>Authorised to collect</td><td>Named customs clearing agent</td></tr>
<tr><td>Container / seal</td><td>1 x 40ft high cube, container and seal numbers</td></tr>
<tr><td>Cargo</td><td>860 cartons, ceramic tiles, gross weight 24,500 kg</td></tr>
<tr><td>Valid until</td><td>19 Nov 2026</td></tr>
<tr><td>Free time</td><td>Container return deadline stated by the carrier</td></tr>
</tbody>
</table>
<p>The consignee's team should check every line against the bill of lading and the supplier's <a href="/blog/packing-list-template">packing list</a> before the agent goes to the terminal. A misspelled consignee name or a wrong container number can mean the cargo is not released, and every extra day may add storage or detention charges.</p>

<h2>Controls that make delivery orders safe</h2>
<p>A delivery order is effectively permission to take goods, so treat it like a cheque:</p>
<ul>
<li><strong>Limit who can sign.</strong> Keep a list of authorised signatories and share specimen signatures with your warehouses.</li>
<li><strong>Send it directly.</strong> Email the DO from a known address to the warehouse, and give the customer a copy only for reference. A warehouse should not release goods against a DO presented only by the collector.</li>
<li><strong>Verify the collector.</strong> Ask the warehouse to record the driver's ID and vehicle number on the released copy.</li>
<li><strong>Keep one DO per sales order</strong>, or clearly link multiple DOs to the same order, so total releases never exceed the quantity sold.</li>
<li><strong>Review open DOs weekly.</strong> Cancel expired ones in writing so they cannot be reused.</li>
</ul>

<h2>Delivery order in Excel or Word</h2>
<p>For a small distributor, a delivery order template in Word or Excel is enough. Put your business details and the title "DELIVERY ORDER" at the top, then a header block (DO number, date, valid until, warehouse, release to, collector, reference). Below it, add an item table with code, description, unit, quantity, and a "released" column for the warehouse to fill in. Finish with signature boxes for the authorised signatory, the warehouse and the collector. Number DOs from a log sheet so no number is used twice, and save each issued DO as a PDF with its number in the file name so you can find it when the customer queries a delivery.</p>

<h2>How to issue a delivery order step by step</h2>
<ol>
<li><strong>Confirm the sale or payment terms.</strong> Many sellers issue the DO only after payment or credit approval, because the DO is the point where control of the goods is handed over.</li>
<li><strong>Check stock availability</strong> at the named warehouse.</li>
<li><strong>Fill in the DO</strong> with exact descriptions and quantities copied from the sales order.</li>
<li><strong>Name the collector.</strong> Releasing to "bearer" invites fraud. Name the company and, ideally, the driver or vehicle.</li>
<li><strong>Set a validity date.</strong> Old DOs should not be usable months later.</li>
<li><strong>Sign and send</strong> it directly to the warehouse, not only to the customer.</li>
<li><strong>Close it.</strong> When goods are released, file the signed copy and update your stock records.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>No expiry date</strong>, leaving open release authority on old paperwork.</li>
<li><strong>Quantities in the wrong unit</strong>, such as cartons instead of pieces.</li>
<li><strong>DOs issued before credit checks</strong>, so goods leave before payment is secure.</li>
<li><strong>Not recording partial releases</strong>, which leads to over-release.</li>
<li><strong>Confusing the DO with an invoice.</strong> A DO is not a demand for payment and should not be treated as one.</li>
</ul>
<p>After the goods are released, the customer needs a proper invoice that matches what they collected. You can create one free in our <a href="/invoice-generator">invoice generator</a>, quote the DO and sales order numbers in the reference field, and download it as a PDF without signing up.</p>
`,
  },
  {
    slug: "goods-return-note-format",
    title: "Goods Return Note Format",
    description:
      "Goods return note format for sending goods back to a supplier or accepting a customer return: fields, a filled example, debit/credit note links and common errors.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["goods-received-note", "debit-note-vs-credit-note", "refund-invoice"],
    faqs: [
      {
        q: "What is a goods return note?",
        a: "A goods return note (GRN, sometimes called a returns note or goods returned note) is a document that records goods being sent back, either from a buyer to a supplier or from a customer to a seller. It lists the items, quantities, reasons and the original invoice or delivery reference. It is the physical-movement record that supports a debit note or credit note and the matching stock adjustment.",
      },
      {
        q: "Is a goods return note the same as a debit note?",
        a: "No. The return note records the movement of goods. A debit note is a financial document a buyer sends to a supplier to reduce what it owes, and a credit note is the supplier's document reducing the invoice. In practice the buyer sends goods with a return note, then raises a debit note, and the supplier confirms by issuing a credit note.",
      },
      {
        q: "Who signs a goods return note?",
        a: "The person sending the goods back signs as dispatcher, usually the storekeeper or receiving clerk. The carrier signs if the return is collected. The receiving party, the supplier or the seller, signs on arrival to confirm the quantity and condition of the returned items. That signed copy is the evidence needed if the credit later becomes disputed.",
      },
      {
        q: "What reasons should be listed on a goods return note?",
        a: "Use specific, standard reasons: damaged in transit, defective, wrong item, wrong size or specification, excess quantity, expired or short shelf life, and not ordered. A standard list makes returns easy to analyse later, for example showing that one supplier has repeated damage problems. Add a free-text note and photographs for anything that needs explanation.",
      },
      {
        q: "Do I need the supplier's permission before returning goods?",
        a: "In business-to-business trade, it is wise to get a return authorisation first, often called an RMA number. Many suppliers refuse unannounced returns or charge a restocking fee. Check your purchase terms. Consumer returns are different: in many countries consumers have statutory rights to return faulty goods, and online sales often carry cancellation rights, so follow your published return policy and local law.",
      },
    ],
    content: `
<p>When six LED panels arrive with cracked diffusers, the panels go back to the supplier with a goods return note, and your accounts team raises a debit note for 176.40. The goods return note format is the paperwork for that physical return: it says what is going back, why, against which invoice, and who handed it over. Without it, a supplier can reasonably say they never got the goods back, and the credit never arrives.</p>

<p>This guide covers the return note in both directions (to suppliers and from customers), the fields to include, a filled example with the tax worked out, and how the note connects to debit notes, credit notes and stock records.</p>

<h2>Two directions, one document</h2>
<ul>
<li><strong>Purchase return (outward return).</strong> You send goods back to a supplier. The return note goes with the goods, and you raise a debit note or ask the supplier for a credit note.</li>
<li><strong>Sales return (inward return).</strong> A customer sends goods back to you. You record a return note on receipt, inspect the goods and issue a credit note or refund.</li>
</ul>
<p>The layout is almost identical; only the parties swap places. The difference between the two financial documents is covered in our guide to <a href="/blog/debit-note-vs-credit-note">debit note vs credit note</a>.</p>

<h2>Goods return note format: fields</h2>
<table>
<thead><tr><th>Field</th><th>Example</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Return note number</td><td>RTN-2026-0058</td><td>Own sequential series</td></tr>
<tr><td>Date</td><td>14 Nov 2026</td><td>Date goods leave (or arrive, for sales returns)</td></tr>
<tr><td>From / To</td><td>Your business and the supplier or customer</td><td>Identifies both parties</td></tr>
<tr><td>Original invoice no. and date</td><td>Supplier invoice SI-77310, 10 Nov 2026</td><td>Links the return to what was billed</td></tr>
<tr><td>Original GRN or delivery note</td><td>GRN-2026-0318</td><td>Links to the receipt record</td></tr>
<tr><td>Return authorisation (RMA)</td><td>RMA-44821</td><td>Shows the supplier agreed to accept the return</td></tr>
<tr><td>Item code and description</td><td>LED panel 600x600, 40W</td><td>Exact item</td></tr>
<tr><td>Quantity returned and unit</td><td>6 pieces</td><td>Basis for the credit</td></tr>
<tr><td>Unit price and value</td><td>24.50; 147.00</td><td>Optional, but speeds up the debit note</td></tr>
<tr><td>Reason code</td><td>Damaged in transit</td><td>Supports the claim and later analysis</td></tr>
<tr><td>Condition and evidence</td><td>Cracked diffusers, photos attached</td><td>Prevents disputes</td></tr>
<tr><td>Requested outcome</td><td>Credit, replacement or refund</td><td>Tells the other side what you expect</td></tr>
<tr><td>Carrier and tracking</td><td>Courier, consignment number</td><td>Proof of shipment</td></tr>
<tr><td>Signatures</td><td>Dispatched by, carrier, received by</td><td>Evidence of handover</td></tr>
</tbody>
</table>

<h2>Goods return note example</h2>
<p>A contractor received 40 LED panels from a supplier on 12 November, recorded on goods received note GRN-2026-0318. Six turned out to be damaged when unpacked on site. The supplier issues authorisation RMA-44821.</p>
<table>
<thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Value</th><th>Reason</th></tr></thead>
<tbody>
<tr><td>LED panel 600x600, 40W, code LP-6640</td><td>6</td><td>24.50</td><td>147.00</td><td>Damaged in transit: cracked diffusers</td></tr>
<tr><td colspan="3">VAT at 20%</td><td>29.40</td><td></td></tr>
<tr><td colspan="3"><strong>Total value of return</strong></td><td><strong>176.40</strong></td><td>Credit requested</td></tr>
</tbody>
</table>
<p>The math: 6 x 24.50 = 147.00; 147.00 x 20% = 29.40; 147.00 + 29.40 = 176.40. The tax is reversed along with the net amount, because the original invoice charged tax on all 40 panels. If the supplier sends replacements instead of a credit, there is no financial adjustment, but you still need the return note and a fresh receiving record for the replacements.</p>
<p>Header: RTN-2026-0058, 14 Nov 2026, to the supplier's returns desk, against supplier invoice SI-77310. Dispatched by the site storekeeper, collected by the supplier's courier.</p>

<h2>How to process a return step by step</h2>
<h3>Returning goods to a supplier</h3>
<ol>
<li><strong>Record the problem on receipt.</strong> Ideally the issue is caught on the <a href="/blog/goods-received-note">goods received note</a> with photos, before the goods go into stock.</li>
<li><strong>Request authorisation.</strong> Email the supplier with the invoice number, item, quantity and photos, and ask for an RMA.</li>
<li><strong>Prepare the return note</strong> in at least two copies: one with the goods, one kept by you.</li>
<li><strong>Pack and ship</strong>, getting the carrier's signature and tracking number.</li>
<li><strong>Reduce stock.</strong> Post the returned quantity out of your <a href="/blog/stock-register-format">stock register</a> on the dispatch date.</li>
<li><strong>Raise a debit note</strong> or wait for the supplier's credit note, and hold the disputed amount when you pay the invoice.</li>
<li><strong>Close the return</strong> once the credit note arrives and is matched in your purchase records.</li>
</ol>
<h3>Accepting a return from a customer</h3>
<ol>
<li>Check the return against your <a href="/blog/return-policy-template">return policy</a>: time limits, condition, proof of purchase.</li>
<li>Record the return note on arrival, counting and inspecting the goods.</li>
<li>Decide the outcome: restock, repair, scrap or return to your own supplier.</li>
<li>Issue a <a href="/blog/credit-note-guide">credit note</a> or a refund. Our guide to the <a href="/blog/refund-invoice">refund invoice</a> explains when a refund document is used instead.</li>
<li>Update stock only for goods that can be resold.</li>
</ol>

<h2>From return note to debit note: worked example</h2>
<p>Once the LED panels have gone back, the buyer's accounts team raises a debit note so the supplier's account reflects the return straight away:</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Debit note no.</td><td>DN-2026-0019</td></tr>
<tr><td>Date</td><td>14 Nov 2026</td></tr>
<tr><td>To</td><td>Supplier, with VAT number</td></tr>
<tr><td>Against invoice</td><td>SI-77310 dated 10 Nov 2026</td></tr>
<tr><td>Return note</td><td>RTN-2026-0058, RMA-44821</td></tr>
<tr><td>Detail</td><td>6 x LED panel LP-6640 at 24.50 = 147.00</td></tr>
<tr><td>VAT 20%</td><td>29.40</td></tr>
<tr><td>Total</td><td>176.40</td></tr>
</tbody>
</table>
<p>The original invoice was for 40 panels: 40 x 24.50 = 980.00 plus 196.00 VAT, 1,176.00 in total. After the debit note, the amount to pay is 1,176.00 - 176.40 = 999.60, which is exactly 34 panels with VAT (34 x 24.50 = 833.00; 833.00 x 1.2 = 999.60). When the supplier's credit note arrives, check that it shows the same figure and references the same invoice, then file the credit note with the debit note and return note.</p>

<h2>Goods return note in Excel or on paper</h2>
<p>A goods return note format in Excel needs a header block (return number, date, from, to, original invoice, RMA, carrier) and an item table with code, description, quantity, unit price, value and reason, plus a VAT or GST line and a total. Use a formula for value (quantity x price) and for tax, and protect the cells so they cannot be overtyped. Print two copies, or save a PDF and email it to the supplier before the goods are collected. Paper return books in duplicate work well in warehouses: the top copy travels with the goods, and the carbon stays in the book as your record.</p>

<h2>Keeping a returns register</h2>
<p>If you handle more than a handful of returns a month, keep a short register alongside the notes themselves:</p>
<table>
<thead><tr><th>Return no.</th><th>Date</th><th>Party</th><th>Invoice</th><th>Qty</th><th>Value</th><th>Reason</th><th>Credit received?</th></tr></thead>
<tbody>
<tr><td>RTN-2026-0056</td><td>04-11</td><td>Paper supplier</td><td>SI-76990</td><td>2 reams</td><td>10.08</td><td>Water damage</td><td>Yes, CN-551</td></tr>
<tr><td>RTN-2026-0057</td><td>09-11</td><td>Customer: Brightwell Cafe</td><td>INV-1044</td><td>1 carton</td><td>48.00</td><td>Damaged</td><td>Issued CN-0013</td></tr>
<tr><td>RTN-2026-0058</td><td>14-11</td><td>Lighting supplier</td><td>SI-77310</td><td>6 pcs</td><td>176.40</td><td>Transit damage</td><td>Pending</td></tr>
</tbody>
</table>
<p>The "pending" column is the useful one. Every month, chase any credit that has been outstanding for more than a couple of weeks, and look at the reasons column to see which suppliers or products cause repeated returns.</p>

<h2>Variations by country and industry</h2>
<h3>India (GST)</h3>
<p>When a registered buyer returns goods, the supplier usually issues a credit note referencing the original tax invoice, which is then reported in its GST return; the buyer may also issue a debit note for its own records. Goods moving back may need a delivery challan and, above the value limits, an e-way bill.</p>
<h3>UK and EU</h3>
<p>For VAT-registered businesses, the supplier normally issues a credit note that shows the VAT being reduced and refers to the original invoice. Keep the return note and the credit note together, because the credit note adjusts the VAT both parties reported on the original invoice. Consumer returns follow statutory rights and your published policy, but the internal return note still helps you track stock and refunds.</p>
<h3>Partial and mixed returns</h3>
<p>If a customer returns goods from several invoices in one parcel, write one return note but list each invoice reference against its lines. The credit can then be split correctly across invoices, which keeps the customer ledger and aging report accurate.</p>
<h3>Retail and e-commerce</h3>
<p>Returns are often logged with a reason code and an order number rather than a paper note. The fields are the same; the document simply lives in the order system.</p>
<h3>Food and pharmaceuticals</h3>
<p>Add batch numbers and expiry dates, and record whether the product can be resold. Returned medicines and chilled food are usually destroyed, not restocked.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Returning without authorisation</strong>, then arguing about restocking fees.</li>
<li><strong>No reference to the original invoice</strong>, so the supplier cannot raise the credit.</li>
<li><strong>Forgetting the tax.</strong> The credit should cover tax charged on the returned goods.</li>
<li><strong>Not adjusting stock</strong>, leaving phantom items in the count.</li>
<li><strong>Paying the full invoice anyway</strong> and relying on the supplier to remember the credit.</li>
<li><strong>Vague reasons</strong> like "not OK", which make supplier performance impossible to track.</li>
</ul>
<p>If you are the seller and a customer returns part of an order, you will need an adjusted invoice or credit document that matches. Our <a href="/invoice-generator">free invoice generator</a> lets you prepare one in minutes, without registration, and download it as a PDF to send with your return confirmation.</p>
`,
  },
  {
    slug: "stock-register-format",
    title: "Stock Register Format",
    description:
      "Stock register format with columns for receipts, issues and balance, a worked weighted-average example, Excel setup, GST record notes and stock-count tips.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["goods-received-note", "purchase-register-format", "inventory-management-spreadsheet"],
    faqs: [
      {
        q: "What is a stock register?",
        a: "A stock register is a record of every movement of an item into and out of stock: opening balance, receipts from suppliers, issues to production or departments, sales, returns and adjustments, with a running balance after each entry. It can track quantity only, or quantity and value. It lets you know what you should have on the shelf at any time and compare that with a physical count.",
      },
      {
        q: "What is the format of a stock register?",
        a: "A standard stock register has one page or sheet per item with columns for date, reference document (GRN, invoice, issue slip), particulars, quantity received, quantity issued and balance. A valued register adds rate and amount for receipts, issues and balance. The header shows the item name, code, unit of measure, location and reorder level.",
      },
      {
        q: "Is a stock register mandatory under GST?",
        a: "India's GST law requires registered persons to keep true and correct accounts of goods, including stock of goods, and the CGST Rules call for details such as opening balance, receipts, supplies, goods lost or destroyed, and the balance of stock. The exact detail depends on your business and any exemptions. Check the current rules or speak to a GST practitioner for your situation.",
      },
      {
        q: "What is the difference between a stock register and an inventory spreadsheet?",
        a: "A stock register is a transaction log: every receipt and issue is a dated line, so you can trace how the balance was reached. An inventory spreadsheet is often a snapshot listing items and current quantities. The register is better for audits and reconciling counts, while a snapshot is quicker to read. Many businesses keep a register and generate a summary sheet from it.",
      },
      {
        q: "How often should physical stock be counted?",
        a: "At least once a year, at the financial year end, so your accounts show the right closing stock. Many businesses also run cycle counts, checking a few high-value or fast-moving items each week or month. Any difference between the count and the register should be investigated and recorded as an adjustment with a reason, such as damage, theft or a missed entry.",
      },
    ],
    content: `
<p>Your stock register should be able to answer one question at any moment: how many of this item should be on the shelf right now, and how did we get to that number? The stock register format below does that with one sheet per item, a line for every receipt and issue, and a running balance. A valued version adds rates so you know what the stock is worth, which is what your accountant needs for closing stock and cost of goods sold.</p>

<p>We will walk through the columns, a fully worked example using weighted average cost, how to set it up in Excel, the record-keeping angle under GST, and the mistakes that make registers disagree with the physical count.</p>

<h2>What a stock register records</h2>
<p>A stock register (also called a stock book, stock ledger or bin card when kept at the shelf) records every movement of a stock item:</p>
<ul>
<li><strong>Receipts:</strong> purchases recorded on a <a href="/blog/goods-received-note">goods received note</a>, customer returns, transfers in, production output.</li>
<li><strong>Issues:</strong> sales, issues to production or departments, returns to suppliers, transfers out.</li>
<li><strong>Adjustments:</strong> damage, expiry, theft and count differences.</li>
</ul>
<p>Each movement references a source document, so the register can be checked against your <a href="/blog/purchase-register-format">purchase register</a> for supplier bills and your <a href="/blog/sales-register-format">sales register</a> for invoices.</p>

<h2>Stock register format: columns</h2>
<p><strong>Header (one per item):</strong> item name, item code, unit of measure, location or bin, minimum and reorder level, valuation method.</p>
<table>
<thead><tr><th>Column</th><th>What goes in it</th></tr></thead>
<tbody>
<tr><td>Date</td><td>Date of movement</td></tr>
<tr><td>Reference</td><td>GRN, invoice, issue slip, return note or adjustment number</td></tr>
<tr><td>Particulars</td><td>Supplier, customer, department or reason</td></tr>
<tr><td>Received: qty, rate, amount</td><td>Quantities coming in, at cost</td></tr>
<tr><td>Issued: qty, rate, amount</td><td>Quantities going out, at cost (not selling price)</td></tr>
<tr><td>Balance: qty, rate, amount</td><td>Running stock after the entry</td></tr>
<tr><td>Initials</td><td>Who made the entry</td></tr>
</tbody>
</table>
<p>For a quantity-only register, drop the rate and amount columns. That is often enough for a small shop or a store room, with values worked out at year end.</p>

<h2>Stock register example with weighted average cost</h2>
<p>Item: A4 copier paper 80gsm, code PAP-A4-80, unit ream, valuation method weighted average. November 2026.</p>
<table>
<thead><tr><th>Date</th><th>Ref</th><th>Particulars</th><th>In qty</th><th>In rate</th><th>In amt</th><th>Out qty</th><th>Out rate</th><th>Out amt</th><th>Bal qty</th><th>Bal amt</th><th>Avg rate</th></tr></thead>
<tbody>
<tr><td>01-11</td><td></td><td>Opening balance</td><td></td><td></td><td></td><td></td><td></td><td></td><td>120</td><td>480.00</td><td>4.00</td></tr>
<tr><td>03-11</td><td>GRN-0311</td><td>Northgate Supplies</td><td>80</td><td>4.25</td><td>340.00</td><td></td><td></td><td></td><td>200</td><td>820.00</td><td>4.10</td></tr>
<tr><td>05-11</td><td>ISS-091</td><td>Issued to admin office</td><td></td><td></td><td></td><td>50</td><td>4.10</td><td>205.00</td><td>150</td><td>615.00</td><td>4.10</td></tr>
<tr><td>12-11</td><td>INV-1046</td><td>Sale to Kessler Interiors</td><td></td><td></td><td></td><td>60</td><td>4.10</td><td>246.00</td><td>90</td><td>369.00</td><td>4.10</td></tr>
<tr><td>20-11</td><td>GRN-0327</td><td>Northgate Supplies</td><td>110</td><td>4.60</td><td>506.00</td><td></td><td></td><td></td><td>200</td><td>875.00</td><td>4.375</td></tr>
<tr><td>25-11</td><td>ISS-097</td><td>Issued to warehouse</td><td></td><td></td><td></td><td>40</td><td>4.375</td><td>175.00</td><td>160</td><td>700.00</td><td>4.375</td></tr>
</tbody>
</table>
<p>How the averages work:</p>
<ul>
<li>After the 3 Nov receipt: 480.00 + 340.00 = 820.00 for 120 + 80 = 200 reams, so 820.00 / 200 = 4.10 per ream.</li>
<li>Issues on 5 and 12 Nov go out at 4.10: 50 x 4.10 = 205.00 and 60 x 4.10 = 246.00.</li>
<li>After the 20 Nov receipt: 369.00 + 506.00 = 875.00 for 90 + 110 = 200 reams, so 875.00 / 200 = 4.375.</li>
<li>Closing: 160 reams worth 700.00 (160 x 4.375).</li>
</ul>
<p>Note the sale on 12 November is recorded at cost (4.10), not at the selling price on the invoice. The cost figure feeds <a href="/blog/cost-of-goods-sold">cost of goods sold</a>; the selling price belongs in the sales register. If you use FIFO instead of weighted average, issues are costed from the oldest batch first; our guide to <a href="/blog/inventory-accounting">FIFO, LIFO and weighted average</a> compares the methods.</p>

<h2>How to keep a stock register step by step</h2>
<ol>
<li><strong>Create one sheet per item</strong> with the header details and opening balance from a physical count.</li>
<li><strong>Post receipts</strong> only from accepted quantities on GRNs, not from supplier invoices.</li>
<li><strong>Post issues</strong> from issue slips, delivery notes or invoices, on the day goods leave.</li>
<li><strong>Post returns both ways:</strong> customer returns as receipts, returns to suppliers as issues.</li>
<li><strong>Recalculate the balance</strong> after each line.</li>
<li><strong>Count and reconcile</strong> periodically; record differences as adjustments with a reason and approval.</li>
<li><strong>Review reorder levels</strong> when the balance drops below the minimum.</li>
</ol>

<h2>Reconciling the register with a physical count</h2>
<p>A stock register is a claim about what should be on the shelf. The physical count tests that claim. Using the paper example, the register shows 160 reams worth 700.00 at 30 November. Suppose the count finds 154 reams.</p>
<ol>
<li><strong>Recount first.</strong> Have a second person count the item. Many differences are counting errors, such as a carton of five reams counted as one.</li>
<li><strong>Check cut-off.</strong> Was a delivery received on 30 November but not yet posted? Was an issue made but the slip not handed in? Here, an issue slip for 6 reams to the reception desk on 28 November turns up in a drawer.</li>
<li><strong>Post the missing entry</strong> with its real date: 6 reams out at 4.375 = 26.25. The balance becomes 154 reams worth 673.75, which agrees with the count.</li>
<li><strong>If no explanation is found</strong>, post a stock adjustment with a reason ("count difference, unexplained"), approved by a manager. Track these adjustments over time; repeated losses on the same items point to theft, damage or a process gap.</li>
</ol>
<p>Count values flow into your accounts. Closing stock reduces cost of goods sold, so an overstated register overstates profit. That is why accountants ask for count sheets and the register at year end, and why an <a href="/blog/inventory-turnover-ratio">inventory turnover ratio</a> calculated from a wrong register gives misleading answers.</p>

<h2>Bin cards vs central stock register</h2>
<p>A bin card is a small record kept at the shelf, showing quantities only, updated by the storekeeper each time stock moves. The central stock register is kept by accounts or the inventory system and includes values. Comparing the two is a quick internal check: if the bin card says 154 and the register says 160, something has not been posted. Small businesses can combine them, but businesses with a separate store and accounts function benefit from keeping both.</p>

<h2>Stock register in Excel</h2>
<p>A stock register format in Excel is easiest as a single transaction table rather than one tab per item: columns for date, item code, reference, type (In/Out/Adj), quantity, rate and amount. Then:</p>
<ul>
<li>Current quantity per item: <strong>SUMIFS</strong> on quantity where type is In, minus the same for Out.</li>
<li>Running balance per item: sort by item and date, and use a formula that resets when the item code changes.</li>
<li>A pivot table by item gives a stock summary for any date.</li>
</ul>
<p>Our <a href="/blog/inventory-management-spreadsheet">inventory management spreadsheet guide</a> shows a fuller setup with reorder alerts. Once you have hundreds of items or several locations, inventory software usually becomes worth it.</p>

<h2>Stock register formats by business type</h2>
<ul>
<li><strong>Retail shop:</strong> quantity-only registers for fast movers are common, with a full valuation at year end using purchase invoices. Track sizes and colours as separate items.</li>
<li><strong>Manufacturer:</strong> keep separate registers for raw materials, work in progress and finished goods. Issues to production move cost from raw materials into work in progress.</li>
<li><strong>Restaurant or cafe:</strong> a weekly count of key ingredients against purchases often replaces a line-by-line register, but high-value items such as meat and beverages deserve a proper register.</li>
<li><strong>Service business with spares:</strong> a technician's van stock register, with issues linked to job sheets, shows which parts were used on which job and should be billed.</li>
</ul>

<h2>Stock register under GST and tax rules</h2>
<p>In India, GST law requires registered persons to maintain accounts of stock of goods. The CGST Rules (Rule 56) describe records such as opening balance, receipt, supply, goods lost, stolen, destroyed, written off or disposed of as gifts or free samples, and the balance of stock; you can read the text in the <a href="https://cbic-gst.gov.in/pdf/24092021-CGST-Rules-2017-Part-A-Rules.pdf" target="_blank" rel="noopener noreferrer">CGST Rules published by CBIC</a>, and check for later amendments. Manufacturers usually also track raw materials, work in progress and finished goods separately.</p>
<p>Elsewhere, tax authorities generally expect you to support closing stock figures in your accounts. In the US, IRS <a href="https://www.irs.gov/publications/p583" target="_blank" rel="noopener noreferrer">Publication 583</a> covers keeping business records. This section is general information, not tax or legal advice; confirm the requirements that apply to your business.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Posting from supplier invoices instead of GRNs</strong>, so short deliveries inflate stock.</li>
<li><strong>Using selling price for issues</strong>, which overstates cost of sales.</li>
<li><strong>Mixing units</strong>, such as boxes on receipt and pieces on issue.</li>
<li><strong>Silent corrections</strong> instead of documented adjustments.</li>
<li><strong>Forgetting free samples, damage and internal use</strong>, which then show up as unexplained shortages at the count.</li>
<li><strong>No opening count</strong>, so the register starts from a guess.</li>
</ul>
<p>Every sale in your stock register should point to an invoice. If you need clean, numbered invoices to reference, create them in our <a href="/invoice-generator">free invoice generator</a>, with no sign-up, and save each one as a PDF for your records.</p>
`,
  },
  {
    slug: "purchase-register-format",
    title: "Purchase Register Format",
    description:
      "Purchase register format to record every supplier bill: columns, a GST-style example with CGST, SGST and IGST totals, debit notes, Excel tips and checks.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["sales-register-format", "goods-received-note", "purchase-invoice-vs-sales-invoice"],
    faqs: [
      {
        q: "What is a purchase register?",
        a: "A purchase register, also called a purchase book or purchase day book, lists every supplier invoice your business receives, in date order. Each row shows the supplier, their tax ID, invoice number and date, the taxable value, tax and total. It gives you total purchases for a period, the input tax you can claim, and a list to check against supplier statements and tax portal data.",
      },
      {
        q: "What is the difference between a purchase register and a purchase ledger?",
        a: "The purchase register is a chronological list of supplier invoices, a book of original entry. The purchase ledger, or creditors ledger, holds one account per supplier, showing invoices, payments and debit notes with a running balance owed. Invoices are first entered in the register and then posted to each supplier's account in the ledger.",
      },
      {
        q: "Should cash purchases be recorded in the purchase register?",
        a: "If the purchase is supported by a supplier invoice or bill, yes, especially when it carries tax you want to claim. Some businesses record only credit purchases in the purchase book and cash purchases in the cash book, following traditional bookkeeping. For tax reporting it is simpler to record all purchase invoices in one register, with a column for payment mode.",
      },
      {
        q: "How do I record a purchase return in the purchase register?",
        a: "Enter the debit note you issue, or the credit note you receive from the supplier, as a negative line on its date, with a reference to the original invoice. The taxable value and tax both reduce. Some businesses keep a separate purchase returns register instead; either way, net purchases and input tax must reflect the return.",
      },
      {
        q: "How do I reconcile the purchase register with GSTR-2B?",
        a: "Download GSTR-2B for the month and match each supplier invoice by GSTIN, invoice number, date and tax amount. Invoices in your register but missing from GSTR-2B usually mean the supplier has not filed or made an error; follow up before claiming the credit. Invoices in GSTR-2B but not in your register may be missing bills or wrong GSTIN entries.",
      },
    ],
    content: `
<p>Every supplier bill you keep in a drawer is money you may be able to claim back in tax, and an expense your accounts need. A purchase register turns that pile into a list: one row per supplier invoice, in date order, with the taxable value, tax and total. The purchase register format below works for any business, and the worked example shows the common GST layout with CGST, SGST and IGST so you can see how the totals check out.</p>

<h2>What is a purchase register?</h2>
<p>The purchase register (purchase book, purchase journal or purchase day book) is the mirror image of the <a href="/blog/sales-register-format">sales register</a>. Where the sales register lists invoices you issue, the purchase register lists invoices you receive. The difference between the two documents is explained in our guide to <a href="/blog/purchase-invoice-vs-sales-invoice">purchase invoices vs sales invoices</a>.</p>
<p>It does four jobs:</p>
<ul>
<li>Totals purchases and input tax for each month or quarter.</li>
<li>Feeds each supplier's account in the purchase (creditors) ledger.</li>
<li>Makes missing bills obvious, because you can compare it with goods received notes.</li>
<li>Gives you a list to reconcile with supplier statements and tax portal data.</li>
</ul>

<h2>Purchase register format: columns</h2>
<table>
<thead><tr><th>Column</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Entry date</td><td>Date you record the bill</td></tr>
<tr><td>Supplier invoice date</td><td>As printed on the bill</td></tr>
<tr><td>Supplier invoice number</td><td>Exactly as printed, including prefixes</td></tr>
<tr><td>Supplier name</td><td>Legal name</td></tr>
<tr><td>Supplier tax ID</td><td>GSTIN, VAT number, NTN/STRN</td></tr>
<tr><td>GRN or PO reference</td><td>Proves goods or services were received</td></tr>
<tr><td>Description or expense category</td><td>Raw materials, packing, freight, services</td></tr>
<tr><td>Taxable value</td><td>Amount before tax</td></tr>
<tr><td>Tax columns</td><td>One per tax type or rate</td></tr>
<tr><td>Invoice total</td><td>Taxable value + tax</td></tr>
<tr><td>Input tax eligible?</td><td>Yes / No / Partly, with reason</td></tr>
<tr><td>Due date and status</td><td>From supplier terms; Unpaid / Paid</td></tr>
</tbody>
</table>

<h2>Purchase register example (GST format)</h2>
<p>A trading business in one Indian state records its November purchases. Rates are illustrative, at 18% for every taxed line to keep the math clear; the actual rate depends on the goods or services, and GST rates have been revised recently, so always use the rate printed on the supplier's invoice.</p>
<table>
<thead><tr><th>Date</th><th>Supplier (type)</th><th>Inv no.</th><th>Taxable value</th><th>CGST 9%</th><th>SGST 9%</th><th>IGST 18%</th><th>Total</th></tr></thead>
<tbody>
<tr><td>02-11</td><td>Shree Packaging (same state)</td><td>SP/26/1187</td><td>25,000</td><td>2,250</td><td>2,250</td><td></td><td>29,500</td></tr>
<tr><td>05-11</td><td>Delta Steel (other state)</td><td>DS-4410</td><td>80,000</td><td></td><td></td><td>14,400</td><td>94,400</td></tr>
<tr><td>09-11</td><td>Metro Stationers (same state)</td><td>MS-0932</td><td>4,200</td><td>378</td><td>378</td><td></td><td>4,956</td></tr>
<tr><td>14-11</td><td>Local tempo operator (unregistered)</td><td>Bill 56</td><td>3,000</td><td></td><td></td><td></td><td>3,000</td></tr>
<tr><td>20-11</td><td>Delta Steel, return (DN-0021 vs DS-4410)</td><td>DN-0021</td><td>-10,000</td><td></td><td></td><td>-1,800</td><td>-11,800</td></tr>
<tr><td colspan="3"><strong>Totals</strong></td><td><strong>102,200</strong></td><td><strong>2,628</strong></td><td><strong>2,628</strong></td><td><strong>12,600</strong></td><td><strong>120,056</strong></td></tr>
</tbody>
</table>
<p>Check the arithmetic:</p>
<ul>
<li>Taxable value: 25,000 + 80,000 + 4,200 + 3,000 - 10,000 = 102,200</li>
<li>CGST and SGST: 2,250 + 378 = 2,628 each</li>
<li>IGST: 14,400 - 1,800 = 12,600</li>
<li>Total: 102,200 + 2,628 + 2,628 + 12,600 = 120,056</li>
</ul>
<p>Same-state suppliers charge CGST plus SGST; the other-state supplier charges IGST. The unregistered transporter charges no GST, so that line has no tax to claim (and you should check whether any reverse charge applies to your situation). The return of steel is recorded as a negative line on the date of the debit note, which reduces both purchases and input tax. Whether you can actually claim the input tax depends on conditions such as receiving the goods and the supplier reporting the invoice; our guide to <a href="/blog/input-tax-credit-gst">input tax credit under GST</a> covers them.</p>
<p>This is general information, not tax advice. The CGST Rules on accounts and records are published by CBIC in the <a href="https://cbic-gst.gov.in/pdf/24092021-CGST-Rules-2017-Part-A-Rules.pdf" target="_blank" rel="noopener noreferrer">CGST Rules document</a>; check the latest version and ask a GST practitioner about your case.</p>

<h2>How to maintain a purchase register step by step</h2>
<ol>
<li><strong>Collect every bill.</strong> If a supplier delivered but did not send an invoice, chase it; our <a href="/blog/request-missing-invoice-from-supplier">email to request a missing invoice</a> has wording you can use.</li>
<li><strong>Match before entry.</strong> Check the bill against the PO and the <a href="/blog/goods-received-note">goods received note</a>, so you only record what you actually received.</li>
<li><strong>Enter the invoice</strong> exactly as printed: number, date, tax ID, taxable value and tax.</li>
<li><strong>Flag ineligible tax</strong>, such as tax on items your rules block from credit.</li>
<li><strong>Post to the supplier's account</strong> in the purchase ledger.</li>
<li><strong>Record returns</strong> as negative lines with references.</li>
<li><strong>Total and reconcile monthly</strong> with supplier statements and, in India, GSTR-2B.</li>
</ol>
<p>These steps are also the front end of the <a href="/blog/accounts-payable-process">accounts payable process</a>: once an invoice is in the register and approved, it is scheduled for payment.</p>

<h2>Reconciling with a supplier statement</h2>
<p>At month end, Delta Steel sends a statement showing a balance of 94,400 owed. Your purchase register and supplier account show something different:</p>
<table>
<thead><tr><th>Item</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Invoice DS-4410 (in both records)</td><td>94,400</td></tr>
<tr><td>Your debit note DN-0021 for returned steel (not yet on supplier's statement)</td><td>-11,800</td></tr>
<tr><td><strong>Balance per your books</strong></td><td><strong>82,600</strong></td></tr>
</tbody>
</table>
<p>The 11,800 difference is a timing issue: the supplier has received the goods back but not yet issued its credit note. Note it on a reconciliation sheet, send the supplier a copy of the debit note and the return note, and pay only 82,600 when the invoice falls due. A full method for these checks is in our guide to <a href="/blog/vendor-statement-reconciliation">vendor statement reconciliation</a>.</p>

<h2>Which bills belong in the purchase register?</h2>
<p>Businesses differ on scope, so decide once and write it down:</p>
<ul>
<li><strong>Goods for resale and raw materials:</strong> always. These also go into the stock register when received.</li>
<li><strong>Services and overheads</strong> such as freight, repairs, rent and professional fees: usually yes, especially where tax is charged that you may claim.</li>
<li><strong>Capital items</strong> such as machinery and computers: record them, but mark the category clearly so they go to fixed assets rather than expenses.</li>
<li><strong>Expense claims by staff:</strong> often kept in a separate expense record, with the underlying receipts.</li>
<li><strong>Proforma invoices and quotations:</strong> never. Only final tax invoices or bills belong in the register.</li>
</ul>
<p>A consistent scope makes month-to-month totals comparable, and stops the same bill being recorded twice in two different places.</p>

<h2>Purchase register vs purchase ledger vs accounts payable aging</h2>
<p>These three records come from the same supplier bills but answer different questions. The purchase register is a date-ordered list: what did we buy this month and how much tax did we pay? The purchase ledger holds one account per supplier: what do we owe Delta Steel and how did we get to that figure? The accounts payable aging report groups unpaid bills by due date: what do we have to pay this week, and what is already late? Enter each bill once in the register and let the other two follow from it, so all three always agree.</p>

<h2>Purchase register in Excel</h2>
<ul>
<li>Use one row per invoice and one column per tax type.</li>
<li>Calculate tax with <strong>=ROUND(taxable*rate,2)</strong> and compare it with the tax printed on the bill; flag differences rather than overwriting the supplier's figure.</li>
<li>Add a duplicate check: a helper column joining supplier tax ID and invoice number, with COUNTIF greater than 1 highlighted. Duplicate bills are a common source of double payments.</li>
<li>Use a pivot table by supplier and month for statement reconciliation.</li>
</ul>

<h2>Variations by country</h2>
<h3>UK VAT</h3>
<p>Record the supplier's VAT number, net, VAT and gross, and keep columns separating standard-rated, reduced, zero-rated and exempt purchases, plus reverse-charge purchases where relevant.</p>
<h3>Pakistan</h3>
<p>Record supplier NTN and STRN, value excluding sales tax, sales tax and any further tax, so input claims can be matched with the supplier's filed data.</p>
<h3>India: what to watch in the GST register</h3>
<p>Beyond the columns in the example, add the place of supply, the HSN or SAC code, and a column for the month in which input tax credit is actually claimed. An invoice dated in one month may be claimed later if the supplier reports it late, and tracking the claim month prevents both double claims and missed credits. Mark reverse-charge purchases separately, because the tax is paid by you rather than charged by the supplier.</p>
<h3>US</h3>
<p>There is no input VAT, so the register focuses on expense category and vendor details. Keep the vendor's tax ID if you may need to issue Form 1099.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Using your own invoice number</strong> instead of the supplier's.</li>
<li><strong>Entering bills twice</strong>, once from email and once from the paper copy.</li>
<li><strong>Claiming tax on bills from unregistered suppliers</strong> or with wrong tax IDs.</li>
<li><strong>Ignoring debit notes</strong>, so returns stay in purchase totals.</li>
<li><strong>Recording proforma invoices</strong> as purchases; only final tax invoices belong in the register.</li>
</ul>
<p>If you also sell, your customers will keep a purchase register of their own, and a clean invoice from you makes their job easier and your payment faster. Make one free in our <a href="/invoice-generator">invoice generator</a>, add your tax ID and line-level tax, and download it as a PDF without creating an account.</p>
`,
  },
  {
    slug: "cash-book-format",
    title: "Cash Book Format: Daily Cash Book Example",
    description:
      "Cash book format with single, double and triple column layouts, a daily cash book example with cash and bank balances, contra entries, Excel tips and checks.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["cash-receipt-template", "petty-cash-log", "bank-reconciliation"],
    faqs: [
      {
        q: "What is a cash book?",
        a: "A cash book records all cash receipts and payments, and often bank transactions too, in date order. It is both a book of original entry and a ledger account, because its balance is the cash (and bank) balance itself. Receipts go on the debit side and payments on the credit side, and the difference at the end of each day or month is the closing balance.",
      },
      {
        q: "What are the types of cash book?",
        a: "The common types are the single column cash book (cash only), the double column cash book (cash and bank), and the triple column cash book (cash, bank and discount). A petty cash book is a separate, smaller book for minor expenses, usually kept on an imprest system. Many modern businesses also use a columnar running-balance format in a spreadsheet instead of the two-sided layout.",
      },
      {
        q: "What is a contra entry in a cash book?",
        a: "A contra entry is a transaction that affects both the cash and bank columns of the same cash book, such as withdrawing cash from the bank or depositing cash into it. It is recorded on both sides: for a withdrawal, cash is debited and bank is credited. Contra entries are marked with a C in the ledger folio column, because no other ledger account is involved.",
      },
      {
        q: "Can the cash balance in a cash book be negative?",
        a: "No. You cannot pay out more physical cash than you have, so a negative cash balance means an entry is wrong or missing. The bank column can show a credit balance if the account is overdrawn. If your cash column goes negative, check for unrecorded receipts, payments entered twice, or a bank withdrawal that was not recorded as a contra entry.",
      },
      {
        q: "How do I check that my cash book is correct?",
        a: "Count the physical cash at the end of each day and compare it with the cash balance. For the bank column, carry out a bank reconciliation against the bank statement at least monthly, allowing for uncleared cheques and deposits in transit. Any unexplained difference should be investigated the same day, while receipts and memories are fresh.",
      },
    ],
    content: `
<p>The cash book is the one record most small businesses can't skip: every time money comes in or goes out, it gets a line. A good cash book format shows receipts on one side, payments on the other, and a balance you can check against the cash drawer and the bank statement. This guide covers the single, double and triple column formats, works through a daily cash book example with real balances, and shows a simpler running-balance version for Excel.</p>

<h2>What is a cash book?</h2>
<p>A cash book is a chronological record of cash and bank transactions. In double-entry terms it is unusual: it is both the book where transactions are first recorded and the ledger account for cash and bank, so its closing balance is the figure that goes on the balance sheet. If <a href="/blog/double-entry-bookkeeping">double-entry bookkeeping</a> is new to you, the rule for the cash book is simple: money in is a debit, money out is a credit.</p>
<p>Tax authorities expect records of business income and expenses to be kept and supported. HMRC's guidance on <a href="https://www.gov.uk/self-employed-records/what-records-to-keep" target="_blank" rel="noopener noreferrer">records for the self-employed</a> lists sales, expenses and bank statements among them, and the IRS explains <a href="https://www.irs.gov/businesses/small-businesses-self-employed/what-kind-of-records-should-i-keep" target="_blank" rel="noopener noreferrer">what kind of records to keep</a>, including cash register tapes, deposit information and receipts. This is general information, not tax advice.</p>

<h2>Types of cash book format</h2>
<table>
<thead><tr><th>Type</th><th>Columns on each side</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Single column</td><td>Date, particulars, voucher no., ledger folio, amount (cash)</td><td>Very small, cash-only businesses</td></tr>
<tr><td>Double column</td><td>As above, with separate Cash and Bank amount columns</td><td>Most small businesses with a bank account</td></tr>
<tr><td>Triple column</td><td>Cash, Bank and Discount columns</td><td>Businesses that give or receive settlement discounts</td></tr>
<tr><td>Petty cash book</td><td>Total paid plus analysis columns (postage, travel, refreshments)</td><td>Small office expenses; see our <a href="/blog/petty-cash-log">petty cash log guide</a></td></tr>
<tr><td>Running-balance (columnar)</td><td>Date, description, in, out, balance in one table</td><td>Spreadsheets and mobile-friendly records</td></tr>
</tbody>
</table>

<h2>Double column cash book example</h2>
<p>Here is a short daily cash book for a small supplier, 1 to 12 November 2026, with cash and bank columns. Opening balances: cash 500.00, bank 12,000.00.</p>
<h3>Receipts (Debit side)</h3>
<table>
<thead><tr><th>Date</th><th>Particulars</th><th>Voucher</th><th>LF</th><th>Cash</th><th>Bank</th></tr></thead>
<tbody>
<tr><td>01-11</td><td>Balance b/d</td><td></td><td></td><td>500.00</td><td>12,000.00</td></tr>
<tr><td>03-11</td><td>Brightwell Cafe, payment for INV-1029</td><td>RCPT-221</td><td></td><td></td><td>600.00</td></tr>
<tr><td>05-11</td><td>Cash sale, INV-1043</td><td>RCPT-222</td><td></td><td>102.00</td><td></td></tr>
<tr><td>09-11</td><td>Cash withdrawn from bank</td><td>CHQ-1188</td><td>C</td><td>300.00</td><td></td></tr>
<tr><td colspan="4"><strong>Total</strong></td><td><strong>902.00</strong></td><td><strong>12,600.00</strong></td></tr>
</tbody>
</table>
<h3>Payments (Credit side)</h3>
<table>
<thead><tr><th>Date</th><th>Particulars</th><th>Voucher</th><th>LF</th><th>Cash</th><th>Bank</th></tr></thead>
<tbody>
<tr><td>04-11</td><td>Rent, November</td><td>PV-301</td><td></td><td></td><td>1,800.00</td></tr>
<tr><td>06-11</td><td>Stationery</td><td>PV-302</td><td></td><td>45.00</td><td></td></tr>
<tr><td>09-11</td><td>Cash withdrawn from bank</td><td>CHQ-1188</td><td>C</td><td></td><td>300.00</td></tr>
<tr><td>10-11</td><td>Courier charges</td><td>PV-303</td><td></td><td>60.00</td><td></td></tr>
<tr><td>12-11</td><td>Delta Steel, part payment</td><td>PV-304</td><td></td><td></td><td>4,500.00</td></tr>
<tr><td>12-11</td><td>Balance c/d</td><td></td><td></td><td>797.00</td><td>6,000.00</td></tr>
<tr><td colspan="4"><strong>Total</strong></td><td><strong>902.00</strong></td><td><strong>12,600.00</strong></td></tr>
</tbody>
</table>
<p>Working out the closing balances:</p>
<ul>
<li>Cash: receipts 500 + 102 + 300 = 902.00; payments 45 + 60 = 105.00; balance 902 - 105 = 797.00</li>
<li>Bank: receipts 12,000 + 600 = 12,600.00; payments 1,800 + 300 + 4,500 = 6,600.00; balance 12,600 - 6,600 = 6,000.00</li>
</ul>
<p>The 9 November withdrawal is a contra entry, marked C: cash goes up by 300 and bank goes down by 300, with no effect on income or expenses. The balances c/d become the opening balances (b/d) for the next period. Each receipt should be supported by a <a href="/blog/cash-receipt-template">cash receipt</a> or bank record, and each payment by a voucher; our <a href="/blog/receipt-voucher-format">receipt voucher format</a> shows the internal version.</p>

<h2>Triple column cash book: the discount column</h2>
<p>If you offer a settlement discount, the triple column format records it next to the payment. Suppose a customer owes 1,000.00 and takes a 2% early-payment discount: they pay 980.00 into the bank. On the receipts side you enter Bank 980.00 and Discount allowed 20.00. Together they clear the 1,000.00 from the customer's account. The discount column is a memorandum total that is posted to the discount allowed account at month end; it is not part of the cash or bank balance.</p>

<h2>Running-balance cash book for Excel</h2>
<p>The two-sided layout is traditional, but a single table is easier in a spreadsheet:</p>
<table>
<thead><tr><th>Date</th><th>Description</th><th>Ref</th><th>Cash in</th><th>Cash out</th><th>Cash balance</th></tr></thead>
<tbody>
<tr><td>01-11</td><td>Opening balance</td><td></td><td></td><td></td><td>500.00</td></tr>
<tr><td>05-11</td><td>Cash sale INV-1043</td><td>RCPT-222</td><td>102.00</td><td></td><td>602.00</td></tr>
<tr><td>06-11</td><td>Stationery</td><td>PV-302</td><td></td><td>45.00</td><td>557.00</td></tr>
<tr><td>09-11</td><td>Withdrawn from bank</td><td>CHQ-1188</td><td>300.00</td><td></td><td>857.00</td></tr>
<tr><td>10-11</td><td>Courier</td><td>PV-303</td><td></td><td>60.00</td><td>797.00</td></tr>
</tbody>
</table>
<p>In Excel, put the opening balance in F2 and use <strong>=F2+D3-E3</strong> in F3, then fill down. Keep a matching sheet for the bank, or add bank in and out columns. A category column (sales, rent, supplies) lets you build a monthly summary with SUMIFS.</p>

<h2>Daily cash closing for a shop</h2>
<p>Shops and counters that take a lot of cash should close the cash book every evening with a denomination count. A simple closing sheet looks like this:</p>
<table>
<thead><tr><th>Line</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Opening cash (float)</td><td>200.00</td></tr>
<tr><td>Add: cash sales per register or bills</td><td>1,345.50</td></tr>
<tr><td>Add: cash received from credit customers</td><td>150.00</td></tr>
<tr><td>Less: cash expenses paid (vouchers attached)</td><td>-72.50</td></tr>
<tr><td>Less: cash deposited to bank (contra)</td><td>-1,200.00</td></tr>
<tr><td><strong>Expected closing cash</strong></td><td><strong>423.00</strong></td></tr>
<tr><td>Counted cash (by denomination)</td><td>421.00</td></tr>
<tr><td>Difference (short)</td><td>-2.00</td></tr>
</tbody>
</table>
<p>The expected figure is 200.00 + 1,345.50 + 150.00 - 72.50 - 1,200.00 = 423.00. The count is 2.00 short. Record the difference as "cash short" with the cashier's initials rather than quietly adjusting the sales figure. Small, occasional differences are normal; a pattern of shortages on the same shift is a signal to investigate. Card and digital wallet payments should be totalled separately and checked against the settlement report, because they reach the bank, not the drawer.</p>

<h2>Writing good narrations</h2>
<p>The particulars column is where most cash books fail. "Payment" or "misc" tells nobody anything six months later. A useful narration names the other party, what the money was for and the document number: "Delta Steel, part payment of DS-4410, PV-304" or "Cash sale, INV-1043". If you include those three elements every time, posting to the ledgers becomes mechanical, and anyone reviewing your books, including a tax inspector, can trace each line to its paperwork without asking you.</p>

<h2>Cash book for freelancers and very small businesses</h2>
<p>A sole trader who is paid mostly by bank transfer can keep a lighter cash book: one running-balance sheet for the business bank account, with columns for date, description, reference (invoice or receipt number), money in, money out, balance and category. Record each client payment against the invoice it settles, and each expense against a receipt. At month end, compare the balance with the bank statement. This simple record covers most of what you need for a tax return, and it is far easier to keep up than a two-sided ledger. Add a separate cash sheet only if you regularly handle notes and coins.</p>

<h2>Cash book vs bank statement vs petty cash</h2>
<p>These three records overlap but are not interchangeable:</p>
<ul>
<li><strong>Bank statement:</strong> the bank's record of your account. It is evidence, not your book. It misses cheques not yet presented and includes bank charges you have not recorded yet.</li>
<li><strong>Cash book:</strong> your record of cash and bank movements, kept as they happen. The bank column is reconciled to the statement monthly.</li>
<li><strong>Petty cash book:</strong> a small fund for minor expenses, topped up from the main cash or bank to a fixed amount. Each top-up is a payment in the main cash book.</li>
</ul>
<p>Keeping all three straight means you always know how much money you really have, which matters more than any profit figure when bills are due.</p>

<h2>How to keep a daily cash book step by step</h2>
<ol>
<li><strong>Start with a counted opening balance</strong> and the bank statement balance.</li>
<li><strong>Record every transaction the same day</strong>, with a voucher or receipt number.</li>
<li><strong>Use the right column.</strong> Card and transfer receipts go to bank, not cash.</li>
<li><strong>Record contra entries on both sides.</strong></li>
<li><strong>Count cash daily</strong> and compare it with the cash balance.</li>
<li><strong>Reconcile the bank column monthly</strong> using the steps in our <a href="/blog/bank-reconciliation">bank reconciliation guide</a>.</li>
<li><strong>Post to the ledgers.</strong> Customer receipts go to customer accounts, supplier payments to supplier accounts, and expenses to expense accounts.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>Recording bank receipts in the cash column</strong>, which makes the drawer look short.</li>
<li><strong>Missing contra entries</strong>, so cash withdrawn appears out of nowhere.</li>
<li><strong>Paying expenses from sales takings</strong> without recording both the sale and the expense.</li>
<li><strong>Mixing personal and business money.</strong> Record owner withdrawals as drawings.</li>
<li><strong>Cash balance going negative</strong>, a sure sign of a missing receipt or wrong entry.</li>
<li><strong>No supporting documents</strong> for payments, which causes problems at tax time. The <a href="/blog/sales-register-format">sales register</a> should back every sales receipt.</li>
</ul>
<p>Every receipt in your cash book is easier to trace when it matches a numbered invoice. You can create those invoices free in our <a href="/invoice-generator">online invoice generator</a>, with no account needed, and download each as a PDF to file with your cash book records.</p>
`,
  },
];
