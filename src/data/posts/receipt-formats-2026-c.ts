import type { PostDraft } from "../blog";

export const RECEIPT_FORMATS_2026_C_POSTS: PostDraft[] = [
  {
    slug: "membership-fee-receipt",
    title: "Membership Fee Receipt Template: Clubs, Gyms and Societies",
    description:
      "Membership fee receipt template for gyms, clubs and associations: required fields, joining vs renewal fees, a worked sample and nonprofit receipt rules.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["gym-membership-invoice-template", "receipt-voucher-format", "donation-receipt-template"],
    faqs: [
      {
        q: "What should a membership fee receipt include?",
        a: "Include the organisation's name and address, a unique receipt number, the date of payment, the member's name and membership number, the membership type or tier, the period covered with start and end dates, the fee breakdown (joining fee, annual or monthly fee, discounts), the amount received, the payment method and reference, and the renewal date. Nonprofits should add any required statement about benefits received in exchange for the payment.",
      },
      {
        q: "Is a membership fee tax deductible?",
        a: "It depends on who you pay and what you get. Membership dues paid to a charity may be partly deductible in the US if the benefits are worth less than the payment, while gym and social club memberships are generally not deductible. Professional body subscriptions can be allowable for some employees and businesses. This is general information, not tax advice, so check the rules where you file.",
      },
      {
        q: "Do I need to issue a receipt for every monthly membership payment?",
        a: "You should keep a record of every payment, but you do not always need to send a separate document. Many clubs send a receipt for each charge automatically, while others issue an annual statement listing all monthly payments. If members claim the fee from an employer or for tax purposes, a receipt per payment or a clear annual statement makes their claim much easier.",
      },
      {
        q: "What is the difference between a joining fee and a membership fee?",
        a: "A joining fee, sometimes called an initiation or enrolment fee, is a one-time charge paid when someone first becomes a member. The membership fee or subscription is the recurring charge for each period of membership. Show them on separate lines, because refund policies, tax treatment and renewal amounts often differ between the two.",
      },
      {
        q: "What does a charity need to state on a membership receipt?",
        a: "In the US, when a member pays a charity more than 75 dollars and receives goods or services in return, the charity generally must give a written disclosure stating the deductible amount and a good-faith estimate of the benefits. There is an exception for certain low-cost annual membership benefits. Charities elsewhere have their own rules, such as UK Gift Aid restrictions on benefits.",
      },
    ],
    content: `
<p>Whether it is a gym, a golf club, a professional association or a neighbourhood society, a <strong>membership fee receipt</strong> needs to show three things clearly: who the member is, what period they have paid for, and how the amount breaks down. This membership fee receipt template covers the fields every organisation should use, a worked sample with joining and renewal fees, and the extra wording charities and nonprofits may need.</p>

<h2>When to issue a membership fee receipt</h2>
<ul>
<li><strong>On joining</strong>, covering the joining fee and the first period.</li>
<li><strong>On every renewal</strong>, whether annual, quarterly or monthly.</li>
<li><strong>On upgrades or add-ons</strong>, such as moving from a single to a family membership.</li>
<li><strong>On request</strong>, for members claiming the fee from an employer or for tax.</li>
</ul>
<p>Organisations that bill members before payment should send an invoice first and a receipt once paid. Our <a href="/blog/gym-membership-invoice-template">gym membership invoice template</a> shows the invoice side for fitness businesses.</p>

<h2>Membership fee receipt template: fields</h2>
<h3>Organisation</h3>
<ul>
<li>Name, address, email and phone</li>
<li>Registration number (charity, society or company number) if you have one</li>
<li>Tax registration number, only if your fees are taxable and you are registered</li>
</ul>
<h3>Receipt and member</h3>
<ul>
<li>Receipt number, sequential (MBR-2026-0213)</li>
<li>Date of payment</li>
<li>Member name and <strong>membership number</strong></li>
<li>Membership type: individual, family, student, corporate, life</li>
</ul>
<h3>Period, fees and payment</h3>
<ul>
<li>Period covered, with exact start and end dates</li>
<li>Joining fee (first payment only)</li>
<li>Membership fee for the period</li>
<li>Discounts or pro-rata adjustments as separate lines</li>
<li>Total received and payment method</li>
<li>Next renewal date and amount</li>
<li>Benefits statement for nonprofits where required</li>
</ul>

<h2>Sample membership fee receipt</h2>
<p>A member joins a community sports club on 15 September with an annual season running 1 April to 31 March. The club charges pro-rata for the remaining months.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Organisation</td><td>Westbrook Tennis and Squash Club</td></tr>
<tr><td>Receipt no.</td><td>MBR-2026-0213</td></tr>
<tr><td>Date</td><td>15 September 2026</td></tr>
<tr><td>Member</td><td>Daniel Price, Membership no. 1408</td></tr>
<tr><td>Type</td><td>Adult individual</td></tr>
<tr><td>Period</td><td>15 September 2026 to 31 March 2027</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Description</th><th>Calculation</th><th>Amount (GBP)</th></tr></thead>
<tbody>
<tr><td>Joining fee (one-time)</td><td>Fixed</td><td>50.00</td></tr>
<tr><td>Annual subscription, pro-rata</td><td>480.00 / 12 x 6.5 months</td><td>260.00</td></tr>
<tr><td>Locker hire, same period</td><td>6.5 months x 4.00</td><td>26.00</td></tr>
<tr><td><strong>Total received</strong></td><td>Card ending 7781</td><td><strong>336.00</strong></td></tr>
</tbody>
</table>
<p>The math: the full annual subscription is 480.00, or 40.00 a month. From mid-September to the end of March is 6.5 months, so 40.00 x 6.5 = 260.00. Locker hire at 4.00 a month for the same period is 26.00. Adding the 50.00 joining fee gives 50.00 + 260.00 + 26.00 = 336.00. The receipt should end with: "Next renewal: 1 April 2027, full annual subscription 480.00."</p>

<h2>How to create membership receipts step by step</h2>
<ol>
<li><strong>Set up a membership register</strong> with each member's number, type, start date and renewal date.</li>
<li><strong>Use one receipt series</strong> for all membership income so treasurers can reconcile it quickly.</li>
<li><strong>Show the period explicitly.</strong> "Annual membership" alone causes disputes about when it ends.</li>
<li><strong>Separate the joining fee</strong> from the subscription and any add-ons.</li>
<li><strong>Record the payment reference</strong> and match it to your bank statement.</li>
<li><strong>Send the receipt by email</strong> as a PDF, and keep a copy against the member record.</li>
</ol>
<p>Clubs collecting monthly by card or direct debit should look at <a href="/blog/recurring-payments-small-business">recurring payments for small business</a> to automate collection, then issue receipts in bulk or as an annual statement.</p>

<h2>Variations by organisation type</h2>
<h3>Gyms and fitness studios</h3>
<p>Receipts usually show the plan name, billing cycle, any freeze period and the cancellation notice required. Personal training sessions sold on top of membership should be separate lines, with the number of sessions and the expiry date of the pack.</p>
<h3>Professional associations</h3>
<p>Members often claim professional subscriptions from employers or as a business expense, so include the member's name exactly as registered, the membership grade and the subscription year.</p>
<h3>Charities, societies and nonprofits</h3>
<p>Where membership comes with benefits such as free entry or a magazine, donors need to know how much of the payment is a gift. In the US, the IRS explains that when a payment over 75 dollars is partly a contribution and partly for goods or services, the charity generally must provide a written disclosure; see the IRS page on <a href="https://www.irs.gov/node/388" target="_blank" rel="noopener noreferrer">quid pro quo contributions</a>. Certain low-cost annual membership benefits can be disregarded. For pure donations, use a <a href="/blog/donation-receipt-template">donation receipt template</a>, and for fees charged by nonprofits, the <a href="/blog/nonprofit-invoice-template">nonprofit invoice template</a> may help. This is general information, not tax advice.</p>
<h3>Corporate memberships</h3>
<p>When a company pays for several employees, issue the receipt to the company and list the named members as lines, or attach a member schedule. For example, a corporate plan for 12 staff at 35.00 a month, billed quarterly, is 12 x 35.00 x 3 = 1,260.00 per quarter. If two staff join halfway through the quarter, add them as separate pro-rata lines (2 x 35.00 x 1.5 = 105.00) rather than changing the headcount figure, so the company's finance team can see exactly who is covered and from when. Ask whether the company needs its purchase order number on the receipt; many will not process anything without it.</p>
<h3>Residents' and housing associations</h3>
<p>Monthly maintenance or association dues work like membership fees. Show the unit or flat number, the month, any arrears brought forward and the balance after this payment.</p>

<h2>Cancellations, freezes and refunds</h2>
<p>Membership disputes usually start when someone leaves early or pauses their membership. The receipt you issue at that point should work from the original numbers.</p>
<h3>Pro-rata refund</h3>
<p>Using the sample above, suppose the club's policy refunds unused whole months of subscription (but not the joining fee) when a member relocates. The member leaves on 31 December 2026, so January, February and March are unused: 3 x 40.00 = 120.00 subscription plus 3 x 4.00 = 12.00 locker hire, a refund of 132.00. Issue a refund receipt quoting MBR-2026-0213, and update the member register so the renewal reminder is not sent.</p>
<h3>Freeze or suspension</h3>
<p>If a gym allows a two-month medical freeze, the cleanest record is a new receipt or notice showing the original period, the freeze dates and the new end date, for example "Membership 1 April 2026 to 31 March 2027; frozen 1 June to 31 July 2026; new end date 31 May 2027". Any freeze fee goes on its own line.</p>
<h3>Upgrades</h3>
<p>Moving from individual to family membership mid-year is a difference calculation. If individual is 480.00 a year and family is 780.00, the difference is 300.00 a year or 25.00 a month; upgrading with 7 months left costs 7 x 25.00 = 175.00. The receipt should show both tiers and the months remaining so the member can check it.</p>

<h2>Annual membership statement</h2>
<p>For members who pay monthly, a year-end statement is often more useful than twelve separate receipts. List each payment with date, receipt number and amount, then total it:</p>
<table>
<thead><tr><th>Month</th><th>Receipt no.</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>January 2026</td><td>MBR-2026-0011</td><td>45.00</td></tr>
<tr><td>February 2026</td><td>MBR-2026-0058</td><td>45.00</td></tr>
<tr><td>March to December 2026 (10 receipts)</td><td>MBR-2026-0104 to 0927</td><td>450.00</td></tr>
<tr><td><strong>Total paid in 2026</strong></td><td></td><td><strong>540.00</strong></td></tr>
</tbody>
</table>
<p>Twelve payments of 45.00 total 540.00. Members claiming professional subscriptions or employer benefits can submit this one page instead of a stack of emails.</p>

<h2>Receipt, voucher or statement?</h2>
<p>Small associations that keep manual books often record each collection with a receipt voucher in the cash book. Our guide to the <a href="/blog/receipt-voucher-format">receipt voucher format</a> shows the accounting entry behind a membership receipt. Clubs that take cash at the front desk often use a numbered <a href="/blog/receipt-book">receipt book</a> with carbon copies, so every collection is traceable even before it reaches the books. Members who prefer one document a year can receive an annual statement that lists each payment, date and reference.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>No period dates.</strong> Always print the start and end of the membership.</li>
<li><strong>Membership number missing.</strong> It is the fastest way to find the member in your register.</li>
<li><strong>Joining fee merged with subscription.</strong> Members cannot see what renews.</li>
<li><strong>Charity benefits not disclosed.</strong> This can cost donors their deduction and the charity a penalty in the US.</li>
<li><strong>Receipts issued before payment clears.</strong> Issue after the funds arrive, or mark "subject to clearance".</li>
<li><strong>Renewal amount not stated.</strong> If fees are rising next year, say so on the receipt or in the renewal notice. Members who are surprised by a higher charge are the ones most likely to cancel or dispute it with their card issuer.</li>
</ul>

<p>Treasurers and gym owners can make a membership fee receipt in our <a href="/invoice-generator">free invoice generator</a> without registering: enter the member and period, add the joining fee and subscription as lines, mark it paid and download a PDF ready to email.</p>
`,
  },
  {
    slug: "delivery-receipt-format",
    title: "Delivery Receipt Format: Proof of Delivery Template",
    description:
      "Delivery receipt format that works as proof of delivery: required fields, a signed sample, how to record shortages and damage, and digital POD tips.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["delivery-note-template", "goods-received-note", "delivery-challan-format"],
    faqs: [
      {
        q: "What is a delivery receipt?",
        a: "A delivery receipt is a document signed by the person who receives goods, confirming that the items listed arrived at the stated address on a given date and in the stated condition. It is the seller's or carrier's proof of delivery. It is used to support the invoice, resolve \"never arrived\" disputes, and record any shortages or damage noticed at the door.",
      },
      {
        q: "Is a delivery receipt the same as a delivery note?",
        a: "They are closely related. A delivery note travels with the goods and lists what was sent. When the receiver signs it, the signed copy becomes the delivery receipt or proof of delivery. Some businesses use one document with a signature block, others use a separate short receipt form that references the delivery note number.",
      },
      {
        q: "What should I do if goods arrive damaged?",
        a: "Write the problem on the delivery receipt before signing, for example \"2 cartons crushed, contents not checked\" or \"received 18 of 20 boxes\". Take photos, keep the packaging, and notify the seller or carrier promptly in writing. Signing a clean receipt with no remarks makes later claims much harder, because it suggests the goods arrived in good order.",
      },
      {
        q: "Is an electronic signature valid for proof of delivery?",
        a: "In most countries electronic signatures captured on a phone or tablet are accepted for commercial delivery records, especially when combined with a timestamp, GPS location and photo. Couriers use electronic proof of delivery routinely. For high-value goods, some businesses also record the recipient's ID or a one-time code sent to the buyer.",
      },
      {
        q: "Who keeps the delivery receipt?",
        a: "The seller or carrier keeps the signed original as proof of delivery, and the receiver keeps a copy. The receiver's copy is matched with the purchase order and the supplier's invoice before payment. Keep delivery receipts for as long as you keep the related invoices, since they may be needed in a dispute or audit.",
      },
    ],
    content: `
<p>"We never received it" is one of the most expensive sentences in business. The answer is a signed <strong>delivery receipt</strong>, sometimes called a proof of delivery or POD: a short document the receiver signs to confirm what arrived, when, and in what condition. This guide gives you a practical delivery receipt format, a filled sample including a shortage, and the rules that make a POD stand up in a dispute.</p>

<h2>Delivery receipt vs related documents</h2>
<p>Several documents move with goods, and they are easy to confuse:</p>
<table>
<thead><tr><th>Document</th><th>Issued by</th><th>Purpose</th></tr></thead>
<tbody>
<tr><td>Delivery note</td><td>Seller</td><td>Lists what was sent with the shipment</td></tr>
<tr><td><strong>Delivery receipt</strong></td><td>Signed by receiver</td><td>Confirms what actually arrived</td></tr>
<tr><td>Goods received note</td><td>Buyer's stores team</td><td>Internal record after checking stock in</td></tr>
<tr><td>Delivery challan</td><td>Seller (India)</td><td>Movement document under GST rules</td></tr>
<tr><td>Invoice</td><td>Seller</td><td>Requests payment</td></tr>
</tbody>
</table>
<p>For the sending side, see our <a href="/blog/delivery-note-template">delivery note template</a>. For the buyer's internal check-in, see the <a href="/blog/goods-received-note">goods received note</a>. Indian businesses moving goods without a sale should also read about the <a href="/blog/delivery-challan-format">delivery challan format and GST rules</a>.</p>

<h2>Delivery receipt format: fields</h2>
<h3>Reference details</h3>
<ul>
<li>Delivery receipt number</li>
<li>Delivery note, order or invoice number it relates to</li>
<li>Customer PO number, if any</li>
<li>Carrier name and tracking or consignment number</li>
</ul>
<h3>Parties and place</h3>
<ul>
<li>Seller name and contact</li>
<li>Customer name and delivery address</li>
<li>Date and time of delivery</li>
</ul>
<h3>Goods</h3>
<ul>
<li>Item code and description</li>
<li>Quantity ordered, quantity delivered, and quantity accepted</li>
<li>Number of packages or pallets</li>
<li>Condition: good order, or remarks about damage or shortage</li>
</ul>
<h3>Confirmation</h3>
<ul>
<li>Receiver's printed name, signature and role</li>
<li>Company stamp for business deliveries</li>
<li>Driver's name and signature</li>
<li>For digital POD: photo, timestamp and GPS location</li>
</ul>

<h2>Sample delivery receipt with a shortage</h2>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Delivery receipt no.</td><td>DR-2026-0741</td></tr>
<tr><td>Delivery note / invoice</td><td>DN-5520 / INV-2026-1093</td></tr>
<tr><td>Customer PO</td><td>PO-88214</td></tr>
<tr><td>Delivered to</td><td>Brightline Cafe, Unit 4, Market Street</td></tr>
<tr><td>Date / time</td><td>12 November 2026, 09:20</td></tr>
<tr><td>Carrier</td><td>Own van, driver S. Ali</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Item</th><th>Ordered</th><th>Delivered</th><th>Accepted</th><th>Remarks</th></tr></thead>
<tbody>
<tr><td>Paper cups 12oz (case of 1,000)</td><td>10</td><td>10</td><td>10</td><td>Good order</td></tr>
<tr><td>Coffee beans 1kg</td><td>20</td><td>18</td><td>18</td><td>2 short</td></tr>
<tr><td>Oat milk 1L (case of 6)</td><td>8</td><td>8</td><td>7</td><td>1 case crushed, refused</td></tr>
</tbody>
</table>
<p>Received by: Maria Lopez, Manager, signature and stamp. The seller now knows exactly what to bill. If the invoice was for the full order, it should be reduced: with beans at 14.00 per kg and oat milk at 9.60 per case, the adjustment is (2 x 14.00) + (1 x 9.60) = 28.00 + 9.60 = 37.60, handled either by correcting the invoice before sending or by issuing a credit note.</p>

<h2>How to use delivery receipts step by step</h2>
<ol>
<li><strong>Print or load the receipt</strong> with the order lines before the driver leaves.</li>
<li><strong>Count at the door.</strong> The receiver checks package count and visible condition.</li>
<li><strong>Record differences.</strong> Write shortages, damage and refusals in the remarks column.</li>
<li><strong>Get a legible name and signature</strong>, plus a stamp for business customers.</li>
<li><strong>Leave a copy</strong> with the receiver and return the original to the office.</li>
<li><strong>Match before invoicing.</strong> Bill only the accepted quantity, or attach the POD to the invoice.</li>
</ol>
<p>Payment on delivery adds a cash step: the driver collects money and the receipt doubles as a payment receipt. Our guide to <a href="/blog/cash-on-delivery-invoicing">cash on delivery invoicing</a> covers reconciliation.</p>

<h2>Partial deliveries and backorders</h2>
<p>When an order ships in parts, each delivery gets its own receipt, and each receipt should show the running position so nobody loses track. For an order of 500 floor tiles boxes delivered in two loads:</p>
<table>
<thead><tr><th>Delivery receipt</th><th>Date</th><th>Delivered this load</th><th>Delivered to date</th><th>Balance to follow</th></tr></thead>
<tbody>
<tr><td>DR-2026-0802</td><td>3 Nov 2026</td><td>300</td><td>300</td><td>200</td></tr>
<tr><td>DR-2026-0839</td><td>10 Nov 2026</td><td>200</td><td>500</td><td>0</td></tr>
</tbody>
</table>
<p>If you invoice per delivery, each invoice references one delivery receipt. If you invoice once at the end, list both receipt numbers on the invoice. Either way, the buyer's accounts team can match quantities without phoning the warehouse.</p>

<h2>Using a POD to resolve disputes</h2>
<p>When a customer claims goods never arrived or were short, work through the evidence in this order:</p>
<ol>
<li><strong>Pull the signed receipt</strong> and check the name, time and remarks column.</li>
<li><strong>Compare with the driver's route log</strong> or GPS record for the same time.</li>
<li><strong>Check the remarks.</strong> If the receiver noted a shortage, the claim is valid for that quantity; if they signed clean, the burden shifts to them to show otherwise.</li>
<li><strong>Respond in writing</strong> with a copy of the receipt attached, and offer a credit only for what the evidence supports.</li>
</ol>
<p>This is also why the receiver's printed name matters: "signed by M. Lopez, Manager, 09:20" is persuasive, while an illegible scribble at an unknown time is not.</p>

<h2>Collection receipts for returns</h2>
<p>The same format works in reverse when you collect goods from a customer, such as returns, rental equipment or empty pallets. A collection receipt lists what was picked up, its condition and the customer's signature, and the driver signs as the person taking the goods. This matters because the customer's refund or credit usually depends on what actually came back. For example, a customer returns 6 of 8 hired event chairs at collection and 2 are reported missing: the collection receipt records "6 collected, 2 not available", and the hire company can bill the replacement cost of the 2 chairs with the receipt as evidence. When the returned goods are checked in at the warehouse, the buyer or seller records them on a <a href="/blog/goods-return-note-format">goods return note</a>, which feeds the credit note.</p>
<p>Service businesses can use a similar sign-off at the end of a job, confirming the work was done and the site left in order. A short completion line on the receipt ("installation completed and tested, customer satisfied") avoids a separate document for small jobs.</p>

<h2>Layout tips for paper delivery receipts</h2>
<ul>
<li>Keep it to one page, with the order lines pre-printed so the driver only fills in delivered and accepted quantities.</li>
<li>Use pre-numbered duplicate books (one copy stays, one returns) so missing receipts are obvious.</li>
<li>Put the remarks column right next to the quantities rather than at the bottom, where it gets skipped.</li>
<li>Print the instruction "Please note any damage or shortage before signing" above the signature line.</li>
</ul>
<p>Keep signed receipts for at least as long as the related invoices, which in most countries means several years under tax record-keeping rules.</p>

<h2>Digital proof of delivery</h2>
<p>Most couriers now capture POD on a phone: signature on screen, a photo of the parcel at the door, a timestamp and a GPS location. For contactless drop-offs, the photo and location replace the signature. Small businesses can do the same with a simple form app, then attach the record to the invoice PDF. Keep the same fields as the paper version so nothing is lost.</p>

<h2>Industry variations</h2>
<h3>Wholesale and distribution</h3>
<p>Multi-drop routes need one receipt per stop, with case counts and returned empties. Unit of measure must match the invoice exactly. Drivers should hand in all signed receipts at the end of the route so the office can invoice the same day.</p>
<h3>Courier and same-day delivery</h3>
<p>Couriers record collection time, delivery time and recipient name for each job; that data then feeds the <a href="/blog/courier-delivery-invoice-template">courier invoice template</a> at month end.</p>
<h3>Furniture and appliances</h3>
<p>Add installation status, serial numbers and a line confirming the customer inspected the item for scratches before the driver left.</p>
<h3>Logistics and freight</h3>
<p>Freight deliveries often use the carrier's own consignment note or bill of lading as POD. A short delivery receipt referencing the consignment number is still useful for your own records; our <a href="/blog/delivery-order-format">delivery order format</a> covers the release of goods at ports and warehouses.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Signature with no printed name.</strong> A scribble cannot be traced to a person.</li>
<li><strong>Clean signature despite damage.</strong> Always note problems before signing.</li>
<li><strong>No time of delivery.</strong> Time matters for perishable goods and late-delivery penalties.</li>
<li><strong>Invoicing ordered quantities instead of accepted quantities.</strong> This creates disputes and short payments.</li>
<li><strong>Losing the original.</strong> Scan PODs the same day and file them against the invoice.</li>
<li><strong>Accepting a signature from anyone on site.</strong> Agree in advance who may sign for deliveries at each customer location, especially for high-value goods. A signature from a passer-by or a different tenant in the building weakens your proof.</li>
<li><strong>Mismatched units.</strong> If the order is in cases and the receipt counts single units, the quantities will never reconcile. Use the same unit of measure on the order, delivery note, receipt and invoice.</li>
</ul>

<p>Once the delivery is confirmed, you can turn the accepted quantities into an invoice or a paid receipt in our <a href="/invoice-generator">free invoice generator</a> and download it as a PDF, with no sign-up needed.</p>
`,
  },
  {
    slug: "booking-confirmation-template",
    title: "Booking Confirmation Template: What to Include and Sample",
    description:
      "Booking confirmation template for hotels, tours, venues and services: required fields, deposit and balance math, cancellation wording and a filled sample.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["hotel-booking-voucher-format", "deposit-invoice", "vacation-rental-invoice-template"],
    faqs: [
      {
        q: "What should a booking confirmation include?",
        a: "A booking confirmation should include a booking reference, the business name and contact details, the customer's name, what was booked, the dates and times, the number of guests or participants, the price breakdown, any deposit paid and the balance due with its due date, the cancellation and change policy, and any arrival instructions. It should be sent promptly after the booking is accepted.",
      },
      {
        q: "Is a booking confirmation the same as an invoice?",
        a: "No. A booking confirmation confirms the reservation and its terms. An invoice requests payment and, in many countries, has legal content requirements such as tax details. A booking confirmation can show prices and payments, but if the customer needs to claim tax or business expenses, issue a proper invoice or receipt as well, usually when payment is taken or the service is completed.",
      },
      {
        q: "How do I write a booking confirmation email?",
        a: "Use a clear subject line with the booking reference and date, such as \"Booking confirmed: Ref BK-2026-0431, 20 December\". Open by confirming the booking, then list the details in a short table: what, when, where, who, price, deposit paid, balance and due date. End with the cancellation policy, arrival instructions and a contact for changes. Attach a PDF copy for the customer's records.",
      },
      {
        q: "Should a booking confirmation include the cancellation policy?",
        a: "Yes. The confirmation is the most reliable place to restate cancellation terms, because the customer has it in writing at the moment the contract is formed. Give actual dates rather than relative terms: \"Full refund of deposit if cancelled by 6 December 2026; deposit forfeited after that date\" is much clearer than \"14 days' notice required\".",
      },
      {
        q: "When should a booking confirmation be sent?",
        a: "Send it as soon as the booking is accepted and any required deposit has been received. If you accept bookings provisionally, send a provisional hold with an expiry date first, then a full confirmation once payment arrives. Sending a reminder with the same details a few days before the booking date reduces no-shows.",
      },
    ],
    content: `
<p>A <strong>booking confirmation</strong> is the written record that a reservation has been accepted: what was booked, for when, for whom, at what price, and on what terms. Hotels, tour operators, salons, venues, tutors and rental businesses all send one, and the best ones prevent most of the arguments that come later. Below is a booking confirmation template you can adapt, a filled sample with deposit and balance math, and the wording that keeps cancellation disputes short.</p>

<h2>What a booking confirmation does</h2>
<ul>
<li><strong>Confirms the contract.</strong> It shows the business accepted the booking on the stated terms.</li>
<li><strong>Records money paid.</strong> Deposits and prepayments are listed, with the balance and due date.</li>
<li><strong>Sets expectations.</strong> Arrival times, what to bring, and what is or is not included.</li>
<li><strong>Restates policies.</strong> Cancellation, changes, no-shows and damage.</li>
</ul>
<p>It is not a substitute for an invoice. When the customer needs tax details or a business expense record, issue a <a href="/blog/deposit-invoice">deposit invoice</a> for the advance and a final invoice or receipt for the balance.</p>

<h2>Booking confirmation template: fields</h2>
<h3>Header</h3>
<ul>
<li>Business name, address, phone, email and website</li>
<li>Title: "Booking Confirmation"</li>
<li><strong>Booking reference</strong> (BK-2026-0431)</li>
<li>Date the confirmation was issued</li>
</ul>
<h3>Customer</h3>
<ul>
<li>Lead customer name, phone and email</li>
<li>Company name for corporate bookings</li>
<li>Number of guests, participants or units</li>
</ul>
<h3>Booking details</h3>
<ul>
<li>Service, room type, package, venue space or item booked</li>
<li>Date(s), start and end times, check-in and check-out</li>
<li>Location or meeting point</li>
<li>Inclusions and exclusions</li>
<li>Special requests acknowledged</li>
</ul>
<h3>Money</h3>
<ul>
<li>Price breakdown with taxes and fees shown separately</li>
<li>Deposit received, date and method</li>
<li>Balance due and its due date</li>
<li>Accepted payment methods</li>
</ul>
<h3>Terms</h3>
<ul>
<li>Cancellation and refund policy with actual dates</li>
<li>Change or rescheduling policy</li>
<li>No-show and late arrival rules</li>
<li>Contact for changes</li>
</ul>

<h2>Sample booking confirmation</h2>
<p>A small events venue confirms a private dinner booking with a 30% deposit.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Booking reference</td><td>BK-2026-0431</td></tr>
<tr><td>Issued</td><td>12 November 2026</td></tr>
<tr><td>Customer</td><td>Laura Bennett, Bennett Design Ltd</td></tr>
<tr><td>Booking</td><td>Private dining room, 3-course set menu</td></tr>
<tr><td>Date and time</td><td>20 December 2026, 19:00 to 23:00</td></tr>
<tr><td>Guests</td><td>24</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Item</th><th>Calculation</th><th>Amount (USD)</th></tr></thead>
<tbody>
<tr><td>Set menu</td><td>24 x 55.00</td><td>1,320.00</td></tr>
<tr><td>Room hire</td><td>Flat fee</td><td>250.00</td></tr>
<tr><td>Subtotal</td><td></td><td>1,570.00</td></tr>
<tr><td>Sales tax (8%)</td><td>1,570.00 x 0.08</td><td>125.60</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>1,695.60</strong></td></tr>
<tr><td>Deposit received 12 Nov (30%)</td><td>1,695.60 x 0.30</td><td>-508.68</td></tr>
<tr><td><strong>Balance due by 13 December 2026</strong></td><td></td><td><strong>1,186.92</strong></td></tr>
</tbody>
</table>
<p>The math: 24 guests x 55.00 = 1,320.00, plus 250.00 room hire = 1,570.00. Tax at an illustrative 8% is 125.60, for a total of 1,695.60. A 30% deposit is 508.68, leaving 1,186.92. Final guest numbers might change the balance, so the confirmation should say: "Final numbers by 13 December; balance will be adjusted at 55.00 per guest." Use our <a href="/tools/sales-tax-calculator">sales tax calculator</a> to check the rate that applies in your area.</p>
<p>Cancellation wording that works: "Deposit fully refundable if cancelled by 29 November 2026. After that date the deposit is non-refundable. Cancellations after 13 December are charged in full."</p>

<h2>How to send a booking confirmation step by step</h2>
<ol>
<li><strong>Assign a booking reference</strong> from a single series so phone, email and payment records all match.</li>
<li><strong>Take the deposit</strong> and record the date and method.</li>
<li><strong>Fill the template</strong> with details exactly as agreed; avoid "TBC" where you can.</li>
<li><strong>Convert relative deadlines to dates.</strong> "14 days before" becomes "by 6 December".</li>
<li><strong>Send by email with a PDF attached</strong> and the reference in the subject line.</li>
<li><strong>Send a reminder</strong> a few days before the balance due date or the booking itself.</li>
</ol>
<p>If you confirm orders for products rather than reservations, the <a href="/blog/order-confirmation-email-template">order confirmation email template</a> is a better fit.</p>

<h2>Provisional holds vs confirmed bookings</h2>
<p>Many businesses hold a date before the customer pays. Make the difference explicit, because customers often treat any email as a confirmation.</p>
<table>
<thead><tr><th></th><th>Provisional hold</th><th>Booking confirmation</th></tr></thead>
<tbody>
<tr><td>Title</td><td>"Provisional booking: not yet confirmed"</td><td>"Booking Confirmation"</td></tr>
<tr><td>Payment</td><td>None yet</td><td>Deposit or full payment received</td></tr>
<tr><td>Expiry</td><td>"Held until 18:00 on 15 November 2026"</td><td>Not applicable</td></tr>
<tr><td>Policy</td><td>Brief summary</td><td>Full cancellation and change terms</td></tr>
</tbody>
</table>
<p>When the hold expires without payment, send a one-line release email so the date is clearly free again.</p>

<h2>Handling amendments</h2>
<p>When a customer changes a booking, send an amended confirmation that keeps the same reference with a suffix (BK-2026-0431-A1) and shows what changed. Using the sample, if guest numbers rise from 24 to 28, the set menu becomes 28 x 55.00 = 1,540.00, the subtotal 1,540.00 + 250.00 = 1,790.00, tax 1,790.00 x 0.08 = 143.20, and the total 1,933.20. Less the deposit already paid of 508.68, the new balance is 1,424.52. Show the old and new totals side by side so the customer can see the 237.60 increase at a glance (1,933.20 - 1,695.60).</p>

<h2>Deposits: how much to take and how to word them</h2>
<p>The deposit is what turns a reservation into a commitment, so the confirmation has to describe it precisely. Common approaches:</p>
<ul>
<li><strong>Percentage deposit</strong> (20% to 50%) for events, venues and tours where you turn away other customers once the date is booked.</li>
<li><strong>First night or first session</strong> for accommodation and appointments.</li>
<li><strong>Full prepayment</strong> for low-value or high no-show bookings, such as classes.</li>
<li><strong>Card guarantee only</strong>, where nothing is charged unless the customer cancels late or does not arrive.</li>
</ul>
<p>State whether the deposit is refundable, until when, and whether it is deducted from the final bill. "Deposit of 508.68 is deducted from the total; refundable in full until 29 November 2026" leaves no room for misunderstanding. Where the deposit is a genuine advance payment for the service, many businesses issue an <a href="/blog/advance-payment-receipt">advance payment receipt</a> alongside the confirmation so the customer has proof of payment in a separate document.</p>
<p>Avoid calling a non-refundable deposit a "booking fee" in one place and a "deposit" in another. Inconsistent labels are a common source of chargebacks, because the customer's bank will read the confirmation literally.</p>

<h2>Sample booking confirmation email</h2>
<p><strong>Subject:</strong> Booking confirmed: BK-2026-0431, private dinner, 20 December 2026</p>
<p>Dear Laura,</p>
<p>Thank you for your deposit of 508.68 received today. Your booking of the private dining room for 24 guests on Sunday 20 December 2026, 19:00 to 23:00, is now confirmed. The full confirmation, including the menu and price breakdown, is attached as a PDF.</p>
<p>The balance of 1,186.92 is due by 13 December 2026, together with your final guest numbers. The deposit is fully refundable if you cancel by 29 November 2026. Please reply to this email or call us with any dietary requirements.</p>
<p>Kind regards, Events Team</p>
<p>Keep the email short and let the attached PDF carry the detail. Once the balance arrives, a short <a href="/blog/payment-confirmation-email">payment confirmation email</a> closes the loop.</p>

<h2>Variations by business type</h2>
<h3>Hotels and guest houses</h3>
<p>Include room type, rate per night, number of nights, check-in and check-out times, and whether taxes are included. Travel agents often issue a separate <a href="/blog/hotel-booking-voucher-format">hotel booking voucher</a> that the guest presents on arrival. The final stay is billed on a <a href="/blog/hotel-invoice-template">hotel invoice or folio</a>.</p>
<h3>Holiday rentals</h3>
<p>Add the security deposit, cleaning fee, maximum occupancy and house rules. Our <a href="/blog/vacation-rental-invoice-template">vacation rental invoice template</a> covers billing for direct bookings.</p>
<h3>Venues and events</h3>
<p>List the space, access times for setup and breakdown, catering minimums and the final numbers deadline.</p>
<h3>Appointments and classes</h3>
<p>For salons, clinics, tutors and studios, keep it short: service, practitioner, date, time, duration, price and late-cancellation fee.</p>
<h3>Tours and activities</h3>
<p>Include meeting point, what to bring, fitness or age requirements, weather policy and the operator's emergency contact. For multi-day packages, add a short day-by-day itinerary and list which meals, transfers and entry tickets are included, because those are the items customers most often assume are covered when they are not.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>No booking reference.</strong> Customers then quote names and dates, which leads to mix-ups.</li>
<li><strong>Relative deadlines only.</strong> Always give calendar dates.</li>
<li><strong>Deposit not shown.</strong> Customers lose track of what they have paid.</li>
<li><strong>Taxes hidden in the total.</strong> Show them so there is no surprise at checkout.</li>
<li><strong>No policy text.</strong> A cancellation policy on your website alone is harder to rely on.</li>
<li><strong>Wrong time zone or format.</strong> For international guests, write dates in words ("20 December 2026") rather than 12/20/26 or 20/12/26, and state the local time zone for start and check-in times.</li>
<li><strong>Customer details not checked.</strong> A mistyped email address means the confirmation never arrives. Ask the customer to reply to confirm receipt for large or high-value bookings, and keep that reply on file with the booking.</li>
</ul>

<p>When the deposit or balance comes in, you can produce a matching invoice or paid receipt in our <a href="/invoice-generator">invoice generator</a>, free and with no sign-up, and download it as a PDF to attach to your booking confirmation email.</p>
`,
  },
  {
    slug: "parking-receipt-template",
    title: "Parking Receipt Template: Fields, Sample and Expense Rules",
    description:
      "Parking receipt template for car parks, valet and event parking: required fields, hourly fee math, a filled sample and when parking is a deductible expense.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["taxi-receipt-template", "reimbursable-expenses-invoice", "lost-receipt"],
    faqs: [
      {
        q: "What should a parking receipt include?",
        a: "A parking receipt should show the operator or car park name and location, a receipt or ticket number, the vehicle registration, the entry and exit date and time, the duration, the tariff applied, the amount paid, any tax included, the payment method and the operator's tax number if registered. For monthly or reserved parking, it should also show the bay number and the period covered.",
      },
      {
        q: "Can I claim parking fees as a business expense?",
        a: "Generally yes when the parking is part of business travel, such as visiting a client or a temporary work site. Parking at your regular place of work is usually treated as part of commuting and is not deductible in the US or UK. Parking fines and penalty charges are generally not deductible. This is general information, not tax advice, so check your own country's rules.",
      },
      {
        q: "Is a pay-and-display ticket a valid receipt?",
        a: "A pay-and-display ticket shows the location, time and amount, so many employers accept it for small parking claims. It often lacks a tax breakdown, so VAT-registered businesses may need a VAT receipt to reclaim VAT. Many machines and parking apps can issue a full receipt on request, which is better evidence for expense claims.",
      },
      {
        q: "How do parking apps provide receipts?",
        a: "Parking apps usually email a receipt after each session and keep a history in the account, showing location code, vehicle, start and end time, tariff and payment. Many also offer a monthly statement or business account with VAT receipts. Download or forward them to your expense system regularly, since some apps only keep history for a limited time.",
      },
      {
        q: "Should a valet parking receipt show tips?",
        a: "Yes, as a separate line if the tip is paid through the same transaction. Show the valet fee, any tax and the tip individually so finance teams can apply their expense policy, which may cap or exclude tips. If the tip is given in cash, the receipt shows only the valet fee and the traveller records the tip separately if their policy allows it.",
      },
    ],
    content: `
<p>Parking costs are small individually but add up quickly on expense reports, and a missing or vague receipt is one of the most common reasons claims get bounced. A good <strong>parking receipt</strong> shows where the vehicle was parked, when it entered and left, which tariff applied and how much was paid. This parking receipt template is written for car park operators, valet services, event organisers and property managers who rent bays, with a worked sample and notes on when parking is a deductible expense.</p>

<h2>Who issues parking receipts</h2>
<ul>
<li><strong>Car park operators</strong>: hourly and daily parking at sites, hospitals, airports and stations.</li>
<li><strong>Valet services</strong>: at hotels, restaurants and events.</li>
<li><strong>Event organisers</strong>: pre-paid parking passes for concerts, weddings and exhibitions.</li>
<li><strong>Landlords and property managers</strong>: monthly bays or garages rented to tenants or neighbours.</li>
</ul>

<h2>Parking receipt template: fields</h2>
<h3>Operator</h3>
<ul>
<li>Operator name and car park name or site code</li>
<li>Address of the car park</li>
<li>Contact number or email</li>
<li>Tax registration number, if registered</li>
</ul>
<h3>Parking session</h3>
<ul>
<li>Receipt or ticket number</li>
<li>Vehicle registration number</li>
<li>Entry date and time</li>
<li>Exit date and time</li>
<li>Duration</li>
<li>Bay or level number (for reserved or valet parking)</li>
</ul>
<h3>Charges and payment</h3>
<ul>
<li>Tariff band applied (for example "2 to 4 hours")</li>
<li>Amount before tax, tax, and total, where tax is charged</li>
<li>Extras: valet fee, EV charging, lost-ticket fee</li>
<li>Payment method and reference</li>
</ul>

<h2>Sample parking receipt with tariff math</h2>
<p>A city car park charges 3.50 for the first hour, 2.50 for each additional hour, and caps the daily charge at 18.00. Prices include VAT at 20%.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Operator</td><td>Central Square Car Park, Site CSQ-01</td></tr>
<tr><td>Receipt no.</td><td>CSQ-261112-0388</td></tr>
<tr><td>Vehicle</td><td>Reg. LM70 XYZ</td></tr>
<tr><td>Entry</td><td>12 Nov 2026, 08:47</td></tr>
<tr><td>Exit</td><td>12 Nov 2026, 13:15</td></tr>
<tr><td>Duration</td><td>4 h 28 min (charged as 5 hours)</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Charge</th><th>Calculation</th><th>Amount (GBP)</th></tr></thead>
<tbody>
<tr><td>First hour</td><td>1 x 3.50</td><td>3.50</td></tr>
<tr><td>Additional hours</td><td>4 x 2.50</td><td>10.00</td></tr>
<tr><td><strong>Total paid (incl. VAT)</strong></td><td>Contactless, card ending 4410</td><td><strong>13.50</strong></td></tr>
<tr><td>Of which VAT at 20%</td><td>13.50 / 6</td><td>2.25</td></tr>
<tr><td>Net amount</td><td>13.50 - 2.25</td><td>11.25</td></tr>
</tbody>
</table>
<p>The math: a stay of 4 hours 28 minutes is charged as 5 started hours. The first hour costs 3.50 and the remaining four cost 4 x 2.50 = 10.00, for 13.50, which is under the 18.00 daily cap. When a price includes 20% VAT, the VAT portion is one sixth of the gross: 13.50 / 6 = 2.25. Showing that split is what lets a VAT-registered business reclaim it.</p>

<h3>Monthly and season parking receipts</h3>
<p>For a rented bay, replace the session fields with the period: "Bay B-14, 1 to 30 November 2026, monthly rate 120.00, paid 1 November by bank transfer." Landlords who bill tenants for parking alongside rent can add it as a line on the <a href="/blog/rent-receipt-template">rent receipt</a>.</p>
<p>Season tickets work the same way over a longer period. A quarterly permit at 120.00 a month with a 5% prepayment discount is 3 x 120.00 = 360.00 less 18.00, so 342.00. The receipt should list the permit number, the vehicles allowed to use it (often two registrations for one permit), the car park or zone, the start and end dates, and whether the bay is reserved or unreserved. If a permit holder changes vehicle mid-term, issue an amended permit with the same number rather than a new receipt, because no new payment has been made.</p>
<p>When a tenant or employee leaves part-way through a period, refund unused full months by reference to the original receipt. Using the example, cancelling after one month of the quarter returns 342.00 / 3 x 2 = 228.00, unless your terms say the discount is lost on early cancellation, in which case the refund is 342.00 - 120.00 = 222.00. Put whichever rule you use in the permit terms, not just in staff memory.</p>

<h2>How to issue parking receipts step by step</h2>
<ol>
<li><strong>Publish your tariff</strong> and use the same bands on every receipt.</li>
<li><strong>Record entry and exit times</strong> from the ticket, barrier system or valet log.</li>
<li><strong>Capture the vehicle registration</strong>; it ties the receipt to a specific car.</li>
<li><strong>Calculate the charge</strong> using the tariff band and any daily cap.</li>
<li><strong>Show tax separately</strong> if you are registered for VAT, GST or sales tax.</li>
<li><strong>Offer a printed or emailed receipt</strong> at exit, at the machine, or through your app.</li>
</ol>

<h2>Lost tickets, overstays and extras</h2>
<p>Disputes at the exit barrier usually involve charges the driver did not expect. List them on the receipt as separate lines with the rule that triggered them:</p>
<ul>
<li><strong>Lost ticket fee</strong>: often the daily maximum. If the driver can prove entry time (by a timestamped photo or the barrier camera log), many operators charge the actual tariff instead.</li>
<li><strong>Overstay on a pre-booked slot</strong>: for example, booked 08:00 to 12:00, exited 13:15, so 1 hour 15 minutes over, charged as 2 started hours x 2.50 = 5.00.</li>
<li><strong>EV charging</strong>: show kWh and rate, such as 18.4 kWh x 0.65 = 11.96, separate from the parking fee.</li>
</ul>

<h2>Valet and event parking receipts</h2>
<p>Valet services should add the claim ticket number, the car's make and colour, and the time the car was returned. A typical valet receipt reads: valet fee 25.00, sales tax 2.00, tip 5.00, total 32.00, with the tip clearly separate. For events, pre-paid passes work like a ticket: show the event name, date, car park zone, pass number and price, and send it with the event booking. If you confirm event parking with the reservation, it can sit on the same <a href="/blog/booking-confirmation-template">booking confirmation</a> as a line item.</p>

<h2>Daily reconciliation for small operators</h2>
<p>Small car parks and private lots without automated systems should reconcile every day. Count tickets issued (first and last number), multiply by the tariffs charged, and compare with cash and card takings. For example: 64 sessions recorded totalling 486.50; card settlement 371.00 plus cash 115.50 equals 486.50, so the day balances. Record the totals in a simple takings sheet or cash book, and investigate any gap the same day while staff still remember the shift.</p>

<h2>When is parking a deductible expense?</h2>
<h3>United States</h3>
<p>Parking fees for business trips and client visits are generally deductible business expenses, while parking at your regular workplace is treated as a commuting cost. IRS <a href="https://www.irs.gov/publications/p463" target="_blank" rel="noopener noreferrer">Publication 463</a> covers travel and transportation records, including when receipts are needed. Self-employed people using the standard mileage rate can generally still deduct business parking and tolls separately.</p>
<h3>United Kingdom</h3>
<p>Parking on business journeys is generally an allowable expense for the self-employed and can be reimbursed tax-free to employees; parking at the permanent workplace is not. Parking fines and penalty charge notices are not allowable.</p>
<h3>India and Pakistan</h3>
<p>Employers typically reimburse parking as part of local conveyance claims against receipts or a signed conveyance statement. Many paid car parks at malls, hospitals and airports issue printed tickets with the entry time and amount; keep them with the conveyance claim, and note the business purpose of the visit next to each one.</p>
<p>This section is general information, not tax advice.</p>

<h2>Using parking receipts in expense claims</h2>
<p>Attach the receipt to your <a href="/blog/expense-report-template">expense report</a> with the business purpose, and log the matching journey in your <a href="/blog/mileage-log-template">mileage log</a>. Contractors who pass parking costs to clients can bill them at cost, as described in our guide to the <a href="/blog/reimbursable-expenses-invoice">reimbursable expenses invoice</a>. If you went by cab instead, keep a <a href="/blog/taxi-receipt-template">taxi receipt</a>.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>No vehicle number.</strong> The receipt could belong to anyone.</li>
<li><strong>Exit time missing.</strong> Duration and tariff cannot be checked.</li>
<li><strong>VAT not shown.</strong> Businesses cannot reclaim tax they cannot see.</li>
<li><strong>Fines filed as parking fees.</strong> Penalty charges are a different, usually non-deductible, item.</li>
<li><strong>Faded thermal tickets.</strong> Scan or photograph them the same day.</li>
<li><strong>Tariff not stated.</strong> A total with no tariff band makes it impossible for the driver, or an employer, to check whether the charge was right. Print the band ("4 to 5 hours") or the hourly rate on every receipt.</li>
<li><strong>Receipts for monthly bays with no period.</strong> "Parking 120.00" does not say which month was paid. Always give the start and end dates, and the bay or permit number, so tenants and auditors can match payments to months.</li>
</ul>
<p>If a genuine ticket is gone, our <a href="/blog/lost-receipt">lost receipt guide</a> explains what employers and tax authorities usually accept instead.</p>

<p>Operators, valet services and landlords renting bays can create numbered parking receipts in our <a href="/invoice-generator">free invoice generator</a>: add the session or monthly period as a line, include tax if you are registered, and download a PDF instantly without making an account.</p>
`,
  },
  {
    slug: "receipt-voucher-format",
    title: "Receipt Voucher Format: Accounting and GST Rules",
    description:
      "Receipt voucher format explained: accounting cash and bank receipt vouchers, India's GST receipt voucher for advances under Rule 50, sample and entries.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["payment-voucher-format", "advance-payment-receipt", "cash-book-format"],
    faqs: [
      {
        q: "What is a receipt voucher?",
        a: "A receipt voucher is a document that records money received by a business. In bookkeeping, it supports the entry in the cash book or bank book and shows who paid, how much, why and how. In India, a receipt voucher also has a specific legal meaning under GST: a supplier issues it when receiving an advance payment for a supply of services before the invoice is raised.",
      },
      {
        q: "What is the difference between a receipt voucher and a payment voucher?",
        a: "A receipt voucher records money coming into the business, such as a customer paying an invoice. A payment voucher records money going out, such as paying a supplier or an expense. Both support the cash book or bank book, and both should be numbered, dated and authorised. The accounting entry is opposite: receipts debit cash or bank, payments credit it.",
      },
      {
        q: "When is a GST receipt voucher required in India?",
        a: "Under Section 31(3)(d) of the CGST Act, a registered supplier who receives an advance payment must issue a receipt voucher. Since a 2017 notification removed GST on advances received for most supplies of goods, receipt vouchers are now mainly needed for advances against services, where GST is payable at the time of the advance. This is general information, not tax advice.",
      },
      {
        q: "What details are required on a GST receipt voucher?",
        a: "Rule 50 of the CGST Rules requires the supplier's name, address and GSTIN, a consecutive serial number of up to 16 characters, the date, the recipient's name, address and GSTIN if registered, a description of the goods or services, the advance amount, the tax rate, the tax amount split into central, state, integrated or union territory tax and cess, the place of supply, whether reverse charge applies, and a signature.",
      },
      {
        q: "Is a receipt voucher the same as a receipt?",
        a: "Not exactly. A receipt is given to the payer as proof of payment. A receipt voucher is an accounting document kept by the business to support its books, although many small businesses give the customer a copy, which then also works as their receipt. Under Indian GST, a receipt voucher is a specific statutory document for advances, separate from the tax invoice issued later.",
      },
    ],
    content: `
<p>The term <strong>receipt voucher</strong> means two related things. In everyday bookkeeping, it is the internal document that records money coming into a business and supports the cash or bank book entry. In India, it also names a statutory GST document that a registered supplier must issue when it receives an advance before raising the tax invoice. This guide covers both: a general receipt voucher format with a sample and journal entry, and the GST version with every field Rule 50 requires.</p>

<h2>Receipt voucher in accounting</h2>
<p>Every entry in your books should be backed by a document. For money paid out, that is a <a href="/blog/payment-voucher-format">payment voucher</a>. For money received, it is a receipt voucher. Typical uses:</p>
<ul>
<li>A customer pays an invoice in cash or by bank transfer</li>
<li>A customer pays an advance or deposit</li>
<li>Miscellaneous income: scrap sales, rent received, interest, refunds from suppliers</li>
<li>Owner's capital introduced</li>
</ul>
<p>Businesses usually keep two series: a cash receipt voucher and a bank receipt voucher, matching the two books they support. Our guide to the <a href="/blog/cash-book-format">cash book format</a> shows where each voucher is posted.</p>

<h3>Fields in an accounting receipt voucher</h3>
<ul>
<li>Business name and "Receipt Voucher" title (cash or bank)</li>
<li>Voucher number and date</li>
<li>Received from: name of the payer</li>
<li>Account to be credited (customer ledger or income head)</li>
<li>Amount in figures and words</li>
<li>Mode: cash, cheque number and bank, transfer reference</li>
<li>Narration: against which invoice or for what purpose</li>
<li>Prepared by, checked by, approved by, and receiver's signature</li>
</ul>

<h3>Sample accounting receipt voucher</h3>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Voucher</td><td>Bank Receipt Voucher BRV-2026-0319</td></tr>
<tr><td>Date</td><td>12 November 2026</td></tr>
<tr><td>Received from</td><td>Alpha Traders</td></tr>
<tr><td>Account credited</td><td>Alpha Traders (customer ledger)</td></tr>
<tr><td>Amount</td><td>85,000 (Eighty-five thousand only)</td></tr>
<tr><td>Mode</td><td>Bank transfer, ref. 20261112-55471</td></tr>
<tr><td>Narration</td><td>Against INV-2026-0874 (90,000) less 5,000 withholding tax deducted, certificate received</td></tr>
</tbody>
</table>
<p>The math: invoice 90,000 - tax withheld by the customer 5,000 = 85,000 received in the bank. The journal entry is:</p>
<table>
<thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead>
<tbody>
<tr><td>Bank</td><td>85,000</td><td></td></tr>
<tr><td>Tax withheld (receivable/advance tax)</td><td>5,000</td><td></td></tr>
<tr><td>Alpha Traders (customer)</td><td></td><td>90,000</td></tr>
</tbody>
</table>
<p>The customer's balance is cleared in full, the bank shows the actual deposit, and the withheld tax is tracked as an asset to claim later. For more examples, see our guide to <a href="/blog/journal-entries">journal entries for invoices and payments</a>.</p>

<h2>Receipt voucher format under GST (India)</h2>
<p>Under Section 31(3)(d) of the CGST Act, a registered person who receives an advance payment for a supply must issue a receipt voucher. The required contents are set out in Rule 50 of the CGST Rules, available in the <a href="https://cbic-gst.gov.in/pdf/CGST-Rules-updated-13092018.pdf" target="_blank" rel="noopener noreferrer">CBIC's published CGST Rules</a>.</p>
<p>An important practical point: since a 2017 notification, GST is generally not payable on advances received for supplies of goods (except for composition dealers in some cases), so in practice GST receipt vouchers are used mainly for <strong>advances against services</strong>. Confirm the current position with a tax adviser; this guide is general information, not tax advice.</p>

<h3>Rule 50 fields</h3>
<ol>
<li>Name, address and GSTIN of the supplier</li>
<li>A consecutive serial number, up to 16 characters, using letters, numbers, hyphens or slashes, unique for the financial year</li>
<li>Date of issue</li>
<li>Name, address and GSTIN or UIN of the recipient, if registered</li>
<li>Description of the goods or services</li>
<li>Amount of advance taken</li>
<li>Rate of tax (central, state, integrated, union territory tax, cess)</li>
<li>Amount of tax charged in respect of each</li>
<li>Place of supply, with the state name and code, for inter-state supplies</li>
<li>Whether tax is payable on reverse charge</li>
<li>Signature or digital signature of the supplier or authorised representative</li>
</ol>
<p>Rule 50 also says that where the rate of tax cannot be determined at the time of the advance, tax is paid at 18%, and where the nature of supply (intra-state or inter-state) cannot be determined, it is treated as inter-state.</p>

<h3>Sample GST receipt voucher</h3>
<p>A Bengaluru IT consultancy receives an advance of 1,18,000 from a client in the same state for a software project. The advance is treated as inclusive of 18% GST.</p>
<table>
<thead><tr><th>Field</th><th>Entry</th></tr></thead>
<tbody>
<tr><td>Supplier</td><td>Codeline Solutions, Bengaluru, GSTIN 29XXXXXXXXXXXZX</td></tr>
<tr><td>Receipt voucher no.</td><td>RV/26-27/0042</td></tr>
<tr><td>Date</td><td>12 November 2026</td></tr>
<tr><td>Recipient</td><td>Northwind Retail Pvt Ltd, Mysuru, GSTIN 29XXXXXXXXXXXZY</td></tr>
<tr><td>Description</td><td>Advance for inventory software development (SAC 998314)</td></tr>
<tr><td>Place of supply</td><td>Karnataka (29)</td></tr>
<tr><td>Reverse charge</td><td>No</td></tr>
</tbody>
</table>
<table>
<thead><tr><th>Item</th><th>Calculation</th><th>Amount (INR)</th></tr></thead>
<tbody>
<tr><td>Advance received (incl. GST)</td><td></td><td>1,18,000</td></tr>
<tr><td>Taxable value</td><td>1,18,000 x 100 / 118</td><td>1,00,000</td></tr>
<tr><td>CGST 9%</td><td>1,00,000 x 9%</td><td>9,000</td></tr>
<tr><td>SGST 9%</td><td>1,00,000 x 9%</td><td>9,000</td></tr>
</tbody>
</table>
<p>The math: 1,18,000 / 1.18 = 1,00,000 taxable value, and 9% CGST plus 9% SGST gives 18,000 tax, which checks back to 1,18,000. If the client were in another state, the 18,000 would be shown as IGST instead. Our guide on <a href="/blog/how-to-calculate-gst">how to calculate GST</a> covers inclusive and exclusive calculations in more detail.</p>
<p>When the work is billed, the tax invoice shows the full value and adjusts the tax already paid on the advance. If the deal is cancelled and no supply is made, the supplier issues a refund voucher under Rule 51 referencing the receipt voucher number. For tax invoice requirements, see our <a href="/blog/gst-invoice-guide">GST invoice guide</a>.</p>

<h2>Receipt voucher vs similar documents</h2>
<table>
<thead><tr><th>Document</th><th>Who keeps it</th><th>What it records</th></tr></thead>
<tbody>
<tr><td>Receipt voucher (accounting)</td><td>The business</td><td>Money received, supporting the cash or bank book</td></tr>
<tr><td>Receipt (customer copy)</td><td>The payer</td><td>Proof that they paid</td></tr>
<tr><td>Payment voucher</td><td>The business</td><td>Money paid out</td></tr>
<tr><td>GST receipt voucher</td><td>Both, by law</td><td>Advance received, with tax charged on it</td></tr>
<tr><td>GST refund voucher</td><td>Both, by law</td><td>Return of an advance when no supply is made</td></tr>
<tr><td>Tax invoice</td><td>Both, by law</td><td>The supply itself and the tax on it</td></tr>
</tbody>
</table>

<h2>Part payments and payments on account</h2>
<p>Customers rarely pay invoices one-for-one. A single transfer may settle two invoices and part of a third, or arrive with no reference at all. The receipt voucher narration is where you record how the money was applied. Suppose a customer sends 150,000 against three open invoices of 60,000, 70,000 and 45,000:</p>
<table>
<thead><tr><th>Invoice</th><th>Open amount</th><th>Applied</th><th>Still open</th></tr></thead>
<tbody>
<tr><td>INV-0901</td><td>60,000</td><td>60,000</td><td>0</td></tr>
<tr><td>INV-0915</td><td>70,000</td><td>70,000</td><td>0</td></tr>
<tr><td>INV-0932</td><td>45,000</td><td>20,000</td><td>25,000</td></tr>
<tr><td><strong>Total</strong></td><td><strong>175,000</strong></td><td><strong>150,000</strong></td><td><strong>25,000</strong></td></tr>
</tbody>
</table>
<p>Applying payments to the oldest invoices first is the common default unless the customer specifies otherwise. If money arrives with no reference, record it as "received on account" and apply it once the customer confirms. A follow-up <a href="/blog/partial-payment-invoice">partial payment invoice</a> or statement then shows the 25,000 still due.</p>

<h2>Internal controls over cash receipts</h2>
<p>Receipt vouchers are one of the simplest fraud controls a small business has, but only if they are used consistently.</p>
<ul>
<li><strong>Separate duties where you can.</strong> The person who receives cash should not be the only person who records it and banks it.</li>
<li><strong>Pre-number vouchers</strong> and account for every number, including cancelled ones, which are kept and marked void.</li>
<li><strong>Bank cash promptly</strong>, ideally daily, and match the deposit slip total to the vouchers for that day.</li>
<li><strong>Reconcile the bank account monthly</strong> against bank receipt vouchers, so unexplained credits and missing receipts surface quickly.</li>
<li><strong>Never use receipts to fund expenses directly.</strong> Bank the receipts in full and pay expenses separately through payment vouchers or petty cash, otherwise the books will not show either side correctly.</li>
</ul>

<h2>How to prepare a receipt voucher step by step</h2>
<ol>
<li><strong>Confirm the money has arrived</strong> in cash or in the bank.</li>
<li><strong>Pick the correct series</strong>: cash, bank, or GST advance.</li>
<li><strong>Identify the account to credit</strong>: customer, income head or advance.</li>
<li><strong>Write the narration</strong> linking the receipt to an invoice, contract or purpose.</li>
<li><strong>For GST advances, calculate tax</strong> and fill every Rule 50 field.</li>
<li><strong>Get it authorised and file it</strong> with the bank statement or cash count.</li>
<li><strong>Give the payer a copy</strong> or a separate receipt; for advances, an <a href="/blog/advance-payment-receipt">advance payment receipt</a> is a customer-friendly alternative where GST does not apply.</li>
</ol>

<h2>Common mistakes</h2>
<ul>
<li><strong>No narration.</strong> A voucher that does not say which invoice it settles makes reconciliation slow.</li>
<li><strong>Mixing cash and bank series.</strong> Keep separate numbering for each book.</li>
<li><strong>Gross amount recorded when tax was withheld.</strong> Record the actual receipt and the withholding separately.</li>
<li><strong>Treating a GST receipt voucher as a tax invoice.</strong> It is not; the invoice still has to be issued.</li>
<li><strong>Breaking the serial number sequence</strong> within a financial year.</li>
<li><strong>Voucher dated when it was written, not when money arrived.</strong> The date should match the cash count or the bank credit, otherwise month-end reconciliations and tax periods will not line up.</li>
</ul>

<p>When you need to give the customer a clean, numbered proof of payment for money received, you can create one in our <a href="/invoice-generator">free invoice generator</a>, mark it paid, and download it as a PDF without signing up.</p>
`,
  },
];
