import type { PostDraft } from "../blog";

export const SHOP_BILLS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "boutique-invoice-template",
    title: "Boutique Invoice Template: Custom Orders, Deposits, Fittings",
    description:
      "Boutique invoice template for custom outfits and ready stock: measurements, fabric, advance and balance, trial dates and alterations, with a filled sample bill.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["clothing-store-bill-format", "alterations-tailoring-invoice-template", "deposit-invoice"],
    faqs: [
      {
        q: "What should a boutique invoice include?",
        a: "A boutique invoice should include the boutique name, address and contact details, tax number if registered, invoice number, order and delivery dates, the customer's name and phone, a description of each outfit with fabric, colour and design reference, separate lines for material, embroidery and stitching, any alteration charges, the advance received, the balance due and the terms for changes, cancellations and collection.",
      },
      {
        q: "How much advance should a boutique take on custom orders?",
        a: "Many boutiques take 50% at the time of order for custom stitching and a higher share, sometimes the full fabric cost, for bridal or heavily embroidered work, because the fabric is cut to one customer's measurements and cannot be resold. Whatever you choose, write the percentage on the order form, state whether it is refundable, and issue a receipt for it straight away.",
      },
      {
        q: "Should a boutique give a separate order slip and a final invoice?",
        a: "Yes, for custom work it is usually clearer. The order slip or sales order records the design, measurements, price and advance at the time of booking. The final invoice is issued at delivery, shows the full price, deducts the advance and states the balance paid. Both should carry the same order number so the customer and your records link them easily.",
      },
      {
        q: "Are alterations charged separately on a boutique bill?",
        a: "Alterations needed to achieve the agreed fit are normally included in the stitching price, and the invoice can say \"one fitting and alterations included\". Changes the customer requests after approving the design, such as a different neckline or added embellishment, should be quoted and added as a separate line so the extra cost is visible and agreed before the work is done.",
      },
      {
        q: "Can I send a boutique invoice on WhatsApp?",
        a: "Yes. Many boutiques send a PDF invoice or order confirmation on WhatsApp because customers already use it to share designs and trial photos. Send a PDF rather than a screenshot so the layout and totals stay readable, keep the same invoice number on the PDF and your records, and ask the customer to confirm receipt of the order details in the chat.",
      },
    ],
    content: `
<p>A bride books a lehenga in March for a December wedding, pays half up front, comes for two trials, changes the sleeve length, and collects the outfit a week before the event. A boutique invoice template has to capture all of that: the design, the measurements, the advance, the trial dates, any extra work and the balance at collection. A plain shop bill cannot.</p>

<p>This guide shows what a boutique invoice should contain for both ready-to-wear and made-to-order sales, a filled example with an advance and balance, how to handle alterations and design changes, and what to watch for on tax.</p>

<h2>Two kinds of boutique sale, two kinds of document</h2>
<p><strong>Ready-to-wear sales</strong> work like any clothing shop: the customer picks a piece, pays and leaves. A standard bill with article code, size, colour and price is enough, and our <a href="/blog/clothing-store-bill-format">clothing store bill format</a> covers that layout.</p>
<p><strong>Custom and made-to-measure orders</strong> are closer to a small project. They usually need:</p>
<ol>
<li>an <strong>order slip</strong> at booking, which records the design and measurements and acts as a <a href="/blog/sales-order-template">sales order</a>;</li>
<li>an <strong>advance receipt</strong> for the deposit, like an <a href="/blog/advance-payment-receipt">advance payment receipt</a>;</li>
<li>a <strong>final invoice</strong> at delivery, which states the full price, deducts the advance and shows the balance paid.</li>
</ol>
<p>Some boutiques use one document for all three by issuing a <a href="/blog/deposit-invoice">deposit invoice</a> first and a final invoice later. Either way, the same order number should link every document.</p>

<h2>Boutique invoice template: fields to include</h2>
<h3>Boutique and customer details</h3>
<ul>
<li>Boutique name, address, phone, Instagram or website.</li>
<li>Tax number if registered (GSTIN, NTN, VAT number).</li>
<li>Customer name, phone and, for deliveries, address.</li>
<li>Order number, order date, trial date(s) and promised delivery date.</li>
</ul>
<h3>Outfit description</h3>
<ul>
<li>Outfit type and occasion (Bridal lehenga, reception gown, 3-piece suit).</li>
<li>Design reference: sketch number, photo reference or catalogue code.</li>
<li>Fabric, colour and quantity (Raw silk, maroon, 6 m), and whether the customer supplied it.</li>
<li>Embroidery or embellishment type (zardozi, sequin, mirror work) and placement.</li>
<li>Measurements, either on the invoice or on an attached measurement sheet referenced by number.</li>
</ul>
<h3>Price lines</h3>
<p>Split the price into lines that reflect what you are actually providing. Our guide to <a href="/blog/invoice-line-item-descriptions">invoice line item descriptions</a> explains why specific lines prevent disputes. Typical lines:</p>
<ul>
<li>Fabric and material</li>
<li>Embroidery or handwork</li>
<li>Stitching and fitting</li>
<li>Accessories (dupatta, lining, latkans, buttons)</li>
<li>Rush charge, if the delivery date is shorter than your standard lead time</li>
<li>Extra alterations or design changes requested after approval</li>
</ul>
<h3>Payment and terms</h3>
<ul>
<li>Total, advance received (with date and mode), balance due and due date.</li>
<li>Number of trials and alterations included.</li>
<li>Change policy: design changes after cutting are charged extra.</li>
<li>Cancellation policy: whether the advance is refundable once fabric is cut.</li>
<li>Collection policy: outfits not collected within a set period, and storage terms.</li>
</ul>

<h2>Sample boutique invoice (custom bridal order)</h2>
<p><strong>Noor Couture</strong>, studio address and phone (shown). <strong>Invoice</strong> No. NC-2026-118. Order No. ORD-0412. Order date: 15 Aug 2026. Trial dates: 10 Oct and 28 Oct 2026. Delivery: 12 Nov 2026. Customer: S. Ahmed, phone (shown).</p>
<table>
<thead><tr><th>#</th><th>Description</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>1</td><td>Bridal lehenga, maroon raw silk, design ref. NC-B22. Fabric and can-can (6 m + 3 m)</td><td>18,000.00</td></tr>
<tr><td>2</td><td>Zardozi and sequin handwork, lehenga border and blouse</td><td>20,000.00</td></tr>
<tr><td>3</td><td>Stitching and fitting, lehenga and blouse, 2 trials included</td><td>6,500.00</td></tr>
<tr><td>4</td><td>Net dupatta with embroidered border, 2.5 m</td><td>5,500.00</td></tr>
<tr><td>5</td><td>Blouse padding, lining and latkans</td><td>1,200.00</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>51,200.00</strong></td></tr>
<tr><td colspan="2">Less: advance received 15 Aug 2026 (bank transfer, receipt NC-R-0412)</td><td>-25,600.00</td></tr>
<tr><td colspan="2"><strong>Balance paid on delivery, 12 Nov 2026 (cash)</strong></td><td><strong>25,600.00</strong></td></tr>
<tr><td colspan="2">Balance outstanding</td><td>0.00</td></tr>
</tbody>
</table>
<p>The check: 18,000 + 20,000 + 6,500 + 5,500 + 1,200 = 51,200. The advance was 50% (25,600) and the balance of 25,600 was paid at collection. Measurements are recorded on measurement sheet M-0412, which is referenced rather than printed so the invoice stays to one page.</p>
<p>Terms printed below: "Two trials and fit alterations included. Design changes after fabric cutting are charged separately. Advance is non-refundable once fabric is cut. Please collect within 30 days of the delivery date."</p>
<p>This sample is for a boutique that is not registered for sales tax. A registered boutique would add its tax number, the tax rate for each line and the tax total, as explained below.</p>

<h2>Handling alterations and design changes</h2>
<p>Most boutique disputes come from extra work nobody priced. A simple rule set helps:</p>
<ul>
<li><strong>Fit alterations</strong> to match the measurements are included; say how many trials.</li>
<li><strong>Design changes</strong> after approval (new sleeve style, extra embroidery) get a written quote, the customer's OK on WhatsApp or the order slip, and a separate line on the final invoice.</li>
<li><strong>Alterations on ready-to-wear</strong> are usually charged per job. If you run a separate alteration counter, a <a href="/blog/alterations-tailoring-invoice-template">tailoring and alterations price list</a> keeps rates consistent.</li>
<li><strong>Customer-supplied fabric</strong> should be noted on the order slip with its length and condition, so you are not blamed for shortages.</li>
</ul>

<h2>Tax on boutique invoices</h2>
<p>Tax depends on whether you are registered and what you are selling:</p>
<ul>
<li><strong>India.</strong> Registered boutiques selling ready-made garments apply the per-piece GST slabs: 5% up to Rs 2,500 per piece and 18% above, following the <a href="https://gstcouncil.gov.in/sites/default/files/2025-09/press_release_press_information_bureau_0.pdf" target="_blank" rel="noopener noreferrer">56th GST Council recommendations</a>. Custom stitching on customer-supplied fabric may be treated as a service rather than a sale of goods, which changes the code and possibly the rate; get advice on how your work is classified.</li>
<li><strong>Pakistan.</strong> Many small boutiques are not sales tax registered; larger designer outlets that qualify as Tier-1 retailers need FBR-integrated POS billing for counter sales.</li>
<li><strong>UK and EU.</strong> A VAT-registered boutique charges VAT on both garments and making-up services; below the registration threshold, no VAT is shown.</li>
</ul>
<p>This is general information, not tax advice. When in doubt, ask an accountant how your custom work should be described and taxed.</p>

<h2>How to create a boutique invoice step by step</h2>
<ol>
<li><strong>At booking</strong>, fill in the order slip: design reference, fabric, measurements, price breakdown, trial and delivery dates, and the advance amount. Get the customer's signature or WhatsApp confirmation.</li>
<li><strong>Issue a receipt</strong> for the advance with the order number on it.</li>
<li><strong>Record changes</strong> as they happen, with prices agreed in writing.</li>
<li><strong>At delivery</strong>, create the final invoice with the same order number, list every line including approved extras, deduct the advance and show the balance.</li>
<li><strong>Send a PDF</strong> to the customer; our guide to <a href="/blog/how-to-send-invoice-on-whatsapp">sending an invoice on WhatsApp</a> covers the details.</li>
</ol>

<h2>Common mistakes on boutique invoices</h2>
<ul>
<li><strong>One line for everything</strong> ("Bridal dress 51,200"), which makes it impossible to discuss what a change will cost.</li>
<li><strong>No record of the advance</strong> on the final invoice, leading to arguments about how much is left to pay.</li>
<li><strong>No refund or cancellation terms</strong> before fabric is cut.</li>
<li><strong>Missing dates</strong>: order, trial and delivery dates are what customers remember and what you need if a deadline is disputed.</li>
<li><strong>Measurements kept only in a notebook</strong>, which is lost when staff change.</li>
</ul>

<h2>Ready-to-wear boutique bill vs custom order invoice</h2>
<table>
<thead><tr><th>Field</th><th>Ready-to-wear bill</th><th>Custom order invoice</th></tr></thead>
<tbody>
<tr><td>Document timing</td><td>At the sale</td><td>Order slip at booking, final invoice at delivery</td></tr>
<tr><td>Item description</td><td>Article code, size, colour</td><td>Design reference, fabric, embellishment, measurements</td></tr>
<tr><td>Price lines</td><td>One per piece</td><td>Fabric, handwork, stitching, accessories, extras</td></tr>
<tr><td>Payment</td><td>Paid in full</td><td>Advance, then balance at delivery</td></tr>
<tr><td>Dates</td><td>Sale date</td><td>Order, trial and delivery dates</td></tr>
<tr><td>Policy</td><td>Exchange window</td><td>Change, cancellation and collection terms</td></tr>
</tbody>
</table>
<h3>Wording you can adapt</h3>
<p>Short, specific terms work better than long legal paragraphs. Examples boutiques commonly use:</p>
<ul>
<li>"Price includes two trials and fit alterations to the measurements on sheet M-0412."</li>
<li>"Design changes after fabric cutting will be quoted and charged separately."</li>
<li>"The advance covers fabric and is non-refundable once cutting starts."</li>
<li>"Delivery date assumes trials are attended on the dates above."</li>
<li>"Outfits not collected within 30 days of the delivery date may incur a storage charge."</li>
</ul>
<p>Read these out to the customer at booking, and ask them to sign the order slip or confirm on WhatsApp. When a disagreement arises months later, a signed slip with the design reference and terms is the most useful document you have.</p>

<p>One more habit worth building: photograph the finished outfit before handover and attach the photo reference to the order record. If a customer later reports a defect, you can compare the outfit with the delivery photo and the agreed design, which settles most arguments quickly and fairly. Keep measurement sheets with the order too, so repeat customers do not have to be measured from scratch next season.</p>
<p>To make a polished boutique invoice in minutes, open our <a href="/invoice-generator">invoice generator</a>, add each outfit component as a line, include the advance as a payment, and download the invoice as a PDF to share with your client. It is free, and you do not need to register.</p>
`,
  },
  {
    slug: "hospital-bill-format",
    title: "Hospital Bill Format: Items, Sample and Patient Rights",
    description:
      "Hospital bill format explained: the sections an itemized inpatient bill should have, a filled sample with advance and insurance, GST on room rent and US rules.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["pharmacy-bill-format", "medical-invoice-template", "superbill-template"],
    faqs: [
      {
        q: "What does a hospital bill include?",
        a: "A hospital bill normally includes the hospital's name and registration details, a bill number, the patient's name, ID, age and admission and discharge dates, the treating doctor, and itemised charges grouped into room, doctor fees, procedures and operating theatre, pharmacy and consumables, investigations, nursing and other services. It then shows the total, discounts, advances paid, insurance or TPA approval and the amount the patient must pay.",
      },
      {
        q: "Can I ask a hospital for an itemized bill?",
        a: "Yes. Patients can ask for an itemised bill listing each service, medicine and consumable with dates, quantities and rates. Insurers usually require one for reimbursement claims, and it is the best way to spot duplicate or incorrect charges. Request it in writing before you settle the final bill if possible, and compare it against your discharge summary and pharmacy returns.",
      },
      {
        q: "Is GST charged on hospital bills in India?",
        a: "Healthcare services provided by clinical establishments are generally exempt from GST. Since July 2022, however, room charges above Rs 5,000 per day per patient, other than ICU, CCU, ICCU and NICU rooms, attract 5% GST without input tax credit. Items such as some cosmetic procedures may also be taxable. The rest of a typical inpatient bill carries no GST.",
      },
      {
        q: "What is a good faith estimate in the US?",
        a: "Under the No Surprises Act, uninsured and self-pay patients in the US have a right to a written good faith estimate of expected charges for scheduled care. If the final bill is at least $400 more than the estimate for a provider or facility, the patient can use the federal patient-provider dispute resolution process, which carries a $25 fee. Insured patients get separate protections against surprise out-of-network bills.",
      },
      {
        q: "Why is a hospital bill split between insurance and patient?",
        a: "Insurers and TPAs approve only what the policy covers. Non-medical items such as registration fees, toiletries and some consumables are often excluded, room upgrades above the policy limit can reduce the payable amount for related charges, and co-payments or deductibles apply. The bill therefore shows the total, the insurer's approved amount, and the patient's share, which is what you pay at discharge.",
      },
    ],
    content: `
<p>A hospital bill format organises every charge from admission to discharge into sections a patient, insurer and auditor can follow: room, doctors, procedures, theatre, medicines, tests, nursing and administration, followed by advances, insurance approval and the balance due. When the layout is clear and itemised, disputes fall sharply, and insurance claims move faster.</p>

<p>This article explains the standard sections of an inpatient hospital bill, gives a filled sample with an advance and an insurance approval, covers GST on room rent in India and patient billing rights in the US, and lists the errors patients should check for before paying.</p>

<h2>Types of hospital bills</h2>
<ul>
<li><strong>OPD (outpatient) bill:</strong> consultation, small procedures and tests on the same day. It often looks like a <a href="/blog/medical-invoice-template">clinic or medical invoice</a>.</li>
<li><strong>Interim bill:</strong> issued during a long admission to show running charges and request a further deposit.</li>
<li><strong>Final (discharge) bill:</strong> the complete summary at discharge, usually with detailed annexures for pharmacy and investigations.</li>
<li><strong>Package bill:</strong> a fixed price for a defined procedure (for example a normal delivery or cataract surgery), with extra items billed outside the package.</li>
</ul>

<h2>Hospital bill format: the sections</h2>
<h3>1. Header</h3>
<ul>
<li>Hospital name, address, registration or licence number, tax number if relevant.</li>
<li>Bill number, bill date, bill type (interim/final).</li>
</ul>
<h3>2. Patient and admission details</h3>
<ul>
<li>Patient name, age, sex, hospital ID (UHID or MRN), address and phone.</li>
<li>Admission and discharge date and time, ward or room category, bed number.</li>
<li>Treating consultant, department, and diagnosis or procedure name.</li>
<li>Payer: self-pay, corporate, insurer or TPA, with policy or claim number.</li>
</ul>
<h3>3. Itemised charges</h3>
<table>
<thead><tr><th>Section</th><th>Typical items</th></tr></thead>
<tbody>
<tr><td>Room and boarding</td><td>Room rent per day by category, ICU days, attendant bed, diet</td></tr>
<tr><td>Professional fees</td><td>Consultant visits, surgeon, assistant surgeon, anaesthetist, specialist opinions</td></tr>
<tr><td>Procedures and OT</td><td>Operating theatre charges, procedure fees, equipment usage</td></tr>
<tr><td>Pharmacy and consumables</td><td>Medicines, IV fluids, syringes, gloves, implants (with batch and sticker)</td></tr>
<tr><td>Investigations</td><td>Laboratory tests, X-ray, ultrasound, CT, MRI, ECG</td></tr>
<tr><td>Nursing and services</td><td>Nursing charges, physiotherapy, dressing, oxygen, monitoring</td></tr>
<tr><td>Administrative</td><td>Registration, medical records, ambulance</td></tr>
</tbody>
</table>
<p>Each line should show date, description, quantity, rate and amount. Large sections like pharmacy go into an annexure; the format for those lines matches a standard <a href="/blog/pharmacy-bill-format">pharmacy bill</a>, with batch and expiry for each item. Investigation lines follow the same structure as a <a href="/blog/lab-test-bill-format">lab test bill</a>.</p>
<h3>4. Summary and settlement</h3>
<ul>
<li>Gross total, discounts or package adjustments, tax if any, net bill amount.</li>
<li>Advances paid (each with receipt number and date).</li>
<li>Insurer or TPA approved amount and non-payable items.</li>
<li>Amount payable by the patient, or refund due.</li>
<li>Authorised signature, and a line telling the patient how to raise a query.</li>
</ul>

<h2>Sample hospital bill (final, insured patient)</h2>
<p><strong>Final Bill</strong> No. FB/2026/22871. Patient: M. Rao, 54, M. UHID: (shown). Admitted 9 Nov 2026, 10:30. Discharged 12 Nov 2026, 12:00. Semi-private room. Consultant: Dr A. Nair, General Surgery. Procedure: laparoscopic cholecystectomy. Payer: insurer via TPA, claim no. (shown).</p>
<table>
<thead><tr><th>Section</th><th>Detail</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>Room rent</td><td>Semi-private, 3 days x 3,500</td><td>10,500.00</td></tr>
<tr><td>Nursing</td><td>3 days x 1,200</td><td>3,600.00</td></tr>
<tr><td>Consultant visits</td><td>6 visits x 800</td><td>4,800.00</td></tr>
<tr><td>Surgeon fee</td><td>Laparoscopic cholecystectomy</td><td>35,000.00</td></tr>
<tr><td>Anaesthetist fee</td><td>General anaesthesia</td><td>8,000.00</td></tr>
<tr><td>OT charges</td><td>Theatre and equipment</td><td>15,000.00</td></tr>
<tr><td>Pharmacy and consumables</td><td>As per Annexure A</td><td>12,640.00</td></tr>
<tr><td>Laboratory</td><td>As per Annexure B</td><td>4,250.00</td></tr>
<tr><td>Radiology</td><td>Chest X-ray</td><td>650.00</td></tr>
<tr><td>Administrative</td><td>Registration and records</td><td>500.00</td></tr>
<tr><td colspan="2"><strong>Gross bill</strong></td><td><strong>94,940.00</strong></td></tr>
<tr><td colspan="2">Less: advance paid 9 Nov 2026 (receipt AR-55102)</td><td>-30,000.00</td></tr>
<tr><td colspan="2">Less: TPA approved amount</td><td>-50,000.00</td></tr>
<tr><td colspan="2"><strong>Payable by patient at discharge</strong></td><td><strong>14,940.00</strong></td></tr>
</tbody>
</table>
<p>The math: 10,500 + 3,600 + 4,800 + 35,000 + 8,000 + 15,000 + 12,640 + 4,250 + 650 + 500 = 94,940. After the 30,000 advance and the insurer's 50,000 approval, the patient pays 14,940. Because the room is Rs 3,500 per day, below the Rs 5,000 threshold, no GST appears on this bill. If the insurer later pays less than approved, or more, the hospital settles the difference with the patient against the advance.</p>
<p>Where several payers share a bill, such as an insurer, an employer and the patient, the principles in our <a href="/blog/split-billing">split billing guide</a> apply: one bill, with each payer's share clearly shown.</p>

<h2>GST on hospital bills in India</h2>
<p>Most healthcare services by clinical establishments are exempt from GST. The main exception on an ordinary inpatient bill is room rent: under <a href="https://gstcouncil.gov.in/sites/default/files/2024-05/04_2022-ctr-eng_1.pdf" target="_blank" rel="noopener noreferrer">Notification 04/2022-Central Tax (Rate)</a>, effective 18 July 2022, rooms (other than ICU, CCU, ICCU and NICU) charging more than Rs 5,000 per day per patient are taxed at 5% without input tax credit. The threshold is applied per patient per day. On a bill, show the room line with its daily rate and the GST separately, for example a private room at Rs 6,000 per day for 2 days = 12,000, GST 5% = 600. Commentators have debated whether the whole charge or only the excess is taxable; the common reading is that the whole room charge is taxed once it exceeds the limit, but confirm with your tax adviser. This is general information, not tax advice.</p>

<h2>Hospital bills in the US: estimates and itemised bills</h2>
<p>US hospital bills usually arrive as a summary statement first, with an itemised bill available on request. The itemised version lists each charge with a revenue code, a CPT or HCPCS code and the date of service. Uninsured and self-pay patients have a right to a good faith estimate before scheduled care, and if the bill is at least $400 above the estimate they can start a dispute process; CMS explains this in its <a href="https://www.cms.gov/files/document/nosurpriseactfactsheet-whats-good-faith-estimate508c.pdf" target="_blank" rel="noopener noreferrer">good faith estimate fact sheet</a>. For out-of-network reimbursement from smaller providers, patients often need a <a href="/blog/superbill-template">superbill</a> rather than the hospital statement.</p>

<h2>How to check a hospital bill before paying</h2>
<ol>
<li><strong>Ask for the itemised bill</strong> with all annexures. Our guide to the <a href="/blog/itemized-invoice">itemized invoice</a> shows what an itemised layout looks like.</li>
<li><strong>Match dates</strong>: room days should match admission and discharge times under the hospital's checkout rule.</li>
<li><strong>Look for duplicates</strong>: the same test or consumable twice on the same date.</li>
<li><strong>Check pharmacy returns</strong>: unused medicines returned at discharge should appear as credits.</li>
<li><strong>Compare with the estimate or package</strong>: items "outside the package" need a reason.</li>
<li><strong>Confirm all advances</strong> are deducted, with receipt numbers. Keep each <a href="/blog/advance-payment-receipt">advance payment receipt</a> until the claim is closed.</li>
<li><strong>Get the final settled bill</strong> marked paid, plus the discharge summary, for your insurer.</li>
</ol>

<h2>Common mistakes in hospital bill formats</h2>
<ul>
<li><strong>Summaries with no annexures</strong>, so nobody can verify a 12,000 pharmacy line.</li>
<li><strong>Advances missing from the final bill</strong>, or listed without receipt numbers.</li>
<li><strong>Room category changes not shown by date</strong>, which affects both charges and insurance limits.</li>
<li><strong>Doctor visits billed for days the doctor was not there.</strong></li>
<li><strong>GST charged on exempt services</strong>, or not charged on high-cost rooms.</li>
</ul>

<h2>Hospital bill template: field checklist</h2>
<p>Hospitals and nursing homes designing their own bill can work through this list:</p>
<ol>
<li><strong>Identity:</strong> hospital name, address, registration number, tax number, bill type and number.</li>
<li><strong>Patient:</strong> name, age, sex, hospital ID, contact, payer type and claim number.</li>
<li><strong>Stay:</strong> admission and discharge date and time, room category per date, bed number.</li>
<li><strong>Clinical:</strong> consultant, department, diagnosis or procedure, package name if any.</li>
<li><strong>Charges:</strong> sections for room, professional fees, procedures and OT, pharmacy, investigations, nursing and services, administrative, each with date, quantity, rate and amount.</li>
<li><strong>Annexures:</strong> pharmacy and consumables with batch numbers; investigations with dates.</li>
<li><strong>Settlement:</strong> gross total, discounts, tax on taxable lines, advances with receipt numbers, insurer approval, non-payable items, patient payable or refund.</li>
<li><strong>Close:</strong> authorised signature, billing desk contact, and how to request clarification.</li>
</ol>
<p>Small nursing homes do not need complex software to meet this standard. A consistent template, a daily charge sheet per patient kept at the nursing station, and a habit of entering charges the day they occur will produce a bill that patients and insurers can follow. The worst bills are reconstructed from memory on the day of discharge, which is exactly when duplicate and missing charges creep in.</p>
<p>Patients, for their part, should keep every receipt from admission onward, ask for an interim bill on long stays, and raise questions before signing the discharge settlement, when corrections are easiest.</p>

<p>Whatever the size of the facility, the goal is the same: anyone reading the bill should be able to trace each amount back to a date, a service and a rate, and see exactly how the final payable figure was reached after advances and insurance. A bill that meets that test protects the hospital in audits and claim disputes as much as it protects the patient.</p>
<p>Small clinics, nursing homes and visiting doctors who need a clean, numbered patient bill can build one in our <a href="/invoice-generator">invoice generator</a>: add sections as line items, record advances, and download a PDF to hand over at discharge. There is no sign-up and it costs nothing.</p>
`,
  },
  {
    slug: "lab-test-bill-format",
    title: "Lab Test Bill Format: Pathology Receipt Fields and Sample",
    description:
      "Lab test bill format for pathology and diagnostic centres: patient, sample ID and test code fields, a filled sample with package discount, and tax notes.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["hospital-bill-format", "doctor-consultation-receipt", "medical-invoice-template"],
    faqs: [
      {
        q: "What should a lab test bill include?",
        a: "A lab test bill should include the laboratory name, address and registration or accreditation number, a bill number and date, the patient's name, age, sex and phone, the referring doctor, a sample or barcode ID, the collection date and time, each test with its code and price, any home collection charge, discounts, the total, payment mode, and the expected report date or time.",
      },
      {
        q: "Is GST charged on pathology tests in India?",
        a: "Diagnostic and pathology services provided by a clinical establishment generally fall under the GST exemption for healthcare services, so most lab bills in India show no GST. Separately billed items that are not healthcare services may be treated differently. Labs should confirm their position with a tax adviser, especially for corporate wellness contracts or services supplied to other labs.",
      },
      {
        q: "Why does a lab bill have a sample ID or barcode?",
        a: "The sample ID links the bill, the collected tubes and the final report. It prevents mix-ups between patients with similar names, lets the lab track turnaround time from collection to report, and allows the patient to download reports online using the bill or sample number. Print the same ID on the bill, the tube labels and the report.",
      },
      {
        q: "Can I claim insurance for lab tests with the bill?",
        a: "Often, yes, if the policy covers outpatient diagnostics or the tests are linked to a hospitalisation claim. Insurers usually need the original bill with the patient name, test names and amounts, the doctor's prescription asking for the tests, and the reports. A bill without the referring doctor or with only a package name and no test list may be queried.",
      },
      {
        q: "How should a lab show package discounts on a bill?",
        a: "List every test in the package with its individual price, then show the package discount as a separate line, so the patient and any insurer can see exactly which tests were done. Alternatively, show the package name and price with the included tests listed underneath. Avoid a single line with only the package name, because the patient cannot tell what was tested.",
      },
    ],
    content: `
<p>Six tubes, one patient, and a report due by evening: a lab test bill format has to keep all three tied together. A good pathology bill records who the patient is, which doctor referred them, which tests were ordered, the sample ID on the tubes, and when the report will be ready, along with the price, discount and payment. That one page becomes the receipt, the claim document and the key to the report.</p>

<p>Here is what to include on a diagnostic lab bill, a filled sample with home collection and a package discount, notes on tax and insurance, and a checklist of mistakes that cause report mix-ups and claim rejections.</p>

<h2>What a lab test bill is for</h2>
<p>A lab test bill (or pathology receipt, diagnostic bill or investigation bill) is issued when a patient registers for tests at a laboratory, collection centre or hospital lab. It serves as:</p>
<ul>
<li>a <strong>payment receipt</strong> for the patient, like any <a href="/blog/payment-receipt-template">payment receipt</a>;</li>
<li>a <strong>work order</strong> for the lab, listing the tests to run on each sample;</li>
<li>a <strong>claim document</strong> for insurance or employer reimbursement;</li>
<li>a <strong>reference</strong> for collecting or downloading reports.</li>
</ul>
<p>It usually travels with a <a href="/blog/doctor-consultation-receipt">doctor consultation receipt</a> and the prescription when a patient makes a medical claim.</p>

<h2>Lab test bill format: fields to include</h2>
<h3>Laboratory details</h3>
<ul>
<li>Lab name, address, phone and email.</li>
<li>Registration number under local clinical establishment rules, and accreditation number if the lab is accredited.</li>
<li>Collection centre name if different from the processing lab.</li>
</ul>
<h3>Patient and order details</h3>
<ul>
<li>Patient name, age, sex and phone. Age and sex matter because reference ranges depend on them.</li>
<li>Referring doctor's name.</li>
<li>Bill number, bill date and time.</li>
<li><strong>Sample ID or barcode</strong>, printed on the bill and on every tube.</li>
<li>Collection type (walk-in or home collection), collection date and time.</li>
<li>Fasting status where relevant (for glucose and lipid tests).</li>
</ul>
<h3>Test lines</h3>
<ul>
<li>Test code and test name (Complete Blood Count, Lipid Profile, HbA1c).</li>
<li>Sample type (EDTA blood, serum, urine).</li>
<li>Price for each test.</li>
<li>Expected report time for each test, since some tests take days.</li>
</ul>
<h3>Footer</h3>
<ul>
<li>Subtotal, collection charge, discount, total, amount paid, balance.</li>
<li>Payment mode.</li>
<li>Report collection or download instructions.</li>
<li>Notes such as "Bring this bill to collect reports" or "Reports available online with bill number and phone".</li>
</ul>

<h2>Sample lab test bill</h2>
<p><strong>ClearPath Diagnostics</strong>, address and registration number (shown). <strong>Bill / Receipt</strong> No. CPD-26-48812. Date: 12 Nov 2026, 07:45. Patient: K. Joshi, 46 years, F. Ref. by: Dr P. Menon. Sample ID: 2611-048812. Home collection, 12 Nov 2026, 07:30, fasting 12 hours.</p>
<table>
<thead><tr><th>Code</th><th>Test</th><th>Sample</th><th>Report by</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>H001</td><td>Complete Blood Count (CBC)</td><td>EDTA blood</td><td>Same day 6 pm</td><td>350.00</td></tr>
<tr><td>B014</td><td>Lipid profile</td><td>Serum</td><td>Same day 6 pm</td><td>700.00</td></tr>
<tr><td>B022</td><td>HbA1c</td><td>EDTA blood</td><td>Same day 6 pm</td><td>550.00</td></tr>
<tr><td>E005</td><td>TSH</td><td>Serum</td><td>Next day</td><td>400.00</td></tr>
<tr><td>E031</td><td>Vitamin D (25-OH)</td><td>Serum</td><td>Next day</td><td>1,400.00</td></tr>
<tr><td colspan="4">Tests subtotal</td><td>3,400.00</td></tr>
<tr><td colspan="4">Health check package discount 10% on tests</td><td>-340.00</td></tr>
<tr><td colspan="4">Home collection charge</td><td>150.00</td></tr>
<tr><td colspan="4"><strong>Total</strong></td><td><strong>3,210.00</strong></td></tr>
<tr><td colspan="4">Paid (UPI, ref. shown)</td><td>3,210.00</td></tr>
<tr><td colspan="4">Balance</td><td>0.00</td></tr>
</tbody>
</table>
<p>The math: 350 + 700 + 550 + 400 + 1,400 = 3,400 for the tests. A 10% package discount on the tests is 340, leaving 3,060. Adding the 150 home collection charge gives 3,210. The discount applies only to tests, not to the collection fee, and the bill says so. Each test is listed with its own price, so an insurer can see exactly what was done even though a package price applied.</p>

<h2>Tax on lab bills</h2>
<p><strong>India.</strong> Diagnostic services provided by clinical establishments generally fall under the GST exemption for healthcare services, so a typical pathology bill shows no GST and the lab does not need a "Tax Invoice" heading for these services. The exemption entry and its exceptions are set out in the healthcare notification, including the amendment in <a href="https://gstcouncil.gov.in/sites/default/files/2024-05/04_2022-ctr-eng_1.pdf" target="_blank" rel="noopener noreferrer">Notification 04/2022-Central Tax (Rate)</a>. Labs that also sell goods, rent equipment or supply services to other businesses should check those lines separately.</p>
<p><strong>US.</strong> Clinical lab services are not subject to sales tax in most states. For uninsured or self-pay patients, labs scheduled in advance fall within the No Surprises Act's good faith estimate rules; the <a href="https://www.cms.gov/newsroom/fact-sheets/no-surprises-understand-your-rights-against-surprise-medical-bills" target="_blank" rel="noopener noreferrer">CMS fact sheet on surprise medical bills</a> explains the rights. US lab bills to insurers use CPT codes rather than in-house test codes.</p>
<p><strong>UK and EU.</strong> Medical diagnostic services provided by registered health professionals are generally VAT-exempt, though wellness testing sold direct to consumers can be treated differently.</p>
<p>This is general information, not tax advice.</p>

<h2>How to create a lab test bill step by step</h2>
<ol>
<li><strong>Register the patient</strong> and confirm name spelling, age, sex and phone against an ID; small errors here follow the patient to the report.</li>
<li><strong>Enter the referring doctor</strong> and the tests exactly as written on the prescription.</li>
<li><strong>Generate the sample ID</strong> and print labels before collection.</li>
<li><strong>Record collection time</strong> and fasting status.</li>
<li><strong>Apply discounts</strong> on a separate line, specifying what they apply to.</li>
<li><strong>Take payment</strong> and print or send the bill with report timings.</li>
<li><strong>Keep the bill linked</strong> to the report record so duplicate copies can be issued later. Patients often ask for a <a href="/blog/duplicate-invoice-copy">duplicate bill copy</a> months later for insurance.</li>
</ol>

<h2>Variations</h2>
<h3>Hospital lab bills</h3>
<p>Inpatient tests are usually charged to the patient's running account and appear as an annexure on the final <a href="/blog/hospital-bill-format">hospital bill</a>, with each test dated.</p>
<h3>Corporate and B2B bills</h3>
<p>Labs that run health checks for employers or process samples for other clinics send a monthly invoice listing patients (or patient IDs, to protect privacy), tests and agreed rates. Treat these like any business invoice, with payment terms and a reference to the contract. Our <a href="/blog/medical-invoice-template">medical invoice template</a> guide covers the B2B side of healthcare billing.</p>
<h3>Collection centre bills</h3>
<p>Franchise collection centres should show both the centre's name and the processing lab's name and registration, so the patient knows who is responsible for the report.</p>

<h2>Common mistakes on lab bills</h2>
<ul>
<li><strong>Wrong age or sex</strong>, which gives wrong reference ranges on the report.</li>
<li><strong>Package name only</strong>, no test list, which insurers often query.</li>
<li><strong>No sample ID</strong>, risking report mix-ups.</li>
<li><strong>No report time</strong>, leading to repeated calls and visits.</li>
<li><strong>Missing referring doctor</strong>, which weakens reimbursement claims.</li>
<li><strong>Collection charge hidden inside test prices</strong>, which makes discounts confusing.</li>
</ul>

<h2>Lab bill template: thermal slip vs A4 bill</h2>
<p>Most collection centres print a short slip at registration and email or text a fuller bill later. Both should carry the same bill number and sample ID.</p>
<table>
<thead><tr><th>Field</th><th>Thermal slip at the counter</th><th>A4 or PDF bill</th></tr></thead>
<tbody>
<tr><td>Lab details</td><td>Name, phone</td><td>Name, address, registration and accreditation numbers</td></tr>
<tr><td>Patient</td><td>Name, age, sex</td><td>Name, age, sex, phone, address if needed for insurance</td></tr>
<tr><td>Doctor</td><td>Name</td><td>Name and clinic</td></tr>
<tr><td>Tests</td><td>Short names and prices</td><td>Codes, full names, sample type, report time, prices</td></tr>
<tr><td>Sample</td><td>Sample ID barcode</td><td>Sample ID, collection date and time, fasting status</td></tr>
<tr><td>Payment</td><td>Total and mode</td><td>Subtotal, discount, collection charge, total, mode, reference</td></tr>
<tr><td>Reports</td><td>Report time</td><td>Report time, download link or collection instructions</td></tr>
</tbody>
</table>
<h3>Handling refunds and cancelled tests</h3>
<p>Tests are sometimes cancelled after billing: the sample haemolysed, the patient was not fasting, or the doctor changed the order. Do not delete the line or rewrite the bill. Issue a refund or credit against the original bill number, state which test was cancelled and why, and either refund the amount or apply it to a repeat test. This keeps your daily collection report, the patient's records and any insurance claim consistent.</p>
<h3>Privacy</h3>
<p>Lab bills reveal health information through test names alone. Send PDFs only to the phone number or email the patient gave, avoid sending bills to group chats, and on corporate invoices list employee IDs rather than names and tests where the contract allows.</p>

<p>Review a sample of bills each month against the reports issued. Every billed test should have a report, every report should have a bill, and discounts should match your approved package list. That simple check catches unbilled tests, staff giving unofficial discounts and reports released before payment, three of the most common sources of lost revenue for small labs. It also confirms that sample IDs on bills, tubes and reports are matching as they should.</p>
<p>Small labs and collection centres that need a tidy numbered bill without buying lab software can use our <a href="/invoice-generator">free invoice generator</a>: add tests as line items, include the sample ID in the notes, and download the bill as a PDF in a minute, with no sign-up.</p>
`,
  },
  {
    slug: "cash-sale-vs-credit-sale-invoice",
    title: "Cash Sale vs Credit Sale Invoice: Differences and Examples",
    description:
      "Cash sale vs credit sale invoice: how the format, payment terms, journal entries and tax timing differ, with worked examples and a side-by-side comparison.",
    category: "comparisons",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["customer-ledger-format", "cash-memo-format", "invoice-payment-terms"],
    faqs: [
      {
        q: "What is the difference between a cash sale and a credit sale?",
        a: "In a cash sale the customer pays at the time of sale, by cash, card, bank transfer or mobile wallet, so no money is owed afterwards. In a credit sale the seller delivers the goods or services now and the customer pays later under agreed terms, such as net 30. A credit sale creates an account receivable that the seller must track and collect.",
      },
      {
        q: "Is a card payment a cash sale or a credit sale?",
        a: "In accounting, a sale paid immediately by card, UPI, bank transfer or wallet is treated as a cash sale, because the business does not extend credit to the customer. The card network or bank settles the money, minus fees, usually within days. A credit sale is one where the seller itself lets the customer pay later, regardless of how they eventually pay.",
      },
      {
        q: "What is a cash memo?",
        a: "A cash memo is a simple document issued for a cash sale. It lists the items, quantities, rates and total and confirms the amount was paid at the time of sale. Because payment is complete, it doubles as a receipt. For a credit sale, the seller issues a bill or invoice instead, which shows the amount due and the date by which it must be paid.",
      },
      {
        q: "When is tax due on a credit sale?",
        a: "Under most VAT and GST systems, tax becomes due based on the invoice or supply date, not when the customer pays. That means a seller can owe tax on a credit sale before collecting the money. Some schemes, such as the UK VAT cash accounting scheme for smaller businesses, let eligible sellers account for VAT when payment is received instead.",
      },
      {
        q: "How do you record a credit sale in the books?",
        a: "Debit accounts receivable (or the customer's account) and credit sales for the invoice amount, with tax credited to a tax payable account if applicable. When the customer pays, debit cash or bank and credit accounts receivable. The sale is recognised when the invoice is raised under accrual accounting; under cash accounting it is recorded when payment arrives.",
      },
      {
        q: "Should small shops offer credit sales?",
        a: "Credit can win loyal regular customers and larger orders, but it ties up cash and carries the risk of non-payment. If you offer it, set a limit per customer, write the terms on every bill, record every credit sale in a customer ledger, send monthly statements, and stop further credit when a balance goes overdue. Start with trusted customers and small limits.",
      },
    ],
    content: `
<p>The difference between a cash sale and a credit sale invoice comes down to one question: has the customer paid yet? A cash sale invoice records a sale paid on the spot, so it is closed the moment it is printed. A credit sale invoice records a sale the customer will pay for later, so it carries a due date, payment terms and an open balance that has to be tracked until it is collected.</p>

<p>That small difference changes the document's layout, your bookkeeping, when tax is due and how much risk you carry. This comparison covers each one, with sample invoices and the journal entries behind them.</p>

<h2>Cash sale vs credit sale invoice at a glance</h2>
<table>
<thead><tr><th>Feature</th><th>Cash sale invoice</th><th>Credit sale invoice</th></tr></thead>
<tbody>
<tr><td>When payment happens</td><td>At the time of sale</td><td>Later, by an agreed due date</td></tr>
<tr><td>Common names</td><td>Cash memo, cash bill, sales receipt</td><td>Invoice, credit bill, tax invoice on credit</td></tr>
<tr><td>Customer details</td><td>Often optional for walk-in sales</td><td>Essential: name, address, contact, tax number for businesses</td></tr>
<tr><td>Due date and terms</td><td>Not needed; shows "Paid"</td><td>Required, for example Net 30 or due 15 Dec 2026</td></tr>
<tr><td>Payment details</td><td>Amount received, change, payment mode</td><td>Bank details, payment methods, late fee terms</td></tr>
<tr><td>Bookkeeping</td><td>Debit cash/bank, credit sales</td><td>Debit receivables, credit sales; later debit bank, credit receivables</td></tr>
<tr><td>Follow-up</td><td>None</td><td>Ledger entry, statements, reminders</td></tr>
<tr><td>Risk</td><td>None from the customer</td><td>Late payment and bad debt</td></tr>
</tbody>
</table>
<p>"Cash" here means immediate payment by any method. A sale paid by card, UPI, bank transfer or mobile wallet at the counter is still a cash sale in accounting terms, because you did not extend credit.</p>

<h2>What a cash sale invoice looks like</h2>
<p>A cash sale document is usually short. Our guides to the <a href="/blog/cash-memo-format">cash memo format</a> and <a href="/blog/sales-receipt-template">sales receipt template</a> cover the layouts in detail. A typical example:</p>
<table>
<thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Printer paper A4, 500 sheets</td><td>4</td><td>$7.50</td><td>$30.00</td></tr>
<tr><td>Black toner cartridge</td><td>2</td><td>$65.00</td><td>$130.00</td></tr>
<tr><td>Stapler, heavy duty</td><td>1</td><td>$20.00</td><td>$20.00</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$180.00</strong></td></tr>
<tr><td colspan="3">Paid by card, ending 4417</td><td>$180.00</td></tr>
<tr><td colspan="3">Balance</td><td>$0.00</td></tr>
</tbody>
</table>
<p>Key features: no due date, the payment method and amount are printed, and the balance is zero. Tax is shown if the seller is registered; it is omitted here to keep the example simple.</p>

<h2>What a credit sale invoice looks like</h2>
<p>A credit sale invoice needs everything a cash sale shows plus the information required to get paid later:</p>
<ul>
<li>Customer's full name or business name, billing address and, for B2B, tax number.</li>
<li>Invoice date and <strong>due date</strong>.</li>
<li>Payment terms, such as Net 30, and any early payment discount or late fee. Our explainer on <a href="/blog/invoice-payment-terms">invoice payment terms</a> covers the common choices.</li>
<li>How to pay: bank account, payment link, accepted methods.</li>
<li>Customer's PO number or account number, so they can match it on their side.</li>
</ul>
<p>Example: Brightway Stationers invoices Oakridge Dental for an office supply order of $2,400, invoice date 12 Nov 2026, terms Net 30, due 12 Dec 2026. The invoice shows "Amount due: $2,400.00" rather than "Paid".</p>

<h2>Journal entries: the accounting difference</h2>
<p>Using the examples above and ignoring tax:</p>
<h3>Cash sale ($180)</h3>
<ul>
<li>Debit Bank (or Cash) $180</li>
<li>Credit Sales $180</li>
</ul>
<p>One entry and the transaction is finished.</p>
<h3>Credit sale ($2,400)</h3>
<p>On 12 Nov 2026, when the invoice is issued:</p>
<ul>
<li>Debit Accounts Receivable, Oakridge Dental $2,400</li>
<li>Credit Sales $2,400</li>
</ul>
<p>On 10 Dec 2026, when Oakridge pays:</p>
<ul>
<li>Debit Bank $2,400</li>
<li>Credit Accounts Receivable, Oakridge Dental $2,400</li>
</ul>
<p>Two entries, with an open balance between them. If you are new to the debit and credit logic, our debits and credits cheat sheet explains it. Small shops that do not use double entry still need to record credit sales in a <a href="/blog/customer-ledger-format">customer ledger</a> and cash takings in a <a href="/blog/cash-book-format">cash book</a>, and many also keep a daily <a href="/blog/sales-register-format">sales register</a> that splits cash and credit sales into separate columns.</p>

<h2>Tax timing: you may owe tax before you are paid</h2>
<p>Under most VAT and GST systems, tax on a credit sale is due according to the invoice or supply date, not the payment date. In the example above, a VAT-registered seller who issued the invoice in November would normally include that VAT in the return covering November, even though the customer pays in December. Over a large credit book, that can mean paying tax out of your own cash flow.</p>
<p>Some countries offer relief. In the UK, eligible smaller businesses can join the <a href="/blog/vat-cash-accounting-scheme">VAT cash accounting scheme</a> and account for VAT when they are paid. Whatever the scheme, both cash and credit sale records must be kept; HMRC's <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT Notice 700/21</a> sets out the record-keeping rules for VAT-registered businesses. This is general information, not tax advice.</p>

<h2>Pros and cons for a small business</h2>
<h3>Cash sales</h3>
<ul>
<li><strong>Pros:</strong> immediate cash, no collection work, no bad debts, simpler books.</li>
<li><strong>Cons:</strong> some customers, especially businesses, expect terms and will buy elsewhere without them; card fees reduce the amount received.</li>
</ul>
<h3>Credit sales</h3>
<ul>
<li><strong>Pros:</strong> larger and repeat orders, stronger relationships with trade customers, competitive with suppliers who offer terms.</li>
<li><strong>Cons:</strong> cash is tied up, follow-up takes time, some invoices will be paid late or never, and tax may be due before you are paid.</li>
</ul>
<p>Watching an accounts receivable aging report each week shows when credit sales are turning into a problem.</p>

<h2>How to switch a customer between cash and credit</h2>
<ol>
<li><strong>Start on cash.</strong> New customers pay immediately until they have a track record.</li>
<li><strong>Agree terms in writing</strong> before the first credit sale: limit, terms, late fee.</li>
<li><strong>Use a distinct invoice layout</strong> or heading for credit sales so staff know a balance is open.</li>
<li><strong>Record every credit sale</strong> in the customer's account the same day.</li>
<li><strong>Send statements monthly</strong> and stop credit if the balance passes the limit or goes overdue.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>Marking a credit invoice "Paid"</strong> by reusing a cash template.</li>
<li><strong>No due date</strong>, which turns "pay later" into "pay whenever".</li>
<li><strong>Credit sales recorded only in a notebook</strong>, never in the books, so receivables are understated.</li>
<li><strong>Treating card sales as credit sales</strong> and chasing customers who already paid.</li>
<li><strong>Forgetting the tax</strong> on unpaid credit invoices at return time.</li>
</ul>

<h2>Examples by business type</h2>
<table>
<thead><tr><th>Business</th><th>Typical cash sales</th><th>Typical credit sales</th></tr></thead>
<tbody>
<tr><td>Grocery or kirana store</td><td>Walk-in customers paying by cash or UPI</td><td>Regular households on a monthly account</td></tr>
<tr><td>Hardware store</td><td>DIY customers at the till</td><td>Contractors on trade accounts, Net 30</td></tr>
<tr><td>Wholesaler</td><td>Small retailers paying on collection</td><td>Established retailers on 15 to 30 day terms</td></tr>
<tr><td>Freelancer or agency</td><td>Rare; small fixed-price jobs paid up front</td><td>Almost all client work, invoiced after delivery</td></tr>
<tr><td>Restaurant</td><td>Diners paying the bill</td><td>Corporate catering accounts billed monthly</td></tr>
</tbody>
</table>
<h3>Partly paid sales</h3>
<p>Some sales are neither purely cash nor purely credit: the customer pays part now and the rest later. Treat this as a credit sale with a part payment. Issue one invoice for the full amount, show "Paid on 12 Nov 2026: 500.00" and "Balance due by 26 Nov 2026: 1,250.00", and record the balance in the customer's account. Do not issue a cash memo for the part paid and a separate invoice for the rest, because two documents for one sale invite double counting.</p>
<h3>When a credit sale is paid</h3>
<p>When a credit invoice is paid in full, it does not become a cash sale. It stays a credit sale that has been settled. Mark the invoice paid, record the payment date and method, and issue a receipt if the customer wants one. Your sales figures stay the same; only the receivable falls to zero. Keeping this distinction clean is what makes your receivables report and your cash book agree at month end.</p>

<p>In short: use a cash sale invoice or receipt when payment is complete at the counter, and a credit sale invoice whenever money is still owed. Keep the two clearly distinguished on the document, in your books and in your follow-up, and decide in advance which customers qualify for credit and on what terms. A small business that gets this right collects faster, pays tax on time and spends far less effort chasing old balances.</p>
<p>Whether you need a paid receipt for a counter sale or a credit invoice with a due date and bank details, our <a href="/invoice-generator">invoice generator</a> handles both. Set the terms, mark it paid or unpaid, and download the PDF, with no sign-up needed.</p>
`,
  },
  {
    slug: "digital-khata-vs-invoice-app",
    title: "Digital Khata vs Invoice App for Shops: Which Do You Need?",
    description:
      "Digital khata vs invoice app for shops: what each does, a side-by-side comparison, when a khata is enough, when you need proper invoices, and how to use both.",
    category: "comparisons",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["best-invoice-apps", "customer-ledger-format", "how-to-send-invoice-on-whatsapp"],
    faqs: [
      {
        q: "What is a digital khata?",
        a: "A digital khata is a mobile app version of the paper ledger book that shopkeepers in South Asia use to record udhaar, or credit given to customers. It records what each customer owes and pays, shows the running balance, and usually sends payment reminders by SMS or WhatsApp. It is a record of balances, not a sales invoice, and typically does not list items, quantities or tax.",
      },
      {
        q: "Is a khata entry a valid invoice?",
        a: "Generally no. A khata entry records that a customer owes an amount, but an invoice or bill must show items, quantities, prices and, for tax-registered sellers, the tax details and registration number required by law. If your customers need bills for their records or input tax claims, or if you are tax registered, you need proper invoices in addition to any khata entries.",
      },
      {
        q: "Can a digital khata app replace accounting software?",
        a: "For a very small shop that only needs to track customer credit, a khata app can be the main record. It does not usually handle purchases, stock, expenses, bank reconciliation, profit and loss or tax returns, so a growing business will need a bookkeeping or accounting tool alongside it. Many shops export khata data to a spreadsheet for the accountant at year end.",
      },
      {
        q: "Do shops in Pakistan need an invoice app?",
        a: "Small shops that are not sales tax registered can use a simple cash memo and a khata. Retailers classed as Tier-1 under FBR rules must issue invoices from a POS system integrated with FBR, printing the FBR invoice number and QR code, and a khata or ordinary invoice app does not meet that requirement. Check your status with FBR or a tax adviser.",
      },
      {
        q: "Can I use a khata app and an invoice app together?",
        a: "Yes, and many shops do. Issue an invoice for every sale, whether paid or on credit, then record credit invoices in the khata or customer ledger with the invoice number as the reference. When the customer pays, record the payment against that balance. This gives the customer a proper bill and gives you a simple view of who owes what.",
      },
    ],
    content: `
<p>Here is the short version: a digital khata tracks who owes you money, while an invoice app creates the bill that proves what was sold. A khata is a balance book on your phone; an invoice app produces numbered documents with items, prices and tax. Many shops start with a khata, and most eventually need both.</p>

<p>This comparison explains what each tool does, where each one falls short, which suits different types of shops, and how to run them together without double work. It is written for kirana stores, wholesalers, pharmacies, hardware shops and other counter businesses that sell partly on udhaar.</p>

<h2>What is a digital khata?</h2>
<p>For generations, shopkeepers across Pakistan, India and Bangladesh have kept a khata (also called a bahi khata or udhaar register): a notebook with a page per regular customer, listing amounts taken on credit and amounts paid. Digital khata apps move that notebook onto a phone. Typical features:</p>
<ul>
<li>A list of customers with their current balances.</li>
<li>Quick entries: "You gave Rs 1,200" or "You got Rs 500".</li>
<li>Automatic running totals and a statement per customer.</li>
<li>Payment reminders sent by SMS or WhatsApp.</li>
<li>Backup to the cloud, so the record survives a lost phone.</li>
</ul>
<p>In accounting terms, a khata is a simplified <a href="/blog/customer-ledger-format">customer ledger</a>: it tracks receivables per customer but not what was sold.</p>

<h2>What is an invoice app?</h2>
<p>An invoice app (or invoice generator) creates sales documents: tax invoices, bills, cash memos, quotations and receipts. Typical features:</p>
<ul>
<li>Business header with logo, address and tax number.</li>
<li>Automatic invoice numbering and dates.</li>
<li>Item lines with quantity, unit, rate, discount and tax.</li>
<li>Totals, payment terms and due dates.</li>
<li>PDF export and sharing by email or WhatsApp.</li>
</ul>
<p>Some invoice apps also track which invoices are unpaid, which overlaps with a khata. Our roundup of the <a href="/blog/best-invoice-apps">best invoice apps</a> compares the options in more detail.</p>

<h2>Digital khata vs invoice app: side by side</h2>
<table>
<thead><tr><th>Feature</th><th>Digital khata</th><th>Invoice app</th></tr></thead>
<tbody>
<tr><td>Main purpose</td><td>Track credit balances per customer</td><td>Create numbered sales documents</td></tr>
<tr><td>Item details</td><td>Usually none, or a note</td><td>Every item, quantity, rate</td></tr>
<tr><td>Tax (GST, sales tax, VAT)</td><td>Not calculated</td><td>Calculated and shown</td></tr>
<tr><td>Legal bill for the customer</td><td>No</td><td>Yes, if fields are complete</td></tr>
<tr><td>Speed per entry</td><td>Very fast, a few taps</td><td>Slower, especially with many items</td></tr>
<tr><td>Payment reminders</td><td>Built in, the core feature</td><td>Sometimes, for unpaid invoices</td></tr>
<tr><td>Customer statement</td><td>Yes, running balance</td><td>Sometimes</td></tr>
<tr><td>Cash sales</td><td>Not usually recorded</td><td>Recorded like any sale</td></tr>
<tr><td>Best for</td><td>Small shops with many small udhaar customers</td><td>Shops with business customers, tax registration or larger orders</td></tr>
</tbody>
</table>

<h2>When a digital khata is enough</h2>
<ul>
<li>You run a small neighbourhood shop that is not tax registered.</li>
<li>Most credit customers are households buying small amounts several times a week.</li>
<li>Nobody asks you for itemised bills, and you do not need them for tax.</li>
<li>Your main problem is forgetting who owes what, not producing documents.</li>
</ul>
<p>In this case a khata, plus a simple paper cash memo book for customers who ask for a bill, covers most needs.</p>

<h2>When you need an invoice app</h2>
<ul>
<li><strong>You are tax registered.</strong> GST-registered shops in India, sales tax registered businesses in Pakistan and VAT-registered businesses elsewhere must issue invoices with specific fields.</li>
<li><strong>Your customers are businesses.</strong> Restaurants buying from a wholesaler, contractors buying from a hardware store or clinics buying from a medical distributor need itemised invoices for their own books and tax claims.</li>
<li><strong>Orders are large or varied.</strong> "Rs 18,450 udhaar" in a khata tells nobody what was delivered when a dispute arises.</li>
<li><strong>You deliver goods.</strong> A delivered order needs a bill that lists what went out.</li>
<li><strong>You want to look professional.</strong> A clean PDF bill on WhatsApp builds trust with new customers. Our guide to <a href="/blog/how-to-send-invoice-on-whatsapp">sending an invoice on WhatsApp</a> shows how.</li>
</ul>
<p>In Pakistan, retailers classed as Tier-1 under FBR rules need an FBR-integrated point-of-sale system that prints an FBR invoice number and QR code; customers can verify those bills on <a href="https://www.fbr.gov.pk/pos-invoice-verification/163085/163142" target="_blank" rel="noopener noreferrer">FBR's POS invoice verification page</a>. Neither a khata nor an ordinary invoice app meets that requirement, so larger retailers should look at a proper <a href="/blog/best-pos-system-small-business">POS system</a>. This is general information, not tax advice.</p>

<h2>How to use a khata and invoices together</h2>
<p>The two tools answer different questions, so the cleanest setup links them rather than choosing one:</p>
<ol>
<li><strong>Issue a bill for every sale.</strong> Mark it paid or unpaid. For the difference in layout and bookkeeping, see our comparison of <a href="/blog/cash-sale-vs-credit-sale-invoice">cash sale vs credit sale invoices</a>.</li>
<li><strong>Record unpaid bills in the khata</strong> using the invoice number as the note, for example "Inv 0842, Rs 3,650".</li>
<li><strong>Record payments in the khata</strong> as they come in, again with a reference (cash, bank transfer ID).</li>
<li><strong>Send a monthly statement</strong> to each credit customer listing the open bills. Our <a href="/blog/statement-of-account">statement of account</a> guide shows the format.</li>
<li><strong>Reconcile monthly.</strong> The total of unpaid invoices should equal the total of khata balances. If it does not, find the missing entry now, not at year end.</li>
</ol>

<h2>Worked example</h2>
<p>A wholesale grocery supplier sells to three restaurants on 15-day credit. On 3 November it delivers to Restaurant A and issues invoice 0842 for Rs 3,650 (rice, oil, spices, listed item by item). The khata shows Restaurant A: gave Rs 3,650, note "Inv 0842". On 8 November it issues invoice 0861 for Rs 2,200; the khata balance becomes Rs 5,850. On 18 November Restaurant A pays Rs 3,650 by bank transfer, clearly for invoice 0842. The khata records "got Rs 3,650, Inv 0842" and the balance drops to Rs 2,200, exactly the value of invoice 0861, which is still open. Anyone can now see what is owed and for which goods.</p>

<h2>Choosing: a quick decision guide</h2>
<ul>
<li><strong>Small, unregistered shop, household customers:</strong> khata app, plus a cash memo book on request.</li>
<li><strong>Registered shop or any B2B sales:</strong> invoice app for every sale, with a khata or ledger for credit balances.</li>
<li><strong>Busy counter, many items per sale:</strong> POS with barcode scanning; it creates the bills, and credit customers still need a ledger.</li>
<li><strong>Growing business with purchases, stock and staff:</strong> consider accounting software. Our comparison of an <a href="/blog/invoice-generator-vs-accounting-software">invoice generator vs accounting software</a> explains when to move up.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li><strong>Using the khata as the only record</strong> for large B2B sales, then having no itemised proof in a dispute.</li>
<li><strong>Entering khata amounts without references</strong>, so payments cannot be matched to bills.</li>
<li><strong>Keeping two separate customer lists</strong> with different spellings in each tool.</li>
<li><strong>Never reconciling</strong> the khata with unpaid invoices.</li>
<li><strong>Forgetting cash sales</strong>, which a khata does not record, when calculating income for tax.</li>
</ul>

<h2>What to look for in each tool</h2>
<h3>In a digital khata</h3>
<ul>
<li><strong>Backup and export.</strong> Your credit book is valuable; make sure it backs up automatically and exports to a spreadsheet or PDF.</li>
<li><strong>References on entries.</strong> A note field so you can record invoice numbers and payment references.</li>
<li><strong>Reminder control.</strong> The ability to choose when reminders go out and what they say, so you do not irritate good customers.</li>
<li><strong>Multiple staff access</strong> with separate logins, if more than one person gives credit at the counter.</li>
<li><strong>Clear data terms.</strong> Check what the app does with your customers' phone numbers and transaction data.</li>
</ul>
<h3>In an invoice app</h3>
<ul>
<li><strong>Correct tax fields</strong> for your country: GSTIN and HSN in India, NTN and STRN in Pakistan, VAT number elsewhere.</li>
<li><strong>Automatic numbering</strong> with a prefix and year, and no gaps.</li>
<li><strong>Saved items and customers</strong>, so repeat bills take seconds.</li>
<li><strong>Paid and unpaid status</strong>, plus partial payments.</li>
<li><strong>PDF output</strong> that looks the same on every phone, and easy sharing.</li>
<li><strong>Low lock-in.</strong> You should be able to download your invoices if you change tools.</li>
</ul>
<p>Cost matters too. Many khata apps and basic invoice generators are free for core features; paid tiers add multi-user access, inventory and branded templates. For a small shop, start with free tools, run them together for a month, and only pay for features that save real time.</p>

<p>Whichever route you take, the principle is the same: every sale gets a document, every credit balance gets a record, and the two are linked by an invoice number. A shop that follows that rule can answer any customer's question about what they bought and what they owe, in seconds, without searching through notebooks.</p>
<p>If you already keep a khata and just need proper bills alongside it, our <a href="/invoice-generator">invoice generator</a> creates numbered, itemised invoices you can download as PDF and send on WhatsApp. It is free, works in the browser and needs no sign-up.</p>
`,
  },
];
