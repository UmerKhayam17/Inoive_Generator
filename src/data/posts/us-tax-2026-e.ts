import type { PostDraft } from "../blog";

export const US_TAX_2026_E_POSTS: PostDraft[] = [
  {
    slug: "prompt-payment-act",
    title: "Prompt Payment Act: Interest on Late Government Invoices",
    description:
      "How the Prompt Payment Act works in 2026: the 30-day rule, the 4.75% interest rate, proper invoice rules, a worked interest example and state prompt pay laws.",
    category: "payments",
    date: "2026-10-29",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "United States",
    related: ["late-payment-fees", "invoice-payment-terms", "overdue-invoice"],
    faqs: [
      {
        q: "What is the Prompt Payment Act?",
        a: "The Prompt Payment Act is a federal law that requires US government agencies to pay contractors on time and to pay interest automatically when they pay late. Treasury's rules are in 5 CFR Part 1315. In most cases payment is due 30 days after the agency receives a proper invoice, and interest runs from the day after the due date until the payment date.",
      },
      {
        q: "What is the Prompt Payment Act interest rate for 2026?",
        a: "The Bureau of the Fiscal Service sets the rate every six months. The Prompt Payment interest rate for July 1 to December 31, 2026 is 4.75%. Interest uses the rate in effect on the day after the payment due date, and that rate stays fixed for the life of the late payment. Check the Fiscal Service rates page for the January to June 2027 rate.",
      },
      {
        q: "Do I have to ask for Prompt Payment interest?",
        a: "No. Under 5 CFR 1315.10, agencies must pay late payment interest even if the vendor does not request it, and each payment should come with a notice showing the interest amount, days late and the rate used. If interest is owed but not paid within 10 days of the late payment, you can request an additional penalty in writing within 40 days of payment.",
      },
      {
        q: "What makes a proper invoice under the Prompt Payment Act?",
        a: "Under 5 CFR 1315.9(b), a proper invoice includes your name, invoice date, contract number or delivery authorization, invoice number, description, price and quantity of goods or services, shipping and payment terms, taxpayer identification number, banking details, a contact name, title and phone number, and any other documents the contract requires. Missing items let the agency return it.",
      },
      {
        q: "How long does an agency have to reject an invoice?",
        a: "An agency must return an improper invoice no later than 7 days after receipt, identifying all defects and asking for a corrected invoice. Shorter windows apply to some perishable goods. If the agency takes longer than 7 days to tell you, the payment clock is adjusted in your favor. That is why sending a complete invoice the first time matters so much.",
      },
      {
        q: "What is the additional penalty under the Prompt Payment Act?",
        a: "If an agency pays late without the interest owed and does not pay that interest within 10 days, you can claim an additional penalty. The written request must be sent by the 40th day after payment. The additional penalty equals 100% of the original interest, with a minimum of $25 and a maximum of $5,000, and only applies when the interest owed is at least $1.",
      },
      {
        q: "Does the Prompt Payment Act apply to subcontractors?",
        a: "The federal act mainly governs agencies paying prime contractors, but federal construction contracts also include clauses requiring prime contractors to pay subcontractors promptly and pass interest down when they pay late. Many states have separate prompt pay laws for public projects and private construction. Check your subcontract and your state law for specific deadlines and interest rates.",
      },
      {
        q: "Do states have their own prompt payment laws?",
        a: "Yes. Most states have prompt pay statutes that set payment deadlines and interest for state agencies, and many also cover public and private construction contracts. Deadlines, interest rates and what counts as a proper invoice differ widely by state. Look up your state's statute or comptroller guidance, and reference it in your contract and invoice terms where it applies.",
      },
      {
        q: "How long can Prompt Payment interest accrue?",
        a: "Interest compounds in 30-day periods and can accrue for up to one year. Under 5 CFR 1315.10, penalties stop accruing after one year or once you file a claim for them under the Contract Disputes Act of 1978. Interest of less than $1 does not have to be paid. For longer disputes, talk to your contracting officer or a government contracts attorney.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> The Prompt Payment Act requires federal agencies to pay contractors within the contract terms, usually 30 days after receiving a proper invoice, and to pay interest automatically if they are late. For July to December 2026 the rate is 4.75% a year, compounded every 30 days for up to one year.</p>

<p>Selling to the government can be steady, well-paid work, but cash flow suffers if invoices sit in an agency's queue. The Prompt Payment Act is your protection. It sets due dates, defines a proper invoice and makes agencies pay government invoice interest without being asked. This guide explains how the Prompt Payment Act works, the current rate, what your invoice must include, how interest is calculated, and how state prompt pay laws compare. If you need a clean, complete invoice format, start with our <a href="/invoice-generator">free invoice generator</a>.</p>

<p><strong>Note:</strong> This is general information, not legal advice. Your contract terms and agency procedures control the details, so check them and speak to a government contracts adviser for disputes.</p>

<h2>What the Prompt Payment Act covers</h2>
<p>The Prompt Payment Act applies to federal executive agencies paying for property and services under contracts. The Bureau of the Fiscal Service administers it, and the detailed rules are in 5 CFR Part 1315. According to Treasury's <a href="https://fiscal.treasury.gov/prompt-payment/" target="_blank" rel="noopener noreferrer">Prompt Payment overview</a>, once a vendor submits a proper invoice to the right office, the agency must pay on time, and in most cases must pay interest if it pays late.</p>
<p>The act does not force agencies to pay before the contract says so. It sets the default when the contract is silent and attaches a cost to missing the deadline.</p>

<h2>When payment is due</h2>
<p>Under 5 CFR 1315.4, if the contract does not set a date, payment is due 30 days after the payment period starts, which is when the agency receives a proper invoice (or accepts the goods or services, if later). Key timing rules:</p>
<table>
<thead><tr><th>Situation</th><th>Payment due</th></tr></thead>
<tbody>
<tr><td>Standard goods or services, no contract date</td><td>30 days after receipt of a proper invoice</td></tr>
<tr><td>Meat, fish, fresh eggs and similar items</td><td>No later than 7 days after delivery</td></tr>
<tr><td>Perishable agricultural commodities</td><td>No later than 10 days after delivery, unless the contract says otherwise</td></tr>
<tr><td>Dairy products, edible fats or oils</td><td>10 days after receipt of a proper invoice</td></tr>
<tr><td>Improper invoice</td><td>Agency must return it within 7 days with all defects listed</td></tr>
</tbody>
</table>
<p>Receipt dates matter. A mailed invoice counts from the date the agency stamps it received, or your invoice date if they do not stamp it. An electronic invoice counts from the date it arrives, or the next business day if it arrives after hours. If the agency has not formally accepted, acceptance is generally deemed to occur on the seventh day after delivery or completion, unless the contract sets a longer period.</p>
<h3>Accelerated payment for small businesses</h3>
<p>Treasury says agencies should pay early when an invoice is proper, early payment is in the government's interest and one of these applies: the invoice is under $2,500, the vendor is a small business, or the payment relates to an emergency, disaster or military deployment.</p>

<h2>The Prompt Payment interest rate for 2026</h2>
<p>The Fiscal Service sets the rate twice a year. Its <a href="https://fiscal.treasury.gov/prompt-payment/rates.html" target="_blank" rel="noopener noreferrer">Prompt Payment interest rate page</a> lists 4.75% for July 1 to December 31, 2026. The rate that applies is the one in effect on the day after the payment due date, and it stays fixed for that late payment even if the published rate changes later.</p>
<p>How interest works under 5 CFR 1315.10:</p>
<ul>
<li>It runs from the day after the due date through the payment date.</li>
<li>Calculations use a 360-day year.</li>
<li>Unpaid interest is added to principal at the end of each 30-day period, so it compounds.</li>
<li>It accrues for up to one year, or until you file a Contract Disputes Act claim.</li>
<li>Amounts under $1 do not have to be paid.</li>
<li>The agency must pay it automatically, with a notice showing the amount, days late and rate.</li>
</ul>

<h2>What a proper invoice must include</h2>
<p>Most late payment disputes start with an invoice the agency says was not proper. Under 5 CFR 1315.9(b), include:</p>
<ol>
<li>Your business name (as registered on the contract).</li>
<li>Invoice date.</li>
<li>Contract number or other delivery authorization, plus any line item numbers. See our guide to PO numbers on invoices.</li>
<li>Your invoice number or other agreed identifier. A consistent <a href="/blog/invoice-numbering-system">invoice numbering system</a> helps.</li>
<li>Description, price and quantity of goods or services actually delivered.</li>
<li>Shipping and payment terms, unless the contract says these appear only there.</li>
<li>Your taxpayer identification number, unless agency procedures say otherwise. See <a href="/blog/tax-id-on-invoice">tax ID on invoices</a>.</li>
<li>Banking details for electronic funds transfer, unless waived. Our guide to bank details on an invoice covers the layout.</li>
<li>A contact name, title and phone number.</li>
<li>Any other documents the contract requires, such as receiving reports or timesheets.</li>
</ol>
<p>Submit through the channel your contract names. Many agencies require an electronic invoicing system rather than email, and an invoice sent to the wrong place may not count as received.</p>

<h2>Worked example: calculating late payment interest</h2>
<p>An IT contractor sends a proper $48,000 invoice that the agency receives on August 3, 2026. The contract has no special terms, so payment is due 30 days later, on September 2, 2026. The agency pays on October 17, 2026, which is 45 days late. The rate in effect on September 3, 2026 is 4.75%.</p>
<ul>
<li><strong>First 30 days:</strong> $48,000 x 4.75% x 30 / 360 = $190.00. At the end of the 30-day period this is added to principal: $48,190.00.</li>
<li><strong>Next 15 days:</strong> $48,190 x 4.75% x 15 / 360 = $95.38.</li>
<li><strong>Total interest owed:</strong> $190.00 + $95.38 = $285.38.</li>
</ul>
<p>Without compounding the figure would be $285.00, so the 30-day rule adds a little, and more on longer delays. Treasury also publishes a compounding interest calculator. If the agency paid the $48,000 without the $285.38 and still had not paid it 10 days later, the contractor could request the additional penalty: 100% of the interest, here $285.38, because it is above the $25 minimum and below the $5,000 cap.</p>

<h2>Why government invoices get rejected</h2>
<p>An agency only starts the 30-day clock once it has a proper invoice, so a rejection can cost you weeks. Because the agency has 7 days to send back a defective invoice, you will usually learn about problems quickly, but each correction restarts the payment period from the date the corrected invoice is received. The most common causes are avoidable:</p>
<ul>
<li><strong>Wrong or missing contract number</strong>, or a task order number that does not match the work billed.</li>
<li><strong>Line items that do not match the contract</strong>, such as a different description, unit or price.</li>
<li><strong>Billing for work not yet accepted</strong>, or for more than the quantity delivered.</li>
<li><strong>Missing attachments</strong>, such as timesheets, receiving reports or travel receipts the contract requires.</li>
<li><strong>Name or banking details that differ</strong> from your registration records.</li>
<li><strong>Sending to the wrong office or system</strong>, so the invoice is never logged as received.</li>
<li><strong>Duplicate invoice numbers</strong>, which systems often reject automatically.</li>
</ul>
<p>Keep a checklist built from your contract's invoicing clause and run every invoice through it before you submit. For work billed in stages, tie each invoice to a defined, accepted deliverable.</p>

<h2>Checking the interest on a late payment</h2>
<p>When a late payment arrives, compare it with your records before you close the invoice:</p>
<ol>
<li>Confirm the receipt date the agency used, and compare it with your own submission record.</li>
<li>Work out the due date: the contract date, or 30 days after receipt of a proper invoice (or acceptance, if later).</li>
<li>Count the days late, from the day after the due date to the payment date.</li>
<li>Check the rate used was the one in effect on the day after the due date.</li>
<li>Recalculate with 30-day compounding on a 360-day year, or use Treasury's calculator.</li>
<li>If interest is missing or short, contact the paying office promptly and keep the 40-day deadline for any additional penalty request in mind.</li>
</ol>
<p>Record the interest as income separately from the invoice principal so your books reconcile.</p>

<h3>If the agency pays late without interest</h3>
<p>Under 5 CFR 1315.11, you can claim an additional penalty when:</p>
<ul>
<li>You received the late principal without the interest owed;</li>
<li>The agency did not pay the interest within 10 days of the payment date; and</li>
<li>You send a written request, postmarked, faxed or emailed by the 40th day after payment.</li>
</ul>
<p>Your request should identify the invoice, ask for the overdue interest and the additional penalty, include a copy of the invoice and state the date you received the principal. The additional penalty equals the original interest, with a $25 minimum and a $5,000 maximum, and is calculated per invoice.</p>

<h2>State prompt pay laws and private contracts</h2>
<p>The federal act only covers federal agencies. For state and local government work, look to your state's prompt pay statute. Most states have one, and many cover public construction and some private construction contracts too. They differ on payment deadlines, interest rates, retainage and what counts as a proper invoice, so check the statute or your state comptroller's guidance before you set terms.</p>
<p>Federal construction primes also have obligations to subcontractors through contract clauses, including paying subs promptly and passing down interest when they pay late. In private B2B work, there is generally no federal prompt pay rule, so your <a href="/blog/invoice-payment-terms">invoice payment terms</a> and contract are your main tools. Agree <a href="/blog/late-payment-fees">late payment fees</a> in writing up front. For construction billing, our sibling posts on lien waivers and AIA G702/G703 billing cover related paperwork.</p>

<h3>Comparing prompt payment rules</h3>
<table>
<thead><tr><th>Setting</th><th>What sets the deadline</th><th>Interest</th></tr></thead>
<tbody>
<tr><td>Federal agencies</td><td>Contract, else 30 days after proper invoice (5 CFR 1315)</td><td>Automatic, 4.75% for July to December 2026</td></tr>
<tr><td>State and local agencies</td><td>State prompt pay statute and contract</td><td>Set by state law, varies</td></tr>
<tr><td>Private construction</td><td>Contract, plus state prompt pay law where it applies</td><td>Set by state law or contract</td></tr>
<tr><td>Private B2B</td><td>Your contract and invoice terms</td><td>Only if agreed in the contract</td></tr>
</tbody>
</table>
<p>Outside the US, other countries have their own regimes: see our guides to <a href="/blog/statutory-late-payment-interest">UK statutory late payment interest</a> and India's MSME 45-day payment rule.</p>

<h2>Tips to get government invoices paid on time</h2>
<ol>
<li>Read the contract's invoicing clause and note the system, address and required attachments.</li>
<li>Invoice only for delivered and accepted work, matching contract line items exactly.</li>
<li>Keep proof of submission and the receipt date.</li>
<li>Track every invoice against its due date, and follow up on any <a href="/blog/overdue-invoice">overdue invoice</a> before day 30.</li>
<li>Check each payment for interest, and diary day 40 if interest is missing.</li>
<li>Escalate disputes through the contracting officer, and if needed see our sibling guide to a demand letter for payment.</li>
</ol>

<h2>Send a proper invoice the first time</h2>
<p>The Prompt Payment Act only protects you once the agency has a proper invoice, so completeness is everything. Build yours with the <a href="/invoice-generator">invoice generator</a>, add your contract number, TIN and bank details, and pick a clean <a href="/invoice-templates/classic">classic invoice template</a>. For US-specific fields, use the <a href="/invoice-generator/usa">US invoice generator</a>. Your finished invoice downloads as a PDF, free and with no sign-up.</p>
`,
  },
];
