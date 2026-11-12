import type { PostDraft } from "../blog";

export const INVOICE_FORMATS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "german-invoice-template",
    title: "German Invoice Template (Rechnung): Free Format",
    description:
      "A German invoice template (Rechnung) covering every § 14 UStG field: Steuernummer, Leistungsdatum, VAT breakdown, Kleinunternehmer wording and a filled sample.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "Germany",
    related: ["french-invoice-template", "german-invoice-requirements", "germany-e-invoicing-xrechnung-zugferd"],
    faqs: [
      {
        q: "What must a German invoice include?",
        a: "Under § 14 (4) UStG a full invoice needs the full name and address of the supplier and the customer, the supplier's tax number (Steuernummer) or VAT ID (USt-IdNr.), the invoice date, a unique sequential invoice number, the quantity and description of goods or services, the date of supply, the net amount broken down by tax rate, the tax rate and tax amount, and any exemption note. Advance payment and reduction agreements must also be shown where relevant.",
      },
      {
        q: "What is a Kleinbetragsrechnung?",
        a: "A Kleinbetragsrechnung is a small-amount invoice with a gross total of up to €250. It may use a simplified format: the supplier's name and address, the invoice date, the quantity and description, and the gross amount with the VAT rate. The customer's details, invoice number and separate tax amount are not required. Above €250 gross, a full invoice with all § 14 UStG details is needed.",
      },
      {
        q: "What do Kleinunternehmer write on their invoices?",
        a: "Small businesses using the Kleinunternehmer scheme under § 19 UStG do not charge VAT, so their invoices show no VAT amount. They should add a note explaining why, commonly \"Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.\" Since 2025 the scheme applies when turnover was at most €25,000 in the previous year and does not exceed €100,000 in the current year.",
      },
      {
        q: "What is Leistungsdatum on a German invoice?",
        a: "Leistungsdatum is the date of supply: when the goods were delivered or the service was performed. It is a mandatory field even when it is the same as the invoice date, in which case you can write \"Leistungsdatum entspricht Rechnungsdatum\". For services over a period, give the period, such as \"Leistungszeitraum: 01.10.2026 bis 31.10.2026\".",
      },
      {
        q: "Do German invoices have to be e-invoices?",
        a: "For domestic B2B invoices, German businesses have had to be able to receive structured e-invoices since 1 January 2025. Issuing becomes mandatory in stages: from 2027 for businesses with prior-year turnover above €800,000, and from 2028 for all. A PDF alone does not count as an e-invoice; formats such as XRechnung or ZUGFeRD are used. Invoices to consumers are not covered.",
      },
    ],
    content: `
<p>A German client rejects an invoice for reasons that would pass elsewhere: a missing delivery date, no tax number, or a VAT total that is not split by rate. German VAT law is strict about invoice content because the buyer's input tax deduction depends on it. A <strong>German invoice template</strong> (<em>Rechnungsvorlage</em>) with every field from § 14 UStG built in removes that risk. Fill in your Steuernummer or USt-IdNr., the Leistungsdatum and the net-VAT-gross breakdown, and the Rechnung is ready to send.</p>

<p>This guide lists the mandatory fields with their German labels, gives a filled sample, covers the Kleinunternehmer and small-amount variants, and explains how e-invoicing changes things from 2027. It is general information, not tax advice; check your case with a Steuerberater.</p>

<h2>Mandatory fields on a German invoice (Pflichtangaben)</h2>
<p>The required contents of a full invoice are set out in <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener noreferrer">§ 14 UStG (Ausstellung von Rechnungen)</a>. In practice your template needs:</p>
<table>
<thead><tr><th>German label</th><th>English</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Name und Anschrift des Leistenden</td><td>Supplier name and address</td><td>Full legal name and address</td></tr>
<tr><td>Name und Anschrift des Empfängers</td><td>Customer name and address</td><td>Full legal name and address</td></tr>
<tr><td>Steuernummer oder USt-IdNr.</td><td>Tax number or VAT ID</td><td>One of the two is required</td></tr>
<tr><td>Rechnungsdatum</td><td>Invoice date</td><td>Date of issue</td></tr>
<tr><td>Rechnungsnummer</td><td>Invoice number</td><td>Unique, issued once, in a sequence</td></tr>
<tr><td>Menge und Bezeichnung</td><td>Quantity and description</td><td>Customary trade description</td></tr>
<tr><td>Leistungsdatum / Leistungszeitraum</td><td>Date or period of supply</td><td>Required even if equal to invoice date</td></tr>
<tr><td>Entgelt nach Steuersätzen</td><td>Net amount by tax rate</td><td>Separate subtotals for 19% and 7%</td></tr>
<tr><td>Steuersatz und Steuerbetrag</td><td>Tax rate and tax amount</td><td>Or a note on exemption</td></tr>
<tr><td>Vereinbarte Minderungen</td><td>Agreed reductions</td><td>Discounts, Skonto, rebates agreed in advance</td></tr>
</tbody>
</table>
<p>Our article on <a href="/blog/german-invoice-requirements">German invoice requirements under § 14 UStG</a> goes through each item, including when the USt-IdNr. is required instead of the Steuernummer.</p>

<h2>German invoice sample (Rechnung)</h2>
<p>A Berlin design studio bills a Munich client for a mix of services and printed materials. Rechnungsnummer 2026-0217, Rechnungsdatum 12.11.2026, Leistungszeitraum 01.10.2026 bis 31.10.2026, Steuernummer 00/000/00000 (placeholder).</p>
<table>
<thead><tr><th>Pos.</th><th>Bezeichnung</th><th>Menge</th><th>Einzelpreis</th><th>Netto</th></tr></thead>
<tbody>
<tr><td>1</td><td>Gestaltung Messestand-Grafiken (design of trade-fair graphics)</td><td>1</td><td>2.400,00 €</td><td>2.400,00 €</td></tr>
<tr><td>2</td><td>Bildbearbeitung, Stunden (image editing, hours)</td><td>8</td><td>75,00 €</td><td>600,00 €</td></tr>
<tr><td>3</td><td>Fachbuch Typografie (reference book, reduced rate)</td><td>2</td><td>45,00 €</td><td>90,00 €</td></tr>
<tr><td colspan="4">Nettobetrag zu 19 %</td><td>3.000,00 €</td></tr>
<tr><td colspan="4">USt. 19 %</td><td>570,00 €</td></tr>
<tr><td colspan="4">Nettobetrag zu 7 %</td><td>90,00 €</td></tr>
<tr><td colspan="4">USt. 7 %</td><td>6,30 €</td></tr>
<tr><td colspan="4"><strong>Gesamtbetrag (brutto)</strong></td><td><strong>3.666,30 €</strong></td></tr>
</tbody>
</table>
<p>The math: services at 19 percent total 2,400 € + (8 x 75 €) = 3,000 €, so VAT is 3,000 € x 0.19 = 570 €. Books at the reduced 7 percent rate total 2 x 45 € = 90 €, so VAT is 90 € x 0.07 = 6.30 €. Gross total: 3,000 + 570 + 90 + 6.30 = 3,666.30 €. Germany writes amounts with a comma for decimals and a dot for thousands (3.666,30 €). Rounding is applied to the tax per rate, which our guide to <a href="/blog/invoice-rounding-rules">invoice rounding rules</a> explains.</p>
<p>Typical footer text: "Zahlbar innerhalb von 14 Tagen ohne Abzug" (payable within 14 days without deduction), or with a cash discount, "2 % Skonto bei Zahlung innerhalb von 7 Tagen, 30 Tage netto". Add bank details (IBAN, BIC), and for a GmbH the register court, HRB number and managing directors, which are commonly shown in the footer of business documents.</p>

<h2>Variations of the German invoice</h2>
<h3>Kleinunternehmer (§ 19 UStG)</h3>
<p>Small businesses under the Kleinunternehmer scheme charge no VAT. Show net amounts only and add "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet." Since 2025 the thresholds are €25,000 turnover in the previous year and €100,000 in the current year.</p>
<h3>Kleinbetragsrechnung (up to €250 gross)</h3>
<p>For small amounts, a simplified invoice is allowed: your name and address, the date, the quantity and description, and the gross amount with the tax rate. No customer details or invoice number are needed.</p>
<h3>Reverse charge (Steuerschuldnerschaft des Leistungsempfängers)</h3>
<p>For B2B services to a business in another EU country, the customer usually accounts for the VAT. Show both VAT IDs, no German VAT, and the note "Steuerschuldnerschaft des Leistungsempfängers". Our <a href="/blog/reverse-charge-invoice">reverse charge invoice guide</a> has wording examples in English.</p>

<h2>E-invoicing: what changes from 2027</h2>
<p>Since 1 January 2025, German businesses must be able to receive structured e-invoices from other German businesses. Issuing becomes mandatory from 1 January 2027 for businesses with prior-year turnover above €800,000, and from 1 January 2028 for everyone else. A PDF on its own does not qualify. Read <a href="/blog/germany-e-invoicing-2027">who must issue e-invoices in Germany from 2027</a> for the timeline, and <a href="/blog/germany-e-invoicing-xrechnung-zugferd">XRechnung vs ZUGFeRD</a> for the two main formats. Until your deadline, a PDF Rechnung that contains all the Pflichtangaben is still a valid invoice for most B2B work.</p>

<h2>How to write a German invoice, step by step</h2>
<ol>
<li>Add your full name or company name, address, and Steuernummer or USt-IdNr.</li>
<li>Add the customer's full name and address (and VAT ID for EU reverse charge).</li>
<li>Assign the next Rechnungsnummer. Numbers must be unique; gaps should be explainable.</li>
<li>Enter the Rechnungsdatum and the Leistungsdatum or Leistungszeitraum.</li>
<li>List items with quantity, description and net price.</li>
<li>Subtotal net amounts by tax rate, then calculate VAT for each rate.</li>
<li>Show the gross total, payment terms, any Skonto and your bank details.</li>
</ol>

<h2>Useful German invoice vocabulary</h2>
<table>
<thead><tr><th>German</th><th>English</th></tr></thead>
<tbody>
<tr><td>Rechnung</td><td>Invoice</td></tr>
<tr><td>Abschlagsrechnung / Anzahlungsrechnung</td><td>Interim / advance payment invoice</td></tr>
<tr><td>Schlussrechnung</td><td>Final invoice</td></tr>
<tr><td>Gutschrift / Rechnungskorrektur</td><td>Self-billed invoice / invoice correction</td></tr>
<tr><td>Stornorechnung</td><td>Cancellation invoice</td></tr>
<tr><td>Angebot</td><td>Quote</td></tr>
<tr><td>Nettobetrag / Bruttobetrag</td><td>Net amount / gross amount</td></tr>
<tr><td>Umsatzsteuer (USt.) / Mehrwertsteuer (MwSt.)</td><td>VAT</td></tr>
<tr><td>Skonto</td><td>Early payment discount</td></tr>
<tr><td>Zahlungsziel</td><td>Payment term</td></tr>
</tbody>
</table>
<p>One trap for English speakers: in German, <em>Gutschrift</em> in the VAT sense means a self-billed invoice issued by the customer, not a credit note. If you mean a correction of your own invoice, use <em>Rechnungskorrektur</em> or <em>Stornorechnung</em> to avoid confusion.</p>

<h2>Payment terms and Skonto</h2>
<p>German invoices commonly state payment terms in a fixed form. "Zahlbar innerhalb von 14 Tagen ohne Abzug" means payable within 14 days with no deduction. With a cash discount, the wording usually gives both periods, for example "Zahlbar innerhalb von 10 Tagen mit 2 % Skonto, innerhalb von 30 Tagen netto". On a gross total of 3,666.30 €, a 2 percent Skonto is 73.33 €, so a customer paying within 10 days transfers 3,592.97 €. Taking Skonto also reduces the VAT on the sale, so your accounts need to record the reduction correctly.</p>

<h2>Advance payments and final invoices</h2>
<p>For longer jobs, German businesses commonly issue Abschlagsrechnungen (interim invoices) during the work and a Schlussrechnung (final invoice) at the end. Each interim invoice shows the VAT on the amount requested. The final invoice shows the full value of the work with VAT, then deducts each advance payment received with its net and VAT amounts, so the VAT is not counted twice. Quote the numbers of the earlier invoices on the final one so the customer's accountant can reconcile them.</p>

<h2>Corrections and record keeping</h2>
<p>If an invoice is wrong, do not overwrite it. Either issue a correction that references the original invoice number and states the corrected details, or cancel it with a Stornorechnung and issue a new one. Keep every version. German invoices must be stored for a statutory retention period, so keep the PDF or e-invoice file exactly as sent, together with your numbering log.</p>

<h2>Billing German clients from abroad</h2>
<p>If you are not based in Germany but bill German businesses, your invoice follows your own country's rules, not § 14 UStG, for most cross-border B2B services. German clients will still expect the details their accountant needs, though: your VAT ID and theirs, a clear service period, net amounts and a reverse charge note where it applies. Using German labels next to English ones (Rechnungsnummer, Leistungszeitraum, Nettobetrag) makes the invoice easier to process. If you sell goods stored in Germany, or have a German VAT registration, the German rules apply in full, so get local advice.</p>

<h2>Common mistakes on German invoices</h2>
<ul>
<li><strong>Missing Leistungsdatum.</strong> The most frequent reason invoices are sent back.</li>
<li><strong>One VAT line for mixed rates.</strong> Net and tax must be split per rate.</li>
<li><strong>No tax number.</strong> Without it, the customer cannot deduct input VAT.</li>
<li><strong>Kleinunternehmer showing VAT.</strong> If you show VAT, you owe it, even under § 19.</li>
<li><strong>Abbreviated customer names</strong> instead of the full legal name.</li>
</ul>
<p>If you also bill clients in France, our <a href="/blog/french-invoice-template">French invoice template (facture)</a> covers the very different mandatory mentions there.</p>

<p>You can build a bilingual Rechnung in our <a href="/invoice-generator">free invoice generator</a>: set the currency to euros, add German labels and footer wording, and download the finished PDF, without creating an account.</p>
`,
  },
  {
    slug: "customs-invoice",
    title: "Customs Invoice: What It Is and How to Fill It",
    description:
      "A customs invoice declares the value of goods to customs. Learn the required fields, see a filled example and Canada's CI1 form, and avoid clearance delays.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["shipping-invoice-template", "commercial-invoice-template", "proforma-invoice-for-customs"],
    faqs: [
      {
        q: "What is a customs invoice?",
        a: "A customs invoice is a document that describes goods being imported and states their value, origin, quantity and terms of sale so customs authorities can classify them and calculate duties and taxes. In many countries a normal commercial invoice serves this purpose. Some countries, notably Canada, also have a specific form (CBSA Form CI1) that can be used instead of or alongside the commercial invoice.",
      },
      {
        q: "Is a customs invoice the same as a commercial invoice?",
        a: "Often they are used interchangeably, because the commercial invoice is the main document customs relies on. Strictly, a commercial invoice is the seller's bill to the buyer, while a customs invoice is a document prepared for customs in a format the importing country specifies. If your commercial invoice contains all the fields the destination country requires, a separate customs invoice is usually not needed.",
      },
      {
        q: "Who fills out the customs invoice?",
        a: "The exporter or seller normally prepares it, because they know the goods, price and origin. A freight forwarder or customs broker may complete it on the exporter's behalf using the commercial invoice and packing list. The importer is still responsible to customs for the accuracy of the declaration, so both sides should check the description, value and HS code before shipping.",
      },
      {
        q: "Does Canada require a Canada Customs Invoice?",
        a: "The Canada Border Services Agency accepts a commercial invoice that contains all required information, a commercial invoice plus a Form CI1 covering the missing fields, or a fully completed CI1. So the CI1 form is not mandatory if your own invoice includes every required element, such as country of origin, currency of settlement, terms of sale and net and gross weights.",
      },
      {
        q: "What value should I declare on a customs invoice?",
        a: "Declare the actual transaction value: the price paid or payable for the goods, in the currency of the sale. Show discounts, freight, insurance and packing separately where the form asks, because countries treat them differently when calculating duty. Never under-declare to reduce duties; customs authorities compare values with market data, and false declarations can lead to penalties and seizure.",
      },
      {
        q: "Do I need a customs invoice for a gift or sample?",
        a: "Yes, goods crossing a border generally need a document stating what they are and their value, even with no sale. Use a no commercial value or proforma invoice that gives a realistic fair value, marks the goods as a gift or sample, and explains why no payment is due. Duty and tax may still apply depending on the destination country's allowances.",
      },
    ],
    content: `
<p>A <strong>customs invoice</strong> is the document that tells border officials what you are shipping, what it is worth, where it was made and on what terms it was sold, so they can classify it and charge the right duty and tax. In most countries your commercial invoice does this job. A few, notably Canada, also have an official customs invoice form you can use instead. If the document is incomplete, the shipment usually waits at the border until someone fixes it.</p>

<p>This guide explains how a customs invoice differs from a commercial invoice, the fields customs authorities expect, a filled-in example, how to complete Canada's CI1, and the errors that most often delay clearance. It is general information, not legal or customs advice; check current rules with the destination country's customs authority or your broker.</p>

<h2>Customs invoice vs commercial invoice</h2>
<table>
<thead><tr><th></th><th>Commercial invoice</th><th>Customs invoice</th></tr></thead>
<tbody>
<tr><td>Prepared by</td><td>Seller/exporter</td><td>Exporter, broker or forwarder</td></tr>
<tr><td>Main purpose</td><td>Bill the buyer, and support the customs declaration</td><td>Give customs the data it needs in its own format</td></tr>
<tr><td>Format</td><td>Seller's own layout</td><td>Sometimes a government form (e.g. Canada's CI1)</td></tr>
<tr><td>Payment request</td><td>Yes</td><td>No</td></tr>
</tbody>
</table>
<p>In practice, a well-built <a href="/blog/commercial-invoice-template">commercial invoice template for export</a> covers everything most customs authorities ask for. When the shipment is not a sale, such as samples or goods sent before payment, a proforma is used instead; see <a href="/blog/proforma-invoice-for-customs">when a proforma invoice is accepted for customs</a>.</p>

<h2>Fields a customs invoice should include</h2>
<p>Requirements vary by country, but Canada's published list in <a href="https://www.cbsa-asfc.gc.ca/publications/dm-md/d1/d1-4-1-eng.html" target="_blank" rel="noopener noreferrer">CBSA Memorandum D1-4-1</a> is a good model of what customs authorities expect. The United States sets out its own invoice contents in <a href="https://www.ecfr.gov/current/title-19/chapter-I/part-141/subpart-F/section-141.86" target="_blank" rel="noopener noreferrer">19 CFR 141.86</a>. Common fields:</p>
<ul>
<li><strong>Seller/vendor</strong> and <strong>exporter</strong>: names and addresses (they may differ)</li>
<li><strong>Buyer/purchaser</strong> and <strong>consignee</strong>: names and addresses (they may differ)</li>
<li><strong>Invoice or order number</strong> and date of shipment</li>
<li><strong>Country of origin</strong> of the goods, and any country of transhipment</li>
<li><strong>Mode of transport</strong> and place of direct shipment</li>
<li><strong>Terms of sale and payment</strong>, often expressed as an Incoterm</li>
<li><strong>Currency of settlement</strong></li>
<li><strong>Number and type of packages</strong>, with marks and numbers</li>
<li><strong>Description of each item</strong> precise enough to classify, with condition if not new</li>
<li><strong>HS / tariff code</strong> for each line</li>
<li><strong>Quantity and unit of measure</strong>, unit price and line total</li>
<li><strong>Net and gross weight</strong></li>
<li><strong>Freight, insurance and packing costs</strong> where they are included or excluded</li>
<li><strong>Signature and declaration</strong> that the information is true</li>
</ul>
<p>For the classification code, see our guide to <a href="/blog/hs-code-on-commercial-invoice">finding and showing the HS code</a>, and for trade terms, <a href="/blog/incoterms-on-invoice">which Incoterm to use on an invoice</a>. Units matter too: customs often requires quantities in a specific unit, which our article on <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a> covers.</p>

<h2>Customs invoice example</h2>
<p>A UK maker ships ceramic tableware to a Canadian retailer. Invoice CI-2026-058, shipped 12 November 2026 by air from London Heathrow. Terms: DAP Toronto (Incoterms 2020). Currency: CAD. Country of origin: United Kingdom. 3 cartons, marks "MAPLE-TO 1-3".</p>
<table>
<thead><tr><th>Description</th><th>HS code</th><th>Qty</th><th>Unit price</th><th>Total</th></tr></thead>
<tbody>
<tr><td>Stoneware dinner plates, glazed, 27 cm, new</td><td>6912.00</td><td>120 pcs</td><td>CAD 14.50</td><td>CAD 1,740.00</td></tr>
<tr><td>Stoneware mugs, glazed, 350 ml, new</td><td>6912.00</td><td>96 pcs</td><td>CAD 9.75</td><td>CAD 936.00</td></tr>
<tr><td colspan="4">Goods total</td><td>CAD 2,676.00</td></tr>
<tr><td colspan="4">Freight to Toronto (included in price under DAP, shown separately)</td><td>CAD 310.00</td></tr>
<tr><td colspan="4"><strong>Invoice total</strong></td><td><strong>CAD 2,986.00</strong></td></tr>
</tbody>
</table>
<p>The math: 120 x 14.50 = 1,740.00 and 96 x 9.75 = 936.00, giving 2,676.00 for the goods. Freight of 310.00 brings the invoice total to 2,986.00. Net weight 58 kg, gross weight 66 kg. Showing freight separately lets customs apply its own valuation rules. Check the HS code for your exact product with the importing country's tariff; the code here is for illustration.</p>

<h2>How to fill in a customs invoice, step by step</h2>
<ol>
<li><strong>Confirm the destination's rules.</strong> Check whether the importing country accepts your commercial invoice or wants its own form.</li>
<li><strong>Enter the parties.</strong> Seller, exporter, buyer and consignee, even if some are the same.</li>
<li><strong>Add shipment details.</strong> Date, transport mode, ports, number of packages, marks and weights.</li>
<li><strong>Describe each item precisely.</strong> Material, use, size and condition, not just "parts" or "gifts".</li>
<li><strong>Add HS codes and country of origin</strong> for each line.</li>
<li><strong>State values.</strong> Quantity, unit price, line totals, currency, and separate freight, insurance and packing.</li>
<li><strong>State the terms of sale</strong> with an Incoterm and named place.</li>
<li><strong>Sign and date</strong> the declaration, then send copies with the shipment and to the broker or buyer, along with a <a href="/blog/packing-list-template">packing list</a>.</li>
</ol>

<h2>Who pays duty: why the Incoterm matters</h2>
<p>The terms of sale on the customs invoice decide who deals with import duty and tax. Under DAP, as in the example, the buyer pays import charges on arrival. Under DDP, the seller pays them, which means the seller needs an arrangement to pay duty in the destination country. Under EXW or FCA, the buyer handles almost everything after the goods leave the seller. State the Incoterm and the named place on every invoice so the carrier and customs broker know who to bill.</p>

<h2>Canada Customs Invoice (CI1)</h2>
<p>Canada's <a href="https://www.cbsa-asfc.gc.ca/publications/forms-formulaires/ci1-eng.html" target="_blank" rel="noopener noreferrer">Form CI1</a> is the best-known official customs invoice. According to CBSA, commercial shipments need either a commercial invoice with all required information, a commercial invoice plus a CI1 for the missing items, or a completed CI1. Exporters often use the CI1 when their own invoice lacks fields like currency of settlement or net and gross weight. Customs brokers can usually complete it from your commercial invoice and packing list.</p>

<h2>Writing descriptions customs can classify</h2>
<p>Customs officers classify goods from the description, so the most valuable minutes you spend on a customs invoice are on that column. A good description answers what the item is, what it is made of, what it is used for, and whether it is new or used. Compare:</p>
<table>
<thead><tr><th>Weak description</th><th>Better description</th></tr></thead>
<tbody>
<tr><td>Clothing</td><td>Women's knitted cardigans, 80% wool 20% nylon, new</td></tr>
<tr><td>Parts</td><td>Steel ball bearings, 22 mm, for industrial conveyor motors</td></tr>
<tr><td>Electronics</td><td>Bluetooth wireless headphones, rechargeable lithium battery included</td></tr>
<tr><td>Samples</td><td>Leather swatches, 10 x 10 cm, cowhide, no commercial value, for colour approval</td></tr>
<tr><td>Cosmetics</td><td>Hand cream, 75 ml tubes, shea butter base</td></tr>
</tbody>
</table>
<p>Specific descriptions speed up classification and reduce the chance of the shipment being held for inspection or queries.</p>

<h2>Values, currency and valuation</h2>
<p>Customs values goods from the price actually paid or payable, adjusted under each country's own rules. That is why the invoice should break the price down rather than give one lump sum:</p>
<ul>
<li><strong>Unit price and total</strong> for each line, in the currency of the sale.</li>
<li><strong>Discounts</strong> shown separately, with the reason (volume, early payment).</li>
<li><strong>Freight and insurance</strong> to the destination, shown even if included in the price.</li>
<li><strong>Packing costs</strong> where they are charged separately.</li>
<li><strong>Assists</strong>, such as moulds or tooling supplied free by the buyer, which some countries add to the value.</li>
</ul>
<p>Countries differ on whether freight and insurance to the border are part of the dutiable value. Showing each element separately lets customs apply its own method without coming back to you.</p>

<h2>Gifts, samples and returned goods</h2>
<p>Not every shipment is a sale. For goods with no payment, a proforma or <a href="/blog/no-commercial-value-invoice">no commercial value invoice</a> states a realistic value, marks the reason (gift, sample, repair, return), and confirms no payment is due. Goods returned for repair or replacement should reference the original export or invoice so customs can apply any relief for returned goods.</p>

<h2>Documents that travel with the customs invoice</h2>
<p>The customs invoice rarely travels alone. A typical commercial shipment also carries:</p>
<ul>
<li><strong>Packing list</strong>: package-by-package contents, dimensions and weights.</li>
<li><strong>Transport document</strong>: bill of lading for sea, airway bill for air, CMR for road.</li>
<li><strong>Certificate of origin</strong> where the buyer wants a preferential duty rate under a trade agreement.</li>
<li><strong>Licences or permits</strong> for controlled goods, such as some foods, chemicals or electronics.</li>
</ul>
<p>Quantities, weights, values and descriptions must match across all of them. When they do not, customs will usually stop the shipment until the differences are explained.</p>

<h2>Common customs invoice mistakes</h2>
<ul>
<li><strong>Vague descriptions</strong> such as "samples", "accessories" or "spare parts".</li>
<li><strong>Under-declared values</strong>, which risk penalties and seizure.</li>
<li><strong>Missing country of origin</strong>, which can affect duty rates and preferences.</li>
<li><strong>Inconsistent documents</strong>: weights, quantities or values that differ from the packing list or airway bill.</li>
<li><strong>No currency stated</strong>, especially when the price is in a different currency from the seller's country.</li>
<li><strong>Wrong Incoterm</strong>, which changes who pays duty on arrival.</li>
</ul>
<p>If you sell online and ship parcels, our <a href="/blog/shipping-invoice-template">shipping invoice template for online sellers</a> covers the domestic side of the same order.</p>

<p>You can prepare the commercial invoice behind your customs paperwork in our <a href="/invoice-generator">free invoice generator</a>: add HS codes and origin to the item descriptions, choose your currency and download a PDF, with no account required.</p>
`,
  },
  {
    slug: "shipping-invoice-template",
    title: "Shipping Invoice Template for Online Sellers",
    description:
      "A shipping invoice template for online sellers: billing vs shipping address, delivery charges, tracking, tax on shipping and a filled sample with the math.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["shipping-and-handling-charges-invoice", "packing-slip-vs-invoice", "customs-invoice"],
    faqs: [
      {
        q: "What is a shipping invoice?",
        a: "A shipping invoice is an invoice for goods that are delivered to the buyer rather than collected. Alongside the usual invoice details, it shows the shipping address, the delivery method, the shipping or handling charge and often a tracking number. Online sellers send it by email at the time of sale or dispatch, and a printed copy or a packing slip may also go in the parcel.",
      },
      {
        q: "Is a shipping invoice the same as a packing slip?",
        a: "No. A shipping invoice asks for payment or records a payment, so it shows prices, tax and totals. A packing slip lists what is in the box so the recipient can check it, and usually leaves prices out, which is useful for gifts. Many online sellers email the invoice and put only the packing slip in the parcel.",
      },
      {
        q: "Should shipping be taxed on an invoice?",
        a: "It depends on the jurisdiction. In the US, whether shipping is taxable varies by state and can depend on whether it is separately stated and whether the goods themselves are taxable. In the UK and EU, delivery charged with goods generally follows the VAT treatment of the goods. Check the rules where you have tax obligations and show shipping as its own line so it can be treated correctly.",
      },
      {
        q: "What is the difference between a billing address and a shipping address?",
        a: "The billing address is where the buyer's payment method is registered or where the invoice is addressed. The shipping address is where the goods are delivered. They are often the same but differ for gifts, business orders delivered to a site, or buyers using a parcel locker. A shipping invoice should show both clearly labeled, so there is no doubt about who is paying and where the goods went.",
      },
      {
        q: "Do I need a customs invoice for international orders?",
        a: "Usually yes. International parcels generally need a commercial or customs invoice, or the carrier's customs declaration, showing the item description, value, quantity, country of origin and often an HS code. Many shipping platforms create this from your order data, but you are responsible for its accuracy. Low-value parcels may follow simplified procedures, depending on the destination country.",
      },
    ],
    content: `
<p>When a customer orders from your online store, they expect a clear record of what they bought, what they paid for delivery, and where it is going. A <strong>shipping invoice template</strong> gives every order that record in the same format: billing and shipping addresses, the items, the delivery method and charge, any tax, the total and a tracking number. It also helps when a parcel goes missing or a customer disputes a charge.</p>

<p>This guide is written for small online sellers on marketplaces, social media or their own site. It covers the fields to include, a sample shipping invoice with the math, how to handle tax on delivery charges, and what changes for international orders.</p>

<h2>What a shipping invoice includes</h2>
<h3>Standard invoice fields</h3>
<ul>
<li>Your business name, address, email and website, and tax ID if registered</li>
<li>Invoice number and invoice date (and order number, if your platform uses one)</li>
<li>Item names, SKUs or variants, quantities, unit prices and line totals</li>
<li>Subtotal, discounts, tax and total</li>
<li>Payment status: paid, or due date and how to pay</li>
</ul>
<h3>Shipping-specific fields</h3>
<ul>
<li><strong>Billing address</strong> and <strong>shipping address</strong>, labelled separately. Our guide to <a href="/blog/billing-address-vs-shipping-address">billing address vs shipping address</a> explains why both matter.</li>
<li><strong>Shipping method</strong>: standard, express, next-day, collection point</li>
<li><strong>Shipping and handling charge</strong> as its own line</li>
<li><strong>Dispatch date</strong> and expected delivery window</li>
<li><strong>Carrier and tracking number</strong></li>
<li><strong>Number of parcels</strong> and, for heavier goods, weight</li>
<li><strong>Returns information</strong> or a link to your returns policy</li>
</ul>

<h2>Shipping invoice sample</h2>
<p>A small homeware shop in Texas sells to a customer in Ohio. The seller collects Ohio sales tax as a registered remote seller (illustrative rate 7.25 percent, applied to goods and delivery here for the example; check the actual rules for your locations).</p>
<table>
<thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Linen table runner, sage, 180 cm (SKU LR-180-SG)</td><td>2</td><td>$34.00</td><td>$68.00</td></tr>
<tr><td>Ceramic serving bowl, large (SKU CB-L-WH)</td><td>1</td><td>$52.00</td><td>$52.00</td></tr>
<tr><td colspan="3">Subtotal</td><td>$120.00</td></tr>
<tr><td colspan="3">Discount: WELCOME10 (10% of items)</td><td>-$12.00</td></tr>
<tr><td colspan="3">Shipping: Ground, 2 parcels, 4.6 lb total</td><td>$11.50</td></tr>
<tr><td colspan="3">Sales tax 7.25% on $119.50</td><td>$8.66</td></tr>
<tr><td colspan="3"><strong>Total paid</strong></td><td><strong>$128.16</strong></td></tr>
</tbody>
</table>
<p>The math: items total $68 + $52 = $120. The 10 percent discount is $12, leaving $108. Add $11.50 shipping for a taxable amount of $119.50. Tax: $119.50 x 0.0725 = $8.66 (rounded). Total: $119.50 + $8.66 = $128.16. Invoice ORD-10482, dispatched 12 Nov 2026, tracking number shown below the addresses.</p>
<p>Whether shipping is taxable really does vary. Many US states tax delivery charges in some situations and not others, so read our state guide on <a href="/blog/sales-tax-on-shipping">whether shipping is taxable</a> before you set up your template. For how to present postage, packaging and handling fees, see <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on an invoice</a>.</p>

<h2>How to create a shipping invoice, step by step</h2>
<ol>
<li><strong>Set up your header</strong> with business details, logo and tax ID.</li>
<li><strong>Use a numbering system</strong> that links to the order number, such as ORD-10482.</li>
<li><strong>Add both addresses</strong>, clearly labelled, and the customer's email.</li>
<li><strong>List items</strong> with variant details customers recognise (colour, size, SKU).</li>
<li><strong>Apply discounts</strong> before tax, and show them as a separate line.</li>
<li><strong>Add the shipping line</strong> with the method and number of parcels.</li>
<li><strong>Calculate tax</strong> on the right base for your jurisdiction.</li>
<li><strong>Add tracking and dispatch date</strong> once the parcel is labelled, and send the invoice.</li>
</ol>

<h2>Shipping invoice vs packing slip</h2>
<p>Most online sellers use both. The invoice (prices, tax, payment) goes by email; the packing slip (items and quantities, no prices) goes in the box. That matters for gift orders, where the recipient should not see what was paid. Our comparison of a <a href="/blog/packing-slip-vs-invoice">packing slip vs an invoice</a> includes examples of each. If you deliver locally with your own driver and want proof of handover, a <a href="/blog/delivery-receipt-format">delivery receipt</a> signed by the customer covers that.</p>

<h2>International orders</h2>
<p>When the parcel crosses a border, customs needs details beyond your normal invoice: a precise item description, the value and currency, country of origin, quantity and often an HS code. Many carriers create the declaration from your order data, but the information comes from you. For a deeper explanation, see our guide to the <a href="/blog/customs-invoice">customs invoice and how to fill it</a>. As an example of what customs authorities expect, Canada's <a href="https://www.cbsa-asfc.gc.ca/publications/dm-md/d1/d1-4-1-eng.html" target="_blank" rel="noopener noreferrer">CBSA invoice requirements</a> list fields such as country of origin, currency of settlement and net and gross weight.</p>
<p>Also state on the invoice who pays import duties and taxes. If the buyer pays on delivery, say so, since surprise charges are a common reason for refused parcels.</p>

<h2>Business buyers and tax IDs</h2>
<p>Online sellers increasingly get orders from other businesses, such as offices buying supplies or shops buying stock in small quantities. These buyers often need a proper invoice for their records rather than an order confirmation, and in VAT and GST countries they need your tax number and the tax amount shown separately to reclaim it. Add an optional field for the buyer's company name and tax ID at checkout, and print it on the invoice when it is filled in. Business buyers also tend to ask for a PO number on the invoice, so a free-text reference field is worth having.</p>

<h2>Shipping invoice layout tips</h2>
<p>A few layout choices make shipping invoices easier to read on a phone, where most customers open them:</p>
<ul>
<li>Put the order number, date and total at the top, before the item list.</li>
<li>Place the two addresses side by side on desktop, stacked on mobile, with clear "Bill to" and "Ship to" labels.</li>
<li>Use product names customers saw on your site, not internal codes alone.</li>
<li>Keep the tracking link prominent, near the shipping line.</li>
<li>Add a short contact line for order questions at the bottom.</li>
</ul>

<h2>Ways to charge for shipping</h2>
<p>How you price delivery changes what the shipping line looks like. Common models for small sellers:</p>
<table>
<thead><tr><th>Model</th><th>How it appears on the invoice</th><th>Best for</th></tr></thead>
<tbody>
<tr><td>Flat rate</td><td>"Standard shipping (flat rate) $6.95"</td><td>Similar-sized products</td></tr>
<tr><td>Weight or zone based</td><td>"Ground, 4.6 lb, Zone 5 $11.50"</td><td>Heavy or varied items</td></tr>
<tr><td>Free over a threshold</td><td>"Shipping: free (order over $75) $0.00"</td><td>Raising order value</td></tr>
<tr><td>Actual carrier cost</td><td>"Express courier, actual cost $23.40"</td><td>Bulky or international orders</td></tr>
<tr><td>Shipping plus handling</td><td>Two lines: postage and packing/handling</td><td>Fragile or custom-packed goods</td></tr>
</tbody>
</table>
<p>Showing "Shipping: $0.00" on free-shipping orders is worth doing. It reminds the customer of the value they received and keeps refunds simple if they return part of the order.</p>

<h2>Partial shipments, returns and refunds</h2>
<p>When part of an order is out of stock, you have two clean options: invoice the full order at checkout and note the backordered items with expected dates, or invoice only what ships and send a second invoice when the rest goes out. Either works, but say which you do in your shipping policy.</p>
<p>For returns, do not edit the original invoice. Issue a credit note or refund record that references the original invoice number, lists the returned items, and states whether shipping is refunded. Many sellers refund the item price and tax but not the original delivery charge unless the item was faulty; whatever your rule is, put it in your returns policy and apply it consistently.</p>

<h2>Sending the shipping invoice</h2>
<p>Timing matters. Send the invoice or order confirmation as soon as payment is taken, then a dispatch email with the tracking number when the parcel leaves. If you only send one message, send it at dispatch with the invoice attached and the tracking link in the body. Use a subject line the customer will recognise, such as "Your order ORD-10482 has shipped", and keep a copy of every invoice in case of chargebacks.</p>

<h2>Platform invoices vs your own template</h2>
<p>Marketplaces and store builders often create an invoice automatically. Check that it includes your tax ID, both addresses and the correct tax treatment of shipping. Our guide to <a href="/blog/ecommerce-invoice-shopify-woocommerce">ecommerce invoices on Shopify, WooCommerce and Amazon</a> covers what each platform produces. If you sell through social media or messaging apps, you will need your own template.</p>

<h2>Common mistakes</h2>
<ul>
<li>Only one address shown, so a gift buyer's invoice shows the recipient as the payer.</li>
<li>Shipping folded into item prices, which makes tax and refunds harder to calculate.</li>
<li>No tracking number, so the customer contacts you for every "where is my order" question.</li>
<li>Applying the discount after tax, which overstates the tax charged.</li>
<li>Prices on the packing slip in a gift parcel.</li>
</ul>

<p>For orders outside a platform, you can make a shipping invoice in our <a href="/invoice-generator">free invoice generator</a>: add both addresses, a shipping line and tracking notes, then download the PDF to email. No sign-up is needed.</p>
`,
  },
  {
    slug: "wholesale-invoice-template",
    title: "Wholesale Invoice Template: Bulk Pricing and Terms",
    description:
      "A wholesale invoice template for selling to retailers: tiered bulk pricing, case quantities, trade discounts, payment terms and a filled sample with the math.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["retail-invoice-format", "wholesale-pricing", "discount-on-invoice"],
    faqs: [
      {
        q: "What is a wholesale invoice?",
        a: "A wholesale invoice is a bill from a manufacturer, distributor or wholesaler to a business buyer, usually a retailer, for goods bought in bulk for resale. It typically shows case or pack quantities, wholesale unit prices, tier or volume discounts, the buyer's PO number and trade payment terms such as Net 30. It must also meet the tax invoice rules in the seller's country.",
      },
      {
        q: "How do you show bulk pricing on an invoice?",
        a: "Either price each line at the tier rate the quantity qualifies for, for example 50 units at $8.40 instead of $9.00, or show the list price with a separate volume discount line. The first is cleaner for the buyer; the second makes the saving visible. State the tier in the description, such as \"Tier 2 price, 48 to 95 units\", so the buyer can check it against your price list.",
      },
      {
        q: "What payment terms are normal for wholesale?",
        a: "Net 30 is very common for established trade accounts, with Net 60 or longer in some industries and for large retailers. New accounts are often asked to pay in advance or on delivery until they build a payment record. Some wholesalers offer an early payment discount such as 2/10 Net 30. Whatever you agree, put the terms and the actual due date on every invoice.",
      },
      {
        q: "Do wholesale buyers pay sales tax?",
        a: "In the US, retailers buying goods for resale can usually give the seller a valid resale or exemption certificate, and the sale is then not taxed. Keep the certificate on file and note the exemption on the invoice. In VAT countries, VAT is normally charged on wholesale sales, and the retailer reclaims it as input tax, so a full VAT invoice is needed.",
      },
      {
        q: "Should a wholesale invoice include a minimum order?",
        a: "The minimum order quantity belongs in your price list, terms of trade or order form rather than on each invoice. If an order falls below the minimum and you agree to fill it with a surcharge, show that surcharge as its own line on the invoice. That keeps the agreed tier prices intact and makes it clear why the total is higher than expected.",
      },
    ],
    content: `
<p>Wholesale invoices carry more numbers than most: case quantities, tier prices, trade discounts, freight terms and longer payment windows. A <strong>wholesale invoice template</strong> organises those so a retailer's buyer can match the invoice to their purchase order and delivery note in one pass. It is the document that gets you paid for bulk orders, and it is also the record that shows what pricing each account received.</p>

<p>This guide covers what to include, how to present bulk pricing and discounts, a filled sample with the math, the payment terms that suit trade accounts, and the mistakes that slow wholesale payments down.</p>

<h2>Wholesale invoice vs retail invoice</h2>
<table>
<thead><tr><th></th><th>Wholesale invoice</th><th>Retail invoice</th></tr></thead>
<tbody>
<tr><td>Buyer</td><td>Business buying for resale</td><td>End consumer</td></tr>
<tr><td>Quantities</td><td>Cases, packs, pallets</td><td>Single items</td></tr>
<tr><td>Pricing</td><td>Wholesale and tier prices</td><td>Retail price</td></tr>
<tr><td>Payment</td><td>Credit terms (Net 30 etc.)</td><td>Paid at the time of sale</td></tr>
<tr><td>References</td><td>PO number, account number</td><td>Usually none</td></tr>
</tbody>
</table>
<p>If you also sell direct to consumers, our <a href="/blog/retail-invoice-format">retail invoice format with sample</a> covers the other side.</p>

<h2>What to include on a wholesale invoice</h2>
<ul>
<li>Your business details and tax ID (VAT, GST, EIN or NTN as applicable)</li>
<li>The buyer's legal name, billing address, delivery address and account number</li>
<li>Invoice number, invoice date, delivery date and due date</li>
<li><strong>Buyer's PO number</strong> and your sales order or delivery note number</li>
<li>For each line: SKU, description, <strong>pack size</strong>, number of cases, total units, unit price and line total</li>
<li>Tier or volume discounts and any trade discount</li>
<li>Freight, pallet or handling charges, and the delivery terms</li>
<li>Tax, or the exemption reason and certificate reference</li>
<li>Payment terms, early payment discount if offered, and bank details</li>
</ul>
<p>In VAT countries, a trade buyer will need a full VAT invoice to reclaim input tax. In the UK, for instance, HMRC's <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT record keeping guidance (Notice 700/21)</a> explains what a full VAT invoice must show.</p>
<p>Units are where wholesale invoices most often go wrong. If you sell in cases of 12, say so on every line. Our article on <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a> shows how to label cases, packs and pallets clearly.</p>

<h2>Showing bulk and tier pricing</h2>
<p>Suppose your price list has three tiers for a product with a $9.00 list price: 1 to 47 units at $9.00, 48 to 95 at $8.40, 96 or more at $7.80. There are two clean ways to show this:</p>
<ol>
<li><strong>Price at the tier rate</strong>: "Tier 3 price (96+ units)", 120 units at $7.80. Simple and easy to check.</li>
<li><strong>List price plus a discount line</strong>: 120 units at $9.00 = $1,080, then "Volume discount, Tier 3" -$144. This makes the saving visible.</li>
</ol>
<p>Both give the same total of $936. Pick one method and use it consistently. For how to set the tiers in the first place, see our <a href="/blog/wholesale-pricing">wholesale pricing formula with examples</a>, and for presentation options, <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a>.</p>

<h2>Wholesale invoice sample</h2>
<p>A specialty food producer supplies a delicatessen chain. Invoice W-2026-0391, dated 12 Nov 2026, delivered 11 Nov 2026, PO DLC-8812, account DLC-004, terms 2/10 Net 30 (US example; the buyer provided a resale certificate on file, so no sales tax is charged).</p>
<table>
<thead><tr><th>SKU / description</th><th>Cases</th><th>Units</th><th>Unit price</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>OLV-500: Extra virgin olive oil 500 ml, case of 12 (Tier 3, 96+ units)</td><td>10</td><td>120</td><td>$7.80</td><td>$936.00</td></tr>
<tr><td>BAL-250: Balsamic glaze 250 ml, case of 6 (Tier 2, 48 to 95 units)</td><td>9</td><td>54</td><td>$5.10</td><td>$275.40</td></tr>
<tr><td>CRK-150: Sea salt crackers 150 g, case of 24 (Tier 1)</td><td>2</td><td>48</td><td>$2.35</td><td>$112.80</td></tr>
<tr><td colspan="4">Goods subtotal</td><td>$1,324.20</td></tr>
<tr><td colspan="4">Pallet delivery (1 pallet)</td><td>$65.00</td></tr>
<tr><td colspan="4">Sales tax: exempt, resale certificate on file</td><td>$0.00</td></tr>
<tr><td colspan="4"><strong>Total due by 12 Dec 2026</strong></td><td><strong>$1,389.20</strong></td></tr>
</tbody>
</table>
<p>The math: 120 x $7.80 = $936.00; 54 x $5.10 = $275.40; 48 x $2.35 = $112.80. Goods subtotal: $1,324.20. With $65 delivery, the total is $1,389.20. Under 2/10 Net 30, paying by 22 November earns 2 percent off: $1,389.20 x 0.02 = $27.78, so the buyer would pay $1,361.42. Whether the discount applies to freight is a policy choice; state it in your terms. Our guide to <a href="/blog/early-payment-discount">early payment discounts</a> explains the options.</p>

<h2>How to create a wholesale invoice, step by step</h2>
<ol>
<li><strong>Start from the PO or sales order.</strong> A <a href="/blog/sales-order-template">sales order</a> confirms quantities and prices before dispatch, so the invoice simply mirrors it.</li>
<li><strong>Adjust for what actually shipped.</strong> Invoice delivered quantities, not ordered ones, and note backorders.</li>
<li><strong>Apply tier prices</strong> based on the quantity per SKU, as your price list defines it.</li>
<li><strong>Add freight and handling</strong> as separate lines.</li>
<li><strong>Apply tax or the exemption</strong>, with the certificate reference where relevant.</li>
<li><strong>State terms and the due date</strong>, plus any early payment discount.</li>
<li><strong>Send with or after the delivery note</strong>, quoting the PO in the subject line.</li>
</ol>
<p>Many larger retailers run a three-way match between the <a href="/blog/purchase-order-template">purchase order</a>, the goods received note and your invoice. If quantities or prices differ, the invoice goes into a queue for manual checking, which can add weeks.</p>

<h2>Invoicing backorders and split deliveries</h2>
<p>Wholesale orders often ship in more than one delivery. The cleanest rule is to invoice what was delivered, when it was delivered. If the delicatessen ordered 12 cases of glaze and only 9 shipped, invoice 9 cases now and note "3 cases on backorder, expected 26 Nov 2026" below the line. When the remaining 3 cases ship, issue a second invoice that quotes the same PO number. The tier price should normally follow the quantity ordered on the PO, not the smaller quantity in each delivery. State this in your terms of trade, because some buyers will otherwise argue that a split delivery drops them into a lower tier.</p>

<h2>Wholesale invoice layout tips</h2>
<ul>
<li>Put the PO number, account number and delivery note number together near the top, where accounts payable staff look first.</li>
<li>Add a "Cases" and a "Units" column rather than combining them in one.</li>
<li>Group lines by product family or by delivery when the order is large.</li>
<li>Print the payment terms and due date next to the total, not only in the footer.</li>
</ul>

<h2>Payment terms for trade accounts</h2>
<p>Wholesale is usually sold on credit, which makes the payment terms block on the invoice especially important. A typical progression looks like this:</p>
<table>
<thead><tr><th>Account stage</th><th>Typical terms</th><th>Invoice wording</th></tr></thead>
<tbody>
<tr><td>New account, no history</td><td>Payment in advance or on delivery</td><td>"Payment due before dispatch"</td></tr>
<tr><td>After a few paid orders</td><td>Net 14 or Net 30</td><td>"Net 30: due 12 Dec 2026"</td></tr>
<tr><td>Established, larger buyer</td><td>Net 30 with early payment discount</td><td>"2/10 Net 30"</td></tr>
<tr><td>Large chain</td><td>Net 60 or longer, often their standard</td><td>"Net 60 per supplier agreement"</td></tr>
</tbody>
</table>
<p>Set a credit limit for each account and check it before shipping a new order. If a buyer has overdue invoices, hold new shipments or move them back to payment in advance. Put any late payment charges in your terms of trade and reference them on the invoice.</p>

<h2>Credit notes for shortages, damage and returns</h2>
<p>Wholesale deliveries often have small discrepancies: a damaged case, a short delivery, a wrong flavour. Do not reissue the invoice. Issue a credit note that references the original invoice number, the SKU, the quantity and the reason, for example "Credit: 1 case OLV-500 damaged in transit, 12 units at $7.80 = $93.60". The buyer then pays the invoice less the credit, and both sets of records stay clean.</p>

<h2>Keeping trade pricing consistent</h2>
<p>Wholesale buyers compare invoices. If one retailer is charged $7.80 and another $8.10 for the same tier, expect a phone call. Keep a single dated price list, apply it the same way to every account, and record any special account pricing in writing. When prices change, give trade customers notice, state the effective date, and invoice orders placed before that date at the old price. A short note on the invoice, such as "Prices per trade price list dated 1 September 2026", removes any doubt about which prices apply.</p>

<h2>Common wholesale invoicing mistakes</h2>
<ul>
<li><strong>Cases and units mixed up</strong>: "10" with no indication of whether it means cases or bottles.</li>
<li><strong>Invoicing ordered rather than shipped quantities</strong> when part of the order is backordered.</li>
<li><strong>Wrong tier</strong> because tiers were calculated across the whole order rather than per SKU, or the reverse.</li>
<li><strong>Missing PO number</strong>, which blocks payment at most chains.</li>
<li><strong>Charging sales tax</strong> to a buyer with a valid resale certificate, or failing to keep the certificate.</li>
</ul>

<p>To produce a wholesale invoice with case quantities, tier prices and freight lines, use our <a href="/invoice-generator">free online invoice generator</a>. There is no sign-up, and each invoice downloads as a PDF ready to send with the delivery.</p>
`,
  },
  {
    slug: "retail-invoice-format",
    title: "Retail Invoice Format With Sample",
    description:
      "A retail invoice format for shops: required fields, a filled sample bill with tax math, when a simplified invoice works and how it differs from a tax invoice.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["wholesale-invoice-template", "tax-invoice-vs-retail-invoice", "sales-receipt-template"],
    faqs: [
      {
        q: "What is a retail invoice?",
        a: "A retail invoice is a bill a shop or seller gives an end consumer for goods or services bought for personal use rather than resale. It shows the seller's details, a bill number and date, the items, prices, any tax and the total paid. In some countries it is also called a cash memo or retail bill, and it often doubles as the customer's receipt.",
      },
      {
        q: "What is the difference between a retail invoice and a tax invoice?",
        a: "A tax invoice contains all the details a business customer needs to claim back the tax charged, such as both parties' tax numbers and the tax amount shown separately. A retail invoice is issued to consumers who cannot reclaim tax, so it can be simpler. In many systems a business customer can ask the retailer for a full tax invoice instead of the simple retail bill.",
      },
      {
        q: "Does a retail invoice need the customer's name?",
        a: "Usually not for small consumer purchases. Most retail bills only show the shop's details, the items and the total. The customer's name and address become necessary when the goods are delivered, sold on credit, covered by a warranty registration, or when a business customer needs the invoice to reclaim tax. Add a customer field to your format and fill it when needed.",
      },
      {
        q: "Can a retailer issue a simplified VAT invoice in the UK?",
        a: "Yes. HMRC guidance says that when a retail charge is £250 or less including VAT, the retailer can issue a less detailed invoice showing their name, address and VAT number along with other specified details. For more than £250, the retailer must issue a full VAT invoice or a modified VAT invoice showing VAT-inclusive values. Retailers do not have to issue VAT invoices unless asked.",
      },
      {
        q: "Is a retail invoice the same as a receipt?",
        a: "Often the same piece of paper does both jobs. A retail invoice issued and paid at the counter shows what was sold and confirms payment, so it acts as a receipt. Strictly, an invoice is a request for payment and a receipt is proof of payment. If a retail sale is on credit or paid later, issue the invoice first and a receipt once the money arrives.",
      },
    ],
    content: `
<p>A <strong>retail invoice format</strong> is the layout a shop uses to bill an end consumer: the store's details, a bill number and date, the items with quantities and prices, any discount and tax, the total and how it was paid. Because the buyer cannot reclaim tax, it can be simpler than the tax invoice a business customer needs, but it still has to be accurate and consistent.</p>

<p>This guide explains the fields to include, gives a filled retail bill with the tax math worked out, shows when a simplified invoice is enough and when a full tax invoice is needed, and lists common mistakes.</p>

<h2>Who uses a retail invoice?</h2>
<ul>
<li>Shops and market stalls selling to the public</li>
<li>Online stores selling to consumers</li>
<li>Service counters such as repair shops, tailors and print shops</li>
<li>Restaurants and cafes, where the bill doubles as a receipt</li>
</ul>
<p>Sellers who supply other businesses for resale use a different layout; see our <a href="/blog/wholesale-invoice-template">wholesale invoice template with bulk pricing</a>. In South Asia, a simple handwritten retail bill is often called a cash memo; our guide to the <a href="/blog/cash-memo-format">cash memo format</a> covers that version.</p>

<h2>Retail invoice format: required fields</h2>
<ol>
<li><strong>Shop details</strong>: business name, address, phone, and tax registration number if registered</li>
<li><strong>Title</strong>: "Invoice", "Retail Invoice", "Bill" or "Cash Memo"</li>
<li><strong>Bill or invoice number</strong>: sequential and unique</li>
<li><strong>Date</strong> (and time, if useful for returns)</li>
<li><strong>Customer details</strong>: optional for counter sales; needed for delivery, credit or warranty</li>
<li><strong>Items</strong>: description, quantity, unit price and line amount</li>
<li><strong>Discounts</strong> applied</li>
<li><strong>Tax</strong>: rate and amount, or a note that prices include tax</li>
<li><strong>Total</strong> and <strong>payment method</strong> (cash, card, mobile wallet)</li>
<li><strong>Returns or exchange policy</strong>, briefly</li>
</ol>

<h2>Retail invoice sample</h2>
<p>A UK homeware shop, VAT registered, sells to a walk-in customer. Prices on the shelf include VAT at 20 percent, so the bill shows VAT-inclusive prices and the VAT content.</p>
<table>
<thead><tr><th>Item</th><th>Qty</th><th>Price (inc. VAT)</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Scented candle, cedar, large</td><td>2</td><td>£18.00</td><td>£36.00</td></tr>
<tr><td>Cotton tea towels, set of 3</td><td>1</td><td>£12.00</td><td>£12.00</td></tr>
<tr><td>Ceramic vase, 25 cm</td><td>1</td><td>£42.00</td><td>£42.00</td></tr>
<tr><td colspan="3">Subtotal</td><td>£90.00</td></tr>
<tr><td colspan="3">Discount: 10% loyalty card</td><td>-£9.00</td></tr>
<tr><td colspan="3"><strong>Total paid (card)</strong></td><td><strong>£81.00</strong></td></tr>
<tr><td colspan="3">Includes VAT at 20%</td><td>£13.50</td></tr>
</tbody>
</table>
<p>The math: items total £36 + £12 + £42 = £90. The 10 percent discount is £9, leaving £81. To find the VAT inside a VAT-inclusive price, divide by 6 at a 20 percent rate (the VAT fraction is 20/120 = 1/6): £81 / 6 = £13.50. The net amount is £81 - £13.50 = £67.50. Bill number R-25871, dated 12 Nov 2026, with the shop's name, address and VAT number at the top.</p>
<p>In a sales tax system such as the US, the format usually works the other way round: shelf prices exclude tax, and tax is added at the end. Either way, show the tax clearly. Our <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps check the figures.</p>

<h2>Retail invoice vs tax invoice</h2>
<p>The main difference is who receives it and whether they can reclaim tax. Our full comparison of <a href="/blog/tax-invoice-vs-retail-invoice">tax invoice vs retail invoice</a> explains this country by country. The UK is a useful example of how the rules work. HMRC's <a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT record keeping guidance</a> says retailers do not have to issue VAT invoices for retail sales unless asked. When asked, for a charge of £250 or less including VAT, a retailer can issue a less detailed invoice showing their name, address and VAT registration number and other specified details. Above £250, a full or modified VAT invoice is required.</p>
<p>This is general information, not tax advice. Rules differ by country, so check what your tax authority requires for retail bills, especially if you use a till system linked to the tax authority.</p>

<h2>How to make a retail invoice, step by step</h2>
<ol>
<li><strong>Set up the header once</strong> with shop name, address, phone and tax number.</li>
<li><strong>Use a numbering sequence</strong> that never repeats, even across tills or bill books.</li>
<li><strong>Enter each item</strong> with a recognisable description and the quantity sold.</li>
<li><strong>Apply discounts</strong> before calculating tax.</li>
<li><strong>Calculate or extract tax</strong> depending on whether prices include it.</li>
<li><strong>Record the payment method</strong> and mark the bill as paid.</li>
<li><strong>Give the customer a copy</strong> (printed or emailed) and keep yours.</li>
</ol>

<h2>Credit sales and receipts</h2>
<p>Most retail sales are paid on the spot, so the invoice also serves as the receipt. When a regular customer buys on account, the bill is an invoice with a due date, and you issue a receipt once they pay. Our guide to <a href="/blog/cash-sale-vs-credit-sale-invoice">cash sale vs credit sale invoices</a> explains how to label each, and the <a href="/blog/sales-receipt-template">sales receipt template</a> covers proof-of-payment documents.</p>

<h2>Prices including tax vs tax added at the end</h2>
<p>Retail invoices in different countries look different mainly because of how prices are displayed. Pick the method that matches your shelf prices and stick to it.</p>
<table>
<thead><tr><th></th><th>Tax-inclusive (UK, EU, many VAT/GST countries)</th><th>Tax-exclusive (US sales tax)</th></tr></thead>
<tbody>
<tr><td>Shelf price</td><td>Includes tax</td><td>Excludes tax</td></tr>
<tr><td>Line prices on bill</td><td>Gross</td><td>Net</td></tr>
<tr><td>Tax line</td><td>"Includes VAT at 20%: £13.50"</td><td>"Sales tax 8.25%: $7.43"</td></tr>
<tr><td>Formula</td><td>Tax = gross x rate / (100 + rate)</td><td>Tax = net x rate / 100</td></tr>
</tbody>
</table>
<p>Example for a tax-exclusive bill: a $90.00 basket with 8.25 percent sales tax gives $90 x 0.0825 = $7.425, which rounds to $7.43, for a total of $97.43. Example for a tax-inclusive bill at 18 percent: a gross total of 1,180 includes 1,180 x 18 / 118 = 180 of tax, with a net amount of 1,000.</p>

<h2>Retail invoice for a business customer</h2>
<p>Sometimes a business owner buys at your counter and asks for "a proper invoice". In that case, add their business name and address, and, in VAT or GST systems, show your tax number, the net amount, the tax rate and the tax amount separately so they can reclaim the tax. Use the same bill number sequence so your records stay complete. For the sample above, that means showing net £67.50, VAT at 20 percent £13.50 and total £81.00, with the customer's business details added at the top. Many till systems can reprint a sale in this fuller format from the original bill number.</p>

<h2>Retail invoice layout tips</h2>
<ul>
<li>Keep the shop name and contact details at the top, in a larger font than the rest.</li>
<li>Use short item names that customers recognise, not internal stock codes alone.</li>
<li>Right-align prices and amounts so columns are easy to scan.</li>
<li>Print the total in bold and the payment method directly under it.</li>
<li>Keep the returns policy to one or two lines at the bottom.</li>
</ul>

<h2>Numbering, copies and record keeping</h2>
<p>Retail volumes are high, so a reliable numbering system matters. If you use more than one till or bill book, give each its own prefix (T1-0001, T2-0001) so numbers never collide. Keep a copy of every bill, including cancelled ones marked "VOID", so the sequence has no unexplained gaps. At the end of each day, total the bills by payment method and check them against the cash drawer and card terminal report. That daily check catches missing bills and errors while the details are still fresh.</p>

<h2>Returns and exchanges on retail bills</h2>
<p>Customers bring the retail bill back when they return something, so it should carry what you need to process the return: the bill number, date, item description and price paid after discount. For a refund, issue a refund note or credit that references the original bill number rather than altering the original copy. If a discount applied to the whole basket, refund the item at its discounted price. For example, a £42 vase bought with a 10 percent discount is refunded at £37.80.</p>

<h2>Variations by type of shop</h2>
<ul>
<li><strong>Electronics and appliances:</strong> add serial numbers and warranty period on each line.</li>
<li><strong>Clothing:</strong> include size and colour, and print the exchange window.</li>
<li><strong>Pharmacies and groceries:</strong> batch or weight details, and per-kg pricing where applicable.</li>
<li><strong>Repair counters:</strong> separate parts and labour.</li>
</ul>

<h2>Common mistakes on retail invoices</h2>
<ul>
<li>Duplicate bill numbers from parallel bill books or tills.</li>
<li>Tax added on top of shelf prices that already include it.</li>
<li>Applying the discount after tax, which overcharges tax.</li>
<li>Missing tax registration number on bills where it is required.</li>
<li>No returns policy, leading to disputes at the counter.</li>
</ul>
<p>For a broader look at what a sales invoice contains in any context, see <a href="/blog/what-is-a-sales-invoice">what is a sales invoice</a>.</p>

<p>If you do not use a till system, our <a href="/invoice-generator">invoice generator</a> lets you produce a clean retail bill for free, without signing up, and download it as a PDF to print or send to the customer.</p>
`,
  },
];
