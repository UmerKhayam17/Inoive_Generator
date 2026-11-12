import type { PostDraft } from "../blog";

export const SHOP_BILLS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "grocery-bill-format",
    title: "Grocery Store Bill Format: Fields, Sample and Tax Rules",
    description:
      "A grocery bill format that works at the counter: required fields, a filled kirana store sample, loose-item weights, GST and VAT rules, and mistakes to avoid.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["retail-invoice-format", "bill-format", "gst-composition-scheme"],
    faqs: [
      {
        q: "What should a grocery bill include?",
        a: "A grocery bill should show the store name, address and contact number, a bill number, the date and time, each item with its quantity and unit (kg, litre, piece), the rate per unit, the line amount, any discount, tax where applicable, the final total and the payment method. If the shop is registered for GST or VAT, add the registration number and the tax breakdown required in your country.",
      },
      {
        q: "Is a grocery store required to give a bill?",
        a: "It depends on the country and the shop's tax status. In India, a GST-registered shop must issue a tax invoice, though for sales under Rs 200 to an unregistered customer who does not ask for one it may issue a consolidated daily invoice instead. In the UK, VAT-registered retailers only have to issue a VAT invoice when a VAT-registered customer asks. Giving every customer a printed or digital bill is still good practice.",
      },
      {
        q: "How do I write loose items like vegetables on a grocery bill?",
        a: "Write the item name, the measured weight with its unit and the rate per unit, then multiply. For example, Tomatoes 1.5 kg at Rs 40 per kg equals Rs 60.00. Use the same unit on every line for that product, round weights the way your scale displays them, and never write just Tomatoes 60 with no quantity, because the customer cannot check the maths.",
      },
      {
        q: "What is the difference between a grocery bill and a bill of supply?",
        a: "A grocery bill is the everyday name for the receipt a shop gives at the counter. A bill of supply is a specific GST document in India issued by composition scheme dealers or for exempt goods, and it must not charge GST. Many small kirana stores under the composition scheme are actually issuing a bill of supply, so the heading and wording on the bill need to match that status.",
      },
      {
        q: "Can I make a grocery bill in Excel?",
        a: "Yes. Create columns for item, quantity, unit, rate and amount, use a formula such as quantity times rate for each line, then SUM the amount column for the subtotal. Add rows for discount, tax and round-off. Excel works for a few bills a day, but for busy counters a POS or an invoice generator that numbers bills automatically is faster and reduces mistakes.",
      },
    ],
    content: `
<p>A grocery store bill format is the layout a supermarket or kirana shop uses to list what a customer bought, how much of each item, the rate, and the total paid. A good grocery bill fits on one page or a thermal roll, shows weights for loose items, handles discounts and tax correctly, and gives the customer enough detail to check the maths before they leave the counter.</p>

<p>This guide covers the fields every grocery bill needs, a filled-in sample for a small store, how tax changes the format in India, the UK, Pakistan and the US, and the common errors that cause disputes at the counter. If you sell mainly to walk-in customers, the same ideas apply to most <a href="/blog/retail-invoice-format">retail invoice formats</a>; groceries just add more weighed items and more mixed tax rates.</p>

<h2>What is a grocery bill?</h2>
<p>A grocery bill is a sales document issued at the point of sale for food and household goods. Depending on the shop and the country it may be called a cash memo, a receipt, a retail invoice or a tax invoice. The name matters less than the content: it records a completed sale, usually paid immediately in cash, card or a mobile wallet.</p>
<p>For a general overview of how simple shop bills are laid out, see our guide to the <a href="/blog/bill-format">simple and shop bill format</a>. Grocery bills follow the same skeleton but need a few extra columns because many products are sold by weight or volume rather than by the piece.</p>

<h2>Grocery bill format: required fields</h2>
<h3>Header</h3>
<ul>
<li><strong>Store name and address</strong>, plus phone number. Branch name if you have more than one outlet.</li>
<li><strong>Tax registration number</strong> if registered: GSTIN in India, VAT number in the UK, NTN/STRN in Pakistan.</li>
<li><strong>Document heading</strong> that matches your status: "Tax Invoice", "Bill of Supply", "Cash Memo" or simply "Receipt".</li>
<li><strong>Bill number</strong> in a continuous series, and the <strong>date and time</strong> of sale.</li>
<li><strong>Cashier or counter number</strong>, useful when you investigate a till difference later.</li>
</ul>
<h3>Item table</h3>
<ul>
<li><strong>Item description</strong>: brand and pack size where relevant (Sunflower oil 1 L, not just "oil").</li>
<li><strong>Quantity and unit</strong>: kg, g, L, ml, pcs, dozen. Our article on the <a href="/blog/unit-of-measure-on-invoice">unit of measure on an invoice</a> explains why a missing unit is one of the most common causes of queries.</li>
<li><strong>Rate per unit</strong> and <strong>line amount</strong> (quantity times rate).</li>
<li><strong>Tax rate or tax code</strong> per line when items carry different rates.</li>
</ul>
<h3>Footer</h3>
<ul>
<li>Subtotal, discount, tax total, round-off and grand total.</li>
<li>Amount received and change returned for cash sales.</li>
<li>Payment method (cash, card, UPI, JazzCash, etc.).</li>
<li>A short return or exchange line, for example "Packed goods exchanged within 7 days with bill".</li>
</ul>

<h2>Sample grocery bill (filled in)</h2>
<p>Here is a sample grocery bill for a small store in India that has opted for the GST composition scheme. Because composition dealers cannot collect GST from customers, the document is headed "Bill of Supply" and shows no tax lines. The rules behind that heading are covered in our guides to the <a href="/blog/gst-composition-scheme">GST composition scheme</a> and the <a href="/blog/bill-of-supply-gst">bill of supply under GST</a>.</p>
<p><strong>Sharma General Store</strong>, Shop 12, Main Market, Sector 9. GSTIN: (shown). Bill of Supply. "Composition taxable person, not eligible to collect tax on supplies." Bill No. SGS/2026-27/04182. Date: 12 Nov 2026, 18:42. Counter 1.</p>
<table>
<thead><tr><th>#</th><th>Item</th><th>Qty</th><th>Unit</th><th>Rate (Rs)</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>1</td><td>Basmati rice (loose)</td><td>5</td><td>kg</td><td>96.00</td><td>480.00</td></tr>
<tr><td>2</td><td>Toor dal</td><td>2</td><td>kg</td><td>150.00</td><td>300.00</td></tr>
<tr><td>3</td><td>Sunflower oil 1 L pouch</td><td>2</td><td>pcs</td><td>165.00</td><td>330.00</td></tr>
<tr><td>4</td><td>Sugar</td><td>1</td><td>kg</td><td>46.00</td><td>46.00</td></tr>
<tr><td>5</td><td>Tomatoes</td><td>1.5</td><td>kg</td><td>40.00</td><td>60.00</td></tr>
<tr><td>6</td><td>Toned milk 1 L</td><td>2</td><td>pcs</td><td>58.00</td><td>116.00</td></tr>
<tr><td colspan="5"><strong>Subtotal</strong></td><td><strong>1,332.00</strong></td></tr>
<tr><td colspan="5">Discount (festive offer, flat)</td><td>-32.00</td></tr>
<tr><td colspan="5"><strong>Total payable</strong></td><td><strong>1,300.00</strong></td></tr>
<tr><td colspan="5">Cash received</td><td>1,500.00</td></tr>
<tr><td colspan="5">Change returned</td><td>200.00</td></tr>
</tbody>
</table>
<p>The maths is simple to check: 480 + 300 + 330 + 46 + 60 + 116 = 1,332, less a 32 rupee discount = 1,300. Every line shows quantity, unit and rate, so a customer who thinks the tomatoes were weighed wrongly can point to the exact line.</p>

<h3>The same bill for a GST-registered regular dealer</h3>
<p>A regular GST-registered grocery store issues a tax invoice instead. The layout changes in four ways: the heading becomes "Tax Invoice", each line carries an HSN code and GST rate, the footer splits tax into CGST and SGST (or IGST for inter-state supplies), and prices shown inclusive of tax must be broken down into taxable value and tax. Many staples such as loose cereals and fresh vegetables are nil-rated while packaged goods carry tax, so a typical supermarket bill mixes several rates. Our <a href="/blog/how-to-calculate-gst">GST calculation guide</a> shows how to back out tax from an inclusive price.</p>

<h2>How tax rules change the grocery bill format by country</h2>
<table>
<thead><tr><th>Country</th><th>What changes on the bill</th></tr></thead>
<tbody>
<tr><td>India</td><td>Tax invoice with GSTIN, HSN, rate-wise tax for regular dealers; bill of supply for composition dealers. For sales below Rs 200 to unregistered customers who do not ask for an invoice, a consolidated daily invoice is allowed. Customer name and address are needed on B2C invoices of Rs 50,000 or more.</td></tr>
<tr><td>United Kingdom</td><td>Most food is zero-rated for VAT, but confectionery, soft drinks, crisps and household goods are standard-rated. Retailers only need to issue a VAT invoice when a VAT-registered customer asks, and can use a simplified invoice for sales of up to 250 pounds including VAT.</td></tr>
<tr><td>Pakistan</td><td>Large retailers classed as Tier-1 must print bills through a POS integrated with FBR, carrying the FBR invoice number and a QR code. Smaller shops typically issue a plain cash memo.</td></tr>
<tr><td>United States</td><td>Sales tax on groceries depends on the state and sometimes the city; many states exempt or reduce tax on food for home consumption while taxing prepared food, candy and household items. The receipt usually marks taxable lines with a letter code.</td></tr>
</tbody>
</table>
<p>The UK rules on simplified and modified invoices are set out in HMRC's <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT Notice 700/21</a>, and FBR explains how customers can check a Tier-1 bill on its <a href="https://www.fbr.gov.pk/pos-invoice-verification/163085/163142" target="_blank" rel="noopener noreferrer">POS invoice verification page</a>. If your bills need a scannable code, our explainer on the QR code on invoices covers the FBR, ZATCA and UPI versions. This is general information, not tax advice; check the current rules for your registration type.</p>

<h2>How to make a grocery bill step by step</h2>
<ol>
<li><strong>Set up the header once.</strong> Store name, address, phone, registration number and the correct document heading. If you change from composition to regular GST, change the heading on the same day.</li>
<li><strong>Start a bill number series.</strong> Use a prefix and financial year, for example SGS/2026-27/00001, and never reuse or skip numbers.</li>
<li><strong>Add items as they are scanned or weighed.</strong> Enter the unit exactly as the scale or pack shows it. For loose produce, enter the weight to two decimals (1.25 kg) rather than rounding to the nearest kilo.</li>
<li><strong>Apply discounts visibly.</strong> Either reduce the rate on the line (and show the original price) or add a separate discount line. Do not silently change totals.</li>
<li><strong>Calculate tax correctly.</strong> If prices are tax-inclusive, break out the tax only on the registered tax invoice; on a bill of supply, show no tax at all.</li>
<li><strong>Round off once, at the end.</strong> Show a "Round off" line so the item total and the payable amount still reconcile. Our note on <a href="/blog/invoice-rounding-rules">invoice rounding rules</a> covers how far you can round.</li>
<li><strong>Record payment.</strong> Show amount received, change and payment mode. For UPI or card, print the last four digits or the transaction reference.</li>
<li><strong>Keep a copy.</strong> Thermal paper fades within months, so keep a digital copy or the POS record for the period your tax law requires.</li>
</ol>

<h2>Grocery bill format variations</h2>
<h3>Thermal roll bill (58 mm or 80 mm)</h3>
<p>Most supermarkets print on 80 mm thermal rolls. Keep item names short (about 20 to 24 characters on 80 mm), put quantity and rate on a second line if needed, and print totals in bold. On 58 mm rolls, drop the rate column and show "2 x 165.00" under the item name instead.</p>
<h3>A4 or A5 bill for home delivery and monthly accounts</h3>
<p>Shops that deliver to regular households often send an A4 or A5 bill with the customer's name, flat number and phone. For monthly credit customers, the bill becomes a running account, and a monthly statement summarising all bills is clearer than sending twenty separate slips.</p>
<h3>Wholesale grocery bill</h3>
<p>Wholesalers selling to other shops usually add the buyer's name, address and tax number, sell by case or bag (Sugar 50 kg bag x 4), and may offer credit terms. That is closer to a full B2B tax invoice than a counter receipt.</p>

<h2>Common mistakes on grocery bills</h2>
<ul>
<li><strong>No unit on weighed items.</strong> "Onion 2 x 35" could mean 2 kg or 2 pieces. Always print the unit.</li>
<li><strong>Wrong heading.</strong> A composition dealer printing "Tax Invoice" or charging GST is a compliance problem, not just a typo.</li>
<li><strong>Charging above MRP.</strong> In India, packaged goods cannot be sold above the printed maximum retail price, and the bill is the customer's evidence if they complain.</li>
<li><strong>Handwritten corrections.</strong> Crossing out and rewriting an amount makes the bill look tampered with. Cancel and reissue instead, keeping the cancelled copy.</li>
<li><strong>Missing time on the bill.</strong> Date-only bills make it harder to match a customer's complaint with CCTV or till records.</li>
<li><strong>Unreadable thermal print.</strong> Replace the print head or roll when grey lines appear; a bill nobody can read protects nobody.</li>
</ul>

<h2>Grocery bill template checklist</h2>
<p>Before you print your first batch, check that your grocery bill template has: correct heading, store details and registration number, sequential bill number, date and time, item, quantity, unit, rate and amount columns, discount and tax rows, round-off, total, payment details and a return policy line. If you can tick all of those, your bill will satisfy most customers and most tax inspectors.</p>

<p>For shops that need a clean A4 or PDF bill for delivery orders, wholesale buyers or credit customers, you can build one in our <a href="/invoice-generator">free invoice generator</a>: add your store details and items, let it total the bill, and download a PDF with no sign-up required.</p>
`,
  },
  {
    slug: "pharmacy-bill-format",
    title: "Medical Store (Pharmacy) Bill Format: Fields and Sample",
    description:
      "Pharmacy bill format for medical stores: batch, expiry, prescriber and MRP fields, a filled chemist bill sample with GST maths, and mistakes inspectors notice.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "India",
    related: ["hospital-bill-format", "doctor-consultation-receipt", "gst-invoice-guide"],
    faqs: [
      {
        q: "What details are mandatory on a pharmacy bill in India?",
        a: "A medical store bill should show the shop name, address, drug licence numbers and GSTIN, a serial bill number and date, the patient name and prescribing doctor for prescription drugs, and for each medicine the name, manufacturer, batch number, expiry date, quantity, MRP and amount. Registered dealers also show HSN codes and the GST breakdown. Keeping batch and expiry on the bill lets you trace a recalled batch to the customer.",
      },
      {
        q: "Why is the batch number printed on a medical bill?",
        a: "The batch number links each strip or bottle to a specific manufacturing lot. If a drug regulator or manufacturer recalls a batch, or a customer reports a reaction, the pharmacy can find exactly who received that lot. Indian drug rules allow batch and expiry details to be recorded on a serially numbered cash or credit memo instead of a separate register, which is why most chemist bills print them.",
      },
      {
        q: "Can a pharmacy charge more than MRP?",
        a: "No. In India the MRP printed on the pack is the maximum price including all taxes, and a chemist cannot bill above it. Pharmacies may sell below MRP and many offer a percentage discount. When a strip is cut and sold loose, the price should be worked out proportionally from the strip MRP, for example 5 tablets from a strip of 15 at Rs 33 cost Rs 11.",
      },
      {
        q: "What is the GST rate on medicines after GST 2.0?",
        a: "Under the GST Council's September 2025 rate changes, most medicines that were at 12% moved to 5%, and a list of life-saving drugs moved to nil. The correct rate depends on the HSN code and any specific exemption for that product, so check the current notification or your distributor's invoice for each item before setting up rates in your billing software.",
      },
      {
        q: "Does a pharmacy bill need the doctor's name?",
        a: "For prescription-only medicines, recording the prescribing doctor is standard practice and is required in the registers for certain schedules, such as Schedule H1 drugs. Printing the doctor's name on the bill also helps the patient with insurance and reimbursement claims. For over-the-counter items like ORS or antiseptic cream, the doctor field can be left blank.",
      },
      {
        q: "How long should a medical store keep copies of bills?",
        a: "Keep copies for at least as long as your tax law requires, which is generally several years after the relevant return under GST, and for as long as drug rules require for sale records. Many pharmacies keep digital copies indefinitely because they are cheap to store and help with recalls, audits and customer queries about past purchases.",
      },
    ],
    content: `
<p>Picture a customer returning to your counter two weeks later: their insurer wants proof of the antibiotics they bought, and the manufacturer has just recalled one batch of that brand. A proper pharmacy bill format answers both problems in seconds, because it records the medicine, batch number, expiry date, prescribing doctor and price for every line.</p>

<p>This guide explains what a medical store bill must contain, shows a filled chemist bill with the GST worked out from MRP, and lists the format mistakes that cause trouble with customers, insurers and inspectors. It focuses on India, where most "medical store bill format" searches come from, with notes for other countries at the end.</p>

<h2>What is a pharmacy bill?</h2>
<p>A pharmacy bill (also called a chemist bill, medical store bill or cash memo) is the sales document a retail pharmacy issues when it dispenses medicines and health products. It does two jobs at once: it is a tax document for GST, and it is a dispensing record that ties each pack to a manufacturing batch. That second job is why a medical bill has more columns than an ordinary <a href="/blog/gst-invoice-guide">GST invoice</a>.</p>
<p>Indian drug rules require retailers to keep records of sales, and allow the batch number, expiry date and manufacturer of drugs sold from original packs to be recorded in serially numbered cash or credit memos rather than a separate register. You can read the rules in the <a href="https://www.wipo.int/wipolex/en/text/494902" target="_blank" rel="noopener noreferrer">Drugs and Cosmetics Rules, 1945</a>. In practice, almost every computerised pharmacy prints these fields directly on the bill.</p>

<h2>Pharmacy bill format: fields to include</h2>
<h3>Shop details</h3>
<ul>
<li>Pharmacy name, full address and phone number.</li>
<li>Drug licence numbers (retail sale licences, usually in Form 20 and 21 for allopathic drugs).</li>
<li>GSTIN, if registered.</li>
<li>Name of the registered pharmacist on duty, which many stores print in the footer.</li>
</ul>
<h3>Bill and patient details</h3>
<ul>
<li>Bill number in a continuous series, date and time.</li>
<li>Patient name and, for prescription drugs, the prescribing doctor's name and registration number if available.</li>
<li>Customer phone number, useful for refill reminders and recalls (with consent).</li>
</ul>
<h3>Medicine lines</h3>
<ul>
<li>Product name with strength and pack (Amoxicillin 500 mg, 10 caps).</li>
<li>Manufacturer or marketer.</li>
<li>HSN code (registered dealers). Our <a href="/blog/hsn-sac-code">HSN code guide</a> explains how many digits to show.</li>
<li>Batch number and expiry date (month/year).</li>
<li>Quantity, MRP, discount percentage and net amount.</li>
<li>Schedule marker (H, H1) on prescription-only items, which helps staff check a prescription was seen.</li>
</ul>
<h3>Footer</h3>
<ul>
<li>Gross total, discount, taxable value, CGST and SGST, round-off and net payable.</li>
<li>Payment mode.</li>
<li>Return policy, for example "Unopened, uncut strips returnable within 7 days with bill. Refrigerated items not returnable."</li>
<li>Pharmacist's signature or e-signature.</li>
</ul>

<h2>Sample medical store bill</h2>
<p><strong>CareWell Pharmacy</strong>, 4 Station Road. DL No: 20-XXXX / 21-XXXX. GSTIN: (shown). <strong>Tax Invoice</strong>. Bill No. CWP/2026-27/11934. Date: 12 Nov 2026, 11:05. Patient: R. Mehta. Doctor: Dr S. Iyer (Reg. No. shown).</p>
<table>
<thead><tr><th>Product</th><th>Pack</th><th>Batch</th><th>Exp</th><th>Qty</th><th>MRP (Rs)</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>Paracetamol 650 mg tab</td><td>15 tabs</td><td>PCM2409</td><td>08/27</td><td>2</td><td>33.00</td><td>66.00</td></tr>
<tr><td>Amoxicillin 500 mg cap (Sch. H)</td><td>10 caps</td><td>AMX5531</td><td>03/27</td><td>2</td><td>112.50</td><td>225.00</td></tr>
<tr><td>Cough syrup</td><td>100 ml</td><td>CS7710</td><td>01/27</td><td>1</td><td>145.00</td><td>145.00</td></tr>
<tr><td>ORS sachet</td><td>21 g</td><td>OR1182</td><td>06/28</td><td>4</td><td>22.00</td><td>88.00</td></tr>
<tr><td colspan="6"><strong>Gross (at MRP)</strong></td><td><strong>524.00</strong></td></tr>
<tr><td colspan="6">Discount 10%</td><td>-52.40</td></tr>
<tr><td colspan="6">Net value (tax inclusive)</td><td>471.60</td></tr>
<tr><td colspan="6">Taxable value</td><td>449.14</td></tr>
<tr><td colspan="6">CGST 2.5%</td><td>11.23</td></tr>
<tr><td colspan="6">SGST 2.5%</td><td>11.23</td></tr>
<tr><td colspan="6">Round off</td><td>+0.40</td></tr>
<tr><td colspan="6"><strong>Net payable</strong></td><td><strong>472.00</strong></td></tr>
</tbody>
</table>
<p>How the numbers work: MRP is tax-inclusive, so after the 10% discount the customer pays 471.60 including GST. Assuming every item in this example is at 5%, the taxable value is 471.60 / 1.05 = 449.14 and the tax is 471.60 - 449.14 = 22.46, split equally into CGST and SGST of 11.23 each. A 0.40 round-off brings the payable amount to 472. On a real bill, each item uses the rate for its own HSN code, and tax is calculated line by line.</p>

<h2>GST on medicines: what changed</h2>
<p>The GST Council's rate rationalisation from 22 September 2025 cut tax on most medicines. According to the <a href="https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau_0.pdf" target="_blank" rel="noopener noreferrer">official press release on the 56th GST Council meeting</a>, 33 life-saving drugs moved from 12% to nil, three drugs for cancer, rare diseases and severe chronic conditions moved from 5% to nil, and other drugs moved from 12% to 5%. For a pharmacy, that means two practical things:</p>
<ul>
<li>Your billing software's product master needs the correct rate per HSN code, not one blanket rate.</li>
<li>Older stock carries MRPs printed under the old rates. The tax on your bill follows the rate in force on the date of sale, not the rate when the pack was made.</li>
</ul>
<p>Rates can change again, so confirm current rates with your distributor's invoices or a tax adviser. This section is general information, not tax advice.</p>

<h2>How to create a pharmacy bill, step by step</h2>
<ol>
<li><strong>Check the prescription</strong> for any Schedule H or H1 item and note the doctor's name before billing.</li>
<li><strong>Scan or select each product.</strong> Pick the batch you are actually handing over; good software defaults to the earliest expiry (first expiry, first out).</li>
<li><strong>Confirm the expiry</strong> is well after the patient's course ends. Never bill an expired batch.</li>
<li><strong>Enter quantity in the right unit.</strong> If you cut a strip, bill tablets proportionally: 5 tablets from a 15-tablet strip with MRP 33 cost 11.00.</li>
<li><strong>Apply discount</strong> as a percentage of MRP and show it on the bill.</li>
<li><strong>Let the software split tax</strong> by rate, then round off once.</li>
<li><strong>Print two copies</strong> or send a digital copy, and keep your copy with the prescription reference.</li>
</ol>

<h2>Medical bill format variations</h2>
<h3>Hospital pharmacy bills</h3>
<p>In-patient pharmacy charges are usually summarised on the final hospital bill with a detailed annexure listing every item. Our <a href="/blog/hospital-bill-format">hospital bill format</a> guide shows how those annexures fit into the main bill.</p>
<h3>Bills for insurance or reimbursement</h3>
<p>Insurers and employers often reject pharmacy bills without a patient name, doctor name or matching prescription date. Print all three, and keep the bill date close to the consultation date. A <a href="/blog/doctor-consultation-receipt">doctor consultation receipt</a> plus the pharmacy bill is the usual pair for a claim.</p>
<h3>Bills from clinics that dispense</h3>
<p>Doctors who dispense from their own clinic often combine consultation and medicines on one document. Separate the two sections clearly, because consultation fees and medicines are treated differently for tax. The structure of a clinic bill is covered in our <a href="/blog/medical-invoice-template">medical invoice template</a> guide.</p>
<h3>Returns and credit notes</h3>
<p>When a customer returns unopened stock, do not edit the old bill. Issue a return entry or credit note that references the original bill number and batch, refund the amount, and put the stock back into the right batch. Our guide to the <a href="/blog/refund-invoice">refund invoice</a> covers the paperwork, and keeping a <a href="/blog/stock-register-format">stock register</a> by batch makes the return easy to trace.</p>

<h2>Common mistakes on pharmacy bills</h2>
<ul>
<li><strong>Missing batch or expiry.</strong> Without them, a recall becomes guesswork.</li>
<li><strong>Billing above MRP</strong> or charging GST on top of an already tax-inclusive MRP.</li>
<li><strong>One GST rate for everything</strong> after the 2025 changes.</li>
<li><strong>No patient or doctor name</strong> on prescription items, which makes the bill useless for insurance.</li>
<li><strong>Handwritten bills without serial numbers</strong>, which break the continuous record that drug and tax rules expect.</li>
<li><strong>Selling loose tablets at a rounded-up price</strong> rather than the proportional MRP.</li>
</ul>

<h2>Outside India</h2>
<p>In the UK, NHS prescription items are not sold on a normal retail bill, but private prescriptions and over-the-counter sales are, and most medicines dispensed on prescription are zero-rated for VAT while many OTC products are standard-rated. In the US, prescription drugs are generally exempt from state sales tax while many OTC items are taxable, and receipts for HSA or FSA claims should list the product name and date. In Pakistan, pharmacies that fall within the Tier-1 retailer rules must issue FBR-integrated POS invoices. The core fields, batch, expiry, patient, prescriber and price, are useful everywhere.</p>

<h2>Pharmacy bill template you can copy</h2>
<p>If you are setting up billing software or a printed bill book, this field order works well on an A5 page or an 80 mm thermal roll:</p>
<ol>
<li>Pharmacy name, address, phone, drug licence numbers, GSTIN.</li>
<li>Heading (Tax Invoice or Cash Memo), bill number, date and time.</li>
<li>Patient name, phone, doctor name and registration number.</li>
<li>Item table: product and strength, pack, manufacturer, HSN, batch, expiry, quantity, MRP, discount, amount.</li>
<li>Tax summary by rate: taxable value, CGST, SGST.</li>
<li>Round-off, net payable, payment mode.</li>
<li>Return policy and pharmacist signature.</li>
</ol>
<p>On thermal rolls, put manufacturer and HSN on a second line under the product name to keep columns readable. On A5 bills, keep batch and expiry in their own columns, because those are the fields staff look for first during a recall or a return.</p>

<p>If you need a clean, numbered bill for a clinic, home-delivery orders or an insurance claim, our <a href="/invoice-generator">invoice generator</a> lets you add batch and expiry details as line descriptions and download the finished bill as a PDF, free and without creating an account.</p>
`,
  },
  {
    slug: "mobile-shop-bill-format",
    title: "Mobile Shop Bill Format: IMEI, Warranty and Sample Bill",
    description:
      "Mobile shop bill format with IMEI, warranty and accessory lines, a filled sample with GST maths, Pakistan PTA notes, used-phone bills and common mistakes.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["electronics-shop-bill-format", "tax-invoice-vs-retail-invoice", "return-policy-template"],
    faqs: [
      {
        q: "Why should a mobile shop bill show the IMEI number?",
        a: "The IMEI is the unique identity of the handset. Printing it on the bill proves which exact phone was sold, which the manufacturer's service centre usually asks for before accepting a warranty claim. It also helps the owner report a stolen phone to the police or network, and in Pakistan it lets the buyer check the handset's PTA status. Dual-SIM phones have two IMEIs, so print both.",
      },
      {
        q: "Is a mobile shop bill needed for warranty?",
        a: "In most cases, yes. Manufacturers usually start the warranty from the date of purchase shown on the bill, and service centres ask for the bill with the handset's IMEI or serial number. Without a bill, the warranty may run from the manufacturing date instead, or be refused. Keep a digital copy, because thermal receipts fade.",
      },
      {
        q: "What is the GST rate on mobile phones in India?",
        a: "Mobile phones have been taxed at 18% GST since April 2020, and the rate stayed at 18% in the September 2025 rate changes as far as we are aware. Chargers, cases and screen guards have their own HSN codes, so check each accessory's rate. Because the selling price is usually inclusive of GST, the bill should break out the taxable value and tax.",
      },
      {
        q: "How do I make a bill for selling a used phone?",
        a: "Include the seller's and buyer's names, phone numbers and ID numbers, the make, model, colour, storage and both IMEIs, the condition, the agreed price, the date, and a statement that the seller owns the phone and it is not stolen or financed. Shops buying used phones should also photograph the buyer's ID and keep a copy. Both parties should sign.",
      },
      {
        q: "Can I give a handwritten bill in a mobile shop?",
        a: "A handwritten bill can be valid if it has all the details your tax law requires and comes from a serially numbered bill book. In practice, customers and service centres prefer a printed or PDF bill because IMEIs are long and easy to miscopy. If your shop is registered for GST or is a Tier-1 retailer in Pakistan, use proper billing software.",
      },
    ],
    content: `
<p>A mobile shop bill format needs one thing a normal shop bill does not: the handset's IMEI number. Add the IMEI (both, for dual-SIM phones), the model and storage variant, the warranty period and the accessories sold, and the bill becomes proof of purchase for warranty claims, theft reports and resale. Leave them out and it is just a slip with a price on it.</p>

<p>This guide walks through every field a mobile phone shop bill should carry, a filled-in sample with the GST worked out, separate formats for repairs and used phones, and country notes for India and Pakistan.</p>

<h2>What a mobile shop bill is used for</h2>
<p>A mobile shop bill is the sales receipt or tax invoice issued when a shop sells a handset, accessories or a repair service. Customers use it far more often than other shop bills:</p>
<ul>
<li><strong>Warranty claims</strong> at the brand's service centre.</li>
<li><strong>Theft or loss reports</strong>, where police and networks ask for the IMEI.</li>
<li><strong>Insurance claims</strong> on device protection plans.</li>
<li><strong>Resale</strong>, where buyers ask to see the original bill.</li>
<li><strong>Business expense records</strong> for company phones.</li>
</ul>
<p>Because the bill is used so long after the sale, it needs more detail than an everyday <a href="/blog/sales-receipt-template">sales receipt</a>. Many shops also hand out a duplicate copy later when customers lose the original, which is only possible if you keep your copies organised.</p>

<h2>Mobile shop bill format: fields to include</h2>
<h3>Shop details</h3>
<ul>
<li>Shop name, address, phone and email.</li>
<li>Tax registration: GSTIN in India, NTN/STRN in Pakistan, VAT number elsewhere.</li>
<li>Authorised dealer code if you are a brand-authorised retailer.</li>
</ul>
<h3>Customer details</h3>
<ul>
<li>Name and phone number (needed for warranty registration).</li>
<li>Address and tax number for business buyers who want to claim input tax.</li>
</ul>
<h3>Handset line</h3>
<ul>
<li>Brand, model, colour, RAM/storage variant (for example 8 GB / 128 GB).</li>
<li>IMEI 1 and IMEI 2, or the serial number for tablets without SIM.</li>
<li>HSN code (India: mobile phones fall under heading 8517).</li>
<li>Quantity, price and tax.</li>
</ul>
<h3>Accessory and service lines</h3>
<ul>
<li>Screen guard, case, charger, earphones, each on its own line with its own tax rate.</li>
<li>Services such as data transfer or screen guard fitting, shown separately from goods.</li>
<li>Extended warranty or protection plans, with the plan provider's name and policy number.</li>
</ul>
<h3>Footer</h3>
<ul>
<li>Subtotal, tax breakdown, total.</li>
<li>Payment mode, including EMI or finance reference if bought on instalments.</li>
<li>Warranty statement, for example "1 year manufacturer warranty from invoice date, at authorised service centres".</li>
<li>Return and replacement policy. Our <a href="/blog/return-policy-template">return policy template</a> has wording you can adapt, such as "Dead-on-arrival handsets replaced within 7 days subject to brand DOA certificate".</li>
</ul>

<h2>Sample mobile shop bill (India, GST)</h2>
<p><strong>City Mobiles</strong>, Shop 7, Electronics Market. GSTIN: (shown). <strong>Tax Invoice</strong>. Invoice No. CM/26-27/0861. Date: 12 Nov 2026. Customer: A. Khan, phone (shown).</p>
<table>
<thead><tr><th>Item</th><th>HSN</th><th>Qty</th><th>Price incl. GST (Rs)</th><th>Taxable value (Rs)</th><th>GST 18% (Rs)</th></tr></thead>
<tbody>
<tr><td>Smartphone, 8 GB/128 GB, Blue. IMEI 1: 35XXXXXXXXXXXX1, IMEI 2: 35XXXXXXXXXXXX9</td><td>8517</td><td>1</td><td>18,999.00</td><td>16,100.85</td><td>2,898.15</td></tr>
<tr><td>Tempered glass screen guard</td><td>(per item)</td><td>1</td><td>299.00</td><td>253.39</td><td>45.61</td></tr>
<tr><td>Silicone back cover</td><td>(per item)</td><td>1</td><td>249.00</td><td>211.02</td><td>37.98</td></tr>
<tr><td colspan="4"><strong>Totals</strong></td><td><strong>16,565.26</strong></td><td><strong>2,981.74</strong></td></tr>
<tr><td colspan="4">CGST 9% / SGST 9%</td><td colspan="2">1,490.87 / 1,490.87</td></tr>
<tr><td colspan="4"><strong>Invoice total</strong></td><td colspan="2"><strong>19,547.00</strong></td></tr>
</tbody>
</table>
<p>The maths: each price includes 18% GST, so taxable value = price / 1.18. For the phone, 18,999 / 1.18 = 16,100.85, and tax = 18,999 - 16,100.85 = 2,898.15. Adding the three lines gives 16,565.26 + 2,981.74 = 19,547.00, which matches 18,999 + 299 + 249. Accessories are shown at 18% here for simplicity; use the correct rate for each accessory's HSN code. This is general information, not tax advice.</p>
<p>Notice the IMEIs sit inside the item description. That keeps the table readable while making sure the identifiers print right next to the handset they belong to. Our guide to the <a href="/blog/itemized-invoice">itemized invoice</a> explains why each product should have its own line rather than a single "phone with accessories" entry.</p>

<h2>Pakistan: PTA status and FBR rules</h2>
<p>In Pakistan, a handset only works on local networks long-term if its IMEI is registered and compliant in the PTA's DIRBS system. Buyers can check a phone's status by sending the IMEI to 8484 or through the PTA's <a href="https://dirbs.pta.gov.pk/faqs" target="_blank" rel="noopener noreferrer">DIRBS service</a>. Good practice for a mobile shop bill in Pakistan:</p>
<ul>
<li>Print both IMEIs and state the PTA status at the time of sale ("PTA approved" or "Non-PTA, customer informed").</li>
<li>Note whether the phone is new, box-pack, or used.</li>
<li>For sales tax registered shops, include NTN and STRN and the sales tax breakdown; our <a href="/blog/sales-tax-invoice-pakistan">sales tax invoice guide for Pakistan</a> covers the required fields.</li>
<li>If the shop is a Tier-1 retailer, bills must come from an FBR-integrated POS with the FBR invoice number and QR code, which customers can verify on <a href="https://www.fbr.gov.pk/pos-invoice-verification/163085/163142" target="_blank" rel="noopener noreferrer">FBR's verification page</a>.</li>
</ul>
<p>You can create a PKR bill with the right layout using the <a href="/invoice-generator/pakistan">Pakistan invoice generator</a>.</p>

<h2>Other mobile shop bill formats</h2>
<h3>Repair bill (job card)</h3>
<p>For repairs, record the IMEI at intake, the customer's complaint, the condition of the phone (scratches, cracked back), the estimated cost and the expected delivery date. On the final bill, list parts (Display assembly, original/compatible) separately from labour, and state the repair warranty, for example "30 days on replaced part only, not covering physical or liquid damage".</p>
<h3>Used phone purchase or sale bill</h3>
<p>When the shop buys a used phone from a member of the public, record the seller's name, ID number, phone, address, both IMEIs, the price paid, and a signed declaration that the phone is the seller's property and not stolen or under finance. When reselling it, give the buyer a bill that says "used" clearly and states any shop warranty.</p>
<h3>EMI and finance sales</h3>
<p>When the customer pays through a finance company, the bill still shows the full price. Add the finance company's name and loan reference, the down payment received, and the amount financed.</p>

<h2>How to make a mobile shop bill in five steps</h2>
<ol>
<li>Set up your shop header with tax number and a bill numbering series.</li>
<li>Read the IMEIs from the box label and confirm them by dialling *#06# on the handset, so the box and phone match.</li>
<li>Add the handset line with full model details and IMEIs, then each accessory and service on its own line.</li>
<li>Apply any discount on the specific line it relates to, then calculate tax per line.</li>
<li>Print or send the bill. Many shops now send a PDF on WhatsApp; our guide to <a href="/blog/how-to-send-invoice-on-whatsapp">sending an invoice on WhatsApp</a> explains how to do that cleanly.</li>
</ol>

<h2>Common mistakes on mobile phone bills</h2>
<ul>
<li><strong>One IMEI on a dual-SIM phone.</strong> Some service centres and police reports need both.</li>
<li><strong>Typing IMEIs by hand</strong> and transposing digits. Scan the barcode instead.</li>
<li><strong>"Mobile + accessories" on one line.</strong> Different items can carry different tax rates and warranties.</li>
<li><strong>No warranty statement.</strong> Customers assume the shop gives the warranty; say clearly who honours it.</li>
<li><strong>Bill date different from the sale date.</strong> Warranty starts from the bill date, so a late bill shortchanges the customer and a back-dated one invites disputes.</li>
<li><strong>Not keeping copies.</strong> Duplicate requests for warranty are common months later.</li>
</ul>
<p>Shops that sell larger electronics alongside phones can use the same principles for serial numbers; see our <a href="/blog/electronics-shop-bill-format">electronics shop bill format</a> for TVs and appliances.</p>

<h2>Mobile shop bill template: field checklist</h2>
<p>Use this checklist when you design or review your bill layout:</p>
<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Shop name, address, phone, tax number, authorised dealer code, bill number, date</td></tr>
<tr><td>Customer</td><td>Name, phone, address and tax number for business buyers</td></tr>
<tr><td>Handset</td><td>Brand, model, colour, RAM/storage, IMEI 1, IMEI 2, condition (new/used), PTA status where relevant</td></tr>
<tr><td>Accessories and services</td><td>One line each, with its own price and tax</td></tr>
<tr><td>Totals</td><td>Subtotal, discount, tax by rate, total, payment mode, finance reference</td></tr>
<tr><td>Terms</td><td>Warranty provider and period, DOA policy, returns, repair warranty</td></tr>
</tbody>
</table>
<p>Two habits make the biggest difference. First, keep a searchable copy of every bill by IMEI, because customers rarely remember their bill number when they come back for a warranty letter or a duplicate. Second, never edit a bill after printing. If a wrong IMEI was printed, cancel the bill, keep the cancelled copy and issue a new one with the correct number, so your sequence and stock records stay consistent.</p>

<p>A final tip for shops that also sell online or through social media: use the same bill format and number series for those orders as for counter sales. Splitting them into a separate notebook or app is how sales go missing from your tax records, and customers who order online need the IMEI on their bill just as much as walk-in buyers.</p>
<p>Need a printable mobile shop bill today? Open our <a href="/invoice-generator">invoice generator</a>, add your shop details, put the model and IMEIs in the item description, and download a professional PDF bill in a couple of minutes, free and with no account needed.</p>
`,
  },
  {
    slug: "hardware-store-invoice-template",
    title: "Hardware Store Invoice Template: Trade Accounts and Sample",
    description:
      "Hardware store invoice template for counter and trade sales: SKU and unit fields, contractor discounts, delivery, sales tax and a filled sample with the math.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["building-materials-invoice-template", "labor-and-materials-invoice", "customer-ledger-format"],
    faqs: [
      {
        q: "What should a hardware store invoice include?",
        a: "Include the store name, address and tax number, an invoice number and date, the customer or trade account name, the job or PO reference, and for each item the SKU, description, unit of measure, quantity, unit price and line total. Add contractor discounts, delivery charges, sales tax or VAT, the total, payment terms and a returns policy. Delivery address and signature lines help with on-site deliveries.",
      },
      {
        q: "How do hardware stores bill contractors on account?",
        a: "Contractors usually open a trade account with an agreed credit limit and terms such as net 30. Each purchase gets an invoice tagged with the contractor's account number and job name or PO number. At month end the store sends a statement listing all open invoices, and the contractor pays against the statement. Credit applications and personal guarantees are common for new accounts.",
      },
      {
        q: "Do contractors pay sales tax at hardware stores?",
        a: "In the US it depends on the state and the type of contract. In many states contractors are treated as the final consumers of materials they install and pay sales tax at purchase, while in others they can buy for resale with a certificate and collect tax from the customer. Hold a valid exemption or resale certificate on file before leaving tax off an invoice.",
      },
      {
        q: "Should delivery charges be taxed on a hardware invoice?",
        a: "Rules differ. Some US states tax delivery charges when the goods are taxable, some exempt separately stated delivery, and in the UK VAT generally follows the goods being delivered. Always show delivery on its own line so the correct treatment can be applied, and check your state or national guidance rather than assuming.",
      },
      {
        q: "How should returns be handled on a hardware store invoice?",
        a: "Do not edit the original invoice. Record returned items on a return note or credit memo that references the original invoice number, the items and quantities returned, and any restocking fee. The credit can be refunded or left on the trade account. Many stores exclude cut-to-length items such as chain, rope or pipe from returns, and the invoice footer should say so.",
      },
    ],
    content: `
<p>A hardware store invoice template has to handle two very different customers at the same counter: the homeowner buying a box of screws with a card, and the contractor collecting 40 studs and 20 sheets of drywall on a trade account to be paid next month. One template can serve both if it has the right fields: SKU, unit of measure, job reference, contractor pricing, delivery and clear payment terms.</p>

<p>Below you will find the fields to include, a filled-in sample invoice for a contractor order with the tax worked out, how trade accounts and statements fit around the invoice, and the mistakes that cause the most disputes in hardware and building supply stores.</p>

<h2>Hardware store invoice vs cash receipt</h2>
<p>For cash and card sales, a till receipt is usually enough. A full invoice becomes necessary when:</p>
<ul>
<li>the customer buys on credit or a trade account;</li>
<li>a business customer needs a VAT or GST invoice to reclaim tax;</li>
<li>goods are delivered to a site and need a delivery address and signature;</li>
<li>the buyer needs a job or purchase order reference to allocate the cost.</li>
</ul>
<p>Larger orders of timber, cement, blocks and aggregates often move into a builders' merchant format; see our <a href="/blog/building-materials-invoice-template">building materials invoice template</a> if most of your sales are bulk site deliveries.</p>

<h2>Fields for a hardware store invoice template</h2>
<h3>Header</h3>
<ul>
<li>Store name, address, phone, website.</li>
<li>Tax ID: sales tax permit number (US), VAT number (UK, EU, UAE), GSTIN (India), NTN/STRN (Pakistan).</li>
<li>Invoice number, invoice date and due date.</li>
</ul>
<h3>Customer and job</h3>
<ul>
<li>Customer or company name, billing address, trade account number.</li>
<li>Job name or site address, and the customer's PO number.</li>
<li>Delivery address if different. Our note on billing vs shipping address explains why both are useful.</li>
<li>Name of the person who collected or received the goods.</li>
</ul>
<h3>Line items</h3>
<ul>
<li><strong>SKU or item code</strong>, so reorders and returns match the right product.</li>
<li><strong>Description</strong> with size and specification (Drywall screw, coarse thread, 1-5/8 in, 5 lb box).</li>
<li><strong>Unit of measure</strong>: each, box, bag, sheet, linear foot, metre, gallon. The <a href="/blog/unit-of-measure-on-invoice">unit of measure on an invoice</a> matters most in hardware because pipe, chain and cable are sold by length while fittings are sold each.</li>
<li><strong>Quantity, unit price, discount and line total.</strong></li>
<li><strong>Taxable flag</strong> per line if some items are exempt or bought for resale.</li>
</ul>
<h3>Totals and terms</h3>
<ul>
<li>Subtotal, contractor or volume discount, delivery charge, tax and total.</li>
<li>Payment terms, such as Net 30 for trade accounts or "Paid, card" for counter sales. Our overview of invoice payment terms covers the common options.</li>
<li>Returns policy: time limit, receipt required, restocking fee, non-returnable items.</li>
</ul>

<h2>Sample hardware store invoice (contractor account)</h2>
<p><strong>Northside Hardware and Supply</strong>. Sales tax permit: (shown). Invoice No. NHS-26-10442. Date: 12 Nov 2026. Due: 12 Dec 2026 (Net 30). Bill to: Ridgeway Renovations LLC, account RR-118. Job: 22 Elm Street basement finish. PO: RR-5520. Delivered to site, received by J. Ortiz.</p>
<table>
<thead><tr><th>SKU</th><th>Description</th><th>Unit</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>LBR-2408</td><td>2x4x8 stud, kiln dried</td><td>each</td><td>40</td><td>$4.25</td><td>$170.00</td></tr>
<tr><td>FST-1585</td><td>Drywall screw 1-5/8 in, 5 lb box</td><td>box</td><td>2</td><td>$24.99</td><td>$49.98</td></tr>
<tr><td>DRY-1248</td><td>Drywall 1/2 in, 4x8 sheet</td><td>sheet</td><td>20</td><td>$15.48</td><td>$309.60</td></tr>
<tr><td>JNT-4500</td><td>Joint compound, 4.5 gal</td><td>pail</td><td>2</td><td>$18.97</td><td>$37.94</td></tr>
<tr><td>PVC-0710</td><td>PVC pipe 3/4 in, 10 ft</td><td>length</td><td>6</td><td>$6.35</td><td>$38.10</td></tr>
<tr><td colspan="5"><strong>Subtotal</strong></td><td><strong>$605.62</strong></td></tr>
<tr><td colspan="5">Contractor discount 10%</td><td>-$60.56</td></tr>
<tr><td colspan="5">Merchandise after discount</td><td>$545.06</td></tr>
<tr><td colspan="5">Sales tax 8% on merchandise</td><td>$43.60</td></tr>
<tr><td colspan="5">Delivery (separately stated)</td><td>$45.00</td></tr>
<tr><td colspan="5"><strong>Total due</strong></td><td><strong>$633.66</strong></td></tr>
</tbody>
</table>
<p>The math: 170.00 + 49.98 + 309.60 + 37.94 + 38.10 = 605.62. A 10% contractor discount is 60.56, leaving 545.06. Tax at an illustrative 8% rate is 545.06 x 0.08 = 43.6048, which rounds to 43.60. Adding 45.00 delivery gives 633.66. In this example delivery is treated as non-taxable because it is separately stated, which is true in some states and not others. Use our <a href="/tools/sales-tax-calculator">sales tax calculator</a> to check your own rate.</p>

<h2>Tax on hardware invoices: what to watch</h2>
<ul>
<li><strong>US contractors.</strong> Whether a contractor pays sales tax at the counter depends on the state and the contract type. If a customer claims exemption or resale, keep a completed certificate on file and mark the invoice accordingly. Our guide to the <a href="/blog/tax-exempt-invoice">tax-exempt invoice</a> shows the wording.</li>
<li><strong>UK VAT.</strong> Building materials sold over the counter are normally standard-rated. VAT-registered trade customers need a valid VAT invoice to reclaim input VAT; HMRC's <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT Notice 700/21</a> lists what a full VAT invoice must show and when a simplified invoice is enough.</li>
<li><strong>India and Pakistan.</strong> Registered hardware dealers selling to registered contractors should show the buyer's GSTIN or NTN so the buyer can claim input tax.</li>
</ul>
<p>Tax treatment varies widely, so treat this as general information, not tax advice.</p>

<h2>Trade accounts: invoices, statements and ledgers</h2>
<p>Most of a hardware store's credit risk sits with trade accounts. A workable routine:</p>
<ol>
<li><strong>Open the account properly.</strong> Credit application, business details, credit limit, authorised buyers and agreed terms.</li>
<li><strong>Invoice every collection or delivery</strong> with the job name and PO so the contractor can pass costs on to their own client.</li>
<li><strong>Post each invoice to the customer's ledger.</strong> A simple <a href="/blog/customer-ledger-format">customer ledger format</a> shows invoices, payments and the running balance.</li>
<li><strong>Send a monthly statement</strong> listing open invoices. Our explainer on the statement of account shows the layout.</li>
<li><strong>Hold the account</strong> when it goes past the limit or terms. Do not keep extending credit on a stale balance.</li>
</ol>
<p>Contractors often re-bill your materials to their clients with a markup. If you also do installation or cutting services, our guide to the <a href="/blog/labor-and-materials-invoice">labor and materials invoice</a> explains how to show both on one bill.</p>

<h2>Returns and credits</h2>
<p>Hardware has a high return rate because contractors over-order to avoid delays. Record returns on a <a href="/blog/goods-return-note-format">goods return note</a> that references the original invoice, then issue a credit memo or refund. State on the invoice which items cannot be returned (cut-to-length chain, rope, pipe and wire; mixed paint; special orders) and any restocking fee, so there is no argument later.</p>

<h2>Common mistakes on hardware invoices</h2>
<ul>
<li><strong>Vague descriptions</strong> like "screws" or "pipe" that make returns and reorders impossible to match.</li>
<li><strong>Missing unit of measure</strong>, so "6 pipe" could be 6 feet or 6 ten-foot lengths.</li>
<li><strong>No job or PO number</strong>, which delays contractor payments because their bookkeeper cannot allocate the cost.</li>
<li><strong>Tax left off without a certificate on file.</strong> If audited, the store can be liable for the tax it did not collect.</li>
<li><strong>Delivery bundled into item prices</strong>, hiding a charge that may be taxed differently.</li>
<li><strong>No signature on delivered orders</strong>, leading to "we never received it" disputes.</li>
</ul>

<h2>Counter sale vs trade invoice: what changes</h2>
<table>
<thead><tr><th>Field</th><th>Counter sale (walk-in)</th><th>Trade account invoice</th></tr></thead>
<tbody>
<tr><td>Customer name</td><td>Optional</td><td>Required, with account number</td></tr>
<tr><td>Job or PO reference</td><td>Not used</td><td>Strongly recommended</td></tr>
<tr><td>Pricing</td><td>Shelf price</td><td>Contractor or volume price</td></tr>
<tr><td>Payment</td><td>Paid at the till</td><td>Due date, such as Net 30</td></tr>
<tr><td>Delivery</td><td>Customer carries goods</td><td>Delivery address, delivery charge, received-by signature</td></tr>
<tr><td>Tax</td><td>Standard rate</td><td>May be exempt or resale, with certificate on file</td></tr>
<tr><td>After the sale</td><td>Nothing</td><td>Posted to ledger, included on monthly statement</td></tr>
</tbody>
</table>
<p>Many stores use one invoice template for both and simply leave the trade fields blank for walk-in sales. That works, as long as staff know that a trade invoice without an account number, PO or due date is incomplete.</p>
<h3>Quotes and special orders</h3>
<p>Contractors often ask for a price before committing to a large order or a special-order item such as a custom-length countertop or a pallet of a specific tile. Give them a written quote with the same SKUs and units you will use on the invoice, an expiry date (building material prices move quickly) and the deposit you need for special orders. When the order is confirmed, convert the quote to an invoice so the lines match exactly. For special orders, state on the invoice that they are non-returnable, and take a deposit large enough to cover your cost if the customer walks away.</p>

<p>Finally, review your template once a year. Check that the tax number, address and returns policy are current, that discount tiers match what sales staff actually offer, and that the units in your product list still match how suppliers deliver stock. A template that drifts out of date produces invoices that look careless, and contractors notice. Keeping the invoice, the statement and the ledger aligned is what lets a hardware store offer credit confidently while still getting paid on time.</p>
<p>If you want a ready layout for trade customers, open the <a href="/invoice-generator">invoice generator</a>, add SKU and unit details to each line, set Net 30 terms, and download the invoice as a PDF. It is free to use and you do not need to sign up.</p>
`,
  },
  {
    slug: "clothing-store-bill-format",
    title: "Clothing Store Bill Format: Sizes, GST Slabs and Sample",
    description:
      "Clothing store bill format with size, colour and SKU fields, a filled garment shop sample using India's Rs 2,500 GST slab, discounts, exchanges and UK VAT.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["boutique-invoice-template", "retail-invoice-format", "return-policy-template"],
    faqs: [
      {
        q: "What is the GST rate on clothes in India in 2026?",
        a: "Since 22 September 2025, ready-made garments sold at up to Rs 2,500 per piece attract 5% GST, and those above Rs 2,500 per piece attract 18%. The earlier threshold was Rs 1,000 with rates of 5% and 12%. The test applies per piece, so one bill can mix both rates. Check the current notification and each item's HSN code, as rates and conditions can change.",
      },
      {
        q: "What should a clothing shop bill include?",
        a: "Show the shop name, address and tax number, bill number, date and time, and for each item the article or SKU code, description, size, colour, quantity, MRP, discount and net amount. Add the tax breakdown, total, payment mode and exchange policy. Size and colour matter because they are what the customer will need to exchange the item later.",
      },
      {
        q: "How should discounts appear on a clothing bill?",
        a: "Show the MRP or original price, the discount percentage or amount, and the net price on each line, or show a separate discount line under the subtotal. For GST in India, a discount given on the bill at the time of sale reduces the taxable value, so tax is calculated on the discounted price. Avoid showing only the final price, because the customer cannot see the saving.",
      },
      {
        q: "Are children's clothes VAT-free in the UK?",
        a: "Yes, children's clothing and footwear designed for young children and not suitable for older persons is zero-rated for VAT in the UK, subject to HMRC's size and design conditions. Adult clothing is standard-rated. A UK clothes shop that sells both should mark which lines are zero-rated so the VAT breakdown on any VAT invoice is correct.",
      },
      {
        q: "Can a clothing store refuse refunds and only give exchanges?",
        a: "Many stores offer exchange or store credit only for change-of-mind returns, and that is usually allowed if the policy is clear before purchase. Faulty goods are different: consumer law in many countries, including the UK, gives buyers rights to a repair, replacement or refund regardless of the store's policy. Print the policy on the bill and do not imply it overrides legal rights.",
      },
    ],
    content: `
<p>Most clothing store bills fail at the exchange counter. The customer comes back with a shirt that does not fit, and the bill says "Shirt 1 x 1,499" with no size, colour or article code. A good clothing store bill format fixes that by recording SKU, size and colour on every line, alongside the price, discount and tax, so exchanges, returns and stock updates take seconds.</p>

<p>This guide covers the fields a garment shop bill should carry, a sample bill that applies India's per-piece GST slabs, how discounts change tax, variations for the UK and Pakistan, and the mistakes that cause the most counter arguments.</p>

<h2>Clothing store bill format: the fields</h2>
<h3>Shop and bill details</h3>
<ul>
<li>Store name, branch address, phone and tax number (GSTIN, VAT number, NTN/STRN).</li>
<li>Heading: "Tax Invoice" for registered sellers, or "Cash Memo" / "Receipt" where tax registration does not apply.</li>
<li>Bill number, date, time, cashier and counter.</li>
<li>Customer name and phone (optional for walk-ins, useful for loyalty and exchanges).</li>
</ul>
<h3>Item lines</h3>
<ul>
<li><strong>Article or SKU code</strong> printed from the barcode tag.</li>
<li><strong>Description</strong>: product type, fabric and style (Men's cotton shirt, slim fit).</li>
<li><strong>Size and colour</strong>: M / Navy, 32 / Indigo, 7 / Black.</li>
<li><strong>HSN code</strong> for GST-registered sellers in India.</li>
<li><strong>Quantity, MRP, discount and net amount.</strong></li>
<li><strong>Tax rate per line</strong> when items fall in different slabs.</li>
</ul>
<h3>Footer</h3>
<ul>
<li>Total MRP, total discount ("You saved Rs 840"), taxable value, tax by rate, round-off and amount paid.</li>
<li>Payment mode, gift voucher or credit note redeemed.</li>
<li>Exchange and return policy.</li>
</ul>
<p>These are the same building blocks as any <a href="/blog/retail-invoice-format">retail invoice format</a>; clothing adds size, colour and per-piece tax.</p>

<h2>GST on clothing in India: the Rs 2,500 per piece rule</h2>
<p>Since 22 September 2025, the GST rate on ready-made garments depends on the sale value of each piece. According to the <a href="https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau_0.pdf" target="_blank" rel="noopener noreferrer">official release on the 56th GST Council meeting</a>, apparel up to Rs 2,500 per piece is taxed at 5%, and apparel above Rs 2,500 per piece moved from 12% to 18%. Before that change the threshold was Rs 1,000. Our overview of <a href="/blog/gst-2-0-new-gst-rates">GST 2.0 rate changes</a> covers the wider reform.</p>
<p>Three practical consequences for your bill format:</p>
<ul>
<li><strong>Rate is per piece, not per bill.</strong> One bill can contain both 5% and 18% lines, and the footer must show tax for each rate.</li>
<li><strong>Discounts given on the bill reduce the value.</strong> A discount shown on the invoice at the time of sale reduces taxable value, so a discount can move a piece from the higher slab into the lower one. Configure your billing software to apply the slab after discount, and confirm the treatment with your tax adviser.</li>
<li><strong>Correct HSN codes matter.</strong> Garments, fabric and footwear sit in different chapters with their own conditions. See our <a href="/blog/hsn-sac-code">HSN code guide</a>.</li>
</ul>
<p>This is general information, not tax advice.</p>

<h2>Sample clothing store bill</h2>
<p><strong>Threadline Fashion</strong>, Mall Road branch. GSTIN: (shown). <strong>Tax Invoice</strong>. Bill No. TF-MR/26-27/07215. Date: 12 Nov 2026, 19:20. Customer: N. Verma.</p>
<table>
<thead><tr><th>Article</th><th>Description</th><th>Size / Colour</th><th>Qty</th><th>Price incl. GST (Rs)</th><th>GST rate</th><th>Taxable (Rs)</th><th>GST (Rs)</th></tr></thead>
<tbody>
<tr><td>SH-2231</td><td>Men's cotton shirt</td><td>M / Navy</td><td>1</td><td>1,499.00</td><td>5%</td><td>1,427.62</td><td>71.38</td></tr>
<tr><td>DN-0874</td><td>Slim fit jeans</td><td>32 / Indigo</td><td>1</td><td>2,299.00</td><td>5%</td><td>2,189.52</td><td>109.48</td></tr>
<tr><td>BL-0410</td><td>Wool blend blazer</td><td>40 / Charcoal</td><td>1</td><td>4,999.00</td><td>18%</td><td>4,236.44</td><td>762.56</td></tr>
<tr><td colspan="6"><strong>Totals</strong></td><td><strong>7,853.58</strong></td><td><strong>943.42</strong></td></tr>
<tr><td colspan="6">GST 5%: CGST 90.43 + SGST 90.43</td><td colspan="2">180.86</td></tr>
<tr><td colspan="6">GST 18%: CGST 381.28 + SGST 381.28</td><td colspan="2">762.56</td></tr>
<tr><td colspan="6"><strong>Amount paid (UPI)</strong></td><td colspan="2"><strong>8,797.00</strong></td></tr>
</tbody>
</table>
<p>How it adds up: prices on the tags include GST, so taxable value = price / (1 + rate). The shirt: 1,499 / 1.05 = 1,427.62, tax 71.38. The jeans: 2,299 / 1.05 = 2,189.52, tax 109.48. The blazer is above Rs 2,500, so 18% applies: 4,999 / 1.18 = 4,236.44, tax 762.56. Total taxable 7,853.58 plus tax 943.42 = 8,797.00, the same as the three tag prices added together.</p>

<h3>Showing a discount</h3>
<p>If the blazer had been on a 20% sale, the line would read: MRP 4,999.00, discount 20% (999.80), net 3,999.20. Because 3,999.20 is still above Rs 2,500, 18% still applies. A kurta with MRP 2,799 sold at 15% off (net 2,379.15), however, would fall below the threshold. Showing MRP, discount and net on each line makes that logic visible to both the customer and an auditor. Our guide on <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a> covers the formats.</p>

<h2>Variations by country</h2>
<table>
<thead><tr><th>Country</th><th>What to add or change</th></tr></thead>
<tbody>
<tr><td>India</td><td>GSTIN, HSN, per-piece rate, CGST/SGST split; customer name and address on B2C bills of Rs 50,000 or more.</td></tr>
<tr><td>UK</td><td>Adult clothing is standard-rated for VAT; qualifying children's clothing is zero-rated. Mark zero-rated lines and show VAT by rate on any VAT invoice.</td></tr>
<tr><td>Pakistan</td><td>Large branded outlets classed as Tier-1 retailers must issue FBR-integrated POS bills with an FBR invoice number and QR code.</td></tr>
<tr><td>US</td><td>Sales tax depends on the state; a few states exempt most clothing or clothing under a price limit, so the POS needs per-item tax codes.</td></tr>
</tbody>
</table>

<h2>Exchanges, returns and credit notes</h2>
<p>Clothing stores process more exchanges than almost any other retailer. A few rules keep the paperwork clean:</p>
<ul>
<li><strong>Print the policy on the bill</strong>: time limit, tags attached, unwashed, bill required, sale items exchange only.</li>
<li><strong>Exchanges at the same price</strong> can be recorded as a return line and a new sale line on one bill, so stock moves correctly by size.</li>
<li><strong>Refunds or store credit</strong> should be issued against the original bill number. Our guide to the <a href="/blog/refund-invoice">refund invoice</a> covers how to document them.</li>
<li><strong>Do not override legal rights.</strong> Faulty goods often carry statutory refund rights regardless of store policy; our <a href="/blog/return-policy-template">return policy template</a> includes wording for the US and UK.</li>
</ul>

<h2>How to set up a clothing bill format in your POS or template</h2>
<ol>
<li>Create the product master with article code, HSN, size, colour, MRP and tax category.</li>
<li>Print barcode tags that carry article, size and colour so scanning fills the bill automatically.</li>
<li>Enable per-item tax calculation after discount.</li>
<li>Design the printout: shop header, item table with size/colour column, tax summary by rate, savings line, policy footer.</li>
<li>Test with a mixed bill (one item under and one over Rs 2,500) and check the totals by hand.</li>
</ol>

<h2>Common mistakes on clothing bills</h2>
<ul>
<li><strong>No size or colour</strong>, which makes exchanges a matter of trust.</li>
<li><strong>One GST rate for the whole bill</strong> instead of per piece.</li>
<li><strong>Applying the slab before discount</strong>, overcharging tax on discounted pieces.</li>
<li><strong>"No exchange, no refund" with no exceptions</strong>, which can conflict with consumer law on faulty goods.</li>
<li><strong>Handwritten corrections</strong> instead of a proper return entry.</li>
</ul>
<p>If you make custom or made-to-measure garments rather than selling off the rack, the deposit and fitting stages need a different document; see our <a href="/blog/boutique-invoice-template">boutique invoice template</a>.</p>

<h2>Clothing bill template: layout tips</h2>
<p>Clothing bills are often printed on 80 mm thermal rolls at busy tills. A few layout choices keep them readable:</p>
<ul>
<li><strong>Two lines per item.</strong> First line: article code and description. Second line: size/colour, quantity, MRP, discount, net. This avoids squeezing seven columns onto a narrow roll.</li>
<li><strong>Tax summary at the bottom</strong>, grouped by rate (5% and 18% in India), instead of tax on every line.</li>
<li><strong>A savings line</strong> ("Total savings: Rs 1,140"). Customers like it, and it makes discounts transparent.</li>
<li><strong>Exchange policy in two or three short lines</strong>, not a paragraph nobody reads.</li>
<li><strong>A barcode of the bill number</strong> at the bottom, so the exchange counter can pull up the original sale with one scan.</li>
</ul>
<p>For A4 bills used for online orders, corporate uniform orders or wholesale, add the customer's address and tax number, a delivery address, and a column per size if you sell sets (for example a uniform order of 20 shirts split S 4, M 8, L 6, XL 2). Wholesale garment buyers also expect the HSN code and tax rate on every line, because they will claim input tax on it.</p>
<p>Finally, test your template with a real exchange. Sell a test item, return it, and exchange it for a different size. If your staff can find the original line, reverse it and record the new size in under a minute, your format is doing its job.</p>

<p>Whatever layout you choose, keep a copy of every bill for the period your tax rules require, and make sure returned and exchanged items are reflected in your stock count the same day. Size-level stock accuracy is what lets you tell a customer, honestly, whether the medium in navy is still available.</p>
<p>For bulk orders, corporate uniform sales or online orders where you need an A4 bill, our <a href="/invoice-generator">free invoice generator</a> lets you add size and colour in each line and save the finished bill as a PDF, with no sign-up.</p>
`,
  },
];
