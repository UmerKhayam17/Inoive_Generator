import type { PostDraft } from "../blog";

export const TAX_COMPLIANCE_2026_POSTS: PostDraft[] = [
  {
    slug: "withholding-tax-on-invoices",
    title: "Withholding Tax on Invoices: How to Show WHT Correctly",
    description:
      "Withholding tax on invoices explained: how WHT works in Pakistan, India, Saudi Arabia and the US, how to show it, and a worked example of gross, WHT and net.",
    category: "tax-compliance",
    jurisdiction: "General",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["sales-tax-invoice-pakistan", "invoice-international-clients"],
    faqs: [
      {
        q: "Should I deduct withholding tax on my own invoice?",
        a: 'Usually not. The invoice normally shows the full gross amount, plus any VAT, GST or sales tax, because that is the value of your supply. Withholding is the payer\'s obligation, applied when they pay you. Some sellers add a note such as "Subject to withholding tax as applicable" or show the expected net payment as information, but the invoice total should not be reduced unless your contract and local rules say otherwise.',
      },
      {
        q: "Is withholding tax the same as VAT or sales tax?",
        a: "No. VAT, GST and sales tax are consumption taxes added to the price and paid by the buyer. Withholding tax is usually an advance payment of the seller's own income tax, deducted by the payer from the amount due. They can appear in the same transaction: a client may pay your invoice including GST but minus income tax withheld. Some countries also have VAT or sales tax withholding schemes.",
      },
      {
        q: "How do I get credit for tax that a client withheld?",
        a: "Ask the payer for the withholding certificate or statement they are required to issue, and check that the deduction appears against your tax number in the tax authority's records, where such a system exists. You then claim the amount as a credit, or treat it as final tax, on your tax return. Without the certificate and a matching record, you may struggle to claim the credit.",
      },
      {
        q: "Is withholding tax calculated on the amount before or after GST or VAT?",
        a: "It depends on the country and the type of tax. In India, CBDT guidance says TDS on professional fees is generally calculated on the amount excluding GST when GST is shown separately on the invoice. Other countries may calculate withholding on the gross amount including tax. Check the local rule, because applying the rate to the wrong base produces an under- or over-deduction.",
      },
      {
        q: "What is backup withholding in the US?",
        a: "Backup withholding requires a US payer to withhold 24% from certain reportable payments, such as contractor fees, when the payee has not provided a correct taxpayer identification number on Form W-9 or the IRS has notified the payer that backup withholding applies. US contractors avoid it by giving clients an accurate W-9 before the first payment.",
      },
      {
        q: "What does a foreign client need from me to avoid or reduce withholding?",
        a: "Usually proof of your tax residence and eligibility for treaty benefits. US clients typically ask non-US individuals for Form W-8BEN and entities for W-8BEN-E. Other countries ask for a tax residency certificate from your home tax authority, sometimes with a local treaty form. Supply the documents before invoicing, because many payers apply the full domestic rate if paperwork is missing.",
      },
      {
        q: "What is grossing up, and when should I use it?",
        a: "Grossing up means increasing the invoice so that, after withholding, you receive the net amount you agreed. You divide the desired net amount by one minus the withholding rate. It is only appropriate where the contract says fees are payable net of taxes, and some countries restrict it or have special rules. Agree the approach in writing before work starts.",
      },
      {
        q: "Does the UAE have withholding tax?",
        a: "The UAE corporate tax law includes withholding tax, but the rate on payments to non-residents is currently 0%, so in practice UAE clients do not withhold income tax from your invoices. UAE invoices still need correct VAT treatment. Rules can change, so confirm the current position with the Federal Tax Authority if you invoice UAE businesses regularly.",
      },
      {
        q: "Can I show withholding tax on an invoice made with a free invoice generator?",
        a: "Yes, as information. Create the invoice with the full gross amount and any sales tax, then add a note showing the withholding rate, the expected deduction and the net amount payable if your client asks for it. Our generator builds the PDF in your browser. It does not file withholding returns or issue certificates, which remain the payer's responsibility.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Withholding tax on an invoice is income tax that your client deducts from the payment and sends to the tax authority on your behalf. Your invoice normally still shows the full gross amount plus any VAT or GST; the client pays the total minus the withholding tax and gives you a certificate so you can claim it as a credit.</p>

<p>Withholding tax (WHT) confuses many freelancers and small businesses because the money that reaches the bank does not match the invoice. A Pakistani supplier sees income tax deducted by a corporate buyer, an Indian consultant sees TDS taken from professional fees, and a foreign contractor billing a Saudi company finds 5% missing. None of that is a payment error: it is withholding tax on the invoice, applied by the payer. This guide explains how WHT works, how to show it, how to reconcile the shortfall, and how to use tax treaties to reduce it. If you need the invoice itself, the <a href="/invoice-generator">free invoice generator</a> builds one in your browser with notes for withholding wording.</p>

<p><strong>Important:</strong> This article is general information, not tax advice. Withholding rates, thresholds and certificate rules vary by country, payment type and the payee's status, and they change in annual budgets. Confirm the current rate with the tax authority or an adviser before relying on any figure here.</p>

<h2>What is withholding tax on an invoice?</h2>
<p>Withholding tax is a collection method. Instead of waiting for you to file a return and pay income tax on your earnings, the government requires the payer to deduct a percentage at source and remit it. You then claim credit for that deduction against your final tax bill, or in some regimes the deduction is your final tax.</p>
<p>Three features make it different from VAT, GST or sales tax:</p>
<ul>
<li><strong>It is your tax, not the buyer's.</strong> It is usually an advance on the seller's income tax.</li>
<li><strong>It is subtracted, not added.</strong> VAT increases the total; withholding reduces the cash you receive.</li>
<li><strong>The payer is responsible for deducting it.</strong> A payer who fails to withhold can face the tax plus penalties.</li>
</ul>
<p>Some countries also operate withholding on indirect taxes, such as sales tax withholding in Pakistan, where a registered buyer pays part of the sales tax directly to the government instead of to the supplier. Keep the two kinds separate in your records. For the differences between the consumption taxes themselves, see sales tax vs VAT vs GST.</p>

<h2>How to show withholding tax on an invoice</h2>
<p>The safest default is simple: invoice the full amount, and let the payer apply the withholding. The invoice records the value of your supply, which is what VAT, GST and sales tax rules care about. If you reduced the invoice total for WHT, your sales tax figures and revenue would be understated.</p>
<p>What you can add is information. Many sellers use the notes field for one of these:</p>
<ul>
<li>"Payment subject to withholding tax as applicable. Please provide the withholding certificate."</li>
<li>"Income tax to be withheld at [rate]% on fees of [amount]. Net payable: [amount]."</li>
<li>"Supplier is exempt from withholding under [certificate reference]; copy attached."</li>
</ul>
<p>Show the expected net payable only when the client asks for it, and label it clearly as information so their accounts payable team does not mistake it for the invoice total. The <a href="/blog/invoice-notes-examples">invoice notes examples</a> guide has more wording you can adapt.</p>

<h2>Worked example: gross, WHT deducted, net received</h2>
<p>An Indian consultant, registered for GST, invoices a company in the same state for professional fees of Rs 1,00,000. GST is 18% (9% CGST plus 9% SGST). The client must deduct TDS on professional fees at 10% (check the current rate and threshold, as explained below).</p>
<table><thead><tr><th>Line</th><th>Calculation</th><th>Amount (Rs)</th></tr></thead><tbody>
<tr><td>Professional fees (taxable value)</td><td></td><td>1,00,000</td></tr>
<tr><td>CGST 9%</td><td>1,00,000 × 9%</td><td>9,000</td></tr>
<tr><td>SGST 9%</td><td>1,00,000 × 9%</td><td>9,000</td></tr>
<tr><td><strong>Invoice total</strong></td><td>1,00,000 + 9,000 + 9,000</td><td><strong>1,18,000</strong></td></tr>
<tr><td>TDS 10% on fees (excluding GST)</td><td>1,00,000 × 10%</td><td>(10,000)</td></tr>
<tr><td><strong>Net received in bank</strong></td><td>1,18,000 − 10,000</td><td><strong>1,08,000</strong></td></tr>
</tbody></table>
<p>The consultant's invoice shows Rs 1,18,000. The bank shows Rs 1,08,000. The Rs 10,000 gap is a tax credit, not a bad debt. In the books, the receivable is cleared with two entries: Rs 1,08,000 to the bank and Rs 10,000 to "TDS receivable", which is set against the consultant's income tax liability. If TDS had wrongly been applied to the GST-inclusive total, it would have been 1,18,000 × 10% = Rs 11,800, an over-deduction of Rs 1,800.</p>

<h3>Grossing up for a net-of-tax contract</h3>
<p>Suppose a contract says a foreign consultant must receive SAR 50,000 after any Saudi withholding at 5%. The invoice amount is 50,000 ÷ (1 − 0.05) = 50,000 ÷ 0.95 = SAR 52,631.58. Check: 52,631.58 × 5% = 2,631.58 withheld, and 52,631.58 − 2,631.58 = 50,000.00 received. Without the gross-up, invoicing SAR 50,000 would leave only 50,000 − 2,500 = SAR 47,500.</p>

<h2>Withholding tax by country</h2>
<table><thead><tr><th>Country</th><th>Common WHT on service fees</th><th>Who deducts</th><th>Evidence for the seller</th></tr></thead><tbody>
<tr><td>Pakistan</td><td>Income tax on services and supplies under the Income Tax Ordinance; rates depend on payment type and Active Taxpayer List status, and change in budgets</td><td>Companies, government bodies and other prescribed persons</td><td>Withholding certificate; deduction visible in FBR records</td></tr>
<tr><td>India</td><td>TDS, for example 10% on professional fees and 2% on technical services (check current thresholds)</td><td>Payers required to deduct TDS</td><td>TDS certificate and the deduction in your annual tax statement</td></tr>
<tr><td>Saudi Arabia</td><td>On payments to non-residents: 5% for technical and consulting services, 15% for royalties, 20% for management fees</td><td>Saudi resident payers</td><td>Payment records; treaty relief where documented</td></tr>
<tr><td>UAE</td><td>Corporate tax WHT exists but the rate is currently 0%</td><td>Not applicable in practice</td><td>None needed at 0%</td></tr>
<tr><td>United States</td><td>Backup withholding 24% if no valid TIN; generally 30% on certain US-source payments to foreign persons, reducible by treaty</td><td>US payers</td><td>Form 1099 or 1042-S</td></tr>
</tbody></table>
<p>Rates in this table are summaries for orientation. Check the current rate for your payment type with the official source.</p>

<h3>Pakistan</h3>
<p>Pakistani companies and government bodies that pay for goods, services or contracts generally must deduct income tax at source, and the rate depends on the type of payment and whether the recipient appears on FBR's Active Taxpayer List. Non-filers face much higher rates. Rates for services in particular have changed in recent budgets, so confirm the current figure on the <a href="https://www.fbr.gov.pk/" target="_blank" rel="noopener noreferrer">FBR website</a>. Separately, some registered buyers must withhold part of the sales tax shown on a supplier's invoice. Our guide to <a href="/blog/sales-tax-invoice-pakistan">sales tax invoices in Pakistan</a> covers the invoice fields, and the <a href="/invoice-generator/pakistan">Pakistan invoice generator</a> creates PKR invoices. Freelancers exporting IT services are taxed differently, through bank deduction on foreign remittances; see freelancer tax in Pakistan 2026.</p>

<h3>India (TDS)</h3>
<p>India calls withholding tax "tax deducted at source" (TDS). From 1 April 2026, TDS provisions moved into the new Income-tax Act, 2025, which consolidates the old sections (such as 194J for professional and technical fees) into a single TDS framework. The headline rates for professional fees (10%) and technical services (2%) carried over, but section numbers, form names and some thresholds changed, so check the current rate chart on the <a href="https://www.incometaxindia.gov.in/" target="_blank" rel="noopener noreferrer">Income Tax Department website</a>. TDS is generally calculated on the value excluding GST when GST is shown separately. Our <a href="/blog/gst-invoice-guide">GST invoice guide</a> covers the GST side of the same invoice.</p>

<h3>Saudi Arabia and the UAE</h3>
<p>Saudi Arabia applies withholding tax to payments made by Saudi residents to non-residents for services and income from Saudi sources. ZATCA guidance sets 5% for technical and consulting services, 15% for royalties and 20% for management fees, and a tax treaty may reduce the rate where the conditions are met and documented. Saudi VAT on imported services is usually handled by the Saudi customer under the reverse charge, so a foreign consultant's invoice normally shows no Saudi VAT; see <a href="/blog/reverse-charge-invoice">reverse charge invoicing</a>. The UAE's corporate tax law provides for withholding tax but at a 0% rate, so UAE clients do not deduct income tax from your invoices.</p>

<h3>United States</h3>
<p>For US contractors, the main risk is backup withholding: if you do not give a client a correct taxpayer identification number on Form W-9, they may have to withhold 24% of reportable payments. See the IRS <a href="https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding" target="_blank" rel="noopener noreferrer">backup withholding page</a> and our guide to W-9 and 1099 for contractors. For foreign contractors, services performed entirely outside the US are generally not US-source income, but US clients still usually ask for Form W-8BEN or W-8BEN-E to document your status and any treaty claim.</p>

<h2>Cross-border services and tax treaties</h2>
<p>When a client in one country pays a supplier in another, both countries may want to tax the same income. Double taxation agreements (tax treaties) reduce that risk by capping or removing withholding on certain payments, and your home country usually gives credit for foreign tax withheld. To benefit you typically need:</p>
<ol>
<li><strong>A tax residency certificate</strong> from your home tax authority.</li>
<li><strong>The payer's treaty form</strong>, such as W-8BEN for the US, or a local declaration.</li>
<li><strong>Evidence of the nature of the service</strong>, because rates differ for consulting, royalties and management fees.</li>
<li><strong>Timing:</strong> send the documents before the first payment, because many payers apply the full domestic rate otherwise.</li>
</ol>
<p>Then keep the withholding statement the payer gives you, so you can claim a foreign tax credit at home. Our guide to <a href="/blog/invoice-international-clients">invoicing international clients</a> covers currency and payment details.</p>

<h2>Withholding tax checklist</h2>
<ul>
<li>Ask each new client whether they will withhold tax, at what rate, and on what base.</li>
<li>Provide your tax ID, filer status, W-9, W-8BEN or residency certificate before the first invoice.</li>
<li>Invoice the full gross amount, plus any VAT, GST or sales tax.</li>
<li>Add a withholding note if the client wants it, labeled as information.</li>
<li>Agree in writing whether fees are gross or net of withholding.</li>
<li>When paid, record cash received and WHT receivable separately.</li>
<li>Collect the certificate and match it to the tax authority's records.</li>
<li>Claim the credit on your return and keep the certificates with your invoices; see <a href="/blog/how-long-to-keep-invoices">how long to keep invoices</a>.</li>
</ul>

<h2>Common mistakes with withholding tax</h2>
<ul>
<li><strong>Reducing the invoice total</strong> by the withholding amount, which understates revenue and any sales tax.</li>
<li><strong>Treating the shortfall as an unpaid balance</strong> and chasing the client for money already paid to the government.</li>
<li><strong>Writing it off as a bad debt</strong> instead of recording a tax credit.</li>
<li><strong>Not collecting certificates</strong>, which can cost you the credit.</li>
<li><strong>Applying WHT to the tax-inclusive amount</strong> when local rules say to use the value excluding GST.</li>
<li><strong>Sending treaty forms too late</strong>, after the full rate has already been withheld.</li>
<li><strong>Confusing income tax withholding with VAT or sales tax withholding.</strong></li>
</ul>

<h2>Create an invoice ready for withholding</h2>
<p>Build the invoice with the full fees and any sales tax, then use the notes to state the withholding position your client expects. A clear layout such as the <a href="/invoice-templates/classic">Classic invoice template</a> keeps the gross total and notes easy to find. When payment arrives short, reconcile it against the certificate rather than chasing the client.</p>
`,
  },
];
