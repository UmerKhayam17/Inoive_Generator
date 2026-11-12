import type { PostDraft } from "../blog";

export const SHOP_BILLS_2026_D_POSTS: PostDraft[] = [
  {
    slug: "cosmetics-shop-bill-format",
    title: "Cosmetics Shop Bill Format (With Sample)",
    description:
      "Cosmetics shop bill format with a GST sample: shade, batch and expiry details, free gift lines, hygiene return rules, and 5% and 18% rates on beauty products.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "retail-invoice-format",
      "pharmacy-bill-format",
      "salon-invoice-template",
    ],
    faqs: [
      {
        q: "What should a cosmetics shop bill include?",
        a: "Include the shop name, address, phone and tax number if registered, a bill number and date, and each product with brand, product name, shade or size, quantity, price and amount. Many shops also print the batch number and expiry date for each item. Then show discounts, free items, tax, the total, the payment method and the return policy, especially the rule for opened products.",
      },
      {
        q: "Why put the batch number and expiry date on a cosmetics bill?",
        a: "If a customer has a skin reaction or a product is recalled, the batch number links the bill to the exact production lot. The expiry date shows the product was in date when sold, which protects the shop against complaints about old stock. It also helps the customer if the brand asks for proof before replacing a faulty product.",
      },
      {
        q: "How do I show a free gift on a cosmetics bill?",
        a: "List the free item as its own line with a quantity and a price of zero, or show its normal price followed by an equal discount. Either way, the customer sees what they received and your stock records stay accurate. If you are registered for tax, check your local rules on free samples and promotional gifts, because some tax systems treat them differently from discounted sales.",
      },
      {
        q: "Can a cosmetics shop refuse returns of opened products?",
        a: "Many shops refuse change-of-mind returns on opened or used cosmetics for hygiene reasons, and that is common practice if the policy is clear before purchase. A shop usually cannot refuse a remedy for a product that is faulty, damaged or past its expiry date when sold, because consumer law in many countries protects buyers in those cases. Print the policy on the bill.",
      },
      {
        q: "What is the GST rate on cosmetics in India?",
        a: "It depends on the product's HSN code. The government's summary of the September 2025 changes lists soaps, shampoos, toothbrushes and toothpaste at 5%. Make-up and many other beauty preparations are commonly billed at 18%, but you should confirm the current rate for each HSN code you sell. This is general information, not tax advice.",
      },
    ],
    content: `
<p>A cosmetics bill looks simple until a customer comes back with a rash, a recalled foundation or a lipstick in the wrong shade. That is when you need the bill to show exactly which product, which shade and which batch left your counter. A good <strong>cosmetics shop bill format</strong> records those details without slowing down billing, and it handles the free gifts, combos and loyalty discounts that beauty retail relies on.</p>

<p>This guide covers the fields, a filled-in GST sample with two tax rates, how to show free items and offers, return wording for opened products, and common mistakes. It works for beauty stores, makeup counters, perfume shops and salons that sell retail products alongside services.</p>

<h2>What a cosmetics bill needs that other shop bills do not</h2>

<ul>
<li><strong>Shade and size.</strong> "Foundation" is not enough; "Matte foundation, shade 220, 30 ml" is.</li>
<li><strong>Batch and expiry.</strong> Useful for recalls, reactions and proving the product was in date.</li>
<li><strong>Promotions.</strong> Buy-one-get-one, gift-with-purchase and combo packs need clear lines.</li>
<li><strong>Mixed tax rates.</strong> In India, toiletries and makeup can fall in different GST slabs on the same bill.</li>
<li><strong>Hygiene returns.</strong> Opened-product rules should be printed, not just spoken.</li>
</ul>

<p>The general layout follows any <a href="/blog/retail-invoice-format">retail invoice format</a>; the details below are what make it work for beauty products.</p>

<h2>Cosmetics shop bill format: field list</h2>

<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Shop name, logo, address, phone, email, tax number (GSTIN, VAT number or STRN) if registered</td></tr>
<tr><td>Bill info</td><td>Bill number, date and time, cashier, counter</td></tr>
<tr><td>Customer</td><td>Name and phone (optional for walk-ins; useful for loyalty and recalls)</td></tr>
<tr><td>Item lines</td><td>Brand, product, shade or variant, size, batch number, expiry, HSN (India), quantity, rate, discount, amount</td></tr>
<tr><td>Offers</td><td>Free items at zero value, combo discounts, loyalty points redeemed</td></tr>
<tr><td>Totals</td><td>Taxable value, tax by rate, round-off, grand total</td></tr>
<tr><td>Payment</td><td>Cash, card, wallet, gift voucher, points</td></tr>
<tr><td>Footer</td><td>Return and exchange rules, patch-test advice, loyalty balance</td></tr>
</tbody>
</table>

<h2>Sample cosmetics shop bill (India, GST, two rates)</h2>

<p>This example shows an intra-state sale with makeup at 18% and toiletries at 5%, so the tax splits into CGST and SGST at each rate. Rates shown are for illustration; confirm the rate for each HSN code you stock.</p>

<p><strong>Tax Invoice No. GB/26-27/1562</strong> | Date: 12 November 2026, 6:42 pm<br>
Seller: Glow Beauty Store, Bengaluru (GSTIN on bill)<br>
Customer: Priya N., loyalty no. 40218</p>

<table>
<thead><tr><th>Item</th><th>Batch / Exp.</th><th>Qty</th><th>Taxable value (₹)</th><th>GST</th><th>Tax (₹)</th></tr></thead>
<tbody>
<tr><td>Matte foundation, shade 220, 30 ml</td><td>B2409 / 08-2028</td><td>1</td><td>1,200.00</td><td>18%</td><td>216.00</td></tr>
<tr><td>Liquid lipstick, shade Rosewood</td><td>L1187 / 03-2028</td><td>2</td><td>900.00</td><td>18%</td><td>162.00</td></tr>
<tr><td>Shampoo, 340 ml</td><td>S5520 / 05-2028</td><td>1</td><td>380.00</td><td>5%</td><td>19.00</td></tr>
<tr><td>Bathing soap, pack of 4</td><td>P0931 / 10-2028</td><td>1</td><td>200.00</td><td>5%</td><td>10.00</td></tr>
<tr><td>Free gift: mini makeup pouch (promo)</td><td>-</td><td>1</td><td>0.00</td><td>-</td><td>0.00</td></tr>
<tr><td colspan="3"><strong>Totals</strong></td><td><strong>2,680.00</strong></td><td></td><td><strong>407.00</strong></td></tr>
</tbody>
</table>

<p>Tax summary: 18% on ₹2,100 = ₹378 (CGST ₹189 + SGST ₹189). 5% on ₹580 = ₹29 (CGST ₹14.50 + SGST ₹14.50). Total GST ₹407. <strong>Grand total ₹3,087.00</strong>, paid by UPI.<br>
Footer: "Opened or used products cannot be returned for hygiene reasons unless faulty. Please patch-test new products."</p>

<p>The math: makeup lines total ₹1,200 + ₹900 = ₹2,100, and 18% of that is ₹378. Toiletries total ₹380 + ₹200 = ₹580, and 5% is ₹29. Taxable value ₹2,680 plus ₹407 tax gives ₹3,087.</p>

<h2>GST rates on beauty products after September 2025</h2>

<p>India's GST Council moved many everyday personal care items into the 5% slab from 22 September 2025. The <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary</a> lists soaps, shampoos, toothbrushes and toothpaste at 5%. Make-up, skincare and fragrance products have their own HSN codes, and many are billed at 18%. If your billing software applies one rate to the whole store, you are almost certainly overcharging on toiletries or undercharging on makeup. Check each HSN code; our <a href="/blog/hsn-sac-code">HSN code guide</a> explains how to find them. This is general information, not tax advice.</p>

<p>Outside India: UK shops include 20% VAT in shelf prices; US shops add state and local sales tax at the till; Pakistani registered retailers show their NTN and STRN and the sales tax charged.</p>

<h2>How to show offers, combos and loyalty points</h2>

<table>
<thead><tr><th>Offer</th><th>Clear way to bill it</th></tr></thead>
<tbody>
<tr><td>Gift with purchase</td><td>Separate line, quantity 1, price 0, labelled "Free gift (promo)"</td></tr>
<tr><td>Buy one get one free</td><td>Two units at full price, then a discount line for one unit</td></tr>
<tr><td>Combo pack</td><td>One line for the combo with contents listed in the description</td></tr>
<tr><td>Percentage off a brand</td><td>Discount on each affected line, or a single line "10% off Brand X"</td></tr>
<tr><td>Loyalty points</td><td>Shown as a payment method or discount, with points used and balance</td></tr>
</tbody>
</table>

<p>For the mechanics of discount lines and how they interact with tax, see <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a>.</p>

<h2>Return and exchange wording for cosmetics</h2>

<p>Keep it short and fair:</p>

<ul>
<li>"Unopened products may be exchanged within 7 days with this bill."</li>
<li>"For hygiene reasons, opened or used products cannot be returned unless faulty."</li>
<li>"If you have a reaction, stop using the product and bring it back with this bill so we can contact the brand."</li>
</ul>

<p>Your policy cannot remove legal rights for faulty or expired goods. Our <a href="/blog/return-policy-template">return policy template</a> has example wording for the US and UK.</p>

<h2>Salons and makeup artists selling retail products</h2>

<p>If you sell products alongside services, keep services and products on separate lines because they are often taxed differently. Our <a href="/blog/salon-invoice-template">salon invoice template</a> shows a combined layout, and freelance artists who sell kits to bridal clients can adapt the <a href="/blog/makeup-artist-invoice-template">makeup artist invoice template</a>.</p>

<h2>Gift sets, hampers and testers</h2>

<p>Festive seasons bring gift sets and custom hampers, and both can confuse a bill if they are not handled consistently.</p>

<ul>
<li><strong>Brand gift sets</strong> come with their own barcode and price. Bill them as one line and list the main contents in the description so the customer knows what was inside if they need to return it.</li>
<li><strong>Custom hampers</strong> you assemble yourself are better billed item by item, with a separate line for the basket and wrapping. That way each product carries its own tax rate, and if one item is faulty you can replace it without unpicking the whole hamper.</li>
<li><strong>Testers and samples</strong> should never appear as sold items. If you give a deluxe sample with a purchase, add it as a zero-value line so stock records stay accurate.</li>
</ul>

<h2>Records that protect the shop</h2>

<p>Keep a copy of every bill for as long as your tax rules require, and make it searchable by customer phone number and batch number if your system allows. When a brand announces a recall, you can then contact the customers who bought the affected batch. When a customer reports a reaction, you can confirm the date of purchase and the batch in seconds. Shops that sell on credit to salons and beauty parlours should also keep a customer ledger and send a monthly statement, so trade balances do not quietly pile up.</p>

<p>Bulk sales to salons are a different kind of bill. Show the salon's business name and tax number, use trade prices, and add payment terms such as 15 or 30 days. Keep retail and trade bills in separate number series so your daily counter totals stay clean.</p>

<h2>Step-by-step: billing a cosmetics sale</h2>

<ol>
<li>Scan each item, or type the brand, product, shade and size.</li>
<li>Add batch and expiry from the pack (many barcode systems can store these).</li>
<li>Apply the right tax rate to each line.</li>
<li>Add free gifts and promotions as their own lines.</li>
<li>Apply loyalty points or vouchers last.</li>
<li>Take payment and print or message the bill with the return policy.</li>
</ol>

<p>Pharmacies that sell cosmetics alongside medicines face a similar mix of rates and batch tracking; see our <a href="/blog/pharmacy-bill-format">pharmacy bill format</a> for a layout built around batch and expiry columns.</p>

<h2>Common mistakes on cosmetics bills</h2>

<ul>
<li><strong>No shade or variant.</strong> Leads to exchange arguments when the customer brings back a different shade.</li>
<li><strong>One tax rate for everything.</strong> Toiletries and makeup can be in different slabs.</li>
<li><strong>Free items left off.</strong> Stock goes missing on paper and customers cannot prove what they received.</li>
<li><strong>Selling near-expiry stock without saying so.</strong> If you discount short-dated items, print "Best before 01-2027, sold at clearance price" on the line.</li>
<li><strong>Return policy only on a sign.</strong> Put it on the bill too.</li>
</ul>

<p>To make a cosmetics bill with shade, batch and expiry in each description, use our <a href="/invoice-generator">invoice generator</a>. It is free, needs no sign-up, and gives you a PDF you can print or send to the customer's phone.</p>
`,
  },
  {
    slug: "optical-shop-bill-format",
    title: "Optical Shop Bill Format (With Sample)",
    description:
      "Optical shop bill format for spectacles: prescription fields, frame and lens lines, advance and delivery date, UK VAT split for dispensing, and India's 5% GST.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "advance-payment-receipt",
      "doctor-consultation-receipt",
      "medical-invoice-template",
    ],
    faqs: [
      {
        q: "What should an optical shop bill include?",
        a: "Include the shop's name, address, phone and registration details, a bill number and date, the customer's name and phone, the prescription details or a reference to the prescription, and separate lines for frame, lenses, coatings and any eye test or dispensing service. Then show the total, advance paid, balance due, delivery date, warranty and the payment method. Add the tax breakdown if registered.",
      },
      {
        q: "Should the prescription be printed on the spectacles bill?",
        a: "Many optical shops print the key values on the bill or job card: sphere, cylinder, axis and add for each eye, plus pupillary distance. It helps if the lenses need to be remade, and customers can use it for insurance or reimbursement claims. If you prefer to keep the full prescription separate, at least reference the prescription date and who issued it.",
      },
      {
        q: "What is the GST rate on spectacles in India?",
        a: "According to the government's summary of the GST changes that took effect on 22 September 2025, spectacles and corrective goggles are taxed at 5%. Frames, lenses, sunglasses, contact lenses and solutions each have their own HSN codes, so confirm the rate for every item you bill. This is general information, not tax advice.",
      },
      {
        q: "Do UK opticians charge VAT on glasses?",
        a: "HMRC treats a sale of spectacles by a dispensing optician as two supplies: the glasses themselves, which are standard-rated goods, and the dispensing service, which can be exempt when provided by a registered professional. Opticians either show the two charges separately or apportion a single price using a fair method. Eye examinations by registered optometrists are generally exempt. Check HMRC guidance or an adviser for your setup.",
      },
      {
        q: "Can I use an optical bill for insurance or FSA claims?",
        a: "Usually yes, if it shows the patient's name, the date, what was bought and what was paid. In the US, prescription eyeglasses are commonly eligible for FSA and HSA reimbursement, and plans may ask for an itemised receipt. Insurers and employers sometimes also want the prescription, so printing it or attaching it to the bill saves the customer a trip back.",
      },
    ],
    content: `
<p>An optical sale is part retail, part healthcare and part custom order. The customer chooses a frame, the lenses are made to a prescription, an advance is paid, and the glasses are collected days later. An <strong>optical shop bill format</strong> has to capture all of that on one page: the prescription, the frame and lens details, the services, the advance and the balance due at delivery.</p>

<p>Below you will find the fields to include, a filled-in sample bill, how tax works for spectacles in the UK and India, and the errors that lead to remakes and disputes.</p>

<p>The format suits independent opticians, optical chains, eye hospitals with a spectacles counter and small shops that fit lenses to customer prescriptions. Each section explains not just what to write but why, so you can adapt the layout to your own workflow and local rules.</p>

<h2>Optical shop bill format: the essential fields</h2>

<table>
<thead><tr><th>Section</th><th>What to include</th></tr></thead>
<tbody>
<tr><td>Shop details</td><td>Name, address, phone, email, tax number if registered, professional registration if your country requires it</td></tr>
<tr><td>Bill and job info</td><td>Bill number, order date, promised delivery date, job or tray number</td></tr>
<tr><td>Customer</td><td>Name, phone, age (useful for lens choice), insurance or employer reference if claiming</td></tr>
<tr><td>Prescription</td><td>For each eye: SPH, CYL, AXIS, ADD; PD (pupillary distance); date and source of prescription</td></tr>
<tr><td>Frame</td><td>Brand, model, colour, size (for example 52-18-140)</td></tr>
<tr><td>Lenses</td><td>Type (single vision, bifocal, progressive), material and index, coatings (anti-reflective, blue filter, photochromic)</td></tr>
<tr><td>Services</td><td>Eye test, dispensing, fitting, repairs</td></tr>
<tr><td>Totals and payment</td><td>Subtotal, discount, tax, total, advance received, balance due at collection</td></tr>
<tr><td>Terms</td><td>Adaptation period for progressives, warranty on frames and coatings, collection deadline</td></tr>
</tbody>
</table>

<h2>The prescription block</h2>

<p>Lay the prescription out as a small grid so the lab and the customer read it the same way:</p>

<table>
<thead><tr><th>Eye</th><th>SPH</th><th>CYL</th><th>AXIS</th><th>ADD</th></tr></thead>
<tbody>
<tr><td>Right (OD)</td><td>-2.25</td><td>-0.50</td><td>180</td><td>+1.75</td></tr>
<tr><td>Left (OS)</td><td>-2.00</td><td>-0.75</td><td>170</td><td>+1.75</td></tr>
</tbody>
</table>

<p>PD: 63 mm. Prescription dated 4 November 2026, issued by the in-store optometrist. If the customer brings an outside prescription, note who issued it; if the lenses are wrong because the prescription was wrong, you will want that on record.</p>

<h2>Sample optical shop bill (UK)</h2>

<p>UK pricing is shown VAT-inclusive, as is normal for consumers. The shop shows the spectacles (goods) and the dispensing service as separate charges, which is one of the methods HMRC accepts for opticians. The eye examination by a registered optometrist is exempt.</p>

<p><strong>Invoice OP-2026-0711</strong> | Order date: 5 November 2026 | Ready: 12 November 2026<br>
From: Clearview Opticians, Leeds (VAT number on invoice)<br>
Patient: Mr. D. Hughes</p>

<table>
<thead><tr><th>Description</th><th>VAT treatment</th><th>Amount (incl. VAT)</th><th>VAT included</th></tr></thead>
<tbody>
<tr><td>Eye examination</td><td>Exempt</td><td>£25.00</td><td>£0.00</td></tr>
<tr><td>Frame: model AR-52, black, 52-18-140</td><td>Standard 20%</td><td>£120.00</td><td>£20.00</td></tr>
<tr><td>Progressive lenses, 1.6 index, anti-reflective (pair)</td><td>Standard 20%</td><td>£150.00</td><td>£25.00</td></tr>
<tr><td>Dispensing and fitting</td><td>Exempt</td><td>£45.00</td><td>£0.00</td></tr>
<tr><td colspan="2"><strong>Total</strong></td><td><strong>£340.00</strong></td><td><strong>£45.00</strong></td></tr>
<tr><td colspan="2">Deposit paid 5 Nov 2026 (card)</td><td>-£100.00</td><td></td></tr>
<tr><td colspan="2"><strong>Balance due at collection</strong></td><td><strong>£240.00</strong></td><td></td></tr>
</tbody>
</table>

<p>The VAT math: a VAT-inclusive price at 20% contains one sixth VAT. £120 / 6 = £20 and £150 / 6 = £25, so £45 of the £340 is VAT. The exempt eye test and dispensing carry none. HMRC's internal guidance on <a href="https://gov.uk/hmrc-internal-manuals/vat-health/vathlt2190" target="_blank" rel="noopener noreferrer">the VAT liability of spectacles supplied by opticians</a> explains the two-supply treatment and the apportionment options. The right split for your practice depends on your costs, so take advice. This is general information, not tax advice.</p>

<h2>Optical shop bills in India and elsewhere</h2>

<h3>India</h3>
<p>From 22 September 2025, spectacles and corrective goggles are taxed at 5% GST, according to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary of the rate changes</a>. Sunglasses, contact lenses, cleaning solutions and accessories may sit at different rates, so show the HSN code and rate per line. A registered shop must show its GSTIN and the CGST and SGST split for local sales. See our <a href="/blog/gst-invoice-guide">GST invoice guide</a> for the mandatory fields.</p>

<h3>United States</h3>
<p>Sales tax on prescription eyewear varies by state, so check your state's rules before setting up your template. Because many customers claim glasses through vision insurance, FSA or HSA plans, give an itemised bill showing the patient's name, date of service and each item. When insurance pays part, show the insurer's portion and the patient's portion as separate lines; our <a href="/blog/split-billing">split billing guide</a> explains the layout.</p>

<h3>Pakistan and the Gulf</h3>
<p>Registered optical shops show their tax registration number and the tax charged, and keep the prescription and job card with the bill copy. Unregistered shops should not add a tax line.</p>

<h2>How to fill in an optical bill, step by step</h2>

<ol>
<li><strong>Start the job card.</strong> Note the customer's details, the prescription (or the outside prescription's date and issuer) and the measurements: PD, fitting height for progressives, and frame size.</li>
<li><strong>Add the frame line.</strong> Brand, model, colour and size, with the price.</li>
<li><strong>Add the lens line.</strong> Lens type, index, coatings and tint. If coatings are priced separately, give each one its own line so the customer can see what each upgrade cost.</li>
<li><strong>Add services.</strong> Eye test, dispensing or fitting, with the right tax treatment for your country.</li>
<li><strong>Apply discounts.</strong> For example a second-pair offer, shown as a separate discount line.</li>
<li><strong>Record the advance and the collection date.</strong></li>
<li><strong>Print the terms.</strong> Adaptation period, warranties and the collection deadline.</li>
<li><strong>At collection, mark it paid.</strong> Note the date, balance received and method, and give the customer a copy for any insurance claim.</li>
</ol>

<h2>Handling the advance and collection</h2>

<ol>
<li><strong>At order:</strong> take the advance and issue an <a href="/blog/advance-payment-receipt">advance payment receipt</a> that references the job number.</li>
<li><strong>Give a collection date.</strong> Write it on the bill and the customer's copy.</li>
<li><strong>At collection:</strong> check the glasses against the prescription, adjust the fit, collect the balance and mark the bill paid.</li>
<li><strong>Uncollected orders:</strong> state a rule, for example "Orders not collected within 60 days may be disposed of; advance is non-refundable for custom lenses."</li>
</ol>

<p>If your clinic also bills consultations separately, a dedicated <a href="/blog/doctor-consultation-receipt">consultation receipt</a> keeps clinical and retail records apart.</p>

<h2>Contact lenses and repeat orders</h2>

<p>Contact lens customers buy the same product again and again, so the bill doubles as a reorder record. Include the brand and product name, the base curve and diameter, the power for each eye, the pack size (for example 30 daily lenses) and the number of boxes per eye. Add the date of the last contact lens check, because many practices will only supply lenses against a current fitting. For subscription customers, issue one bill per delivery with the period it covers, such as "Monthly lenses, 3-month supply, November to January".</p>

<h2>Repairs, replacement parts and sunglasses</h2>

<p>Not every optical sale involves a prescription. Small repairs (screws, nose pads, hinge replacement), replacement cases and cleaning kits are quick counter sales, and plain sunglasses are ordinary retail goods. Bill them on simple lines and keep them separate from prescription work, because tax treatment can differ. Prescription sunglasses are a hybrid: describe the frame, the prescription lenses and the tint so the customer and any insurer can see what was supplied.</p>

<h2>Employer and corporate eyewear orders</h2>

<p>Some employers pay for safety glasses or screen-use spectacles for staff. These orders usually need a purchase order number, the employee's name on each line and a monthly invoice addressed to the company, not the employee. Agree in advance what the employer covers (for example, frame up to a set amount plus basic single-vision lenses) and bill any upgrades the employee chooses separately to the employee. That keeps both bills clean and avoids the company refusing an invoice because it contains extras it did not approve.</p>

<h2>Terms worth printing on an optical bill</h2>

<ul>
<li>"Progressive lenses may take up to two weeks to adapt to. Free re-check within 30 days."</li>
<li>"Frames carry a 12-month warranty against manufacturing defects. Breakage from accidents is not covered."</li>
<li>"Anti-reflective coating warranty covers peeling, not scratches."</li>
<li>"Lenses made to an external prescription are remade at cost if the prescription is incorrect."</li>
</ul>

<h2>Common mistakes on optical shop bills</h2>

<ul>
<li><strong>One line for "spectacles".</strong> Customers, insurers and tax rules all need frame, lenses and services shown separately.</li>
<li><strong>Prescription missing.</strong> Remakes and insurance claims become guesswork.</li>
<li><strong>No collection date.</strong> Leads to repeated "are they ready?" calls.</li>
<li><strong>Advance not referenced on the final bill.</strong> Customers worry they are paying twice.</li>
<li><strong>Charging VAT on exempt services.</strong> In the UK, treating everything as standard-rated overcharges the patient and complicates your VAT return.</li>
</ul>

<p>Clinics that also bill medical services may find the structure in our <a href="/blog/medical-invoice-template">medical invoice template</a> helpful for the clinical side of the business.</p>

<p>You can produce an itemised optical bill in our <a href="/invoice-generator">invoice generator</a>: put the prescription in the notes, add frame, lens and service lines, record the deposit, and download the PDF at no cost and without registering.</p>
`,
  },
  {
    slug: "auto-parts-invoice-template",
    title: "Auto Parts Shop Invoice Template",
    description:
      "Auto parts invoice template with a filled sample: part numbers, vehicle fitment, core charges and credits, trade discounts, returns and GST on parts in India.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "goods-return-note-format",
      "auto-repair-invoice-template",
      "wholesale-invoice-template",
    ],
    faqs: [
      {
        q: "What should an auto parts invoice include?",
        a: "Include the shop's details and tax number, an invoice number and date, the customer's name or account number, and the vehicle details (make, model, year and ideally VIN). For each part list the part number, brand, description, OEM or aftermarket, quantity, unit price and amount. Then add core charges, discounts, tax, total, payment terms and the warranty and return policy.",
      },
      {
        q: "What is a core charge on an auto parts invoice?",
        a: "A core charge is a refundable deposit added when you sell a remanufactured part such as an alternator, starter or brake caliper. The customer gets it back when they return the old part, called the core, in rebuildable condition. Show the core charge on its own line, and when the core comes back, issue a credit note referencing the original invoice.",
      },
      {
        q: "Should I put the VIN on a parts invoice?",
        a: "It is good practice. The VIN confirms which vehicle the part was looked up for, which settles fitment disputes when a customer says the part does not fit. Many catalogues look up parts by VIN, so recording it also speeds up reorders. If the customer does not give a VIN, at least record the make, model, year and engine size.",
      },
      {
        q: "What is the GST rate on auto parts in India?",
        a: "According to the government's summary of the GST rate changes effective 22 September 2025, auto parts moved from 28% to 18%, while tractor parts are listed at 5%. Confirm the rate for each HSN code before billing, because classification decides the rate, and update any preset rates in your billing software. This is general information, not tax advice.",
      },
      {
        q: "Can customers return electrical auto parts?",
        a: "Many parts shops refuse returns on electrical parts once they have been installed or the packaging is opened, because they cannot be resold as new and installation errors can damage them. That is a common policy if it is clearly printed. Faulty parts are usually handled as warranty claims instead. Print the rules on every invoice so the counter staff are not left to argue it.",
      },
    ],
    content: `
<p>A wrong alternator costs a parts shop twice: once in the time spent swapping it, and again when the customer argues about the core charge. A clear <strong>auto parts invoice template</strong> prevents most of that. It records the exact part number, the vehicle it was looked up for, any core deposit and the return rules, so the counter, the customer and the accounts team all see the same facts.</p>

<p>This guide covers the fields for retail and trade parts invoices, a filled-in sample with a core charge and trade discount, how to credit cores and returns, and tax notes for the US and India.</p>

<h2>Who this template is for</h2>

<ul>
<li>Auto parts stores selling to DIY customers over the counter.</li>
<li>Parts distributors and wholesalers selling to garages on account.</li>
<li>Spare parts shops for motorcycles, trucks and tractors.</li>
<li>Breakers and used-parts yards selling tested used parts.</li>
</ul>

<p>Garages that fit the parts as well should use a repair invoice instead, which adds labour lines; see our <a href="/blog/auto-repair-invoice-template">auto repair invoice template</a>.</p>

<h2>Auto parts invoice: field list</h2>

<table>
<thead><tr><th>Field</th><th>Example</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Shop details and tax ID</td><td>Name, address, phone, GSTIN or state seller's permit</td><td>Required on tax invoices where registered</td></tr>
<tr><td>Invoice number, date</td><td>AP-26-10452, 12 Nov 2026</td><td>Reference for returns, warranty and cores</td></tr>
<tr><td>Customer or account</td><td>Garage name and account number</td><td>Trade pricing and credit terms</td></tr>
<tr><td>Vehicle</td><td>2017 Honda Civic 1.8, VIN</td><td>Proves fitment lookup</td></tr>
<tr><td>Part number and brand</td><td>BP-4521, brand name, OEM or aftermarket</td><td>Exact identification for returns and warranty</td></tr>
<tr><td>Description</td><td>Front brake pad set, ceramic</td><td>Readable by the customer</td></tr>
<tr><td>Qty, unit price, amount</td><td>2 x 48.99</td><td>The basic calculation</td></tr>
<tr><td>Core charge</td><td>Alternator core, 45.00</td><td>Refundable deposit, shown separately</td></tr>
<tr><td>Discount</td><td>Trade 15%</td><td>Shows account pricing transparently</td></tr>
<tr><td>Tax, total, terms</td><td>7% tax, Net 30</td><td>What is owed and when</td></tr>
<tr><td>Return and warranty policy</td><td>30 days unused; electrical non-returnable once fitted</td><td>Prevents counter disputes</td></tr>
</tbody>
</table>

<h2>Sample auto parts invoice with a core charge</h2>

<p>This US example is a sale to a small independent garage on a trade account. The garage receives 15% off parts, and the shop collects a refundable core charge on a remanufactured alternator. The example assumes a 7% sales tax on parts; whether a buyer can purchase tax-free for resale, and whether core charges are taxable, depend on your state.</p>

<p><strong>Invoice AP-26-10452</strong> | Date: 12 November 2026 | Terms: Net 30 (due 12 December 2026)<br>
From: Northside Auto Parts<br>
Bill to: Miller's Garage, account 2231<br>
Vehicle: 2017 Honda Civic 1.8, VIN on file</p>

<table>
<thead><tr><th>Part no.</th><th>Description</th><th>Qty</th><th>Unit</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>BP-4521</td><td>Front brake pads, ceramic (aftermarket)</td><td>2</td><td>$48.99</td><td>$97.98</td></tr>
<tr><td>BR-1180</td><td>Front brake rotor (aftermarket)</td><td>2</td><td>$62.50</td><td>$125.00</td></tr>
<tr><td>ALT-7734R</td><td>Alternator, remanufactured</td><td>1</td><td>$189.00</td><td>$189.00</td></tr>
<tr><td>OF-215</td><td>Oil filter</td><td>6</td><td>$7.25</td><td>$43.50</td></tr>
<tr><td colspan="4">Parts subtotal</td><td>$455.48</td></tr>
<tr><td colspan="4">Trade discount 15%</td><td>-$68.32</td></tr>
<tr><td colspan="4">Net parts</td><td>$387.16</td></tr>
<tr><td colspan="4">Sales tax 7% on net parts</td><td>$27.10</td></tr>
<tr><td>CORE-ALT</td><td>Core charge, refundable on return of old alternator</td><td>1</td><td>$45.00</td><td>$45.00</td></tr>
<tr><td colspan="4"><strong>Total due</strong></td><td><strong>$459.26</strong></td></tr>
</tbody>
</table>

<p>The math: $97.98 + $125.00 + $189.00 + $43.50 = $455.48. A 15% discount is $68.32 (rounded from $68.322), leaving $387.16. Tax at 7% is $27.10. Add the $45 core charge and the total is $459.26. Notice the core charge sits outside the discount, so the refund later is exactly $45, which keeps the credit simple.</p>

<h2>Core returns and credit notes</h2>

<p>When the garage brings back the old alternator, do not edit the original invoice. Issue a credit note:</p>

<ul>
<li>Reference the original invoice (AP-26-10452) and the core line.</li>
<li>Describe the returned core and its condition ("Core received, rebuildable").</li>
<li>Credit $45.00, plus any tax that was charged on the core in your state.</li>
<li>Apply it to the account balance or refund it, and say which.</li>
</ul>

<p>The same applies to returned unused parts. A <a href="/blog/goods-return-note-format">goods return note</a> records what came back and in what condition, and the credit note handles the money. If you are unsure which document to use, our explainer on <a href="/blog/credit-memo-vs-credit-note">credit memos versus credit notes</a> covers the terminology.</p>

<h2>Retail versus trade invoices</h2>

<table>
<thead><tr><th></th><th>Retail (counter)</th><th>Trade (garage account)</th></tr></thead>
<tbody>
<tr><td>Payment</td><td>Paid at the counter</td><td>On account, usually Net 30</td></tr>
<tr><td>Pricing</td><td>List price, occasional promotions</td><td>Trade discount or price tier</td></tr>
<tr><td>Customer details</td><td>Name and phone, optional</td><td>Business name, account number, tax ID</td></tr>
<tr><td>Vehicle details</td><td>Strongly recommended</td><td>Recommended, often with job reference</td></tr>
<tr><td>Statements</td><td>Not needed</td><td>Monthly statement of all invoices</td></tr>
</tbody>
</table>

<p>Distributors supplying other shops in bulk can follow the layout in our <a href="/blog/wholesale-invoice-template">wholesale invoice template</a>, which handles tiered pricing and carton quantities. For trade accounts, our <a href="/blog/net-30-payment-terms">Net 30 payment terms guide</a> has wording you can copy.</p>

<h2>Tax notes for parts sellers</h2>

<h3>United States</h3>
<p>Parts sold to retail customers are generally subject to state and local sales tax. Garages that resell parts to their own customers may buy tax-free with a valid resale certificate, depending on the state. Rules for core charges, shop supplies and environmental fees vary. Our <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps with the arithmetic.</p>

<h3>India</h3>
<p>The 2025 GST reform cut the rate on auto parts. According to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary</a>, buses, trucks, three-wheelers and all auto parts moved from 28% to 18%, while tractor parts are at 5%. Show the HSN code and rate per line, and the buyer's GSTIN for garages claiming input tax credit. See our <a href="/blog/gst-invoice-guide">GST invoice guide</a> for the complete field list. This is general information, not tax advice.</p>

<h2>Step-by-step: raising a parts invoice</h2>

<ol>
<li>Record the vehicle (VIN, or make, model, year and engine).</li>
<li>Look up and confirm the part number with the customer.</li>
<li>Add each part with brand and whether it is OEM, aftermarket or used.</li>
<li>Add any core charge as its own line.</li>
<li>Apply trade discount or promotion.</li>
<li>Calculate tax according to your local rules.</li>
<li>Print returns and warranty policy in the footer.</li>
<li>For account customers, set the due date and include it in the monthly statement.</li>
</ol>

<h2>Footer wording you can copy</h2>

<p>Short, firm wording at the bottom of every parts invoice saves the counter staff from explaining the rules on every sale:</p>

<ul>
<li>"Unused parts in original packaging may be returned within 30 days with this invoice."</li>
<li>"Electrical parts are non-returnable once fitted or removed from sealed packaging. Faulty parts are handled under warranty."</li>
<li>"Core charges are refunded when the old part is returned in rebuildable condition within 30 days."</li>
<li>"Special-order parts are non-returnable."</li>
<li>"Fitment is based on the vehicle details supplied by the customer."</li>
</ul>

<p>The last line matters: if the customer gave the wrong year or engine size, the invoice shows that the lookup was based on their information.</p>

<h2>Special orders, warranty claims and used parts</h2>

<h3>Special-order parts</h3>
<p>Parts you order in for a single customer are hard to sell to anyone else. Take a deposit, write "special order, non-returnable" on the order and the invoice, and record the expected arrival date. When the part arrives, the final invoice shows the full price, the deposit received and the balance.</p>

<h3>Warranty claims</h3>
<p>When a part fails under warranty, the customer brings back the part and the original invoice. Record the claim on a separate document that references the original invoice number, the part number, the failure described and whether you replaced the part immediately or sent it to the supplier for assessment. If you replace it on the spot, issue the new part at zero value on a new invoice that references the claim; if the claim is rejected later, you have a clear record of what was supplied. Labour costs for refitting are usually not covered by a parts warranty unless the supplier's terms say otherwise, so say so on your policy.</p>

<h3>Used and salvage parts</h3>
<p>Breakers and salvage yards should describe used parts honestly: the donor vehicle, mileage if known, condition, whether it was tested and the warranty period. "Used gearbox from 2016 Corolla, 92,000 km, tested, 30-day fitment warranty" tells the buyer far more than "gearbox". Many yards also record the donor VIN, which helps with any later questions about the part's origin.</p>

<h2>Common mistakes on auto parts invoices</h2>

<ul>
<li><strong>No vehicle recorded.</strong> Fitment disputes become impossible to settle.</li>
<li><strong>Core charge buried in the price.</strong> Customers do not know they can claim it back, and refunds get messy.</li>
<li><strong>Editing invoices for returns.</strong> Always use credit notes so the audit trail stays intact.</li>
<li><strong>No distinction between new, remanufactured and used.</strong> Warranty periods differ; say which it is.</li>
<li><strong>Return policy only in the shop.</strong> If it is not on the invoice, expect arguments.</li>
</ul>

<p>Mobile mechanics who buy parts and fit them on site should also see our <a href="/blog/mobile-mechanic-invoice-template">mobile mechanic invoice template</a>.</p>

<p>Build this parts invoice, core line and trade discount included, in our <a href="/invoice-generator">free invoice generator</a>. There is no account to create, and you can download the finished invoice as a PDF for the customer or your records.</p>
`,
  },
  {
    slug: "tyre-shop-invoice-template",
    title: "Tyre Shop Invoice Template (With Sample)",
    description:
      "Tyre shop invoice template with a filled sample: tyre size, load and speed ratings, DOT date, fitting, balancing, disposal and state fees like California's.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "auto-parts-invoice-template",
      "job-sheet-template",
      "auto-repair-invoice-template",
    ],
    faqs: [
      {
        q: "What should a tyre shop invoice include?",
        a: "Include the shop's details and tax number, invoice number and date, customer name and vehicle (registration or plate, make, model and odometer reading), and each tyre with brand, model, size, load index, speed rating, quantity and price. Then list fitting, balancing, valves, alignment, disposal and any government tyre fee, followed by tax, total, payment and warranty or road hazard terms.",
      },
      {
        q: "Why should the DOT code be on a tyre invoice?",
        a: "In the US the DOT code identifies the tyre and ends with a four-digit date code showing the week and year of manufacture. Recording it on the invoice proves which tyres were fitted and how old they were at sale, which matters for warranty claims and recalls. Many shops record at least the date code for each tyre or each set.",
      },
      {
        q: "What is the California tire fee?",
        a: "California charges a fee of $1.75 per new tire, paid by the buyer and collected by the retailer, according to the CDTFA. Retailers are expected to show the fee separately on the receipt. Other states have their own tire fees with different amounts and rules, so check your state revenue department's guidance before setting up your invoice template.",
      },
      {
        q: "Should fitting and balancing be on separate lines?",
        a: "Yes. Show tyres, fitting, balancing, valves and disposal as separate lines, even if you sell them as a package price. Customers can see what they paid for, and you can handle tax correctly where labour or fees are treated differently from goods. It also makes it easy to price a job where the customer brings their own tyres and only pays for fitting.",
      },
      {
        q: "What does a road hazard warranty on an invoice cover?",
        a: "A road hazard warranty usually covers repair or replacement if a tyre is damaged by potholes, nails or debris during normal driving, often on a pro-rated basis by remaining tread. It usually excludes vandalism, racing, wrong inflation and accidents. If you sell one, show it as a separate line with its price and term, and give the customer the full terms in writing.",
      },
    ],
    content: `
<p>"205/55R16 91V" means a lot to a fitter and very little to a customer, but both need it on the bill. A <strong>tyre shop invoice template</strong> has to record the exact tyre fitted, the services around it (fitting, balancing, valves, alignment, disposal) and any government tyre fees, in a way the customer can understand and the shop can rely on for warranty claims.</p>

<p>This guide lists the fields, shows a filled-in invoice for a set of four tyres with alignment, explains how to show state tyre fees and road hazard cover, and covers the mistakes that cause comebacks.</p>

<h2>Tyre shop invoice: fields to include</h2>

<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Shop</td><td>Name, address, phone, tax number or seller's permit</td></tr>
<tr><td>Invoice</td><td>Number, date, technician, job card reference</td></tr>
<tr><td>Customer and vehicle</td><td>Name, phone, registration or plate, make, model, year, odometer reading</td></tr>
<tr><td>Tyre lines</td><td>Brand, pattern, size (205/55R16), load index and speed rating (91V), DOT or date code, position (FL, FR, RL, RR), quantity, price</td></tr>
<tr><td>Service lines</td><td>Mount and fit, wheel balance, valves or TPMS kit, puncture repair, alignment, nitrogen fill</td></tr>
<tr><td>Fees</td><td>Tyre disposal, state or government tyre fee</td></tr>
<tr><td>Totals</td><td>Subtotal, discount, tax, total, payment method</td></tr>
<tr><td>Check notes</td><td>Torque applied, pressures set, tread depth of removed tyres, re-torque reminder</td></tr>
<tr><td>Warranty</td><td>Manufacturer warranty, road hazard cover, workmanship guarantee</td></tr>
</tbody>
</table>

<p>Many shops record the technical details first on a job card and then copy them to the invoice. Our <a href="/blog/job-sheet-template">job sheet template</a> shows a workshop-friendly layout.</p>

<h2>Reading the tyre description</h2>

<p>Using 205/55R16 91V as an example:</p>
<ul>
<li><strong>205</strong> is the tyre width in millimetres.</li>
<li><strong>55</strong> is the aspect ratio: sidewall height as a percentage of width.</li>
<li><strong>R16</strong> means radial construction for a 16-inch wheel.</li>
<li><strong>91</strong> is the load index, and <strong>V</strong> is the speed rating.</li>
</ul>

<p>Putting the full code on the invoice settles any later question about whether the right tyre was fitted. A short line like "Brand X Touring 205/55R16 91V" is ideal.</p>

<h2>Sample tyre shop invoice (California)</h2>

<p>This example shows four new tyres, fitting, balancing, TPMS service kits, disposal of the old tyres, a four-wheel alignment and the California tire fee. For illustration, sales tax at 8.75% is applied only to the tyres and valve kits. Which items are taxable depends on your state's rules, so check before copying this pattern.</p>

<p><strong>Invoice TS-26-3318</strong> | Date: 12 November 2026<br>
From: Valley Tire and Alignment, California<br>
Customer: J. Ramirez | 2019 Toyota Corolla, plate on file, odometer 48,215 mi</p>

<table>
<thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Touring tyre 205/55R16 91V, DOT date 3226, all positions</td><td>4</td><td>$112.00</td><td>$448.00</td></tr>
<tr><td>Mount and fit</td><td>4</td><td>$12.00</td><td>$48.00</td></tr>
<tr><td>Wheel balance</td><td>4</td><td>$8.00</td><td>$32.00</td></tr>
<tr><td>TPMS valve service kit</td><td>4</td><td>$6.00</td><td>$24.00</td></tr>
<tr><td>Old tyre disposal</td><td>4</td><td>$4.00</td><td>$16.00</td></tr>
<tr><td>California tire fee</td><td>4</td><td>$1.75</td><td>$7.00</td></tr>
<tr><td>Four-wheel alignment</td><td>1</td><td>$99.00</td><td>$99.00</td></tr>
<tr><td colspan="3">Sales tax 8.75% on tyres and valve kits ($472.00)</td><td>$41.30</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$715.30</strong></td></tr>
</tbody>
</table>

<p>Notes: Lug nuts torqued to 76 lb-ft. Pressures set to 35 psi (door placard). Removed tyres measured 2/32" tread. Please return for a free re-torque check after 50 miles.</p>

<p>The math: 4 x $112 = $448 for tyres; fitting $48, balancing $32, valve kits $24, disposal $16, tyre fee $7 and alignment $99. Taxable goods are $448 + $24 = $472, and 8.75% of $472 is $41.30. Everything adds to $715.30.</p>

<h2>Government tyre fees</h2>

<p>Several US states charge a fee on new tyres to fund recycling and disposal programs. In California, the buyer pays $1.75 per new tire and the retailer collects it, according to the <a href="https://cdtfa.ca.gov/taxes-and-fees/california-tire-fee/getting-started.htm" target="_blank" rel="noopener noreferrer">CDTFA's tax guide for the California tire fee</a>, which also notes the fee should be stated separately on the receipt. Other states use different amounts and rules, so take your figure from your own state's revenue department. Keep the government fee on a separate line from your own disposal charge; customers often confuse the two.</p>

<p>For state sales tax rates to plug into your template, see our <a href="/blog/sales-tax-by-state">sales tax by state table</a>. This is general information, not tax advice.</p>

<h2>Tyre invoices outside the US</h2>

<h3>United Kingdom</h3>
<p>Retail tyre prices normally include 20% VAT, and fitting packages are often quoted "fully fitted". For business customers, show the VAT separately on a full VAT invoice. Record the registration number and mileage, which fleet managers rely on.</p>

<h3>India</h3>
<p>The 2025 GST reform moved tractor tyres and parts from 18% to 5% and auto parts from 28% to 18%, according to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary</a>. Check the current rate for the HSN code of each tyre type you sell, and show fitting and balancing as services with their own SAC code.</p>

<h3>Pakistan and the Gulf</h3>
<p>Registered dealers show their tax number and the tax charged; fleet customers often want the vehicle registration on every line so they can allocate costs.</p>

<h2>Warranty and road hazard lines</h2>

<p>If you sell road hazard protection, show it as a separate priced line with its term, for example "Road hazard protection, 3 years or 2/32" remaining tread, 4 x $15". Add a short footer:</p>

<ul>
<li>"Manufacturer's warranty applies per brand terms. Keep this invoice as proof of purchase."</li>
<li>"Workmanship guaranteed for 30 days. Wheel nuts must be re-torqued after 50 miles."</li>
<li>"Road hazard cover excludes vandalism, racing, under-inflation and collision damage."</li>
</ul>

<p>If you also offer a workmanship guarantee on repairs, our <a href="/blog/workmanship-warranty-template">workmanship warranty template</a> has clear wording you can adapt.</p>

<h2>Customer-supplied tyres and puncture repairs</h2>

<p>When customers bring tyres bought online, bill fitting only and note "customer-supplied tyres; no tyre warranty from this shop". For puncture repairs, record the position, the repair method (plug-patch) and whether the damage was within the repairable area of the tread. Mobile fitters working from a van can use the same layout; see our <a href="/blog/mobile-mechanic-invoice-template">mobile mechanic invoice template</a> for call-out charges.</p>

<h2>Step-by-step: writing up a tyre job</h2>

<ol>
<li><strong>Check the vehicle in.</strong> Record the registration or plate, make, model and odometer reading, and note any existing damage to wheels.</li>
<li><strong>Inspect and measure.</strong> Note the tread depth and condition of the old tyres, which supports the recommendation and protects you if the customer later questions it.</li>
<li><strong>Record what was fitted.</strong> Brand, pattern, size, load index, speed rating, DOT date code and position for each tyre.</li>
<li><strong>Add every service.</strong> Fitting, balancing, valves or TPMS service, alignment and disposal, each on its own line.</li>
<li><strong>Add fees and tax.</strong> Government tyre fees separately from your own charges, then tax according to your local rules.</li>
<li><strong>Write the check notes.</strong> Torque value, pressures set and the re-torque reminder.</li>
<li><strong>Take payment and hand over.</strong> Give the customer the invoice, any warranty registration details and the removed tyres if they asked to keep them.</li>
</ol>

<h2>Fleet accounts and monthly invoicing</h2>

<p>Taxi operators, delivery firms and company car fleets often run a tyre account with one shop. For them, the invoice is less about the individual sale and more about cost tracking. Include the vehicle registration and the driver or depot on every job, the odometer reading, the tread depth of removed tyres and the purchase order or authorisation number if the fleet manager issues one.</p>

<p>Most fleet accounts are invoiced per job and then summarised on a monthly statement, or billed once a month with each vehicle as a section. Either way, agree the payment terms in writing. A fleet manager comparing tyre wear across 30 vans will value a consistent layout far more than a fancy design.</p>

<h2>Seasonal tyre changes and storage</h2>

<p>In colder regions, customers switch between summer and winter tyres twice a year, and many shops store the off-season set. Bill the changeover as a service (remove, fit, balance) and storage as a separate line for the season, such as "Tyre storage, 4 tyres on rims, November to April". Record the tyre size, brand and tread depth on the storage tag and the invoice, so the customer gets back the same set in the same condition and both sides can see how much tread remains.</p>

<h2>Common mistakes on tyre invoices</h2>

<ul>
<li><strong>Size but no load or speed rating.</strong> The wrong rating can be a safety and insurance issue.</li>
<li><strong>No odometer reading.</strong> Mileage warranties are hard to claim without it.</li>
<li><strong>Government fees mixed with shop fees.</strong> Keep them on separate lines.</li>
<li><strong>Package price with no breakdown.</strong> Makes tax treatment and refunds harder.</li>
<li><strong>No re-torque reminder.</strong> A simple note prevents wheel problems and protects you.</li>
</ul>

<p>Parts counters that sell tyres without fitting can use the <a href="/blog/auto-parts-invoice-template">auto parts invoice template</a> instead, and garages doing wider repairs should see our <a href="/blog/auto-repair-invoice-template">auto repair invoice guide</a>.</p>

<p>Ready to bill a tyre job? Add tyres, services and fees as separate lines in our <a href="/invoice-generator">invoice generator</a>, put the torque and pressure notes at the bottom, and download a professional PDF. It is free and you do not need to sign up.</p>
`,
  },
  {
    slug: "car-sale-invoice-template",
    title: "Car Sale Invoice Template: Private and Dealer",
    description:
      "Car sale invoice template for private sellers and dealers: VIN, odometer, as-is wording, deposit and balance, trade-in math, and UK margin scheme rules.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "sales-receipt-template",
      "bill-of-sale-template",
      "invoice-vs-bill-of-sale",
    ],
    faqs: [
      {
        q: "What is a car sale invoice?",
        a: "A car sale invoice is a document showing that a vehicle was sold, to whom, for how much and on what terms. It identifies the car by VIN, make, model, year and odometer reading, lists the price and any fees, deposits and trade-ins, and records how the buyer paid. Dealers issue one with every sale, and private sellers can use one alongside a bill of sale.",
      },
      {
        q: "What is the difference between a car invoice and a bill of sale?",
        a: "A bill of sale is the transfer document: it records that ownership passed from seller to buyer and is usually signed by both. An invoice is a financial document listing the price, fees, taxes and payments. In a private sale, one well-written bill of sale often covers both jobs. Dealers usually issue both, plus the title or registration paperwork required by the state or country.",
      },
      {
        q: "Do I need to record the odometer reading when selling a car?",
        a: "In the US, federal rules require an odometer disclosure when ownership transfers for most vehicles. NHTSA's rule change means model year 2011 and newer vehicles stay subject to disclosure for 20 years, while 2010 and older models remain exempt. Even where it is not required, recording the mileage on the invoice protects both buyer and seller from later disputes.",
      },
      {
        q: "Should a private car sale invoice say 'sold as is'?",
        a: "Private sellers often write that the vehicle is sold as seen or as is, with no warranty, and that the buyer has inspected it. That wording is common and useful, but it does not protect a seller who lies about the car's condition or history. Describe known faults honestly on the invoice. Dealers are subject to stricter consumer and warranty rules in most countries.",
      },
      {
        q: "Does a dealer show VAT on a used car invoice in the UK?",
        a: "Not if the car is sold under the VAT margin scheme. Dealers using the scheme pay VAT only on their margin and must not show VAT separately on the sales invoice, so the buyer cannot reclaim it. Cars sold outside the scheme, such as many new or ex-business cars, are sold on a normal VAT invoice. Check HMRC guidance for which applies.",
      },
      {
        q: "How do I show a deposit on a car sale invoice?",
        a: "Show the full sale price, then a line for the deposit with the date and payment method, then the balance due. For example, price $14,500, deposit paid by bank transfer on 5 November $500, balance $14,000 payable by cashier's check at handover. Give the buyer a receipt for the deposit when it is paid and say whether it is refundable.",
      },
    ],
    content: `
<p>Whether you are selling your own car to a neighbour or running a used-car lot, the paperwork has the same job: prove exactly which vehicle changed hands, for how much, and on what terms. A <strong>car sale invoice template</strong> does that by recording the VIN, mileage, price, deposits, trade-ins and payment, and it gives both sides something solid to point to if anything goes wrong after the keys change hands.</p>

<p>This guide shows two filled-in examples, one for a private sale and one for a dealer sale with a trade-in, plus what dealers in the US and UK need to watch for and the mistakes that cause problems later.</p>

<h2>Car sale invoice vs bill of sale</h2>

<p>The two overlap, but they are not the same document. A <a href="/blog/bill-of-sale-template">bill of sale</a> records the transfer of ownership and is signed by buyer and seller. An invoice records the financial side: price, fees, taxes, deposit and payment. Private sellers often combine them into one signed document; dealers issue both, along with the title or registration transfer paperwork. Our comparison of an <a href="/blog/invoice-vs-bill-of-sale">invoice vs bill of sale</a> explains when each is needed.</p>

<h2>Fields every car sale invoice should include</h2>

<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Seller</td><td>Name, address, phone; dealer licence and tax number for dealers</td></tr>
<tr><td>Buyer</td><td>Full name, address, phone, ID type and number where required</td></tr>
<tr><td>Vehicle</td><td>Make, model, trim, year, colour, VIN or chassis number, registration or plate, engine number if used locally</td></tr>
<tr><td>Odometer</td><td>Reading in miles or km on the date of sale, and whether it is believed accurate</td></tr>
<tr><td>Condition</td><td>"Sold as is" or warranty terms; known defects listed</td></tr>
<tr><td>Price and charges</td><td>Vehicle price, dealer fees, accessories, taxes, government title and registration fees</td></tr>
<tr><td>Trade-in</td><td>Trade-in vehicle details, allowance, any payoff owed on it</td></tr>
<tr><td>Payments</td><td>Deposit with date, finance amount, balance and method</td></tr>
<tr><td>Signatures</td><td>Seller and buyer, with date and time of handover</td></tr>
</tbody>
</table>

<h2>Sample 1: private car sale invoice (US)</h2>

<p><strong>Car Sale Invoice PS-001</strong> | Date: 12 November 2026, 2:30 pm<br>
Seller: Daniel Brooks, Columbus, Ohio<br>
Buyer: Maria Lopez, Columbus, Ohio</p>

<table>
<thead><tr><th>Description</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>2019 Toyota Corolla LE, silver, VIN recorded in full (17 characters), odometer 48,215 miles (actual mileage)</td><td>$14,500.00</td></tr>
<tr><td>Deposit received 5 November 2026 by bank transfer (receipt R-01)</td><td>-$500.00</td></tr>
<tr><td><strong>Balance paid at handover by cashier's check</strong></td><td><strong>$14,000.00</strong></td></tr>
</tbody>
</table>

<p>Terms: Vehicle sold as is, with no warranty expressed or implied. Buyer has inspected and test-driven the vehicle. Known issues disclosed: small dent on rear bumper; air conditioning recharged in July 2026. Title signed over at handover; two keys provided. Signed by both parties.</p>

<p>The math is simple: $14,500 price less the $500 deposit leaves $14,000 to pay at handover. The deposit got its own receipt when it was paid, and the invoice references it. A plain <a href="/blog/sales-receipt-template">sales receipt</a> is enough for that step, as long as it states whether the deposit is refundable if the buyer walks away.</p>

<h2>Sample 2: dealer car sale invoice with a trade-in (US)</h2>

<p>This illustrative dealer invoice uses a 6.25% sales tax rate and taxes the price minus the trade-in allowance. Many states give a trade-in credit like this, but not all do, and doc fee rules vary. Check your own state before copying it.</p>

<table>
<thead><tr><th>Description</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>2021 Honda CR-V EX, VIN on file, odometer 36,904 miles</td><td>$22,995.00</td></tr>
<tr><td>Dealer documentation fee</td><td>$199.00</td></tr>
<tr><td>Trade-in allowance: 2014 Ford Focus, VIN on file, 112,450 miles</td><td>-$6,000.00</td></tr>
<tr><td>Taxable amount</td><td>$17,194.00</td></tr>
<tr><td>Sales tax 6.25%</td><td>$1,074.63</td></tr>
<tr><td>Title and registration fees (paid to state)</td><td>$185.00</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$18,453.63</strong></td></tr>
<tr><td>Deposit paid 8 Nov 2026</td><td>-$1,000.00</td></tr>
<tr><td><strong>Balance due at delivery</strong></td><td><strong>$17,453.63</strong></td></tr>
</tbody>
</table>

<p>The math: $22,995 + $199 - $6,000 = $17,194. Tax at 6.25% is $1,074.625, rounded to $1,074.63. Adding $185 of government fees gives $18,453.63, and after the $1,000 deposit the balance is $17,453.63. Show government fees separately from dealer fees; buyers and regulators both look for that distinction. Our <a href="/blog/sales-tax-by-state">state sales tax rate table</a> is a starting point for the rate. This is general information, not tax or legal advice.</p>

<h2>US rules dealers and sellers should know</h2>

<ul>
<li><strong>Buyers Guide.</strong> Most used-car dealers must display a Buyers Guide on each vehicle they offer for sale, stating whether it comes with a warranty or is sold as is. The FTC's <a href="https://ftc.gov/business-guidance/resources/dealers-guide-used-car-rule" target="_blank" rel="noopener noreferrer">Dealer's Guide to the Used Car Rule</a> explains who is covered; a person becomes a dealer on offering the sixth used vehicle for sale in 12 months. Make sure your invoice terms match the Buyers Guide.</li>
<li><strong>Odometer disclosure.</strong> NHTSA <a href="https://www.nhtsa.gov/press-releases/odometer-disclosure-requirements-change" target="_blank" rel="noopener noreferrer">extended the odometer disclosure exemption from 10 to 20 years</a>, so model year 2011 and newer vehicles require a disclosure at transfer until they are 20 years old. Record the reading on the invoice as well as the title or disclosure form.</li>
<li><strong>Title and registration.</strong> Each state sets its own transfer process and fees; the invoice should show any fees you collect on the state's behalf.</li>
</ul>

<h2>UK: private sales and the VAT margin scheme</h2>

<p>A private seller in the UK does not charge VAT. The seller and buyer complete the change of keeper on the vehicle's V5C log book, and a simple invoice or receipt records the price, mileage, date and "sold as seen" terms.</p>

<p>Dealers selling used cars often use the VAT margin scheme, which charges VAT only on the difference between the buying and selling price. Under HMRC's guidance on <a href="https://www.gov.uk/guidance/selling-second-hand-vehicles-using-a-vat-margin-scheme" target="_blank" rel="noopener noreferrer">selling second-hand vehicles using a VAT margin scheme</a>, the dealer must not show VAT separately on the sales invoice for a margin scheme car. Cars sold outside the scheme go on a normal VAT invoice; see our <a href="/blog/vat-invoice-guide">VAT invoice guide</a> for those fields.</p>

<h2>Step-by-step: preparing a car sale invoice</h2>

<ol>
<li>Copy the VIN from the car itself (windscreen or door pillar) and check it against the title or log book.</li>
<li>Record the odometer reading on the day of sale.</li>
<li>Write the agreed price and any accessories or fees as separate lines.</li>
<li>Record the deposit with its date and receipt number.</li>
<li>Add the trade-in with its own VIN and mileage, plus any loan payoff.</li>
<li>Show taxes and government fees separately.</li>
<li>State the condition terms: as is, or the warranty given.</li>
<li>Sign, date and timestamp the handover; give the buyer a copy.</li>
</ol>

<p>If the buyer is paying the deposit days before collection, a separate <a href="/blog/advance-payment-receipt">advance payment receipt</a> stating whether the deposit is refundable avoids the most common private-sale argument. Dealers taking larger reservation deposits can use a formal <a href="/blog/deposit-invoice">deposit invoice</a>.</p>

<h2>Selling a car that still has a loan on it</h2>

<p>If the seller still owes money on the car, the lender usually holds the title or has a lien on it, and the buyer cannot get clear ownership until the loan is paid. The invoice should say so plainly: the outstanding balance, the lender's name, and how the payoff will be handled. A common approach is for the buyer to pay the lender directly for the payoff amount and pay the seller the difference, with both payments listed on the invoice. Dealers taking a trade-in with a loan show the payoff as a separate line, so the buyer can see the trade-in allowance, the amount owed and the net figure.</p>

<h2>Selling a car between businesses</h2>

<p>When one business sells a vehicle to another, such as a company selling an old van to a contractor, the invoice is a normal sales invoice from a business, with both businesses' legal names and tax numbers, the vehicle details and mileage, and tax applied according to the seller's registration status. If the seller is registered for VAT or GST, the sale of a business asset is usually a taxable supply, so do not assume it is tax-free just because the vehicle is used. Check with your accountant, and keep the invoice with your asset register so the disposal can be recorded correctly.</p>

<h2>What to keep after the sale</h2>

<ul>
<li>A signed copy of the invoice and bill of sale.</li>
<li>Deposit and payment receipts, and a copy of the cashier's check or transfer confirmation.</li>
<li>The odometer disclosure and title transfer or change-of-keeper confirmation.</li>
<li>For dealers, the Buyers Guide copy given to the buyer and any finance paperwork.</li>
</ul>

<p>Keep these for at least as long as your tax records. Private sellers should also notify the registration authority of the sale where that is required, so that fines and charges after the handover go to the new owner.</p>

<h2>Common mistakes on car sale invoices</h2>

<ul>
<li><strong>VIN typed from memory.</strong> One wrong character and the document describes a different car.</li>
<li><strong>No time of sale.</strong> Parking tickets and speeding fines issued on the sale day are easier to assign when the handover time is recorded.</li>
<li><strong>Vague condition terms.</strong> List known faults; "as is" does not cover misrepresentation.</li>
<li><strong>Deposit terms unstated.</strong> Say whether it is refundable and under what conditions.</li>
<li><strong>VAT shown on a margin scheme car.</strong> In the UK this is not allowed and causes problems for both sides.</li>
</ul>

<p>Whether you are a private seller or a small dealer, you can produce a clean car sale invoice in our <a href="/invoice-generator">invoice generator</a>: enter the vehicle details, deposit and terms, then download it as a PDF to print and sign. It is free to use, with no registration.</p>
`,
  },
];
