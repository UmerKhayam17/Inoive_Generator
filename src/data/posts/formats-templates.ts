import type { PostDraft } from "../blog";

export const FORMAT_TEMPLATE_POSTS: PostDraft[] = [
  {
    slug: "quotation-format",
    title: "Quotation Format: Free Sample for Word and Excel",
    description:
      "A clear quotation format with every field explained, a worked quotation sample with VAT, and step-by-step setup for a quotation format in Word or Excel.",
    category: "invoicing-basics",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: [],
    faqs: [
      {
        q: "What is the format of a quotation?",
        a: "A standard quotation format has a header with your business details, the word Quotation, a quote number, the date and a validity date. Below that come the customer's details, an itemised price table with quantities and rates, any tax, the total, and the terms on which you will supply. It ends with acceptance instructions and a signature or stamp line.",
      },
      {
        q: "Is a quotation legally binding?",
        a: "A quotation is normally treated as an offer. Once the customer accepts it in writing, by purchase order or by clear conduct, it can form a binding contract on the quoted terms. That is why a validity period and clear terms matter. Rules vary by country, so take local advice for large or unusual contracts.",
      },
      {
        q: "What is the difference between a quotation and an estimate?",
        a: "A quotation is a fixed price for a defined scope that you commit to if accepted within the validity period. An estimate is an approximate figure that may change as the work progresses. If you cannot commit to a price yet, call the document an estimate and say what could change it.",
      },
      {
        q: "How long should a quotation be valid?",
        a: "Many businesses use 15 to 30 days, and shorter periods where material prices or exchange rates move quickly. State the validity as a real date, such as 'Valid until 22 November 2026', rather than a number of days, so nobody has to work it out.",
      },
      {
        q: "Should a quotation include VAT or GST?",
        a: "If you are registered for VAT or GST and the supply is taxable, show the tax separately and the tax-inclusive total, so the customer knows exactly what they will pay. If you quote prices excluding tax, say so clearly next to the total to avoid disputes later.",
      },
      {
        q: "Can I change the price after a customer accepts my quotation?",
        a: "Not on your own, once the customer has accepted within the validity period. An accepted quotation can bind you to the quoted price, so any change needs the customer's written agreement. If costs could move, say so on the quote, for example 'Steel prices subject to change after 7 days', or quote a shorter validity. For genuine scope changes, issue a revised quotation and get it accepted before you do the extra work.",
      },
      {
        q: "Does a quotation need a signature or company stamp?",
        a: "Usually it is not a legal requirement, but many buyers expect one. In India, Pakistan and the Gulf, corporate and government purchasers often want quotations on letterhead with a signature and company stamp before they will consider them. Elsewhere a typed name and title is normally enough. If the buyer has a vendor form or tender instructions, follow those exactly, because an unsigned quote can be rejected on a technicality.",
      },
      {
        q: "What is the difference between a quotation and a proforma invoice?",
        a: "A quotation offers a price before the customer has decided to buy. A proforma invoice comes after the customer has agreed, and shows exactly what the final invoice will contain so they can arrange payment, approvals or an import license. Neither is a tax invoice or a demand for payment in the legal sense. Send the quote first, then a proforma only if the buyer asks for one.",
      },
      {
        q: "How do I write a quotation for services instead of goods?",
        a: "Use the same layout, but describe the work in deliverables rather than items. State the scope, the number of revision rounds or visits included, the timeline and what is excluded. Price it per hour, per day or as a fixed fee, and say what happens if the work runs over, for example 'Additional hours billed at AED 250 per hour'. A clear scope is what stops a service quote turning into a dispute.",
      },
      {
        q: "How should I number a revised quotation?",
        a: "Keep the original number and add a revision suffix, such as QT-2026-045-R1, then R2 for the next change. Put a new date and validity date on each revision and write 'This revision replaces QT-2026-045' near the top. The buyer can then see which version is current, and your records show how the offer changed. Never reuse the same number for a different customer or job.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A quotation format is a fixed layout for offering a price before work starts. It shows your business details, the title "Quotation", a quote number, the issue date and a valid-until date, the customer's details, an itemised table of quantities, rates and amounts, tax, the total, your terms (payment, delivery, exclusions) and how the customer accepts the quote.</p>

<p>Customers compare quotations side by side, so a clean, consistent quotation format makes yours easier to approve. This guide walks through each field, gives a full quotation sample with VAT, and shows how to build the same quotation format in Word or Excel. When the customer says yes, you can turn the agreed figures into a proper invoice in our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>What is a quotation and when do you send one?</h2>
<p>A quotation (often shortened to "quote") is a written offer to supply goods or services at a stated price, for a stated period. It is common in trading, construction, fit-outs, IT hardware, printing, events and any B2B purchase where the buyer's finance team needs a figure before raising a purchase order.</p>
<p>In India, Pakistan and the UAE in particular, corporate and government buyers often ask for two or three competing quotations before they approve a purchase. A quotation that is missing a validity date, a tax line or a clear scope is usually the first one to be set aside.</p>
<p>A quotation is not a request for payment. That is the job of the invoice you issue later. If you are unsure which document fits, our explainer on invoice vs quotation covers the difference in detail, and invoice vs estimate explains when an estimate is the safer choice.</p>

<h2>Standard quotation format: the fields to include</h2>
<p>There is no single legal quotation format, but buyers expect these fields. Leave any of them out and you invite questions or delays.</p>
<table><thead><tr><th>Field</th><th>What to enter</th><th>Why it matters</th></tr></thead><tbody>
<tr><td>Business header</td><td>Legal name, address, phone, email, logo</td><td>Identifies the supplier for the buyer's vendor records</td></tr>
<tr><td>Document title</td><td>"Quotation" (or "Quote")</td><td>Stops the buyer treating it as an invoice</td></tr>
<tr><td>Quote number</td><td>Unique, e.g. QT-2026-045</td><td>Lets the buyer reference it on their purchase order</td></tr>
<tr><td>Date and valid-until date</td><td>e.g. 23 Oct 2026, valid until 22 Nov 2026</td><td>Protects you if costs rise later</td></tr>
<tr><td>Customer details</td><td>Company name, contact person, address</td><td>Shows who the offer is addressed to</td></tr>
<tr><td>Tax registration</td><td>TRN, NTN/STRN or GSTIN where registered</td><td>Buyers often need it to approve a supplier</td></tr>
<tr><td>Item table</td><td>Description, quantity, unit, rate, amount</td><td>The heart of the quote; makes comparison easy</td></tr>
<tr><td>Subtotal, tax and total</td><td>Tax rate and amount on separate lines</td><td>Removes doubt about whether prices include tax</td></tr>
<tr><td>Terms</td><td>Payment terms, advance, delivery time, warranty, exclusions</td><td>Sets the conditions the price depends on</td></tr>
<tr><td>Acceptance</td><td>Signature line, or "accept by PO quoting QT-2026-045"</td><td>Makes it clear how the offer becomes an order</td></tr>
</tbody></table>
<p>Number quotes in their own series (QT-) so they never clash with invoice numbers. Our <a href="/tools/invoice-number-generator">number generator</a> can produce a consistent prefix-year-sequence format for either.</p>

<h2>Quotation sample with VAT (worked example)</h2>
<p>Here is a quotation sample from a Dubai office-furniture supplier to a new client. UAE VAT is charged at 5% on this supply, and prices are in AED.</p>
<p><strong>Quotation QT-2026-045</strong> · Date: 23 October 2026 · Valid until: 22 November 2026<br>To: Harbour Logistics LLC, Attn: Procurement Manager</p>
<table><thead><tr><th>#</th><th>Description</th><th>Qty</th><th>Rate (AED)</th><th>Amount (AED)</th></tr></thead><tbody>
<tr><td>1</td><td>Ergonomic office chair, mesh back, black</td><td>6</td><td>450.00</td><td>2,700.00</td></tr>
<tr><td>2</td><td>Workstation desk 140 × 70 cm, white oak finish</td><td>3</td><td>1,200.00</td><td>3,600.00</td></tr>
<tr><td>3</td><td>Delivery and on-site assembly (Dubai)</td><td>1</td><td>350.00</td><td>350.00</td></tr>
<tr><td colspan="4">Subtotal</td><td>6,650.00</td></tr>
<tr><td colspan="4">VAT 5%</td><td>332.50</td></tr>
<tr><td colspan="4"><strong>Total</strong></td><td><strong>6,982.50</strong></td></tr>
</tbody></table>
<p>The maths: 6 × 450 = 2,700; 3 × 1,200 = 3,600; plus 350 gives a subtotal of 6,650. VAT at 5% is 332.50, so the total is 6,982.50.</p>
<p><strong>Terms on this quotation:</strong></p>
<ul>
<li>50% advance (AED 3,491.25) with the purchase order; balance on delivery.</li>
<li>Delivery within 10 working days of the advance.</li>
<li>Prices are valid until 22 November 2026 and assume ground-floor or lift access.</li>
<li>Warranty: 2 years on chair mechanisms and desk frames.</li>
<li>To accept, send a purchase order quoting QT-2026-045.</li>
</ul>
<p>If you are quoting in the UAE, our <a href="/blog/uae-vat-invoice-requirements">UAE VAT invoice requirements</a> guide explains what the follow-up tax invoice must show. For Pakistan, see the sales tax invoice guide, which covers NTN and STRN.</p>

<h2>How to make a quotation format in Word</h2>
<p>Word is the most common tool for quotations because it is easy to send as a document or PDF. A simple build:</p>
<ol>
<li><strong>Set up the header.</strong> Insert your logo on the left and your business name, address and tax number on the right. Use Insert &gt; Header so it repeats on every page of long quotes.</li>
<li><strong>Add the title block.</strong> Type "QUOTATION" in a large heading, then a small two-column table for quote number, date, valid-until date and your reference.</li>
<li><strong>Add the customer block.</strong> A two-column table works well: "Quotation for" on the left, project or site address on the right.</li>
<li><strong>Insert the item table.</strong> Five columns: #, Description, Qty, Rate, Amount. Leave a few blank rows and add Subtotal, Tax and Total rows at the bottom.</li>
<li><strong>Write terms and acceptance.</strong> Short bullet points, followed by a signature and date line for the customer.</li>
<li><strong>Save as a template.</strong> File &gt; Save As &gt; Word Template (.dotx) so every new quote starts clean.</li>
</ol>
<p>The weakness of Word is arithmetic. Table formulas exist (Layout &gt; Formula, e.g. =SUM(ABOVE)) but they do not update until you refresh the fields, so it is easy to send a total that does not match the rows. Many people do the sums in Excel and paste the result. Our guide to making an invoice in Word uses the same layout ideas if you later want a matching invoice.</p>

<h2>How to make a quotation format in Excel</h2>
<p>Excel is the better choice when quotes have many lines or change often, because the totals recalculate as you edit. Lay it out like this:</p>
<ul>
<li>Rows 1–8: your header, the word Quotation, quote number, dates and the customer's details.</li>
<li>Row 10: column headings in A to E: #, Description, Qty, Rate, Amount.</li>
<li>Rows 11–30: item lines. In E11 enter <code>=C11*D11</code> and copy down.</li>
<li>Subtotal (E32): <code>=SUM(E11:E30)</code></li>
<li>Tax rate in D33 (e.g. 5%) and tax amount in E33: <code>=ROUND(E32*D33,2)</code></li>
<li>Total (E34): <code>=E32+E33</code></li>
</ul>
<p>Format the rate and amount columns as currency, set the print area to A1:E45, and choose Page Layout &gt; Fit to 1 page wide so the PDF does not split mid-table. Save it as an Excel template (.xltx). Our Excel invoice guide covers the same formulas, plus drop-down lists for items you quote often.</p>

<h2>Quotation format by country: what buyers expect</h2>
<h3>India</h3>
<p>Business buyers usually expect your GSTIN, the HSN or SAC code for each item, and the GST rate shown per line. A quote is not a tax document, but showing GST the way the eventual tax invoice will show it avoids surprises. See our GST invoice guide for the invoice fields.</p>
<h3>Pakistan</h3>
<p>Companies and government departments often ask for your NTN and, if registered for sales tax, your STRN on the quotation itself, plus a statement of whether prices include sales tax and withholding. Write "Prices inclusive of GST" or "exclusive of GST" beside the total. Our <a href="/invoice-generator/pakistan">Pakistan invoice generator</a> has NTN and STRN fields ready for the invoice stage.</p>
<h3>UAE and the wider Gulf</h3>
<p>Show your TRN, quote in AED (or state the currency clearly), and show VAT on its own line. Many buyers also want delivery terms and the warranty period stated on the quote.</p>

<h2>Common mistakes that cost you the order</h2>
<ul>
<li><strong>No validity date.</strong> A customer can come back months later expecting the old price.</li>
<li><strong>Vague descriptions.</strong> "Supply of chairs" invites a cheaper competitor to match a lower spec. Name model, size, finish and brand.</li>
<li><strong>Tax left unclear.</strong> If the buyer cannot tell whether VAT or GST is included, they will assume it is.</li>
<li><strong>Exclusions missing.</strong> Say what is not included: civil work, permits, parking fees, after-hours labour.</li>
<li><strong>Totals that do not add up.</strong> One arithmetic error makes a buyer doubt everything else on the page.</li>
</ul>

<h2>From accepted quotation to invoice</h2>
<p>Once the customer accepts, you usually issue one of three documents: an advance or <a href="/blog/deposit-invoice">deposit invoice</a> for the upfront percentage, a proforma invoice if the buyer needs one for internal approval or import, or the final tax invoice on delivery. Copy the quotation's line items exactly and put the customer's PO number and your quote number on the invoice so their accounts team can match the three documents.</p>
<p>A note on our tool: the generator produces invoices only, and the document heading is fixed as "Invoice", so it is not designed for drafting quotations. Keep your quotation in Word or Excel, then open the <a href="/invoice-generator/uae">UAE invoice generator</a> (or the version for your country), enter the accepted lines, the PO number and your tax details, and download the invoice as a PDF.</p>
`,
  },
  {
    slug: "bill-format",
    title: "Bill Format: Simple and Shop Bill Format With Sample",
    description:
      "A simple bill format you can copy, a shop bill format for retail counters, and a worked sample with discount, so every bill you hand over is clear and correct.",
    category: "invoicing-basics",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-vs-receipt"],
    faqs: [
      {
        q: "What is the format of a bill?",
        a: "A basic bill format has the seller's name and contact details at the top, a bill number and date, the customer's name, a table of items with quantity, rate and amount, a subtotal, any discount and tax, and the total payable. It usually ends with the payment method and a thank-you or signature line.",
      },
      {
        q: "Is a bill the same as an invoice?",
        a: "In everyday use, yes. Both ask for payment for goods or services. 'Invoice' is the more common word in business-to-business trade, while 'bill' is used for shop sales, restaurants, utilities and services. In accounting, the same document is often called an invoice by the seller and a bill by the buyer.",
      },
      {
        q: "What should a shop bill include?",
        a: "A shop bill should include the shop name, address and phone number, a serial bill number, the date, each item with quantity and price, the total, any discount, tax if you are registered, and how it was paid. If you are registered for GST or sales tax, the law in your country may require extra details such as your tax number.",
      },
      {
        q: "Can I write a bill by hand?",
        a: "Yes, many small shops still use printed bill books with carbon copies. Make sure the books are pre-numbered and you keep the duplicate copy. If you are registered for sales tax or GST, check whether your tax authority requires a particular format or electronic invoicing for your business type.",
      },
      {
        q: "What is the difference between a cash memo and a credit bill?",
        a: "A cash memo is a bill for a sale paid on the spot, so it doubles as proof of payment. A credit bill is issued when the customer will pay later, and it should show a due date and stay in your list of amounts owed until it is settled. Many shops in South Asia print both types in separate, numbered books so cash and credit sales are easy to tell apart.",
      },
      {
        q: "How do I number bills if I have more than one counter or bill book?",
        a: "Give each counter or book its own prefix and keep each series unbroken, for example A-1001 onward for counter one and B-1001 onward for counter two. That way two cashiers never issue the same number on the same day. Record which range each book covers. If you are registered for GST or sales tax, check whether your tax authority allows multiple series and how they must be reported.",
      },
      {
        q: "Can I send a bill on WhatsApp instead of handing over paper?",
        a: "Yes, for most small businesses a PDF bill shared on WhatsApp or email works fine, as long as it contains the same details as a paper bill and you keep your own copy. Send a PDF rather than a photo so the figures stay sharp. If you are registered for tax, check whether your country requires a specific electronic invoicing system, because a plain PDF may not satisfy that rule.",
      },
      {
        q: "What should I do if I make a mistake on a bill?",
        a: "Do not overwrite or scratch out figures. Mark the wrong bill 'Cancelled', keep all copies so the number sequence has no gap, and issue a new bill with the correct details. If the customer has already paid or the bill has gone into tax records, a credit note or debit note may be the right way to correct it. Registered businesses should follow their tax authority's correction rules.",
      },
      {
        q: "Do I have to give a bill for every small sale?",
        a: "It depends on your country and tax status. Unregistered shops often have no strict legal duty, but a bill is still good practice and many customers ask for one. Registered businesses usually must document every sale, although some systems relax this for small amounts. In India, for example, GST rules allow a daily consolidated invoice for certain low-value sales to unregistered buyers who do not request one. Check your tax authority's current rules.",
      },
      {
        q: "Should prices on a shop bill include or exclude tax?",
        a: "Either can work if you are clear about it. Retail customers usually expect tax-inclusive prices, so many shops show the inclusive price and state the tax included at the bottom. Business customers often prefer prices before tax with the tax on its own line. If you are not registered for GST, VAT or sales tax, do not show a tax line at all, because you cannot charge tax you are not registered to collect.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A simple bill format has five parts: the seller's details at the top, a bill number and date, the customer's name, an item table (description, quantity, rate, amount), and a totals block showing subtotal, discount, tax and the amount payable. A shop bill format adds the payment method and a short return or exchange note at the bottom.</p>

<p>Whether you run a hardware store, a tailoring shop or a small repair business, a clear bill format saves arguments at the counter and keeps your records tidy. Below you will find the fields to include, a simple bill format you can copy, a shop bill format for retail, and a worked sample that adds up. If you would rather not draw the layout yourself, our <a href="/invoice-generator">free invoice generator</a> calculates the totals for you and downloads a PDF.</p>

<h2>Bill vs invoice: are they different?</h2>
<p>Mostly in name. A bill and an invoice both tell the customer what they bought and what they owe. "Bill" is the everyday word in shops, restaurants and households; "invoice" is the usual word between businesses. In bookkeeping, the seller records an invoice and the buyer records the same document as a bill to pay. Our article on invoice vs bill explains the terms in more depth.</p>
<p>The document that is genuinely different is the receipt, which confirms money has already been received. A shop bill that is paid on the spot often doubles as a receipt if it is marked "Paid" with the payment method. See <a href="/blog/invoice-vs-receipt">invoice vs receipt</a> for when to issue each.</p>

<h2>Simple bill format: the fields to include</h2>
<table><thead><tr><th>Section</th><th>What goes in it</th></tr></thead><tbody>
<tr><td>Header</td><td>Business name, address, phone, email; tax number if registered</td></tr>
<tr><td>Bill details</td><td>Bill number (serial), date, and due date if not paid immediately</td></tr>
<tr><td>Customer</td><td>Name and phone; full address for credit or delivery customers</td></tr>
<tr><td>Item table</td><td>No., description, quantity, rate, amount</td></tr>
<tr><td>Totals</td><td>Subtotal, discount, tax (if any), total payable</td></tr>
<tr><td>Payment</td><td>Cash, card, bank transfer or mobile wallet; amount received and balance</td></tr>
<tr><td>Footer</td><td>Return/exchange policy, signature, "Thank you"</td></tr>
</tbody></table>
<p>Keep the bill number serial and unbroken. If you spoil a bill, cancel it and keep it rather than throwing it away, so the sequence has no gaps. Our guide to an invoice numbering system applies equally to bill books.</p>

<h2>A simple bill format you can copy</h2>
<p>This plain-text layout works in a notebook, a Word document or a spreadsheet:</p>
<pre>
[SHOP NAME]
[Address] · [Phone] · [Tax no. if registered]

BILL No.: 1048          Date: 23-10-2026
Customer: ____________________  Phone: ______________

No. | Description          | Qty | Rate   | Amount
1   | ...                  |     |        |
2   | ...                  |     |        |

                         Subtotal:  ______
                         Discount:  ______
                         Tax:       ______
                         TOTAL:     ______

Paid by: Cash / Card / Transfer     Received by: ________
Goods once sold can be exchanged within 7 days with this bill.
</pre>
<p>The return line is only an example. Write whatever your actual policy is, and remember that consumer law in many countries gives customers rights that a printed notice cannot remove.</p>

<h2>Shop bill format for retail counters</h2>
<p>A shop bill format is the same as the simple version with a few practical additions for walk-in sales:</p>
<ul>
<li><strong>Item codes or units.</strong> "Paint, 4 L tin" is clearer than "paint". Add a unit column (pcs, kg, m, L) if you sell loose goods.</li>
<li><strong>Cashier or salesperson.</strong> Useful if more than one person runs the counter.</li>
<li><strong>Amount tendered and change.</strong> For cash sales: "Received Rs 5,000 · Change Rs 316.50".</li>
<li><strong>Credit customers.</strong> If the customer pays later, add a due date and mark the bill "Credit" so it goes into your receivables list.</li>
<li><strong>Two copies.</strong> One for the customer and one for your records, whether that is a carbon copy or a saved PDF.</li>
</ul>
<p>Restaurant bills, utility bills and medical bills follow the same pattern but add industry details such as table number, meter readings or treatment codes.</p>

<h2>Worked example: shop bill with a discount</h2>
<p>A hardware shop sells painting supplies to a regular customer and gives a 5% loyalty discount. The shop is not registered for sales tax, so no tax line appears.</p>
<table><thead><tr><th>No.</th><th>Description</th><th>Qty</th><th>Rate (Rs)</th><th>Amount (Rs)</th></tr></thead><tbody>
<tr><td>1</td><td>Emulsion paint, white, 4 L tin</td><td>2</td><td>1,850.00</td><td>3,700.00</td></tr>
<tr><td>2</td><td>Paint brush, 3 inch</td><td>3</td><td>250.00</td><td>750.00</td></tr>
<tr><td>3</td><td>Masking tape, 1 inch roll</td><td>4</td><td>120.00</td><td>480.00</td></tr>
<tr><td colspan="4">Subtotal</td><td>4,930.00</td></tr>
<tr><td colspan="4">Discount 5%</td><td>−246.50</td></tr>
<tr><td colspan="4"><strong>Total payable</strong></td><td><strong>4,683.50</strong></td></tr>
</tbody></table>
<p>The maths: 3,700 + 750 + 480 = 4,930. Five percent of 4,930 is 246.50, leaving 4,683.50. If the customer hands over Rs 5,000 in cash, the change is Rs 316.50.</p>
<p>If the shop were registered for GST or sales tax, the tax would be calculated on the discounted amount and shown on its own line, and the bill would also need the shop's tax number and any other details the tax authority requires. Pakistan sellers should read our <a href="/blog/sales-tax-invoice-pakistan">sales tax invoice guide for Pakistan</a>; Indian sellers can start with the <a href="/blog/gst-invoice-guide">GST invoice guide</a>; for everyone else, the general tax invoice guide covers what changes once you are registered.</p>

<h2>Bill format in Word, Excel or a generator?</h2>
<table><thead><tr><th>Option</th><th>Good for</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>Printed bill book</td><td>Very small counters, no electricity or device</td><td>Hand arithmetic errors; no backup if lost</td></tr>
<tr><td>Word document</td><td>Occasional bills with a branded look</td><td>Totals do not update automatically</td></tr>
<tr><td>Excel or Google Sheets</td><td>Many lines, repeat products, running totals</td><td>Needs a little formula setup</td></tr>
<tr><td>Online generator</td><td>Clean PDF bills in minutes, no setup</td><td>Not a point-of-sale system; no stock tracking</td></tr>
</tbody></table>
<p>Our generator is a good fit for service bills and credit sales where you send a PDF: it supports a discount (percentage or fixed), a single tax rate, a shipping or extra charge, and an "amount already paid" field that shows the balance due. It is not a till, so it does not print thermal receipts or track stock. The <a href="/invoice-generator/pakistan">Pakistan version</a> adds NTN and STRN fields, and the simple invoice template guide shows a stripped-back layout for quick bills.</p>

<h2>Bill format for services and credit customers</h2>
<p>Not every bill is paid at the counter. Repair shops, tailors, printers, caterers and tutors often hand over the work first and collect payment later. For these, the simple bill format needs three additions:</p>
<ul>
<li><strong>A due date.</strong> "Payable by 6 November 2026" leaves no room for "I thought it was next month".</li>
<li><strong>A clear description of the service.</strong> "Stitching, 2 suits, including lining" or "Laptop screen replacement, 15.6 inch, parts and labour" rather than "Work done".</li>
<li><strong>Advance and balance lines.</strong> If the customer paid an advance, show the full bill, subtract the advance, and show the balance. For example, a Rs 6,000 tailoring bill with a Rs 2,000 advance shows a balance of Rs 4,000.</li>
</ul>
<p>Credit customers, such as offices that buy from you every week, are better served by a proper invoice with your payment terms and bank details, and a monthly <a href="/blog/statement-of-account">statement of account</a> listing everything they owe. That keeps your counter bill book for walk-in sales and gives the office's accounts team the paperwork it expects.</p>

<h2>How many copies of a bill should you keep?</h2>
<p>Give the original to the customer and keep at least one copy yourself. If you use a carbon bill book, keep the whole book once it is full and label it with the bill number range and dates, for example "Bills 1001–1100, Aug–Oct 2026". If you issue PDF bills, save them in a folder per month with the bill number in the file name.</p>
<p>When a customer pays a credit bill later, give them a receipt or mark their copy "Paid" with the date and method. Our <a href="/blog/payment-receipt-template">payment receipt template</a> shows what a receipt should include. A simple rule for any shop: if money changed hands, there should be a numbered piece of paper (or PDF) that proves it.</p>

<h2>Mistakes to avoid on a bill</h2>
<ul>
<li><strong>Missing bill numbers or dates.</strong> Without them you cannot match payments or answer a customer query a month later.</li>
<li><strong>Vague item names.</strong> "Material: Rs 3,000" leads to disputes. List what was sold.</li>
<li><strong>Charging tax when you are not registered.</strong> In most countries you may only charge GST, VAT or sales tax if you are registered to collect it.</li>
<li><strong>Not keeping a copy.</strong> Tax authorities generally expect you to keep sales records for several years. See how long to keep invoices.</li>
</ul>

<h2>Make your next bill</h2>
<p>Pick the layout above that suits your counter, set up your serial numbering, and decide where copies will live. For bills you send rather than hand over, open the generator, add your shop name and logo, enter the items, apply any discount, and download the bill as a PDF ready to share on WhatsApp or email. If a customer asks for a formal price before buying, use our <a href="/blog/quotation-format">quotation format</a> instead.</p>
`,
  },
  {
    slug: "purchase-order-template",
    title: "Purchase Order Template: Format, Fields and Sample",
    description:
      "A purchase order template and format with every field explained, a worked PO sample, how POs link to quotes and invoices, and how to set one up in Excel or Word.",
    category: "invoicing-basics",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-format"],
    faqs: [
      {
        q: "What is a purchase order?",
        a: "A purchase order (PO) is a document a buyer sends to a supplier to order goods or services at agreed prices and terms. It authorises the purchase internally and, once the supplier accepts it, usually forms the contract. The supplier later sends an invoice quoting the PO number.",
      },
      {
        q: "Who creates a purchase order, the buyer or the seller?",
        a: "The buyer creates the purchase order. The seller creates the quotation before it and the invoice after it. If a customer asks you, as the seller, for a PO, they really mean they will send one to you.",
      },
      {
        q: "What should a purchase order include?",
        a: "A PO number, date, buyer and supplier details, delivery address, a list of items with quantities and agreed prices, tax, the total, delivery date, payment terms and an authorised signature. Many buyers also add a reference to the supplier's quotation and their own cost centre.",
      },
      {
        q: "Is a purchase order legally binding?",
        a: "A purchase order is usually an offer to buy. When the supplier accepts it, in writing or by delivering, it typically becomes a binding contract on the PO's terms. The exact rules depend on the country and on any master agreement between the parties.",
      },
      {
        q: "What is a three-way match?",
        a: "A three-way match is an accounts payable check that compares the purchase order, the goods received note or delivery note, and the supplier's invoice. Payment is approved only when quantities and prices agree across all three.",
      },
      {
        q: "Can a supplier send an invoice without a purchase order?",
        a: "Yes, unless the buyer requires one. Many small businesses buy without POs. Larger companies often have a 'no PO, no pay' policy, though, and their accounts payable team will return an invoice that does not quote a valid PO number. If you are the supplier, ask before starting work whether a PO is needed, and wait for the number so your invoice can be matched and paid.",
      },
      {
        q: "What happens if the invoice amount does not match the purchase order?",
        a: "The buyer's accounts team will usually put the invoice on hold until the difference is explained. Some companies allow a small tolerance, but anything larger needs action: either the buyer issues an amended PO for the extra quantity or price, or the supplier issues a corrected invoice or credit note. Agree any changes in writing before delivery so the documents still match at the end.",
      },
      {
        q: "Can a purchase order be changed or cancelled after it is sent?",
        a: "Usually by agreement. Before the supplier accepts it, a buyer can normally withdraw or amend a PO freely. After acceptance, changes are normally made with a written change order or amended PO that both sides accept, and cancellation may involve costs for work already done, depending on the PO terms and local law. Give the amended PO a revision number so everyone works from the latest version.",
      },
      {
        q: "What is the difference between a purchase order and a sales order?",
        a: "They describe the same deal from opposite sides. The buyer issues a purchase order to place the order with the supplier. The supplier then often creates a sales order in its own system to confirm the order internally, plan stock and schedule delivery. A sales order may be sent back to the buyer as an order confirmation, quoting the buyer's PO number.",
      },
      {
        q: "How do I invoice a partial delivery against a purchase order?",
        a: "Invoice only what you have delivered, quote the same PO number, and show the quantity shipped against the PO line. Note in the invoice what remains outstanding, for example '60 of 100 units delivered; balance to follow'. Each later delivery gets its own invoice quoting the PO. Check that the total invoiced never exceeds the PO value, because over-billed invoices are usually blocked.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A purchase order template is the buyer's ordering document. A standard purchase order format includes a unique PO number, the date, buyer and supplier details, the delivery address, an item table with quantities and agreed unit prices, tax and total, the required delivery date, payment terms, a reference to the supplier's quote and an authorised signature.</p>

<p>If you buy from suppliers regularly, a consistent purchase order template keeps spending under control and gives you something to check invoices against. If you are the supplier, understanding the PO helps you invoice in a way the buyer's accounts team will pay without queries. This guide covers both sides, with a filled-in sample and Excel setup.</p>
<p>One thing to be clear about up front: our <a href="/invoice-generator?template=corporate">invoice generator</a> creates invoices, not purchase orders. The document heading is fixed as "Invoice" and cannot be renamed, so it is not a PO tool. What it does have is a dedicated PO number field, so suppliers can reference the buyer's PO on their invoice.</p>

<h2>Where a purchase order fits</h2>
<p>A typical B2B purchase moves through these documents in order:</p>
<ol>
<li><strong>Quotation</strong> from the supplier, with prices and validity. See our <a href="/blog/quotation-format">quotation format</a> guide.</li>
<li><strong>Purchase order</strong> from the buyer, accepting those prices and setting delivery terms.</li>
<li><strong>Delivery note or delivery challan</strong> travelling with the goods, signed on receipt.</li>
<li><strong>Invoice</strong> from the supplier, quoting the PO number.</li>
<li><strong>Payment</strong>, often with a <a href="/blog/remittance-advice">remittance advice</a> listing what was paid.</li>
</ol>
<p>For a detailed comparison of the two main documents, read invoice vs purchase order.</p>

<h2>Purchase order format: fields to include</h2>
<table><thead><tr><th>Field</th><th>What to enter</th></tr></thead><tbody>
<tr><td>PO number</td><td>Unique, sequential, e.g. PO-2026-0217</td></tr>
<tr><td>PO date</td><td>The date the order is issued</td></tr>
<tr><td>Buyer details</td><td>Company name, billing address, contact, tax ID if relevant</td></tr>
<tr><td>Supplier details</td><td>Name, address, supplier account number if you use one</td></tr>
<tr><td>Ship-to address</td><td>Where goods should be delivered, if different from billing</td></tr>
<tr><td>Quote reference</td><td>The supplier's quotation number and date</td></tr>
<tr><td>Item table</td><td>Item code, description, quantity, unit, unit price, line total</td></tr>
<tr><td>Subtotal, tax, shipping, total</td><td>Exactly as agreed</td></tr>
<tr><td>Delivery date and method</td><td>Required-by date, shipping terms (and Incoterms for imports)</td></tr>
<tr><td>Payment terms</td><td>e.g. Net 30 from receipt of a valid invoice</td></tr>
<tr><td>Invoice instructions</td><td>"Quote PO number on all invoices; send to ap@..."</td></tr>
<tr><td>Authorisation</td><td>Name, title and signature of the approver</td></tr>
</tbody></table>
<p>Many buyers also add a cost centre or budget code for internal tracking and a line of standard terms and conditions, or a link to them.</p>

<h2>Purchase order sample (worked example)</h2>
<p>A US office manager orders supplies following the supplier's quote. Sales tax at 6% applies to the goods; in this example, the shipping charge is not taxed. Whether shipping is taxable varies by state.</p>
<p><strong>Purchase Order PO-2026-0217</strong> · Date: 23 October 2026<br>
Buyer: Ridgeview Accounting LLC · Supplier: Metro Office Supply Co.<br>
Quote ref: Q-88412 dated 20 October 2026 · Deliver by: 30 October 2026 · Terms: Net 30</p>
<table><thead><tr><th>Item</th><th>Description</th><th>Qty</th><th>Unit price</th><th>Line total</th></tr></thead><tbody>
<tr><td>PPR-A4-80</td><td>Copy paper, 500-sheet ream</td><td>50</td><td>$6.20</td><td>$310.00</td></tr>
<tr><td>TNR-HP-58X</td><td>Toner cartridge, high yield</td><td>10</td><td>$68.50</td><td>$685.00</td></tr>
<tr><td colspan="4">Subtotal</td><td>$995.00</td></tr>
<tr><td colspan="4">Sales tax 6%</td><td>$59.70</td></tr>
<tr><td colspan="4">Shipping</td><td>$25.00</td></tr>
<tr><td colspan="4"><strong>PO total</strong></td><td><strong>$1,079.70</strong></td></tr>
</tbody></table>
<p>The maths: 50 × 6.20 = 310 and 10 × 68.50 = 685, a subtotal of 995. Tax at 6% is 59.70, plus 25 shipping, for a total of 1,079.70. When Metro invoices, the invoice should show the same lines and prices and quote PO-2026-0217.</p>

<h2>How to make a purchase order template in Excel</h2>
<ul>
<li>Rows 1–10: your company header, "PURCHASE ORDER", PO number, date, supplier and ship-to blocks.</li>
<li>Row 12 headings: Item, Description, Qty, Unit price, Line total (columns A–E).</li>
<li>Rows 13–30: lines. In E13 enter <code>=C13*D13</code> and copy down.</li>
<li>Subtotal (E32): <code>=SUM(E13:E30)</code></li>
<li>Tax rate in D33, tax in E33: <code>=ROUND(E32*D33,2)</code></li>
<li>Shipping in E34; total in E35: <code>=E32+E33+E34</code></li>
<li>Below: delivery date, terms, invoice instructions and signature line.</li>
</ul>
<p>For numbering, keep a PO log on a second sheet (PO number, date, supplier, total, status) and take the next number from it, so two people never issue the same one. Our Excel invoice guide uses the same layout techniques, and the <a href="/tools/invoice-number-generator">number generator</a> can suggest a PO numbering pattern too.</p>
<p>In Word, build the same structure with tables; just remember Word will not recalculate totals reliably, so do the sums in a spreadsheet first.</p>

<h2>Can I use the invoice generator for a purchase order?</h2>
<p>Not properly. The generator's layout is built for invoices: the heading reads "Invoice", the parties are labelled "From" and "Bill to", and the dates are "Issued" and "Due". None of those labels can be changed, so a document made there would be an invoice with the wrong roles, which could confuse a supplier's accounts team. Use a PO template in Excel, Word or your purchasing software instead.</p>
<p>Where the generator does help is on the supplier's side of the same transaction. When you receive a PO, enter its number in the <strong>PO number</strong> field, copy the line descriptions and prices exactly, and the buyer can match your invoice in seconds. Our article on the PO number on an invoice explains why a missing number is one of the most common reasons invoices sit unpaid.</p>

<h2>Purchase order best practice for small businesses</h2>
<ul>
<li><strong>Set a PO threshold.</strong> Many small firms require a PO only above a certain amount, so routine small purchases are not slowed down.</li>
<li><strong>Get the quote first.</strong> Reference it on the PO so prices are locked.</li>
<li><strong>Check deliveries against the PO.</strong> Note shortages on the delivery note before signing.</li>
<li><strong>Three-way match before paying.</strong> PO, delivery note and invoice should agree on quantities and prices.</li>
<li><strong>Close POs once complete.</strong> Mark them fulfilled in your log so nothing is invoiced twice.</li>
</ul>
<p>If you are getting organised on the buying side, our explainer on accounts payable vs accounts receivable shows where POs sit in your books.</p>

<h2>What suppliers should check when a PO arrives</h2>
<p>If you are on the receiving end of a purchase order, check it before you deliver anything. Errors are much easier to fix before the goods leave than after the invoice is rejected.</p>
<ul>
<li><strong>Prices and quantities</strong> match your quotation, including any discount you agreed.</li>
<li><strong>The legal entity</strong> on the PO is the one you will invoice, and the billing address is correct.</li>
<li><strong>Delivery date and address</strong> are achievable.</li>
<li><strong>Payment terms</strong> are what you agreed. Some POs quietly specify longer terms than your quote.</li>
<li><strong>Invoice instructions</strong>: where to send invoices, and any reference they must show.</li>
</ul>
<p>If anything is wrong, ask for an amended PO in writing before you deliver.</p>

<h2>Purchase order vs quotation vs invoice</h2>
<table><thead><tr><th></th><th>Quotation</th><th>Purchase order</th><th>Invoice</th></tr></thead><tbody>
<tr><td>Issued by</td><td>Seller</td><td>Buyer</td><td>Seller</td></tr>
<tr><td>Purpose</td><td>Offers a price</td><td>Places an order at that price</td><td>Requests payment</td></tr>
<tr><td>Timing</td><td>Before the order</td><td>When the buyer commits</td><td>After delivery, or as agreed</td></tr>
<tr><td>Reference it carries</td><td>Quote number and validity</td><td>PO number and quote reference</td><td>Invoice number and PO number</td></tr>
<tr><td>Accounting effect</td><td>None</td><td>Commits budget; usually no entry in a small business's books</td><td>Creates a receivable for the seller and a payable for the buyer</td></tr>
</tbody></table>
<p>Keeping the three numbers on each other's documents is what makes the trail easy to follow. A buyer who sees "Quote Q-88412, PO-2026-0217" on an invoice can approve it in moments.</p>

<h2>Types of purchase order</h2>
<p>Most small businesses only need the standard type, but it helps to know the others when a larger customer mentions them:</p>
<ul>
<li><strong>Standard PO:</strong> a one-off order for specific items, quantities, prices and a delivery date. The example above is a standard PO.</li>
<li><strong>Blanket PO:</strong> covers repeated purchases from one supplier over a period, often up to a total value and at agreed prices. Deliveries are called off against it, and suppliers invoice each delivery quoting the blanket PO number.</li>
<li><strong>Planned PO:</strong> sets out items and prices, with delivery dates confirmed later through releases.</li>
<li><strong>Contract PO:</strong> sets the terms and conditions for a relationship without listing specific items; separate POs refer to it.</li>
</ul>
<p>If a customer issues you a blanket PO with a value limit, keep a running total of what you have invoiced against it. Once the limit is reached, further invoices are often blocked until they raise a new PO, so ask for one before you get there.</p>

<h2>Next step</h2>
<p>Buyers: copy the field list above into an Excel sheet, add the formulas, and start a PO log. Suppliers: next time a customer sends a PO, open the <a href="/invoice-templates/corporate">Corporate template</a> in the generator, put their PO number in the PO field, mirror their line items, and download a PDF invoice they can approve without a query.</p>
`,
  },
  {
    slug: "invoice-tracker-spreadsheet",
    title: "Invoice Tracker Spreadsheet: Columns and Formulas",
    description:
      "Build an invoice tracker spreadsheet in Excel or Google Sheets: columns and copy-paste formulas for status, days overdue and aging buckets, with an example.",
    category: "business-finance",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["accounts-receivable-aging-report", "overdue-invoice"],
    faqs: [
      {
        q: "How do I track invoices in Excel?",
        a: "Create one row per invoice with columns for invoice number, client, issue date, due date, amount, amount paid and date paid. Add formula columns for balance, status, days overdue and aging bucket. Use TODAY() so overdue figures update automatically each time you open the file.",
      },
      {
        q: "What columns should an invoice tracker have?",
        a: "The essentials are invoice number, client, issue date, due date, invoice amount, amount paid, balance, status and date paid. Useful extras are days overdue, aging bucket, payment method, last reminder date and notes.",
      },
      {
        q: "How do I calculate days overdue in Excel or Google Sheets?",
        a: "Subtract the due date from today's date, but only when there is a balance and the due date has passed: =IF(AND(G2>0,TODAY()>D2),TODAY()-D2,0). Format the result as a number, not a date.",
      },
      {
        q: "Does the same formula work in Google Sheets?",
        a: "Yes. The IF, AND, TODAY, SUMIFS and COUNTIF formulas in this guide work the same way in Excel and Google Sheets. The main differences are in menus, such as where conditional formatting and data validation live.",
      },
      {
        q: "When should I move from a spreadsheet to software?",
        a: "A spreadsheet works well for dozens of invoices a month. Consider accounting software when you have many clients paying part amounts, several people updating the tracker, or you need bank reconciliation and automatic reminders.",
      },
      {
        q: "How do I calculate end-of-month or business-day due dates in a tracker?",
        a: "Use date functions instead of adding days by hand. For a due date 30 business days after the issue date, use =WORKDAY(C2,30). For 'end of month following', use =EOMONTH(C2,1), which returns the last day of the next month. Both functions work in Excel and Google Sheets. Format the result as a date, and make sure the terms you calculate match those printed on the invoice.",
      },
      {
        q: "Can I track invoices in different currencies in one spreadsheet?",
        a: 'Yes. Add a Currency column and never mix currencies in a single total. Use SUMIFS with the currency as a condition, such as =SUMIFS(G:G,N:N,"USD"), to total balances per currency. If you want one combined figure, add an exchange rate column and a converted balance column, and record the rate date. Remember that the amount you finally receive may differ because of exchange rates and fees.',
      },
      {
        q: "How do I see which clients take the longest to pay?",
        a: 'First add a \'days to pay\' column for paid invoices, using =IF(I2="","",I2-C2). Then calculate the average for each client with AVERAGEIFS, for example =AVERAGEIFS(N:N,B:B,"Acme Ltd"), where N holds days to pay. A pivot table with Client as rows and the average of days to pay as values does the same for every client at once. Use the result to adjust deposits or terms.',
      },
      {
        q: "How can I spot duplicate invoice numbers in my tracker?",
        a: "Add a conditional formatting rule to the invoice number column with the custom formula =COUNTIF($A:$A,$A2)>1 and a bright fill. Any number that appears more than once will be highlighted immediately. You can also sort by invoice number to see gaps. Duplicates cause double payments and confusion with clients, so fix them at once by correcting the record or reissuing the invoice with a new number.",
      },
      {
        q: "Is an invoice tracker spreadsheet enough for my tax records?",
        a: "No, not on its own. A tracker is a summary that helps you manage cash flow, but tax authorities generally expect you to keep the invoices themselves, plus receipts and bank records, for a set number of years. Keep every invoice PDF alongside the tracker, and back up both. Check your tax authority's record-keeping rules, such as those from the IRS or HMRC, for the period that applies to you.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An invoice tracker spreadsheet has one row per invoice with columns for invoice number, client, issue date, due date, amount, amount paid, balance, status, date paid, days overdue and aging bucket. Formulas using IF, TODAY and SUMIFS work out status, days overdue and how much sits in each aging bucket, so the sheet updates itself every day.</p>

<p>Creating invoices is only half the job; the other half is knowing which ones have been paid. If you make invoices in our <a href="/invoice-generator">free invoice generator</a>, it does not track payments for you, so a simple invoice tracker is the natural companion. Below are the columns, the formulas for Excel and Google Sheets, a worked example dated 23 October 2026, and a summary block that doubles as a mini aging report.</p>

<h2>What an invoice tracker does</h2>
<p>An invoice tracker is a running list of everything you have billed and what is still owed. At a glance it should tell you:</p>
<ul>
<li>Who owes you money and how much in total.</li>
<li>Which invoices are overdue, and by how many days.</li>
<li>How old your unpaid balances are (current, 1–30, 31–60, 61–90, over 90 days).</li>
<li>Which clients consistently pay late.</li>
</ul>
<p>That last bucket view is the core of an <a href="/blog/accounts-receivable-aging-report">accounts receivable aging report</a>, which you can build straight from the tracker.</p>

<h2>Invoice tracking spreadsheet: the columns</h2>
<table><thead><tr><th>Col</th><th>Heading</th><th>Type</th><th>Notes</th></tr></thead><tbody>
<tr><td>A</td><td>Invoice #</td><td>Typed</td><td>Must match the number on the PDF</td></tr>
<tr><td>B</td><td>Client</td><td>Typed</td><td>Use the same spelling each time so SUMIFS works</td></tr>
<tr><td>C</td><td>Issue date</td><td>Date</td><td></td></tr>
<tr><td>D</td><td>Due date</td><td>Date</td><td>Or formula, e.g. <code>=C2+30</code> for Net 30</td></tr>
<tr><td>E</td><td>Amount</td><td>Currency</td><td>Invoice total including tax</td></tr>
<tr><td>F</td><td>Amount paid</td><td>Currency</td><td>Running total of payments received</td></tr>
<tr><td>G</td><td>Balance</td><td>Formula</td><td><code>=E2-F2</code></td></tr>
<tr><td>H</td><td>Status</td><td>Formula</td><td>Paid / Overdue / Part paid / Open</td></tr>
<tr><td>I</td><td>Date paid</td><td>Date</td><td>Date the final payment arrived</td></tr>
<tr><td>J</td><td>Days overdue</td><td>Formula</td><td>0 if paid or not yet due</td></tr>
<tr><td>K</td><td>Aging bucket</td><td>Formula</td><td>Current, 1-30, 31-60, 61-90, 90+</td></tr>
<tr><td>L</td><td>Last reminder</td><td>Date</td><td>Optional; helps you chase on schedule</td></tr>
<tr><td>M</td><td>Notes</td><td>Typed</td><td>Disputes, promises to pay, PO numbers</td></tr>
</tbody></table>
<p>Put headings in row 1, start data in row 2, and freeze the top row. Format C, D, I and L as dates and E, F, G as currency.</p>

<h2>Formulas for status, days overdue and aging buckets</h2>
<p>Enter these in row 2 and copy them down. They work in both Excel and Google Sheets.</p>
<h3>Balance (G2)</h3>
<p><code>=E2-F2</code></p>
<h3>Status (H2)</h3>
<p><code>=IF(G2&lt;=0,"Paid",IF(TODAY()&gt;D2,"Overdue",IF(F2&gt;0,"Part paid","Open")))</code></p>
<p>This checks in order: nothing left to pay means Paid; past the due date with a balance means Overdue; some money received but not yet due means Part paid; otherwise Open.</p>
<h3>Days overdue (J2)</h3>
<p><code>=IF(AND(G2&gt;0,TODAY()&gt;D2),TODAY()-D2,0)</code></p>
<p>Format J as a plain number. If it shows as a date, change the cell format to Number with no decimals.</p>
<h3>Aging bucket (K2)</h3>
<p><code>=IF(G2&lt;=0,"Paid",IF(J2=0,"Current",IF(J2&lt;=30,"1-30",IF(J2&lt;=60,"31-60",IF(J2&lt;=90,"61-90","90+")))))</code></p>
<h3>Optional: days to pay (for paid invoices)</h3>
<p><code>=IF(I2="","",I2-C2)</code> gives the number of days each client took to pay, which feeds measures such as days sales outstanding.</p>
<p>A note on TODAY(): it recalculates whenever the file opens, which is what you want for a live tracker. If you need a fixed snapshot for a month-end report, copy the sheet and paste values only.</p>

<h2>Worked example (as at 23 October 2026)</h2>
<p>Here is a tracker with six invoices, with the formula columns already calculated using 23 October 2026 as today.</p>
<table><thead><tr><th>Invoice #</th><th>Client</th><th>Issued</th><th>Due</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Days overdue</th><th>Bucket</th></tr></thead><tbody>
<tr><td>INV-101</td><td>Acme Ltd</td><td>10 Aug 2026</td><td>9 Sep 2026</td><td>1,200.00</td><td>0.00</td><td>1,200.00</td><td>Overdue</td><td>44</td><td>31-60</td></tr>
<tr><td>INV-102</td><td>Brightline</td><td>1 Sep 2026</td><td>1 Oct 2026</td><td>850.00</td><td>400.00</td><td>450.00</td><td>Overdue</td><td>22</td><td>1-30</td></tr>
<tr><td>INV-103</td><td>Cedar &amp; Co</td><td>15 Jul 2026</td><td>14 Aug 2026</td><td>2,300.00</td><td>0.00</td><td>2,300.00</td><td>Overdue</td><td>70</td><td>61-90</td></tr>
<tr><td>INV-104</td><td>Delta Studio</td><td>5 Oct 2026</td><td>4 Nov 2026</td><td>640.00</td><td>0.00</td><td>640.00</td><td>Open</td><td>0</td><td>Current</td></tr>
<tr><td>INV-105</td><td>Evergreen</td><td>20 Sep 2026</td><td>20 Oct 2026</td><td>975.00</td><td>975.00</td><td>0.00</td><td>Paid</td><td>0</td><td>Paid</td></tr>
<tr><td>INV-106</td><td>Foster Group</td><td>1 Jun 2026</td><td>1 Jul 2026</td><td>500.00</td><td>0.00</td><td>500.00</td><td>Overdue</td><td>114</td><td>90+</td></tr>
</tbody></table>
<p>Checking the day counts: from 9 September to 23 October is 21 days left in September plus 23 in October, so 44. From 14 August it is 17 + 30 + 23 = 70. From 1 July it is 30 + 31 + 30 + 23 = 114. Brightline's 1 October due date gives 22 days.</p>
<p>Total outstanding is 1,200 + 450 + 2,300 + 640 + 500 = 5,090.00.</p>

<h2>Add a summary block (a mini aging report)</h2>
<p>Off to the right of the table (say in columns O and P), add a summary that updates automatically:</p>
<table><thead><tr><th>Label (O)</th><th>Formula (P)</th><th>Result in the example</th></tr></thead><tbody>
<tr><td>Current</td><td><code>=SUMIFS(G:G,K:K,"Current")</code></td><td>640.00</td></tr>
<tr><td>1-30 days</td><td><code>=SUMIFS(G:G,K:K,"1-30")</code></td><td>450.00</td></tr>
<tr><td>31-60 days</td><td><code>=SUMIFS(G:G,K:K,"31-60")</code></td><td>1,200.00</td></tr>
<tr><td>61-90 days</td><td><code>=SUMIFS(G:G,K:K,"61-90")</code></td><td>2,300.00</td></tr>
<tr><td>90+ days</td><td><code>=SUMIFS(G:G,K:K,"90+")</code></td><td>500.00</td></tr>
<tr><td>Total outstanding</td><td><code>=SUM(P2:P6)</code></td><td>5,090.00</td></tr>
<tr><td>Invoices overdue</td><td><code>=COUNTIF(H:H,"Overdue")</code></td><td>4</td></tr>
</tbody></table>
<p>The five buckets add up to the 5,090.00 outstanding, which is a good check that no invoice has fallen through the formulas. In this example, more than half the money owed (2,800 of 5,090) is over 60 days old, which is the signal to start chasing Cedar &amp; Co and Foster Group hard.</p>
<p>To see balance by client, use <code>=SUMIFS(G:G,B:B,"Acme Ltd")</code>, or a pivot table with Client as rows and Balance as values.</p>

<h2>Make overdue invoices stand out</h2>
<ul>
<li><strong>Conditional formatting:</strong> select the data rows and add a rule with the custom formula <code>=$H2="Overdue"</code> and a light red fill. Add a second rule for <code>=$K2="90+"</code> with a darker fill.</li>
<li><strong>Data validation:</strong> on the Client column, use a drop-down list from a client sheet so names are always spelled the same.</li>
<li><strong>Filter views:</strong> filter Status to "Overdue" each Monday and work through the list.</li>
<li><strong>Sort by days overdue</strong> descending to see the oldest debts first.</li>
</ul>

<h2>A simple weekly routine</h2>
<ol>
<li>When you create an invoice, add a row to the tracker straight away using the same invoice number. A sequence from the <a href="/tools/invoice-number-generator">invoice number generator</a> makes gaps and duplicates easy to spot.</li>
<li>When money arrives, update Amount paid and Date paid the same day.</li>
<li>Once a week, filter for Overdue and send reminders. Our <a href="/blog/payment-reminder-emails">payment reminder emails</a> give you wording for each stage, and record the date in Last reminder.</li>
<li>For anything in 61-90 or 90+, follow the escalation steps in our <a href="/blog/overdue-invoice">overdue invoice guide</a>.</li>
<li>At month end, copy the summary block into a log so you can see whether your receivables are getting older or younger over time.</li>
</ol>

<h2>Excel vs Google Sheets for invoice tracking</h2>
<table><thead><tr><th></th><th>Excel</th><th>Google Sheets</th></tr></thead><tbody>
<tr><td>Formulas in this guide</td><td>Work as written</td><td>Work as written</td></tr>
<tr><td>Sharing with a bookkeeper</td><td>Via OneDrive/SharePoint or by sending the file</td><td>Built-in sharing and comments</td></tr>
<tr><td>Offline use</td><td>Full</td><td>Possible with offline mode enabled</td></tr>
<tr><td>Pivot tables</td><td>Yes</td><td>Yes</td></tr>
</tbody></table>
<p>If you already create invoices in a spreadsheet, you can keep the tracker in the same file on its own tab. Our guides to a Google Sheets invoice template and making an invoice in Excel show how.</p>

<h2>Part payments, credit notes and write-offs</h2>
<p>Real ledgers are messier than the example. A few rules keep the tracker accurate:</p>
<ul>
<li><strong>Part payments:</strong> add each payment to Amount paid rather than overwriting it, for example <code>=400+250</code> in the cell, or keep a separate Payments tab and use <code>=SUMIFS(Payments!C:C,Payments!A:A,A2)</code> to total payments for each invoice number.</li>
<li><strong>Credit notes:</strong> if you issue a credit note against an invoice, either add a Credits column and change Balance to <code>=E2-F2-N2</code>, or add the credit note as its own row with a negative amount. Our <a href="/blog/credit-note-guide">credit note guide</a> explains when to issue one.</li>
<li><strong>Voided invoices:</strong> keep the row, set the amount to zero and note "Void" so your number sequence has no unexplained gaps.</li>
<li><strong>Write-offs:</strong> if you give up on a debt, record it in a separate column rather than marking it Paid, so your reports reflect what you actually received.</li>
</ul>

<p>Finally, back the file up. A tracker that lives only on one laptop is one spilled coffee away from disappearing; keep it in cloud storage or email yourself a copy at each month end.</p>

<h2>When a spreadsheet stops being enough</h2>
<p>A tracker spreadsheet is fine for a freelancer or small business with a manageable number of invoices. Consider accounting software when several people need to update it at once, when clients pay many invoices in one lump sum that needs allocating, or when you want bank feeds and automatic reminders. Our comparison of an <a href="/blog/invoice-generator-vs-accounting-software">invoice generator vs accounting software</a> sets out the trade-offs.</p>

<h2>Set yours up today</h2>
<p>Open a blank sheet, type the thirteen headings above, paste in the four formulas, and add every unpaid invoice you have. It takes about twenty minutes, and the summary block will immediately tell you which clients to call first.</p>
`,
  },
];
