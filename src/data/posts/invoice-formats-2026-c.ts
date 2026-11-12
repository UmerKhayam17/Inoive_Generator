import type { PostDraft } from "../blog";

export const INVOICE_FORMATS_2026_C_POSTS: PostDraft[] = [
  {
    slug: "transport-invoice-template",
    title: "Transport Invoice Template: Goods Carriage Bill Format",
    description:
      "Transport invoice template for goods carriage: required fields, LR and vehicle details, GTA GST options, a filled truck freight bill and common mistakes.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "India",
    related: [
      "logistics-invoice-template",
      "trucking-invoice-template",
      "transport-quotation-format",
    ],
    faqs: [
      {
        q: "What is a transport invoice?",
        a: "A transport invoice is the bill a transporter or goods transport agency issues to the party paying for carriage. It lists the trip (origin, destination, vehicle and consignment note number), the freight charge and any extras such as loading, detention or tolls, followed by tax and the total due. It is separate from the consignment note, which travels with the goods, and from the e-way bill, which is a movement document.",
      },
      {
        q: "What is the difference between a bilty and a transport invoice?",
        a: "A bilty, also called a lorry receipt (LR) or consignment note, is issued when the goods are booked. It records the consignor, consignee, packages, weight and the terms on which the goods are carried, and it often acts as the document of title. The transport invoice is the bill for the freight, usually raised after delivery and often covering several bilties in one month. Always quote the bilty numbers on the invoice.",
      },
      {
        q: "What GST rate applies to a goods transport agency in India?",
        a: "From 22 September 2025, a GTA can either charge 5% GST without input tax credit or 18% with input tax credit, and for many business recipients the tax is paid by the recipient under reverse charge instead. Which option applies depends on the GTA's declaration and the type of recipient. This is general information only, so check the current CBIC rate notifications or a tax adviser before you bill.",
      },
      {
        q: "Should detention and loading charges be on the same invoice?",
        a: "Yes, as separate line items on the same invoice as the freight they relate to. Showing them separately lets the customer check each charge against the trip record, such as hours waited at the unloading point. Bury them inside a single lump sum and accounts payable will often hold the whole invoice while they query it. Put the agreed rate for detention in your quotation so the charge is not a surprise.",
      },
      {
        q: "Can I raise one transport invoice for many trips?",
        a: "Yes. Many transporters bill a regular customer once a month and list each trip as a row with date, LR number, vehicle number, route, weight and freight. Add a subtotal, tax and grand total at the bottom. Attach copies of the signed proof of delivery for each trip so the customer can match the invoice to their own goods-received records before they approve it.",
      },
    ],
    content: `
<p>A transport invoice template is the bill a truck owner, fleet operator or goods transport agency sends after carrying someone's goods. It should show who booked the load, the route, the vehicle, the consignment note (bilty or LR) number, the freight charge and any extras, then tax and the amount due. Get those fields right and most freight bills are paid without a single query.</p>

<p>This guide covers the goods carriage bill format used by transporters in India and similar markets, with notes on GST for goods transport agencies (GTAs), a filled-in sample and the mistakes that delay payment. If you run long-haul loads in the US with rate confirmations and BOLs, our <a href="/blog/trucking-invoice-template">trucking invoice template guide</a> covers that workflow in more detail.</p>

<h2>What a transport invoice is (and what it is not)</h2>

<p>Road freight produces several documents, and mixing them up is the most common reason a transporter's bill is rejected. The transport invoice is only the bill for the service of carrying goods. The others do different jobs:</p>

<ul>
<li><strong>Consignment note / bilty / lorry receipt (LR):</strong> issued when goods are booked. It records consignor, consignee, packages and weight, and travels with the truck.</li>
<li><strong>E-way bill:</strong> an electronic movement document required in India for most consignments above the value limit. Our <a href="/blog/e-way-bill">e-way bill guide</a> explains who generates it and when.</li>
<li><strong>Delivery challan:</strong> issued by the owner of the goods when they move without a sale, such as stock transfers or job work.</li>
<li><strong>Proof of delivery (POD):</strong> the signed and stamped copy of the LR or delivery note that shows the consignee received the goods.</li>
</ul>

<p>For a quick comparison of the movement documents themselves, see <a href="/blog/waybill-vs-bill-of-lading">waybill vs bill of lading</a>. The invoice then pulls numbers from these documents so the customer can tie the bill to real trips.</p>

<h2>Transport invoice format: required fields</h2>

<p>A complete goods carriage bill has three blocks: header details, trip lines and totals. Use this checklist when you set up your transport bill format in Excel, Word or an online generator.</p>

<table>
<thead><tr><th>Section</th><th>Field</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Transporter name, address, phone, GSTIN or tax number</td><td>Identifies the supplier for tax and payment</td></tr>
<tr><td>Header</td><td>Invoice number and date</td><td>Unique reference for the customer's accounts</td></tr>
<tr><td>Header</td><td>Bill-to party name, address and GSTIN</td><td>The party paying freight, which may be consignor or consignee</td></tr>
<tr><td>Header</td><td>Place of supply and payment terms</td><td>Decides the tax type (CGST/SGST or IGST) and due date</td></tr>
<tr><td>Trip line</td><td>LR/bilty number and date</td><td>Links each charge to a booked consignment</td></tr>
<tr><td>Trip line</td><td>Vehicle number and type (e.g. 10-wheeler, 32 ft container)</td><td>Supports the rate charged</td></tr>
<tr><td>Trip line</td><td>From and to locations</td><td>Shows the route the rate applies to</td></tr>
<tr><td>Trip line</td><td>Packages, actual weight and charged weight</td><td>Needed when freight is per tonne or per kg</td></tr>
<tr><td>Trip line</td><td>Rate basis and freight amount</td><td>Per trip, per tonne, per km or per kg</td></tr>
<tr><td>Extras</td><td>Loading, unloading, detention, tolls, multi-point delivery</td><td>Itemised so each can be checked</td></tr>
<tr><td>Totals</td><td>Subtotal, advance received, tax, grand total, amount in words</td><td>What the customer actually pays</td></tr>
<tr><td>Footer</td><td>Bank details, tax note (e.g. reverse charge), signature</td><td>Makes payment easy and the tax position clear</td></tr>
</tbody>
</table>

<h2>Sample transport invoice (filled-in)</h2>

<p>Here is a sample goods carriage bill for a month with three trips for one customer. The transporter has opted to charge 5% GST without input tax credit, and the figures are illustrative.</p>

<table>
<thead><tr><th>Date</th><th>LR No.</th><th>Vehicle</th><th>Route</th><th>Weight</th><th>Rate</th><th>Amount (₹)</th></tr></thead>
<tbody>
<tr><td>03-Oct</td><td>LR-2214</td><td>MH12 AB 4521</td><td>Pune to Nashik</td><td>9 t</td><td>Per trip</td><td>18,500</td></tr>
<tr><td>11-Oct</td><td>LR-2231</td><td>MH12 AB 4521</td><td>Pune to Aurangabad</td><td>8.5 t</td><td>Per trip</td><td>21,000</td></tr>
<tr><td>24-Oct</td><td>LR-2260</td><td>MH14 CD 7788</td><td>Pune to Surat</td><td>16 t</td><td>₹2,350/t</td><td>37,600</td></tr>
<tr><td colspan="6">Unloading charges, LR-2260</td><td>1,500</td></tr>
<tr><td colspan="6">Detention at consignee, LR-2231 (6 hours at ₹400/hour)</td><td>2,400</td></tr>
<tr><td colspan="6"><strong>Subtotal</strong></td><td><strong>81,000</strong></td></tr>
<tr><td colspan="6">IGST at 5% (inter-state, as shown on the bill)</td><td>4,050</td></tr>
<tr><td colspan="6"><strong>Total</strong></td><td><strong>85,050</strong></td></tr>
<tr><td colspan="6">Less advance paid on 24-Oct</td><td>(15,000)</td></tr>
<tr><td colspan="6"><strong>Balance due</strong></td><td><strong>70,050</strong></td></tr>
</tbody>
</table>

<p>Check the math: 16 tonnes x ₹2,350 = ₹37,600; 6 hours x ₹400 = ₹2,400; the trips and extras add to ₹81,000; 5% of ₹81,000 is ₹4,050. Whether you use IGST or CGST plus SGST depends on the place of supply, so treat the tax line here as a layout example rather than a ruling for your case.</p>

<h2>GST on transport invoices: the GTA options</h2>

<p>In India, a goods transport agency is a business that carries goods by road and issues a consignment note. After the GST rate changes that took effect on 22 September 2025, a GTA generally has two forward-charge choices: 5% GST without claiming input tax credit, or 18% GST with input tax credit. For many business customers, such as factories, companies and registered persons, the tax is instead paid by the recipient under reverse charge. You can check the current schedule on the <a href="https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html" target="_blank" rel="noopener noreferrer">CBIC GST rates page</a>.</p>

<p>On the invoice, this means one of two things:</p>

<ul>
<li><strong>Forward charge:</strong> show the tax rate, the tax amount and your GSTIN, and add it to the total.</li>
<li><strong>Reverse charge:</strong> show freight without tax and print a clear line such as "Tax payable on reverse charge basis: Yes". The recipient pays the GST directly.</li>
</ul>

<p>An individual truck owner who simply hires out a vehicle without issuing consignment notes is treated differently from a GTA, so the right tax line depends on how you operate. Our <a href="/blog/gst-invoice-guide">GST invoice guide</a> lists the general invoice fields. This is general information, not tax advice; rates and definitions change, so confirm your position with a GST practitioner.</p>

<h2>How to make a transport invoice, step by step</h2>

<ol>
<li><strong>Agree the rate before loading.</strong> Put the rate basis, extras and payment terms in writing. A <a href="/blog/transport-quotation-format">transport quotation</a> that lists detention and unloading rates saves arguments later.</li>
<li><strong>Collect trip documents.</strong> Gather the LR copy, e-way bill number, weighbridge slip if weight-based, and the signed POD for each trip.</li>
<li><strong>Choose the billing cycle.</strong> Bill per trip for one-off customers and monthly for regular accounts.</li>
<li><strong>Enter each trip as a row.</strong> Date, LR number, vehicle, route, weight and freight. Keep extras on their own lines.</li>
<li><strong>Apply tax correctly.</strong> Forward charge at your chosen rate, or a reverse charge note with no tax added.</li>
<li><strong>Deduct advances.</strong> Drivers often collect an advance for diesel or tolls; show it as a deduction so the balance is clear.</li>
<li><strong>Number and send.</strong> Use a continuous series such as TR/26-27/045, export to PDF and attach POD copies.</li>
</ol>

<h2>Rate bases and how to show them</h2>

<h3>Per trip (fixed rate)</h3>
<p>Common for full-truck loads on a regular route. Show the route and vehicle type so the customer can check the agreed rate card.</p>

<h3>Per tonne or per kg</h3>
<p>Used for part loads and bulk materials. Show both actual weight and charged weight, because many transporters apply a minimum chargeable weight. If the minimum is 10 tonnes and the load is 8.5 tonnes, the line should say "Charged at minimum 10 t".</p>

<h3>Per km</h3>
<p>Typical for dedicated vehicles. Show opening and closing odometer readings or the agreed distance, the rate per km and any minimum daily kilometres.</p>

<h2>Variations by customer and region</h2>

<ul>
<li><strong>Parcel and part-load carriers</strong> often bill per package or per kg with a docket charge per consignment. A per-drop model is closer to our <a href="/blog/logistics-invoice-template">logistics invoice template</a>, which also covers warehousing and forwarding charges.</li>
<li><strong>Pakistan</strong> transporters commonly call the consignment note a "bilty" and list the bilty numbers on every freight bill; provincial sales tax on services rules vary by province, so check with your provincial authority.</li>
<li><strong>Construction and mining</strong> customers may want trips listed against challan numbers from the site, since material receipts are recorded there.</li>
</ul>

<h2>Common transport billing mistakes</h2>

<ul>
<li><strong>No LR or vehicle number on the line.</strong> The customer cannot match the bill to their gate entries, so it goes on hold.</li>
<li><strong>Charging the wrong party.</strong> Check whether freight is "to pay" (consignee pays) or "paid" (consignor pays) on the bilty, and bill that party.</li>
<li><strong>Adding GST when reverse charge applies.</strong> The customer will reject the invoice or pay only the freight.</li>
<li><strong>Lump-sum extras.</strong> "Other charges ₹6,000" invites a dispute. Itemise detention hours, toll receipts and labour.</li>
<li><strong>Missing PODs.</strong> Many companies only release payment against signed delivery proof.</li>
<li><strong>Reusing invoice numbers</strong> across branches. Give each branch a prefix so the series stays unique.</li>
</ul>

<h2>Transport invoice in Excel vs an invoice generator</h2>

<p>A spreadsheet works if you have a few trips a month: set columns for date, LR, vehicle, route, weight, rate and amount, and use a SUM formula for the subtotal. As trips grow, spreadsheets tend to break on numbering, tax formulas and PDF layout. An invoice generator keeps the header, totals and numbering consistent and produces a clean PDF each time.</p>

<p>When your next trip is delivered, you can build this goods carriage bill in our <a href="/invoice-generator">free invoice generator</a>: add each trip as a line item, include the tax note that fits your GST option, and download the finished bill as a PDF without signing up.</p>
`,
  },
  {
    slug: "logistics-invoice-template",
    title: "Logistics Invoice Template: Shipping and Freight Billing",
    description:
      "Logistics invoice template for freight forwarders and 3PLs: shipment references, accessorial and pass-through charges, a filled sample and line-by-line tips.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "transport-invoice-template",
      "freight-quote-template",
      "freight-invoice",
    ],
    faqs: [
      {
        q: "What should a logistics invoice include?",
        a: "Your business details and tax number, the customer's details, invoice number and date, and a shipment reference block (booking number, bill of lading or air waybill number, container or tracking number, origin, destination, Incoterm and weight). Then list each charge on its own line, separate pass-through costs from your own fees, and finish with tax, total, currency, due date and bank details. Attaching the shipping documents speeds up approval.",
      },
      {
        q: "What are accessorial charges on a logistics invoice?",
        a: "Accessorials are charges on top of the base freight rate for extra services or events, such as liftgate delivery, residential delivery, inside delivery, detention of the truck, storage, re-delivery attempts or fuel surcharge. They should be listed separately with a reason and quantity, for example two hours of detention at an agreed hourly rate, so the customer can check them against the rate agreement before paying.",
      },
      {
        q: "How do freight forwarders invoice duties and taxes paid for a client?",
        a: "Duties and import taxes a forwarder pays on the client's behalf are usually shown as disbursements: listed at cost, with the customs entry number, and kept apart from the forwarder's own service fees. Some forwarders add a disbursement or advance fee for funding the payment. Keeping the two groups separate matters for tax because your service fee may be taxable while the pass-through amount may not be.",
      },
      {
        q: "What is the difference between a freight invoice and a logistics invoice?",
        a: "A freight invoice usually covers carriage alone, such as a trucking or ocean freight bill from a carrier. A logistics invoice is broader and often comes from a forwarder or third-party logistics provider that manages several steps, including pickup, export clearance, main carriage, destination handling, warehousing and delivery. It therefore groups charges by stage and mixes own fees with pass-through costs from carriers and authorities.",
      },
      {
        q: "Which currency should a logistics invoice use?",
        a: "Use the currency agreed in the quote or contract. International forwarders often quote ocean or air freight in US dollars and local charges in the local currency. If you mix currencies, show each charge in its original currency, state the exchange rate and date used to convert, and give a single total in the billing currency so the customer knows exactly what to pay.",
      },
      {
        q: "How soon should a logistics invoice be sent?",
        a: "As soon as the shipment stage you are billing is complete and you have the supporting documents. Many forwarders bill origin charges when the cargo departs and destination charges on delivery. Delays cause trouble because carriers' own invoices and accessorials keep arriving, so set a cut-off and send a supplementary invoice for anything that arrives later rather than holding the main bill.",
      },
    ],
    content: `
<p>Picture a forwarder moving a 20-foot container from Shanghai to a warehouse in Rotterdam. Their invoice has to cover pickup, export clearance, ocean freight, port charges, customs duties paid for the client and final delivery, and each line has to tie back to a document. A logistics invoice template gives that bill a fixed shape: shipment references at the top, charges grouped by stage, pass-through costs separated from your own fees, then tax and a clear total.</p>

<p>This guide is for freight forwarders, 3PL warehouses, customs brokers and small logistics firms. For a single truckload billed by a carrier, the simpler <a href="/blog/transport-invoice-template">transport invoice template</a> is usually enough.</p>

<h2>What makes a logistics invoice different</h2>

<p>Three things set logistics billing apart from a normal service invoice:</p>

<ul>
<li><strong>Many references.</strong> The customer will match your bill to a booking number, a bill of lading or air waybill, container numbers and a purchase order. If those are missing, approval stalls.</li>
<li><strong>Pass-through costs.</strong> Much of the money goes to carriers, terminals and customs. You re-bill those at cost or with a stated markup alongside your own fees.</li>
<li><strong>Charges arrive late.</strong> Demurrage, detention and carrier adjustments can appear weeks after delivery, so you need a clear process for supplementary invoices.</li>
</ul>

<p>On the customer side, auditing these bills is a job in itself. Our guide on <a href="/blog/freight-invoice">how to read and audit freight invoices</a> shows what shippers look for, which is useful to know when you design your own layout.</p>

<h2>Logistics invoice format: the shipment block</h2>

<p>Put a shipment summary directly under the bill-to details. These fields answer the first questions accounts payable will ask.</p>

<table>
<thead><tr><th>Field</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Job or file number</td><td>JOB-26-1184</td></tr>
<tr><td>Customer reference / PO</td><td>PO 4500231877</td></tr>
<tr><td>Mode</td><td>Ocean FCL</td></tr>
<tr><td>BL / AWB number</td><td>House BL HBL-SHA-77120</td></tr>
<tr><td>Container(s)</td><td>1 x 20GP, container no. listed on BL</td></tr>
<tr><td>Origin / destination</td><td>Shanghai, CN to Rotterdam, NL (door delivery Tilburg)</td></tr>
<tr><td>Incoterm</td><td>FOB Shanghai</td></tr>
<tr><td>Gross weight / volume</td><td>11,400 kg / 28 cbm</td></tr>
<tr><td>ETD / ETA</td><td>02 Oct / 05 Nov</td></tr>
</tbody>
</table>

<p>The Incoterm matters because it tells the customer which costs are theirs. Under FOB, for instance, the buyer normally pays from the port of loading onward, so origin charges before loading should not appear on the buyer's bill. The difference between the transport document and the commercial paperwork is covered in <a href="/blog/bill-of-lading-vs-commercial-invoice">bill of lading vs commercial invoice</a>.</p>

<h2>Grouping charges by stage</h2>

<p>Group lines under headings so the customer can compare them with your quote. A common structure:</p>

<ol>
<li><strong>Origin charges:</strong> pickup, export customs clearance, terminal handling at origin, documentation.</li>
<li><strong>Main carriage:</strong> ocean or air freight, fuel or bunker surcharge, security surcharges.</li>
<li><strong>Destination charges:</strong> terminal handling at destination, delivery order fee, import clearance, delivery trucking.</li>
<li><strong>Disbursements:</strong> duties, import VAT or taxes, inspection fees paid on the client's behalf.</li>
<li><strong>Warehousing (3PL):</strong> storage per pallet per week, inbound handling, pick and pack, outbound handling.</li>
</ol>

<p>If you quoted on the same structure, the invoice becomes a quick tick-off exercise. Our <a href="/blog/freight-quote-template">freight quote template</a> uses the same stages.</p>

<h2>Sample logistics invoice (filled-in)</h2>

<p>The figures below are illustrative and assume the forwarder bills the buyer under FOB terms. Currency is EUR, with ocean freight quoted in USD and converted at a stated rate.</p>

<table>
<thead><tr><th>Stage</th><th>Description</th><th>Qty</th><th>Rate</th><th>Amount (EUR)</th></tr></thead>
<tbody>
<tr><td>Main carriage</td><td>Ocean freight 20GP, USD 1,450 at 0.92</td><td>1</td><td>1,334.00</td><td>1,334.00</td></tr>
<tr><td>Main carriage</td><td>Bunker surcharge, USD 180 at 0.92</td><td>1</td><td>165.60</td><td>165.60</td></tr>
<tr><td>Destination</td><td>Terminal handling, Rotterdam</td><td>1</td><td>285.00</td><td>285.00</td></tr>
<tr><td>Destination</td><td>Import customs clearance</td><td>1</td><td>95.00</td><td>95.00</td></tr>
<tr><td>Destination</td><td>Delivery trucking to Tilburg</td><td>1</td><td>420.00</td><td>420.00</td></tr>
<tr><td>Destination</td><td>Waiting time at delivery (accessorial)</td><td>2 h</td><td>55.00</td><td>110.00</td></tr>
<tr><td colspan="4"><strong>Service and freight subtotal</strong></td><td><strong>2,409.60</strong></td></tr>
<tr><td>Disbursement</td><td>Import duty paid, entry no. on file (at cost)</td><td>1</td><td>612.40</td><td>612.40</td></tr>
<tr><td colspan="4"><strong>Total due</strong></td><td><strong>3,022.00</strong></td></tr>
</tbody>
</table>

<p>Checking the math: USD 1,450 x 0.92 = EUR 1,334.00 and USD 180 x 0.92 = EUR 165.60; 2 hours x EUR 55 = EUR 110; the service lines total EUR 2,409.60; adding the EUR 612.40 duty disbursement gives EUR 3,022.00. VAT treatment of international freight and related services varies by country and by whether the service is linked to an import or export, so the sample leaves the tax line out. Confirm it with your local tax authority or adviser; this is general information, not tax advice.</p>

<h2>How to bill accessorial and pass-through charges</h2>

<h3>Accessorials</h3>
<p>List each one with quantity, unit and rate: "Detention, 3 hours at EUR 55". Attach the evidence, such as gate-in and gate-out times or a driver's log. Customers rarely dispute an accessorial that is documented and matches the rate agreement.</p>

<h3>Pass-through costs and disbursements</h3>
<p>For duties, port fees or third-party charges you paid for the client, show the amount at cost with the reference number of the underlying receipt. If you charge a handling fee for funding or arranging them, put it on its own line. The same principle applies in other industries; see <a href="/blog/reimbursable-expenses-invoice">reimbursable expenses on an invoice</a> for wording that keeps re-billed costs separate from fees.</p>

<h3>Late-arriving charges</h3>
<p>Do not hold the main invoice for weeks. Bill what you have, then raise a supplementary invoice referencing the original job number for anything that arrives later, such as demurrage at destination.</p>

<h2>Step-by-step: building your logistics invoice template</h2>

<ol>
<li>Add your company details, tax number and logo once, so every invoice starts complete.</li>
<li>Create the shipment block with the fields above.</li>
<li>Create stage headings and a line for each charge type you commonly bill.</li>
<li>Decide your rounding and currency conversion rule, and print the rate used on each converted line.</li>
<li>Add a disbursements section below the service subtotal.</li>
<li>Write payment terms that match your contract, for example 15 days from invoice date.</li>
<li>Attach supporting documents: BL or AWB copy, proof of delivery and any <a href="/blog/delivery-order-format">delivery order</a> used to release the cargo.</li>
</ol>

<h2>Variations for different logistics businesses</h2>

<ul>
<li><strong>Freight brokers</strong> bill shippers per load and pay carriers separately. Their invoices focus on load numbers and rate confirmations; see our <a href="/blog/freight-broker-invoice-template">freight broker invoice template</a>.</li>
<li><strong>3PL warehouses</strong> usually bill monthly: storage per pallet per week, inbound and outbound handling per unit, and value-added services like labelling.</li>
<li><strong>Courier and last-mile firms</strong> bill per drop or per parcel with zone pricing and failed-delivery fees.</li>
<li><strong>Customs brokers</strong> bill an entry fee plus disbursements, with the customs entry number on every line.</li>
</ul>

<h2>Payment terms, credit and disputes</h2>

<p>Logistics firms often carry large sums on behalf of clients: ocean freight, duties and terminal charges can dwarf the forwarder's own fee. That makes payment terms more important than in most service businesses. A few practical habits help:</p>

<ul>
<li><strong>Separate terms for disbursements.</strong> Many forwarders ask for duties and taxes to be paid before cargo release, or within a few days, while service fees follow normal credit terms.</li>
<li><strong>Credit limits per customer.</strong> Track open invoices per client so one slow payer does not tie up the cash you need to pay carriers.</li>
<li><strong>A dispute window.</strong> State that queries must be raised within a set number of days of the invoice date. It encourages customers to check quickly rather than months later.</li>
<li><strong>Partial approval.</strong> If a customer disputes one accessorial, ask them to pay the undisputed lines now. Issuing a credit note for a single line is easier than waiting on the whole bill.</li>
</ul>

<h2>What customers check before approving</h2>

<p>Knowing the customer's checklist lets you design an invoice that passes first time. A typical accounts payable or logistics coordinator will:</p>

<ol>
<li>Match the job number and PO to their open shipment list.</li>
<li>Compare each rate against the quote or contract rate sheet.</li>
<li>Confirm that every charge is theirs under the Incoterm.</li>
<li>Check that accessorials have evidence and fall within agreed free time.</li>
<li>Verify duty disbursements against the customs entry.</li>
<li>Check the tax treatment and the currency conversion.</li>
</ol>

<p>If your invoice answers each of those points on the page, it rarely bounces back.</p>

<h2>Common logistics invoice mistakes</h2>

<ul>
<li>Missing the customer's PO or job reference, which sends the bill to an approval queue.</li>
<li>Mixing disbursements into the fee lines, which confuses tax treatment and invites disputes.</li>
<li>Charging costs that belong to the other party under the agreed Incoterm.</li>
<li>Converting currency without stating the rate or date.</li>
<li>Billing accessorials with no evidence attached.</li>
<li>Sending one huge invoice for a month of mixed shipments without job numbers on each line.</li>
</ul>

<h2>Logistics invoice template in Excel or PDF</h2>

<p>Smaller forwarders often start with a spreadsheet: one tab for the shipment block, one for charge lines with formulas for quantity times rate, and a currency conversion cell that feeds each foreign-currency line. That works until you issue dozens of invoices a month, when numbering gaps and broken formulas creep in. Whatever tool you use, send the final version as a PDF so the layout cannot shift, name the file with the invoice and job number (for example INV-0412_JOB-26-1184.pdf), and keep the supporting documents in the same folder so you can answer queries in minutes.</p>

<p>When the shipment closes, set up your logistics bill in our <a href="/invoice-generator">invoice generator</a>: add the shipment references as notes, list each stage as line items, and save the result as a PDF. It is free and there is no account to create.</p>
`,
  },
  {
    slug: "manpower-supply-invoice-format",
    title: "Manpower Supply Invoice Format: GST, Wages and Service Fee",
    description:
      "Manpower supply invoice format for labour contractors: wage and statutory cost lines, service charge, GST at 18%, TDS, a worked sample and an attendance sheet.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "India",
    related: [
      "staffing-agency-invoice-template",
      "security-services-quotation-format",
      "rate-card-template",
    ],
    faqs: [
      {
        q: "What is the GST rate on manpower supply services?",
        a: "Manpower supply services fall under SAC heading 9985 and are generally taxed at 18% GST, charged on the full invoice value including the wages and statutory contributions you recover, not just your service fee. Some services, such as security services supplied by a non-company to a registered business, may fall under reverse charge. This is general information only, so confirm your case with a GST practitioner.",
      },
      {
        q: "Is GST charged on the salary portion of a manpower invoice?",
        a: "In most cases, yes. The agency is supplying a service, and the consideration for that service is everything the client pays, including the wages, PF and ESI contributions it reimburses. Tax authorities and advance rulings have generally treated the whole amount as taxable value. Billing wages as a separate reimbursement without GST is a common error that leads to tax demands later.",
      },
      {
        q: "How is TDS deducted on a manpower supply bill?",
        a: "Clients generally deduct TDS on payments to contractors. Under the Income-tax Act, 2025, which applies from 1 April 2026, this falls under section 393(1), which replaced the old section 194C, at 1% for individuals and HUFs and 2% for others. TDS is usually calculated on the invoice value excluding GST when GST is shown separately. Check current rules with a tax professional.",
      },
      {
        q: "What documents should be attached to a manpower invoice?",
        a: "Attach the attendance sheet signed by the client's supervisor, a wage summary for the period, proof of PF and ESI challan payments for the previous month, and the work order or contract reference. Many large clients will not release payment without proof that statutory dues were paid, because they can be held responsible as the principal employer if the contractor defaults.",
      },
      {
        q: "Should the manpower invoice show each worker's name?",
        a: "The invoice itself can show categories and headcount, such as 12 unskilled helpers for 26 days, with the worker-level detail in an attached attendance and wage sheet. This keeps the invoice readable while giving the client the detail needed to verify days and rates. Some clients require named lists on the invoice, so follow the format set in your work order.",
      },
    ],
    content: `
<p>A manpower supply invoice format is how a labour contractor or staffing agency bills a client for workers deployed at the client's site. It lists the categories of workers, days or hours worked, the rate per worker, statutory costs such as PF and ESI, the agency's service charge, GST and the total. In India, manpower supply is generally taxed at 18% GST on the full invoice value, which is the single point that catches most new contractors out.</p>

<p>This guide gives a field-by-field format, a worked sample with the math, and the documents clients expect with the bill. For white-collar temp staffing priced on bill rate versus pay rate, see our <a href="/blog/staffing-agency-invoice-template">staffing agency invoice template</a>.</p>

<h2>What goes into a manpower supply invoice</h2>

<table>
<thead><tr><th>Block</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Supplier</td><td>Agency name, address, GSTIN, PAN, labour licence number if applicable, PF and ESI codes</td></tr>
<tr><td>Client</td><td>Name, site address, GSTIN, work order or purchase order number</td></tr>
<tr><td>Invoice</td><td>Invoice number, date, billing period (e.g. 1 to 31 October), place of supply, SAC code</td></tr>
<tr><td>Manpower lines</td><td>Category (skilled, semi-skilled, unskilled, supervisor, guard), headcount, man-days, rate per day or month</td></tr>
<tr><td>Statutory costs</td><td>Employer PF, employer ESI, bonus or leave provision if billed separately</td></tr>
<tr><td>Service charge</td><td>Agency fee as a percentage or fixed amount</td></tr>
<tr><td>Tax and totals</td><td>Taxable value, CGST and SGST or IGST, total, amount in words</td></tr>
<tr><td>Footer</td><td>Bank details, reverse charge yes or no, signature, attachments list</td></tr>
</tbody>
</table>

<p>Use a fixed invoice series for each financial year, such as MP/26-27/001. If you bill several sites, a site prefix keeps numbers unique; our <a href="/tools/invoice-number-generator">invoice number generator</a> can help you plan the pattern.</p>

<h2>Two common pricing structures</h2>

<h3>Cost-plus: wages plus statutory plus service charge</h3>
<p>The client sees the wage, each statutory component and the agency's percentage. This is common with factories and government departments that want to verify minimum wage compliance.</p>

<h3>All-inclusive rate per worker</h3>
<p>The agency quotes one rate per worker per month (for example ₹22,500 for a security guard) that already covers wages, statutory costs and margin. The invoice is simpler, but the rate needs revising whenever minimum wages change. A published <a href="/blog/rate-card-template">rate card</a> for each category makes those revisions easy to communicate.</p>

<h2>Sample manpower supply invoice (cost-plus)</h2>

<p>The figures below are illustrative. Wage rates must follow the applicable minimum wage notification for your state and category, and statutory percentages should be confirmed against current EPFO and ESIC rules.</p>

<table>
<thead><tr><th>Description</th><th>Calculation</th><th>Amount (₹)</th></tr></thead>
<tbody>
<tr><td>Unskilled helpers, 10 workers x 26 days</td><td>260 man-days x ₹600</td><td>1,56,000</td></tr>
<tr><td>Semi-skilled operators, 4 workers x 26 days</td><td>104 man-days x ₹700</td><td>72,800</td></tr>
<tr><td>Supervisor, 1 x 26 days</td><td>26 man-days x ₹900</td><td>23,400</td></tr>
<tr><td><strong>Gross wages</strong></td><td></td><td><strong>2,52,200</strong></td></tr>
<tr><td>Employer PF (on wages billed, illustrative 13%)</td><td>2,52,200 x 13%</td><td>32,786</td></tr>
<tr><td>Employer ESI (illustrative 3.25%)</td><td>2,52,200 x 3.25%</td><td>8,197</td></tr>
<tr><td><strong>Wages plus statutory</strong></td><td></td><td><strong>2,93,183</strong></td></tr>
<tr><td>Service charge at 8%</td><td>2,93,183 x 8%</td><td>23,455</td></tr>
<tr><td><strong>Taxable value</strong></td><td></td><td><strong>3,16,638</strong></td></tr>
<tr><td>CGST 9%</td><td></td><td>28,497</td></tr>
<tr><td>SGST 9%</td><td></td><td>28,497</td></tr>
<tr><td><strong>Invoice total</strong></td><td></td><td><strong>3,73,632</strong></td></tr>
</tbody>
</table>

<p>Every figure is rounded to the nearest rupee. Note that GST is charged on ₹3,16,638, the whole taxable value, and not only on the ₹23,455 service charge. If the client deducts TDS at 2% on the value before GST, they would withhold about ₹6,333 and pay ₹3,67,299.</p>

<h2>GST rules for manpower invoices</h2>

<p>Manpower supply is classified under SAC heading 9985 (support services) and is generally taxed at 18%. Several authority for advance ruling decisions have held that the reimbursed wages and statutory contributions form part of the taxable value, so the full amount attracts GST. You can check rate schedules on the <a href="https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html" target="_blank" rel="noopener noreferrer">CBIC GST rates page</a>.</p>

<p>Two points to watch:</p>

<ul>
<li><strong>Reverse charge for some security services.</strong> Security services (supply of security personnel) provided by a supplier other than a body corporate to a registered person are generally taxed under reverse charge, so the client pays the GST. If that applies, show "Tax payable on reverse charge: Yes" and do not add GST to the total.</li>
<li><strong>Input tax credit for the client.</strong> The client can usually claim the GST you charge, subject to the normal conditions in our <a href="/blog/input-tax-credit-gst">input tax credit guide</a>, but only if your invoice is correct and you file your returns on time.</li>
</ul>

<p>This section is general information and not tax advice; GST rates and notifications change, so confirm your position with a GST practitioner.</p>

<h2>TDS on manpower bills</h2>

<p>Clients usually deduct tax at source on contractor payments. The Income-tax Act, 2025 applies from 1 April 2026, and the contractor TDS provision formerly in section 194C now sits in section 393(1), with rates of 1% for individuals and HUFs and 2% for other payees. Show the gross invoice value on your bill, record TDS when the client pays, and match it against your annual tax statement.</p>

<p>In your books, treat the TDS as tax already paid on your behalf, not as a discount. If the client pays ₹3,67,299 against an invoice of ₹3,73,632, record the receipt of ₹3,67,299 and a TDS receivable of ₹6,333, which you later claim against your income tax. Ask clients to file their TDS returns on time and share certificates, because credit only appears once the deduction is reported. A customer ledger that shows invoice, TDS and net receipt on separate lines makes year-end reconciliation much faster.</p>

<h2>How to prepare the invoice each month</h2>

<ol>
<li><strong>Close attendance.</strong> Get the attendance sheet signed by the client's site supervisor on the last working day.</li>
<li><strong>Compute man-days per category.</strong> Count paid days including weekly offs if your contract pays them.</li>
<li><strong>Apply contracted rates.</strong> Use the work order rates, adjusted for any minimum wage revision the contract passes through.</li>
<li><strong>Add statutory lines</strong> if your contract is cost-plus.</li>
<li><strong>Add the service charge</strong> on the agreed base.</li>
<li><strong>Apply GST</strong> at 18% or the reverse charge note.</li>
<li><strong>Attach compliance proof:</strong> PF and ESI challans for the previous month and the wage register summary.</li>
<li><strong>Send the PDF</strong> to the address in the work order and log the date.</li>
</ol>

<h2>Variations by industry</h2>

<ul>
<li><strong>Security agencies</strong> bill guards per shift or per month, with overtime and relievers listed separately. See our <a href="/blog/security-services-invoice-template">security guard invoice template</a> and the matching <a href="/blog/security-services-quotation-format">security services quotation format</a>.</li>
<li><strong>Housekeeping contractors</strong> often add consumables (cleaning chemicals, garbage bags) as a separate goods line, which may carry a different GST rate.</li>
<li><strong>Construction labour</strong> is often billed per man-day by trade (mason, helper, bar bender) with the site and work order on each invoice.</li>
<li><strong>Event staffing</strong> is billed per shift with a minimum hours clause.</li>
</ul>

<h2>The attendance sheet that supports the invoice</h2>

<p>The invoice is only as strong as the attendance record behind it. Clients approve manpower bills by comparing them with their own gate or biometric records, so a clean attendance annexure saves days. A practical layout:</p>

<table>
<thead><tr><th>Worker name</th><th>Category</th><th>Days present</th><th>Weekly offs paid</th><th>Overtime hours</th><th>Paid days</th></tr></thead>
<tbody>
<tr><td>Worker 1</td><td>Unskilled</td><td>22</td><td>4</td><td>6</td><td>26</td></tr>
<tr><td>Worker 2</td><td>Unskilled</td><td>21</td><td>4</td><td>0</td><td>25</td></tr>
<tr><td>Operator 1</td><td>Semi-skilled</td><td>22</td><td>4</td><td>10</td><td>26</td></tr>
</tbody>
</table>

<p>Total the paid days for each category and carry those totals to the invoice. If overtime is billable, put it on its own invoice line with hours and rate, for example 16 hours at ₹150 = ₹2,400, rather than hiding it inside the days. Get the sheet signed and stamped by the client's site in-charge before you raise the bill.</p>

<h2>Handling arrears and rate revisions</h2>

<p>Minimum wages in India are revised periodically, and many contracts let the agency pass the increase through to the client. When a revision is backdated, do not rework invoices already issued. Instead, raise a supplementary invoice for the arrears that lists each month, the old and new rate, the man-days and the difference. Example: 260 man-days in October at a revised rate ₹20 higher equals ₹5,200 in wage arrears, plus the related statutory costs, service charge and GST. Reference the notification that triggered the revision so the client's auditors can follow it.</p>

<p>Clients also check that the agency is actually paying the revised wage to workers, so keep wage registers and bank payment records ready for inspection.</p>

<h2>Common mistakes on manpower invoices</h2>

<ul>
<li>Charging GST only on the service fee instead of the full value.</li>
<li>Billing more man-days than the signed attendance shows.</li>
<li>Forgetting to revise rates after a minimum wage notification, then billing arrears without a separate, explained line.</li>
<li>Missing the GSTIN or place of supply, which blocks the client's input tax credit.</li>
<li>Sending invoices without PF and ESI proof when the contract requires it.</li>
</ul>

<p>You can prepare this manpower invoice in our <a href="/invoice-generator">free invoice generator</a> by entering each worker category as a line item, adding the statutory and service charge lines, and downloading a PDF to send with your attendance sheet. No sign-up is needed.</p>
`,
  },
  {
    slug: "hotel-booking-voucher-format",
    title: "Hotel Booking Voucher Format: Fields and Sample",
    description:
      "Hotel booking voucher format for travel agents: fields to include, prepaid vs pay-at-hotel wording, a filled sample voucher and how it differs from an invoice.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "booking-confirmation-template",
      "hotel-invoice-template",
      "travel-agency-invoice-template",
    ],
    faqs: [
      {
        q: "What is a hotel booking voucher?",
        a: "A hotel booking voucher is a document issued by a travel agent, tour operator or booking service that confirms a reservation and tells the hotel what has been paid and what the guest must pay on arrival. The guest shows it at check-in. It is not a tax invoice; the agent issues a separate invoice for its fees, and the hotel issues its own folio or invoice for charges it collects.",
      },
      {
        q: "What is the difference between a hotel voucher and a booking confirmation?",
        a: "A booking confirmation tells the guest that a reservation exists, usually with a confirmation number. A voucher goes further: it is an instruction to the hotel about services the issuer has paid for or guaranteed, such as room, meal plan and transfers, and states what the guest pays directly. In practice many agents combine the two, but the voucher wording about payment is the part the hotel relies on.",
      },
      {
        q: "Is a hotel voucher valid without a hotel confirmation number?",
        a: "It may still be accepted, but it is risky. The hotel uses its own confirmation number to find the reservation in its system. A voucher that only carries the agent's reference can lead to delays at check-in or a lost booking. Always add the hotel's confirmation number and the name of the person who confirmed it once you receive them.",
      },
      {
        q: "Should a hotel voucher show the price?",
        a: "Usually not the selling price. Agents normally leave the guest price off the voucher because the hotel does not need it and the agent's margin is confidential. Instead, the voucher states what is prepaid, such as room and breakfast, and what is payable direct, such as city tax, incidentals and extra meals. The guest gets the price on the agent's separate invoice.",
      },
      {
        q: "Can I create a hotel voucher in Word or PDF?",
        a: "Yes. Build a one-page layout with your logo, a voucher number, guest and hotel blocks, stay details and payment wording, then save it as a PDF so it cannot be edited easily. Number vouchers in sequence and keep a register, so you can trace each one to the supplier booking and to the invoice you raised for the guest.",
      },
    ],
    content: `
<p>A hotel booking voucher is a one-page document a travel agent or tour operator gives a guest to present at check-in. It confirms who is staying, which hotel, dates, room type and meal plan, and most importantly it tells the hotel what has already been paid and what the guest must settle directly. The right hotel booking voucher format avoids the classic check-in problem of a hotel asking a guest to pay for a room the agent already paid for.</p>

<p>Below you will find the fields to include, payment wording for prepaid and pay-at-hotel bookings, a filled sample voucher, and how vouchers fit alongside invoices and booking confirmations.</p>

<p>Vouchers matter most where the agent, not the guest, has the relationship with the hotel: group tours, corporate travel booked through an agency, packages bought from a tour operator, and wholesale rates that the hotel does not publish. In each case the front desk has two parties to deal with and limited time to work out who pays for what. A clear voucher, sent in advance and carried by the guest, settles that before anyone reaches the counter. It also protects the agent, because it puts in writing exactly which services were ordered, which helps if the hotel later bills for extras the agent never agreed to.</p>

<h2>Voucher, confirmation and invoice: three different documents</h2>

<table>
<thead><tr><th>Document</th><th>Issued by</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td>Booking confirmation</td><td>Hotel or agent</td><td>Confirms a reservation exists, with a confirmation number</td></tr>
<tr><td>Hotel voucher</td><td>Agent or tour operator</td><td>Instructs the hotel on prepaid services and what the guest pays directly</td></tr>
<tr><td>Agent's invoice</td><td>Agent</td><td>Bills the customer for the package or service fee</td></tr>
<tr><td>Hotel folio / invoice</td><td>Hotel</td><td>Bills charges the hotel collects, such as extras and taxes paid at the desk</td></tr>
</tbody>
</table>

<p>If you only need to confirm a reservation without guaranteeing payment, a <a href="/blog/booking-confirmation-template">booking confirmation template</a> is the better fit. For the hotel's own folio, see our <a href="/blog/hotel-invoice-template">hotel invoice template</a>.</p>

<h2>Hotel booking voucher format: fields to include</h2>

<h3>Header</h3>
<ul>
<li>Agency name, logo, address, phone and an emergency contact number reachable outside office hours</li>
<li>Voucher number (sequential, e.g. HV-2026-0412) and issue date</li>
<li>Agent booking reference</li>
</ul>

<h3>Guest details</h3>
<ul>
<li>Lead guest name exactly as on the passport or ID</li>
<li>Number of adults and children, with children's ages if relevant to the rate</li>
<li>Nationality if the hotel's rate or tax depends on it</li>
</ul>

<h3>Hotel and stay details</h3>
<ul>
<li>Hotel name, full address and phone number</li>
<li>Hotel confirmation number and name of the person who confirmed</li>
<li>Check-in and check-out dates, number of nights</li>
<li>Room type, number of rooms, bed type</li>
<li>Meal plan: room only, bed and breakfast, half board, full board or all inclusive</li>
<li>Included services: airport transfer, early check-in, special requests</li>
</ul>

<h3>Payment instructions</h3>
<ul>
<li>"Prepaid by agent" or "Payable direct by guest" for each service</li>
<li>Items excluded: city or tourism tax, incidentals, minibar, extra meals</li>
<li>Billing instructions for the hotel, e.g. "Bill room and breakfast to agency account"</li>
</ul>

<h3>Policy notes</h3>
<ul>
<li>Check-in and check-out times</li>
<li>Cancellation and no-show terms in plain language</li>
<li>Validity, e.g. "This voucher is valid only for the dates and services shown"</li>
</ul>

<h2>Sample hotel booking voucher (filled-in)</h2>

<table>
<tbody>
<tr><th>Voucher no.</th><td>HV-2026-0412</td><th>Issue date</th><td>12 Nov 2026</td></tr>
<tr><th>Agent reference</th><td>BK-88431</td><th>Hotel confirmation</th><td>CNF 553201 (confirmed by Front Office, A. Rahman)</td></tr>
<tr><th>Lead guest</th><td>Ms. Sara Malik</td><th>Guests</th><td>2 adults, 1 child (age 7)</td></tr>
<tr><th>Hotel</th><td colspan="3">Seaview Residency (fictional), Beach Road, full address and phone</td></tr>
<tr><th>Check-in</th><td>20 Dec 2026</td><th>Check-out</th><td>24 Dec 2026 (4 nights)</td></tr>
<tr><th>Room</th><td>1 x Deluxe Family Room, 1 king + 1 single</td><th>Meal plan</th><td>Bed and breakfast</td></tr>
<tr><th>Included</th><td colspan="3">Return airport transfer, private car</td></tr>
<tr><th>Prepaid by agent</th><td colspan="3">Room and breakfast for 4 nights, airport transfers</td></tr>
<tr><th>Payable direct</th><td colspan="3">Tourism or city tax if levied, incidentals, extra meals, minibar</td></tr>
<tr><th>Notes</th><td colspan="3">Late arrival around 23:30; please hold room. Cancellation within 7 days of arrival: first night charged.</td></tr>
</tbody>
</table>

<p>Notice what is missing: the price. Hotels need to know what is covered, not what the guest paid the agent. The price goes on your own invoice, which for packages often follows the layout in our <a href="/blog/travel-agency-invoice-template">travel agency invoice template</a>.</p>

<h2>How to create a hotel voucher, step by step</h2>

<ol>
<li><strong>Confirm the booking with the hotel first.</strong> Get the hotel's confirmation number in writing.</li>
<li><strong>Collect payment or secure a deposit</strong> from the guest according to your terms.</li>
<li><strong>Open your voucher template</strong> and assign the next number in your series.</li>
<li><strong>Copy guest names exactly</strong> as on their ID; mismatched names cause check-in delays.</li>
<li><strong>Fill stay details</strong> and double-check dates against the hotel's confirmation.</li>
<li><strong>Write the payment lines</strong> carefully: list each prepaid service and each item payable direct.</li>
<li><strong>Add policies and an emergency number.</strong></li>
<li><strong>Export to PDF</strong> and send to the guest, and copy the hotel if your arrangement requires it.</li>
<li><strong>Record the voucher</strong> in your register with the supplier cost and the invoice number you raised.</li>
</ol>

<h2>Variations of the hotel voucher</h2>

<h3>Prepaid voucher</h3>
<p>The agent has paid the hotel or has credit terms. Wording such as "All room charges and breakfast prepaid. Please collect incidentals from guest" makes the split clear.</p>

<h3>Pay-at-hotel voucher</h3>
<p>The agent has only made the reservation. Use "Payable direct by guest at check-in" and include the rate the hotel confirmed so the guest is not surprised.</p>

<h3>Package voucher</h3>
<p>For tours, issue one voucher per supplier (each hotel, each transfer company) under the same booking reference. The guest carries a set, and each supplier sees only its own services. A <a href="/blog/tour-package-quotation-format">tour package quotation</a> usually lists the same components, which makes vouchering straightforward once the customer accepts.</p>

<h3>Corporate voucher</h3>
<p>Companies sometimes issue their own vouchers or letters of authority to hotels for staff travel. These add the cost centre and state whether the hotel should bill the company for room only or for all charges.</p>

<h2>Payment wording that hotels understand</h2>

<p>The payment section is where most check-in problems start, so it is worth using wording that front desk staff read the same way every time. Some tested phrases:</p>

<table>
<thead><tr><th>Situation</th><th>Suggested wording</th></tr></thead>
<tbody>
<tr><td>Room and breakfast prepaid</td><td>"Room and breakfast for 4 nights prepaid by [Agency]. All other charges payable direct by guest."</td></tr>
<tr><td>Room only prepaid</td><td>"Room charges only prepaid. Meals, taxes and incidentals payable direct."</td></tr>
<tr><td>Agent on credit terms</td><td>"Please bill room and breakfast to [Agency] account no. ___ against this voucher. Do not charge guest."</td></tr>
<tr><td>Guest pays everything</td><td>"Reservation only. Full stay payable direct by guest at the hotel's confirmed rate of ___ per night."</td></tr>
<tr><td>Partial prepayment</td><td>"Deposit of first night paid to hotel on [date], ref ___. Balance payable direct."</td></tr>
</tbody>
</table>

<p>Avoid open-ended phrases like "all inclusive" unless the hotel's plan really is all inclusive, because staff may treat it as permission to bill the agency for anything the guest signs for.</p>

<h2>Voucher vs invoice: tax and accounting points</h2>

<p>A voucher is an operational document, not a tax document. It does not usually need your tax number or a tax breakdown, and it should not be used as the customer's proof of purchase. The agent's invoice to the customer carries the price, any service fee and the tax that applies in your country. The hotel's folio shows what the hotel collected. Keeping these roles separate makes reconciliation simple: for each booking you should be able to line up the supplier's bill, your voucher and your sales invoice, and the margin is the difference between the first and last.</p>

<p>If a guest asks for a receipt for money they paid you, give them your invoice marked paid or a payment receipt rather than a copy of the voucher.</p>

<h2>Voucher numbering and record keeping</h2>

<p>Treat vouchers like financial documents. Number them in sequence, keep a register of each voucher with its supplier booking and your invoice number, and void cancelled vouchers rather than deleting them. If a booking is cancelled late and a fee applies, bill it clearly; our guide to the <a href="/blog/cancellation-fee-invoice">cancellation fee invoice</a> shows suitable wording. The same discipline is used for general <a href="/blog/payment-voucher-format">payment vouchers</a> in accounting.</p>

<h2>Common mistakes on hotel vouchers</h2>

<ul>
<li>No hotel confirmation number, so the front desk cannot find the reservation.</li>
<li>Vague payment wording like "Paid", which hotels may read as "everything is covered".</li>
<li>Wrong meal plan abbreviation; spell it out rather than relying on codes.</li>
<li>Guest name spelling different from the passport.</li>
<li>No out-of-hours contact for the agency when a problem arises at 11 pm.</li>
<li>Showing the selling price, which exposes your margin to the hotel.</li>
</ul>

<p>Vouchers handle the hotel side; for the customer side you still need an invoice. You can produce that invoice in our <a href="/invoice-generator">invoice generator</a>, add the voucher number in the notes so the two documents link up, and download it as a PDF in a couple of minutes, free and without registration.</p>
`,
  },
  {
    slug: "building-materials-invoice-template",
    title: "Building Materials Invoice Template: Format and Sample",
    description:
      "Building materials invoice template for suppliers: units, HSN codes, delivery lines, GST rates for cement, steel and sand, and a worked sample bill.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "hardware-store-invoice-template",
      "construction-quotation-format",
      "labor-and-materials-invoice",
    ],
    faqs: [
      {
        q: "What should a building materials invoice include?",
        a: "Supplier and customer details with tax numbers, invoice number and date, site or delivery address, and a line for each material with description, grade or size, HSN code where required, quantity, unit, rate, tax rate and amount. Add delivery or unloading charges on separate lines, link the delivery challan or delivery note numbers, and finish with the tax breakdown, total and payment terms.",
      },
      {
        q: "What is the GST rate on cement in India?",
        a: "Cement under HSN 2523 is taxed at 18% GST from 22 September 2025, reduced from the earlier 28%. Steel bars and rods are generally at 18%, and natural sand at 5%. Rates for other materials such as bricks, tiles and stone have also been revised in recent years, so check the current CBIC schedule for each item. This is general information, not tax advice.",
      },
      {
        q: "Should transport charges be on the materials invoice?",
        a: "Yes, as a separate line rather than mixed into the rate. When you deliver goods as part of the sale, the delivery charge is usually treated as part of the supply and taxed at the rate of the main goods under GST rules. Showing it separately also lets the customer compare your delivered price with other suppliers' ex-yard prices.",
      },
      {
        q: "How do I bill materials delivered in several loads?",
        a: "Either raise one invoice per load, each referencing its delivery challan, or raise a consolidated invoice at the end of the week or month listing every challan number, date and quantity. Consolidated invoices are common with regular contractors. Whichever you choose, make sure the quantities match the signed delivery notes, because site engineers check the bill against them.",
      },
      {
        q: "Can a contractor mark up materials on their own invoice?",
        a: "Yes, a contractor who buys materials and resells them to a client can add a markup, which should be agreed in the contract. Some contracts require materials at cost plus a stated percentage, with supplier invoices attached. If you are the supplier rather than the contractor, you simply bill your selling price; markup only becomes a question when materials are re-billed further up the chain.",
      },
    ],
    content: `
<p>Every truck of cement, steel or sand that leaves a builders' merchant yard should end up on an invoice that the site engineer can tick off against what was unloaded. A building materials invoice template gives you that structure: customer and site details, one line per material with grade, unit and quantity, delivery and unloading charges on their own lines, the tax breakdown and the total. It is the bill format used by builders' merchants, hardware suppliers, ready-mix plants and aggregate dealers.</p>

<p>This guide covers the fields, units and tax points to get right, with a worked sample. If you are a contractor billing a homeowner for both labour and materials, our <a href="/blog/labor-and-materials-invoice">labor and materials invoice guide</a> is the better starting point.</p>

<h2>Building materials invoice format: fields</h2>

<table>
<thead><tr><th>Field</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Supplier details</td><td>Name, yard address, phone, tax number (GSTIN, VAT or EIN as applicable)</td></tr>
<tr><td>Customer details</td><td>Billing name and address, tax number for business customers</td></tr>
<tr><td>Site / delivery address</td><td>Often different from billing address; include site name or plot number</td></tr>
<tr><td>Invoice number and date</td><td>Sequential, one series per financial year</td></tr>
<tr><td>Customer PO and delivery note numbers</td><td>Lets the contractor match bill to site receipts</td></tr>
<tr><td>Item description</td><td>Material, brand, grade and size, e.g. "TMT bar Fe 500D, 12 mm"</td></tr>
<tr><td>HSN code</td><td>Required on GST invoices in India above turnover thresholds</td></tr>
<tr><td>Quantity and unit</td><td>Bags, tonnes, cubic metres, cubic feet, numbers, square feet</td></tr>
<tr><td>Rate and amount</td><td>Rate per unit and line total</td></tr>
<tr><td>Tax rate and amount</td><td>Per line, since materials can carry different rates</td></tr>
<tr><td>Delivery, unloading, crane or pump charges</td><td>Separate lines</td></tr>
<tr><td>Totals and terms</td><td>Subtotal, tax, round-off, grand total, due date, bank details</td></tr>
</tbody>
</table>

<h2>Get the units right</h2>

<p>Most disputes on materials bills are about quantity, and most quantity disputes start with unclear units.</p>

<ul>
<li><strong>Cement:</strong> bags (50 kg is standard in many markets). Write "bags of 50 kg", not just "bags".</li>
<li><strong>Steel:</strong> by weight (kg or tonnes), with the bar diameter. If billing on theoretical weight rather than weighbridge weight, say so.</li>
<li><strong>Sand and aggregates:</strong> cubic metres, cubic feet, or tonnes. State the measurement method, such as by truck volume or weighbridge.</li>
<li><strong>Bricks and blocks:</strong> numbers, with size, e.g. "AAC block 600 x 200 x 150 mm".</li>
<li><strong>Ready-mix concrete:</strong> cubic metres, with grade (M20, M25) and any pump hire charged separately.</li>
<li><strong>Tiles and boards:</strong> square feet or square metres, plus the number of boxes.</li>
</ul>

<h2>Sample building materials invoice (India, intra-state)</h2>

<p>This example uses current Indian GST rates for illustration: cement 18%, steel bars 18% and natural sand 5%. Delivery is charged as part of the composite supply at the rate of the principal goods. Figures are illustrative.</p>

<table>
<thead><tr><th>Item</th><th>HSN</th><th>Qty</th><th>Unit</th><th>Rate (₹)</th><th>Taxable (₹)</th><th>GST</th><th>Tax (₹)</th></tr></thead>
<tbody>
<tr><td>OPC 53 grade cement, 50 kg</td><td>2523</td><td>200</td><td>Bags</td><td>340</td><td>68,000</td><td>18%</td><td>12,240</td></tr>
<tr><td>TMT bar Fe 500D, 12 mm</td><td>7214</td><td>1.5</td><td>Tonne</td><td>58,000</td><td>87,000</td><td>18%</td><td>15,660</td></tr>
<tr><td>River sand (natural)</td><td>2505</td><td>10</td><td>m³</td><td>1,800</td><td>18,000</td><td>5%</td><td>900</td></tr>
<tr><td>Delivery to site, Plot 14 (with cement and steel)</td><td></td><td>1</td><td>Trip</td><td>2,500</td><td>2,500</td><td>18%</td><td>450</td></tr>
<tr><td colspan="5"><strong>Totals</strong></td><td><strong>1,75,500</strong></td><td></td><td><strong>29,250</strong></td></tr>
<tr><td colspan="7"><strong>Grand total</strong></td><td><strong>2,04,750</strong></td></tr>
</tbody>
</table>

<p>Working: 200 x ₹340 = ₹68,000, tax ₹12,240; 1.5 x ₹58,000 = ₹87,000, tax ₹15,660; 10 x ₹1,800 = ₹18,000, tax ₹900; delivery ₹2,500, tax ₹450. Taxable total ₹1,75,500 plus tax ₹29,250 equals ₹2,04,750. For an intra-state sale, split each tax amount equally into CGST and SGST; for inter-state, show IGST.</p>

<p>Cement's rate was cut from 28% to 18% with effect from 22 September 2025 as part of the GST rate rationalisation. Check current rates for every item on the <a href="https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html" target="_blank" rel="noopener noreferrer">CBIC goods and services rates page</a> before you rely on them. This is general information, not tax advice.</p>

<h2>Outside India: VAT and sales tax notes</h2>

<ul>
<li><strong>UK:</strong> building materials are normally standard-rated for VAT. Some construction services fall under the VAT domestic reverse charge, but that applies to construction services supplied with materials, not to a plain sale of materials from a merchant.</li>
<li><strong>US:</strong> sales tax on materials depends on the state and on who the buyer is. Contractors often pay tax when they buy, or buy tax-free with a resale certificate if they resell materials separately. Our <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps with the arithmetic once you know the rate.</li>
<li><strong>UAE and Gulf:</strong> materials are standard-rated for VAT; show the TRN of both parties on a tax invoice.</li>
</ul>

<h2>How to create the invoice, step by step</h2>

<ol>
<li><strong>Start from the quote or order.</strong> Rates should match what the customer accepted. Contractors often request prices against a <a href="/blog/bill-of-quantities-format">bill of quantities</a>, so use the same item names.</li>
<li><strong>Issue a delivery note or challan with each load</strong> and get it signed at site. Our <a href="/blog/delivery-challan-format">delivery challan format</a> shows the fields.</li>
<li><strong>Enter each material as a line</strong> with grade, size, unit and quantity matching the signed note.</li>
<li><strong>Add delivery, unloading or pump charges</strong> as separate lines.</li>
<li><strong>Apply the right tax rate per line.</strong></li>
<li><strong>Add references:</strong> PO number, delivery note numbers and site name.</li>
<li><strong>State payment terms</strong> such as 30 days, or cash on delivery for walk-in buyers.</li>
<li><strong>Send as a PDF</strong> to the contractor's accounts team, not only to the site.</li>
</ol>

<h2>Credit sales, advances and running accounts</h2>

<p>Builders' merchants usually deal with three kinds of customers, and each needs slightly different invoice handling.</p>

<h3>Walk-in cash buyers</h3>
<p>Homeowners collecting a few bags of cement pay on the spot. Issue the invoice at the counter, mark it paid and note the payment method. Business buyers still need their tax number on it if they intend to claim input tax.</p>

<h3>Contractors on credit</h3>
<p>Regular contractors often run an account with a credit limit and 30-day terms. Raise an invoice per delivery or a consolidated invoice listing every delivery note in the period, then send a monthly statement showing invoices, payments and the balance. Put the due date on every invoice, not just "30 days".</p>

<h3>Advance-paid orders</h3>
<p>Large orders, such as a full slab's steel, may be paid in advance. Record the advance, then show it as a deduction on the final invoice so the balance due is clear. Example: invoice total ₹2,04,750 less advance received ₹1,00,000 leaves ₹1,04,750 due on delivery.</p>

<h2>Handling short deliveries and returns</h2>

<p>When the site rejects damaged bags or the weighbridge shows less steel than ordered, bill only what was accepted. If the invoice has already gone out, issue a credit note referencing the original invoice number, the quantity returned and the tax reversed, rather than editing the original invoice. Surplus material returned from site after the job should go through a goods return note and a credit note at the agreed buy-back rate, which is often lower than the selling price to cover handling.</p>

<p>Example: 200 bags were invoiced but 6 arrived torn and were rejected at site. The credit note shows 6 bags x ₹340 = ₹2,040 taxable value and ₹367 GST at 18% (₹2,040 x 18% = ₹367.20, rounded), for a total credit of ₹2,407. The contractor's account then shows the original invoice, the credit note and the net amount payable, and both sides' records agree with the site's goods-received register. Keep the rejected-goods note signed by the site engineer with the credit note in case either side's auditor asks for it.</p>

<h2>Variations by type of supplier</h2>

<ul>
<li><strong>Hardware stores</strong> selling small items (fasteners, fittings, paint) need many short lines and often a counter receipt for cash customers; see our <a href="/blog/hardware-store-invoice-template">hardware store invoice template</a>.</li>
<li><strong>Ready-mix concrete plants</strong> bill per cubic metre per grade, with pump hire, waiting time and short-load charges.</li>
<li><strong>Aggregate and sand dealers</strong> bill per truckload with the vehicle number and weighbridge slip.</li>
<li><strong>Contractors re-billing materials</strong> may add a <a href="/blog/materials-markup">materials markup</a>, which should be agreed in the contract.</li>
</ul>

<p>Pricing usually starts earlier, in the tender stage; a clear <a href="/blog/construction-quotation-format">construction quotation format</a> with the same units and descriptions will make your invoices easy to approve later.</p>

<h2>Common mistakes on building materials bills</h2>

<ul>
<li>Quantities that do not match the signed delivery notes.</li>
<li>Missing grade or size, so the engineer cannot confirm the right material was supplied.</li>
<li>One tax rate applied to all lines when items carry different rates.</li>
<li>Delivery folded into the unit rate, hiding the real material price.</li>
<li>Billing the site address as the customer when the contract is with the main contractor.</li>
<li>No HSN codes where your turnover requires them.</li>
</ul>

<p>For more on how contractors handle progress billing and retainage once materials are on site, see our <a href="/blog/construction-invoice-guide">construction invoice guide</a>.</p>

<p>Ready to bill your next delivery? Our <a href="/invoice-generator">free invoice generator</a> lets you list each material with its unit, rate and tax, add delivery charges, and download a clean PDF, with no sign-up required.</p>
`,
  },
];
