import type { PostDraft } from "../blog";

export const INDUSTRY_POSTS_D: PostDraft[] = [
  {
    slug: "ecommerce-invoice-shopify-woocommerce",
    title: "Ecommerce Invoices: Shopify, WooCommerce & Amazon Guide",
    description:
      "Learn when an ecommerce invoice is needed for Shopify, WooCommerce and Amazon orders, what it must show, and how to handle sales tax, VAT and refunds.",
    category: "industry-invoices",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-vs-receipt", "credit-note-guide", "sales-tax-on-invoices-us"],
    faqs: [
      {
        q: "Do I need to send an invoice for every online order?",
        a: "Not always. For consumer orders in the US, an order confirmation or receipt is usually enough, and invoices are typically issued only when a customer asks. Business buyers, however, often need a proper invoice to claim expenses or recover tax. In many VAT countries, B2B sales require a VAT invoice and some countries require invoices for consumer sales too. Check the rules for each country you sell into.",
      },
      {
        q: "What is the difference between an order confirmation and an invoice?",
        a: "An order confirmation acknowledges that the customer placed an order and often shows what they paid. An invoice is a formal billing document with a unique invoice number, the seller's legal and tax details, and the tax breakdown required by law. For a prepaid online order, the document the buyer keeps may function as a receipt, but business buyers usually need a document that meets invoice requirements.",
      },
      {
        q: "Does Shopify or WooCommerce create invoices automatically?",
        a: "Both platforms send order notifications, and both have extensions or apps that generate PDF invoices, but what is included by default varies by plan, version and settings. Check whether the documents you send carry a unique sequential invoice number, your tax ID and the tax breakdown your customers need. If they do not, add an invoicing app or plugin, or create invoices manually for the orders that need them.",
      },
      {
        q: "Who collects sales tax on Amazon and other marketplace sales?",
        a: "In the US, every state with a statewide sales tax now has a marketplace facilitator law, so large marketplaces generally collect and remit sales tax on third-party sellers' sales into those states. You remain responsible for sales through your own Shopify or WooCommerce store. Facilitator rules differ in details, so confirm your registration and filing obligations with each state or a tax professional.",
      },
      {
        q: "How should I number ecommerce invoices?",
        a: "Use a unique, sequential series with no gaps that you can explain. Many stores use the order number as the invoice reference, but order numbers can include cancelled or test orders. A separate invoice series, such as INV-2026-00001, avoids gaps and makes audits easier. If you sell on several channels, use a prefix per channel so numbers never collide.",
      },
      {
        q: "How do I handle refunds on an ecommerce invoice?",
        a: "Do not edit or delete the original invoice. Issue a credit note that references the original invoice number and shows the refunded items, quantities, tax and total. For partial refunds, credit only the affected lines. Your sales and tax reports then show the original sale and the reduction separately, which is what tax authorities and accountants expect.",
      },
      {
        q: "What does a B2B ecommerce invoice need that a B2C receipt does not?",
        a: "Business buyers usually need the seller's full legal name and address, the buyer's company name and address, a unique invoice number, the date of supply, a line-by-line breakdown, the tax rate and amount per line, and the seller's tax registration number. In the EU and UK, the buyer's VAT number is required for reverse-charge sales. Many B2B buyers also want their PO number on the invoice.",
      },
      {
        q: "Can I use a free invoice generator for my online store?",
        a: "Yes, for orders that need a manual invoice, such as a wholesale order, a B2B customer request or a corrected invoice. Enter the order lines, tax and amount paid, then download the PDF and send it yourself. A free generator does not connect to your store or import orders, so it suits low volumes; for hundreds of orders a day, use an invoicing app or plugin.",
      },
      {
        q: "Do I need a commercial invoice for international ecommerce orders?",
        a: "Usually yes, for physical goods crossing borders. Customs authorities require a commercial invoice or customs declaration showing the goods, their value, origin and harmonized codes. This is separate from the sales invoice or receipt you give the customer. Shipping platforms and carriers often generate customs documents, but you are responsible for the accuracy of the values and descriptions.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An ecommerce invoice is a formal billing document for an online order, with a unique invoice number, seller and buyer details, line items, tax breakdown and payment status. Consumer orders often only need a receipt, but business buyers, VAT countries and wholesale orders usually need a proper invoice, whether you sell on Shopify, WooCommerce or Amazon.</p>

<p>Online sellers send a lot of documents: order confirmations, shipping notifications, packing slips, receipts and sometimes invoices. Many store owners assume the order confirmation email is an invoice. Sometimes it is close enough; often it is not. The gap usually shows up when a business customer asks for a "proper invoice" for their accounts, a tax authority asks for invoice records, or an accountant tries to match refunds to original sales.</p>

<p>This guide explains when you need an ecommerce invoice, how B2B and B2C requirements differ, how sales tax, VAT and marketplace facilitator rules affect what you put on the invoice, how to number invoices and handle refunds, and when to use an app versus making invoices manually. For one-off invoices, such as a wholesale order or a customer request, you can use our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>Ecommerce invoice vs order confirmation vs receipt</h2>
<p>These three documents overlap, which is why they get confused.</p>
<table><thead><tr><th>Document</th><th>Purpose</th><th>Typical ecommerce use</th></tr></thead><tbody>
<tr><td>Order confirmation</td><td>Confirms the order was received</td><td>Sent automatically at checkout</td></tr>
<tr><td>Receipt</td><td>Proves payment was made</td><td>Prepaid consumer orders; often combined with the confirmation</td></tr>
<tr><td>Invoice</td><td>Formal bill with legal and tax details</td><td>B2B orders, VAT countries, wholesale, on-account terms, customer requests</td></tr>
<tr><td>Packing slip</td><td>Lists contents of a shipment, usually without prices</td><td>Placed in the box for picking and checking</td></tr>
<tr><td>Commercial invoice</td><td>Customs document for cross-border shipments</td><td>International orders of physical goods</td></tr>
</tbody></table>
<p>Because most online orders are paid at checkout, the invoice for an ecommerce sale is often marked "Paid" with a zero balance, which makes it look like a receipt. That is fine. What makes it an invoice is the content: a unique invoice number, your legal and tax details, the date of supply and a proper tax breakdown. Our guide on <a href="/blog/invoice-vs-receipt">invoice vs receipt</a> explains the distinction in more depth; a packing slip, by contrast, lists what goes in the box and usually leaves prices off.</p>

<h2>B2C vs B2B ecommerce invoices</h2>
<h3>Consumer (B2C) orders</h3>
<p>In the US, consumer sales generally do not require a formal invoice; an emailed receipt showing items, price, tax and payment is normal. In the EU, UK and many other VAT countries, rules are different: some countries require an invoice or simplified invoice for certain consumer sales, and customers can usually request one. If you sell internationally, do not assume US norms apply everywhere.</p>

<h3>Business (B2B) orders</h3>
<p>Business customers buying through your store, and wholesale buyers ordering by email, usually need a full invoice. They use it to record the expense and, in VAT and GST countries, to reclaim input tax. A B2B ecommerce invoice typically needs:</p>
<ul>
<li>Your full legal business name and address, and your tax registration number where you are registered.</li>
<li>The buyer's company name and address, and their VAT number for cross-border reverse-charge sales in the EU or UK.</li>
<li>Their PO number if they issued one.</li>
<li>Payment terms if you are offering credit, such as Net 30 for wholesale accounts.</li>
</ul>
<p>Retailers buying for resale in the US will often give you a resale certificate so you do not charge sales tax. Keep the certificate on file and note the exemption on the invoice.</p>

<h2>Sales tax, VAT and marketplace facilitator rules</h2>
<p>Tax is where an ecommerce invoice has to be most precise, and the rules depend on where your customer is, what you sell and which channel the sale goes through.</p>

<h3>US sales tax on your own store</h3>
<p>When you sell through your own Shopify or WooCommerce store, you are the seller responsible for collecting sales tax in states where you have nexus, which after the 2018 Wayfair decision can include economic nexus from sales volume alone. Your invoice or receipt should show the sales tax charged, ideally by rate or jurisdiction. Our guide to <a href="/blog/sales-tax-on-invoices-us">sales tax on US invoices</a> covers what to show, and the <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps you check amounts for manual invoices. The <a href="https://www.streamlinedsalestax.org/" target="_blank" rel="noopener noreferrer">Streamlined Sales Tax Governing Board</a> publishes resources for the states in its agreement.</p>

<h3>Marketplace facilitator laws</h3>
<p>Every US state with a statewide sales tax, plus Washington, DC, has adopted a marketplace facilitator law; Missouri was the last, with its law taking effect on January 1, 2023. Under these laws, a marketplace that facilitates third-party sales, such as Amazon, Etsy, eBay or Walmart Marketplace, is generally responsible for collecting and remitting sales tax on those sales. As a marketplace seller, that usually means:</p>
<ul>
<li>The marketplace calculates and collects tax at checkout on your marketplace orders.</li>
<li>You should not add sales tax yourself to an invoice for a marketplace order that the marketplace already taxed.</li>
<li>You may still need to register or file in some states, and sales through your own website are not covered by the marketplace's collection.</li>
</ul>
<p>Rules differ in detail from state to state, so confirm your obligations with each state's revenue department or a tax professional.</p>

<h3>VAT and cross-border sales</h3>
<p>If you sell to consumers in the EU, the 2021 e-commerce VAT package changed the rules: VAT is generally charged at the rate of the customer's country once you pass the EU-wide distance-selling threshold, and the One Stop Shop lets sellers report those sales through one return. Marketplaces can be treated as the "deemed supplier" for certain sales, including imported consignments up to EUR 150 and sales by non-EU sellers of goods already in the EU. The European Commission's <a href="https://vat-one-stop-shop.ec.europa.eu/index_en" target="_blank" rel="noopener noreferrer">VAT One Stop Shop portal</a> explains the schemes. For what a compliant VAT invoice must show, see our <a href="/blog/vat-invoice-guide">VAT invoice guide</a>.</p>

<h2>Shopify, WooCommerce and Amazon: how invoicing usually works</h2>
<p>Platform features change often and vary by plan, region and installed extensions, so treat this as a general orientation and check your own setup.</p>
<ul>
<li><strong>Shopify:</strong> stores send order confirmation emails that you can customize, and many merchants add an invoicing app from the app store to produce PDF invoices with sequential numbers and tax details. If you sell B2B, check whether your plan and apps support company accounts, payment terms and tax-exempt customers.</li>
<li><strong>WooCommerce:</strong> as an open-source WordPress plugin, it sends order emails out of the box, and PDF invoice generation is typically added through an extension or plugin. Because you control the code and database, you are also responsible for backups and keeping invoice numbering intact through migrations.</li>
<li><strong>Amazon:</strong> invoicing requirements and options depend on the marketplace country and seller programs. Business buyers frequently request invoices, and in some regions sellers are expected to provide them. Check Seller Central help for your marketplace for the current rules on who issues the invoice and how.</li>
</ul>

<h3>Apps vs manual invoices</h3>
<p>If most of your orders need invoices, automate with an app or plugin connected to your store. If invoices are occasional, such as a handful of wholesale orders or customer requests each month, creating them manually is simpler and cheaper. Our generator builds a PDF in your browser from the details you enter; it does not connect to your store or import orders, so it fits the occasional-invoice case.</p>

<h2>Sample ecommerce invoice for a wholesale order</h2>
<p>A boutique retailer orders stock from a ceramics brand that sells through its own Shopify store and directly to wholesale accounts. The retailer has provided a resale certificate and receives a 5% trade discount on goods.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>Stoneware mug, speckled white, 12 oz (SKU MUG-12-WHT)</td><td>24</td><td>$9.50</td><td>$228.00</td></tr>
<tr><td>Teapot, matte black, 1 L (SKU TPT-1L-BLK)</td><td>12</td><td>$28.00</td><td>$336.00</td></tr>
<tr><td>Freight shipping, 2 cartons</td><td>1</td><td>$35.00</td><td>$35.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>$599.00</strong></td></tr>
<tr><td colspan="3">Trade discount, 5% of goods ($564.00)</td><td>-$28.20</td></tr>
<tr><td colspan="3">Sales tax: exempt, resale certificate on file</td><td>$0.00</td></tr>
<tr><td colspan="3"><strong>Total due (Net 30)</strong></td><td><strong>$570.80</strong></td></tr>
</tbody></table>
<p>The arithmetic:</p>
<ul>
<li>Mugs: 24 x $9.50 = $228.00.</li>
<li>Teapots: 12 x $28.00 = $336.00.</li>
<li>Goods total: $228.00 + $336.00 = $564.00.</li>
<li>Subtotal including shipping: $564.00 + $35.00 = $599.00.</li>
<li>Trade discount: $564.00 x 5% = $28.20.</li>
<li>Total: $599.00 - $28.20 = $570.80.</li>
</ul>
<p>The discount applies to goods only, not shipping, so the description names its base. SKUs make it easy for the retailer to match the invoice against the delivery. If this were a taxable consumer sale, you would add a sales tax line on the taxable amount, and whether shipping is taxable depends on the state. For a simple product invoice layout, the <a href="/invoice-templates/minimal">minimal invoice template</a> keeps SKUs and quantities easy to scan.</p>

<h2>Invoice numbering for online stores</h2>
<p>Order numbers and invoice numbers are not always the same thing. Order numbers can include abandoned, cancelled or test orders, which leaves gaps. Tax authorities in many countries expect invoice numbers to be unique and sequential, and gaps you cannot explain raise questions in an audit.</p>
<ul>
<li>Keep a separate invoice series, such as INV-2026-00001, and assign a number only when an invoice is actually issued.</li>
<li>Use a prefix per channel, such as WEB-, AMZ- and WHL-, if you invoice several channels from different systems.</li>
<li>Never reuse numbers, even for cancelled invoices; cancel with a credit note instead.</li>
</ul>
<p>Our <a href="/blog/invoice-numbering-system">invoice numbering system guide</a> covers formats in detail.</p>

<h2>Refunds, returns and credit notes</h2>
<p>Ecommerce has a high return rate compared with many other businesses, which makes refund handling a core part of invoicing. When you refund an order that was invoiced, do not edit or delete the original invoice. Issue a credit note that references the original invoice number and shows the returned items, quantities, the tax being reversed and the refund total. For partial refunds, credit only the affected lines.</p>
<p>Credit notes keep your sales tax and VAT reports correct, because the original sale and the reduction are both recorded. Our <a href="/blog/credit-note-guide">credit note guide</a> walks through the layout. For marketplace orders, the marketplace typically processes the refund and adjusts the tax it collected, but keep your own records aligned.</p>

<h2>What to include on an ecommerce invoice</h2>
<ul>
<li>Your legal business name, address and contact details.</li>
<li>Your sales tax, VAT or GST registration number where registered.</li>
<li>Customer name and billing address; company name and VAT number for B2B.</li>
<li>Shipping address if different from billing.</li>
<li>Unique sequential invoice number, plus the order number for reference.</li>
<li>Invoice date and date of supply or shipment.</li>
<li>Each product with SKU, quantity, unit price and line total.</li>
<li>Shipping, discounts and gift cards as separate lines.</li>
<li>Tax rate and amount, or the exemption or reverse-charge reason.</li>
<li>Amount paid, payment method and balance due.</li>
<li>Return policy or a link to it, and payment terms for wholesale accounts.</li>
</ul>
<p>For international shipments of physical goods, prepare a separate commercial invoice for customs as well.</p>

<h2>Common ecommerce invoicing mistakes</h2>
<ul>
<li><strong>Treating the order email as a tax invoice.</strong> It often lacks a sequential invoice number, a tax ID or a proper tax breakdown.</li>
<li><strong>Charging sales tax twice on marketplace orders.</strong> If the marketplace collected tax, do not add it again on an invoice you issue for that order.</li>
<li><strong>Editing invoices after a refund.</strong> Use a credit note so the audit trail stays intact.</li>
<li><strong>Gaps from cancelled orders.</strong> Assign invoice numbers only on issue, from a dedicated series.</li>
<li><strong>Missing B2B details.</strong> A business buyer cannot reclaim VAT without your VAT number and their own on reverse-charge invoices.</li>
<li><strong>Ignoring exemption paperwork.</strong> A tax-exempt wholesale invoice without a valid resale certificate on file can leave you liable for the tax.</li>
<li><strong>Assuming one country's rules apply everywhere.</strong> Cross-border sales bring different VAT, GST and invoice requirements.</li>
</ul>
<p>Get these basics right and your ecommerce invoices will satisfy business customers, accountants and tax authorities alike, whichever platform your store runs on. For more trade-specific billing guides, browse the <a href="/blog/category/industry-invoices">industry invoices</a> section.</p>
`,
  },
];
