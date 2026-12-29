import type { PostDraft } from "../blog";

export const INDUSTRY_POSTS_B: PostDraft[] = [
  {
    slug: "rent-invoice-template",
    title: "Rent Invoice Template: A Free Guide for Landlords (2026)",
    description:
      "Use a free rent invoice template to bill tenants clearly for rent, utilities, parking and late fees, with a worked example, prorated rent maths and tips.",
    category: "industry-invoices",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["late-payment-fees", "payment-receipt-template"],
    faqs: [
      {
        q: "Do landlords have to send a rent invoice?",
        a: "Most residential leases do not require a monthly invoice, because the lease already sets the rent and due date. Many landlords still send one because it shows exactly what is owed, including utilities or fees, and gives both sides a clear record.",
      },
      {
        q: "What is the difference between a rent invoice and a rent receipt?",
        a: "A rent invoice asks the tenant to pay a stated amount by a due date. A rent receipt confirms that payment was received. Many landlords send an invoice before the due date and a receipt once the money arrives.",
      },
      {
        q: "How do I calculate prorated rent?",
        a: "Divide the monthly rent by the number of days in that month to get a daily rate, then multiply by the number of days the tenant occupies the unit. Some leases use a 30-day month or an annual daily rate instead, so follow the method written in your lease.",
      },
      {
        q: "Can I add a late fee to a rent invoice?",
        a: "You can usually add a late fee only if the lease allows it and the amount complies with local law. Many US states and cities cap residential late fees or set a grace period, so check your local rules before charging one.",
      },
      {
        q: "Should commercial rent invoices include tax?",
        a: "Sometimes. In some places commercial rent can be subject to VAT or a local tax, for example where a UK landlord has opted to tax a commercial property. Residential rent is usually exempt, but confirm with an accountant for your property and location.",
      },
      {
        q: "Do landlords need rent invoices for tax purposes?",
        a: "There is usually no rule that you must issue rent invoices, but you do need records of rent received and expenses for your tax return. Invoices and receipts make that record easy to keep and to match against bank deposits. US landlords report rental income to the IRS; UK landlords report to HMRC, and some must now keep digital records under Making Tax Digital. Ask an accountant what applies.",
      },
      {
        q: "Do I have to protect a tenant's security deposit?",
        a: "In many places, yes. In England, most deposits for assured tenancies must be placed in a government-approved protection scheme within 30 days, and the tenant must be given prescribed information. Many US states set their own rules on where deposits are held, interest and return deadlines. Check your local landlord-tenant law, and keep the deposit off your monthly rent invoices.",
      },
      {
        q: "What should I do if a tenant pays only part of the rent?",
        a: "Record the partial payment with its date, give a receipt for the amount received, and show the remaining balance as overdue on the next invoice or a statement. Be careful: in some places, accepting partial rent can affect your right to start eviction proceedings for that period. Check your local landlord-tenant law or ask an attorney before accepting partial payments if legal action is likely.",
      },
      {
        q: "Can I add a card processing fee to a rent invoice?",
        a: "Possibly, but check the rules first. Card surcharges are restricted in some US states and by card network rules, and in the UK surcharges on consumer card payments are banned. Some landlords offer free bank transfer and accept cards only through a platform that charges a disclosed fee. Make sure any fee is allowed by your lease and local law before adding it to an invoice.",
      },
      {
        q: "How far in advance should I send a rent invoice?",
        a: "Sending it a week or two before the due date works well for most tenants, because it gives them time to arrange payment without forgetting. Consistency matters more than the exact day: pick one, such as the 20th of each month for rent due on the 1st, and stick to it. If your lease or local law sets notice periods for new charges or rent increases, follow those.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A rent invoice template is a reusable layout landlords use to bill tenants for rent and related charges. It should show the landlord and tenant names, the property address, the rental period, the rent amount, any extra charges such as utilities or parking, the due date and how to pay. Send it on the same day each month so tenants know exactly what they owe and when.</p>

<p>This guide covers what to put on a rent invoice, the line items landlords commonly bill, a worked example with prorated rent, and how to handle late fees, deposits and commercial tenants. You can build one in a few minutes with our <a href="/invoice-generator">free invoice generator</a>, then reuse it every month.</p>

<h2>What is a rent invoice and when do landlords use one?</h2>
<p>A rent invoice is a request for payment of rent for a specific period, usually a calendar month. The lease is the contract; the invoice is the monthly bill that puts the contract into numbers. For a single flat with fixed rent and no extras, some landlords skip invoices entirely. As soon as anything varies (utilities passed through to the tenant, a parking space, a one-off repair charge, a late fee), an invoice removes guesswork.</p>
<p>Rent invoices are especially common for:</p>
<ul>
<li><strong>Commercial tenants</strong>, whose finance teams often won't pay without an invoice and may require a purchase order number or a supplier reference.</li>
<li><strong>Landlords with several units</strong>, who need a consistent record for each tenant and property.</li>
<li><strong>Room rentals and lodgers</strong>, where rent may include a share of bills.</li>
<li><strong>Storage, garage and parking rentals</strong>, which often have no formal lease at all.</li>
<li><strong>Tenants who need proof of housing costs</strong>, for example for benefits, employers or visa applications.</li>
</ul>

<h2>What to include on a rent invoice template</h2>
<p>A good rent invoice template has the same core fields as any invoice, plus a few that are specific to property. Our guide on <a href="/blog/how-to-create-an-invoice">how to create an invoice</a> explains the general fields in more depth.</p>
<table><thead><tr><th>Field</th><th>What to enter</th><th>Why it matters</th></tr></thead><tbody>
<tr><td>Landlord or managing agent</td><td>Legal name, address, email, phone</td><td>Tells the tenant who is owed the money</td></tr>
<tr><td>Tenant</td><td>Name(s) exactly as on the lease</td><td>Matches the invoice to the right tenancy</td></tr>
<tr><td>Property address</td><td>Full address including unit number</td><td>Essential if you let more than one unit</td></tr>
<tr><td>Invoice number</td><td>Unique and sequential, e.g. RENT-2026-011</td><td>Keeps your records clean for tax time</td></tr>
<tr><td>Rental period</td><td>e.g. 1–30 November 2026</td><td>Shows exactly which month is being billed</td></tr>
<tr><td>Issue date and due date</td><td>A real calendar date, matching the lease</td><td>Removes any doubt about when rent is late</td></tr>
<tr><td>Line items</td><td>Rent, utilities, parking, fees, credits</td><td>Lets the tenant check every charge</td></tr>
<tr><td>Payment details</td><td>Bank transfer details, payment link or accepted methods</td><td>Makes paying on time easy</td></tr>
<tr><td>Notes</td><td>Late fee policy as written in the lease, contact for maintenance</td><td>Reminds the tenant of agreed terms</td></tr>
</tbody></table>
<p>Use a single numbering sequence across all your properties, or a prefix per property if you prefer. Our <a href="/tools/invoice-number-generator">invoice number generator</a> can build a format such as <code>APT4-2026-011</code> so you never duplicate a number.</p>

<h2>Typical line items on a rent invoice</h2>
<p>Keep rent on its own line and show every extra charge separately. A tenant who can see each amount is far less likely to dispute the total.</p>
<ul>
<li><strong>Base rent</strong> for the period, at the amount in the lease.</li>
<li><strong>Prorated rent</strong> for a partial first or last month.</li>
<li><strong>Utilities</strong> passed through to the tenant (water, sewer, trash, gas or electricity), ideally with the meter reading or bill reference.</li>
<li><strong>Parking, storage or garage</strong> fees if they are billed separately from rent.</li>
<li><strong>Pet rent</strong>, where the lease allows it.</li>
<li><strong>Common area or service charges</strong> for commercial tenancies.</li>
<li><strong>Repairs the tenant is responsible for</strong> under the lease, with a short description.</li>
<li><strong>Late fees</strong> from a previous period, if permitted.</li>
<li><strong>Credits</strong>, such as a rent concession or reimbursement for a repair the tenant paid for, shown as a negative line.</li>
</ul>
<p>Security deposits are usually best handled on a separate document, not mixed into a monthly rent invoice. Many jurisdictions have specific rules on how deposits are held, protected and returned, and keeping them separate makes your records much clearer.</p>

<h2>Worked example: a monthly rent invoice</h2>
<p>Here is a sample rent invoice for an apartment, issued on 22 October 2026 for November rent, due on 1 November 2026. The tenant paid a plumber $120 for a repair the landlord agreed to cover, so it appears as a credit.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Rent: Unit 4B, 1–30 November 2026</td><td>1</td><td>$1,850.00</td><td>$1,850.00</td></tr>
<tr><td>Parking space #12: November 2026</td><td>1</td><td>$75.00</td><td>$75.00</td></tr>
<tr><td>Water and sewer: September billing period (city bill #88213)</td><td>1</td><td>$62.40</td><td>$62.40</td></tr>
<tr><td>Late fee: October rent paid after grace period (per lease clause 5)</td><td>1</td><td>$50.00</td><td>$50.00</td></tr>
<tr><td>Credit: kitchen sink repair paid by tenant (receipt on file)</td><td>1</td><td>−$120.00</td><td>−$120.00</td></tr>
<tr><td colspan="3"><strong>Total due by 1 November 2026</strong></td><td><strong>$1,917.40</strong></td></tr>
</tbody></table>
<p>The maths: $1,850.00 + $75.00 + $62.40 + $50.00 − $120.00 = $1,917.40. No tax is shown because residential rent is generally not taxed, but rules for commercial and short-term rentals differ. See the section on commercial tenants below.</p>

<h3>How to calculate prorated rent</h3>
<p>When a tenant moves in mid-month, bill only the days they occupy the unit. The most common method is a daily rate based on the days in that month:</p>
<ol>
<li>Divide the monthly rent by the days in the month: $1,850 ÷ 30 = $61.6667 per day for November.</li>
<li>Count the days occupied, including the move-in day: 18 to 30 November is 13 days.</li>
<li>Multiply: $61.6667 × 13 = $801.67 (rounded to the nearest cent).</li>
</ol>
<p>Some leases use a fixed 30-day month or an annual daily rate (annual rent ÷ 365) instead. Use whichever method your lease specifies, and write it in the line description, for example "Prorated rent, 18–30 Nov (13 days × $61.67)".</p>

<h2>Late fees, grace periods and local rules</h2>
<p>A rent invoice can only include charges the lease allows. Late fees are the area where landlords most often get into trouble, because many US states and cities cap residential late fees, require a grace period, or require the fee to be stated in the lease. Some places outside the US restrict them further. Before adding a late fee, check your lease and your local landlord-tenant rules, and consult a local attorney or housing authority if you are unsure.</p>
<p>When you do charge one, describe it plainly ("Late fee: October rent received 8 October, per lease clause 5") rather than burying it in the rent line. Our guide to <a href="/blog/late-payment-fees">charging late payment fees</a> explains how to word late terms clearly, and <a href="/blog/overdue-invoice">handling an overdue invoice</a> covers what to do when rent simply doesn't arrive.</p>

<h2>Rent invoice vs rent receipt</h2>
<p>Landlords often need both documents, and they do different jobs:</p>
<table><thead><tr><th></th><th>Rent invoice</th><th>Rent receipt</th></tr></thead><tbody>
<tr><td>When sent</td><td>Before rent is due</td><td>After rent is paid</td></tr>
<tr><td>Purpose</td><td>Requests payment</td><td>Confirms payment</td></tr>
<tr><td>Key fields</td><td>Amount due, due date, how to pay</td><td>Amount received, date received, method, balance remaining</td></tr>
<tr><td>Who keeps it</td><td>Both parties</td><td>Mainly the tenant, as proof of payment</td></tr>
</tbody></table>
<p>Some jurisdictions require landlords to give a receipt for cash rent payments, so it is a good habit for every payment. Our <a href="/blog/payment-receipt-template">payment receipt template</a> guide shows what to include, and <a href="/blog/invoice-vs-receipt">invoice vs receipt</a> explains the difference in more detail.</p>

<h2>Invoicing commercial tenants</h2>
<p>Commercial tenancies tend to be more formal. Business tenants may need your tax ID on the invoice, a reference to the lease, separate lines for base rent and service charges, and sometimes quarterly rather than monthly billing. Tax can also apply: in the UK, a landlord who has opted to tax a commercial property must charge VAT on the rent, and some other jurisdictions apply sales or rental taxes to commercial or short-term lets. Residential rent is usually exempt. Because these rules depend on the property and location, confirm the treatment with your accountant before adding tax to a rent invoice.</p>
<p>If you do charge VAT or another tax, show it as its own line with the rate, and use a clean, formal layout such as the <a href="/invoice-templates/classic">Classic invoice template</a> so the tenant's accounts team can process it quickly.</p>

<h2>Tips to collect rent on time</h2>
<ul>
<li><strong>Invoice on a fixed schedule.</strong> Send the invoice the same number of days before each due date. Our recurring invoices guide explains how to make this routine.</li>
<li><strong>Use a real due date.</strong> Write "Due 1 November 2026" rather than "due on the first". See <a href="/blog/invoice-due-date">invoice due dates explained</a>.</li>
<li><strong>Make paying easy.</strong> Put your bank details or payment link on every invoice. Our guide to bank details on an invoice shows which fields to include.</li>
<li><strong>Keep one record per tenancy.</strong> Save every invoice and receipt as a PDF in a folder per property, which makes tax returns and any dispute much easier.</li>
<li><strong>Follow up quickly and politely.</strong> A short reminder the day after rent is late resolves most missed payments before they become a problem.</li>
</ul>

<h2>Create your rent invoice now</h2>
<p>A clear rent invoice template saves you time each month and gives tenants no reason to query what they owe. Open the generator with <a href="/invoice-generator/usa">US presets</a> or start from the uncluttered <a href="/invoice-templates/minimal">Minimal template</a>, add your property and tenant details, list rent and any extras, and download a PDF ready to send.</p>
`,
  },
  {
    slug: "medical-invoice-template",
    title: "Medical Invoice Template for Private Practice Billing (2026)",
    description:
      "Free medical invoice template guide for private and self-pay practices: required fields, CPT and superbill details, privacy tips and a worked patient example.",
    category: "industry-invoices",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["itemized-invoice", "payment-receipt-template", "how-long-to-keep-invoices"],
    faqs: [
      {
        q: "Is a medical invoice the same as an insurance claim?",
        a: "No. A medical invoice bills the patient or another payer directly for services. Insurance claims are submitted on standardized claim forms or electronic formats defined by the insurer or government program, which a general invoice template does not replace.",
      },
      {
        q: "What is a superbill?",
        a: "A superbill is an itemized statement that a patient can submit to their insurer for out-of-network reimbursement. It usually lists the provider's details and identifiers, dates of service, procedure codes, diagnosis codes and amounts paid.",
      },
      {
        q: "Should I put diagnosis codes on a patient invoice?",
        a: "Only if the patient or payer needs them, for example on a superbill. A medical invoice can contain protected health information, so include the minimum detail necessary and send it securely. Check your privacy obligations with a compliance adviser.",
      },
      {
        q: "Do I need to give self-pay patients a cost estimate in the US?",
        a: "Under the No Surprises Act, many US providers must give uninsured or self-pay patients a good faith estimate before scheduled care, and patients may dispute bills that substantially exceed it. Confirm how the rules apply to your practice with a healthcare attorney or compliance professional.",
      },
      {
        q: "Are medical services subject to VAT or sales tax?",
        a: "Medical care is commonly exempt from VAT and sales tax, but there are exceptions, such as some cosmetic treatments and products. Treatment varies by country and service, so confirm with an accountant before invoicing.",
      },
      {
        q: "Can patients use an HSA or FSA to pay a medical invoice?",
        a: "Often yes, for qualified medical expenses. Patients usually need an itemized invoice or receipt showing the provider, patient name, date of service, a description of each service and the amount paid, because plan administrators can ask for proof. Whether a service qualifies depends on IRS rules and the plan, so patients should confirm with their administrator rather than rely on the practice.",
      },
      {
        q: "When can a self-pay patient dispute a bill that exceeds the good faith estimate?",
        a: "Under the No Surprises Act process, an uninsured or self-pay patient can generally dispute a bill that is at least $400 more than the provider's good faith estimate, within 120 days of the date on the initial bill. An independent reviewer then decides the amount owed. Keep invoices consistent with your estimate and explain unexpected charges. CMS publishes the current rules.",
      },
      {
        q: "Can I offer a discount to self-pay patients?",
        a: "Many practices do, such as a cash-pay or prompt-pay discount, and showing it as a separate adjustment line keeps your standard fee visible. Be careful with insured patients: routinely waiving copays or deductibles can breach insurer contracts and, for government programs, raise fraud and abuse concerns. Write a consistent discount policy and check it with a healthcare attorney or compliance adviser.",
      },
      {
        q: "Can I email a medical invoice to a patient?",
        a: "You can, but take care with privacy. In the US, HIPAA allows email communication with reasonable safeguards, and patients can choose unencrypted email after being told of the risks. Use a secure portal or encrypted email where possible, keep clinical detail to the minimum the patient needs, and never put diagnoses or treatment names in the subject line.",
      },
      {
        q: "Can I set up a payment plan for a patient's balance?",
        a: "Yes. Agree the plan in writing: the total balance, the number and amount of payments, due dates and what happens if a payment is missed. Then send each installment as its own invoice, or a statement showing the original balance, payments received and the amount remaining. Some states regulate medical debt, interest and collection practices, so check local rules before adding interest or fees.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A medical invoice template is a billing layout that private practices, clinics and independent practitioners use to charge patients directly for care. It should show the practice and provider details, the patient and account number, dates of service, each service with a clear description (and procedure code if used), the fee, any payments or adjustments, the balance due and how to pay. It is for direct patient billing, not a replacement for insurance claim forms.</p>

<p>This guide explains what belongs on a medical invoice, the typical line items in private practice, how superbills differ, privacy and pricing rules to be aware of, and a worked example. You can build a clean, professional patient invoice with our <a href="/invoice-generator">free invoice generator</a> and download it as a PDF.</p>

<h2>When practices use a medical invoice template</h2>
<p>Most insured care in the US is billed to insurers through standardized claim forms and electronic transactions. A medical invoice template is for everything else: the situations where the practice bills a person or organization directly:</p>
<ul>
<li><strong>Self-pay and uninsured patients</strong>, including cash-pay clinics and direct primary care memberships.</li>
<li><strong>Out-of-network care</strong>, where the patient pays and then claims reimbursement.</li>
<li><strong>Services insurance doesn't cover</strong>, such as many cosmetic, wellness or elective treatments.</li>
<li><strong>Patient balances</strong> after insurance: copays, coinsurance and deductibles.</li>
<li><strong>Third-party payers</strong>, such as employers paying for occupational health checks or attorneys requesting medical reports.</li>
<li><strong>Independent practitioners</strong>: therapists, physiotherapists, chiropractors, dietitians, locum doctors and private nurses.</li>
</ul>

<h2>What to include on a medical invoice</h2>
<p>A medical billing invoice needs the standard invoice fields plus some healthcare-specific details. If you are new to invoicing, start with our <a href="/blog/what-is-an-invoice">guide to what an invoice is</a>.</p>
<table><thead><tr><th>Field</th><th>Details</th></tr></thead><tbody>
<tr><td>Practice details</td><td>Practice name, address, phone, billing contact, tax ID</td></tr>
<tr><td>Provider</td><td>Treating clinician's name and credentials; in the US, the NPI if the patient may seek reimbursement</td></tr>
<tr><td>Patient and account</td><td>Patient name, date of birth or account number, billing address; responsible party if different (e.g. a parent)</td></tr>
<tr><td>Invoice number and dates</td><td>Unique invoice number, issue date, due date</td></tr>
<tr><td>Date of service</td><td>One per line if the invoice covers several visits</td></tr>
<tr><td>Services</td><td>Plain-language description, plus procedure code (such as a CPT code) where useful</td></tr>
<tr><td>Fees, adjustments, payments</td><td>Charge per service, discounts, insurance payments, amounts paid at visit</td></tr>
<tr><td>Balance due and payment options</td><td>Amount the patient owes now and how to pay</td></tr>
</tbody></table>
<p>Keep invoice numbers separate from patient account numbers. A consistent scheme (explained in our <a href="/blog/invoice-numbering-system">invoice numbering system</a> guide) makes it easy to match payments without exposing patient details in the reference.</p>

<h2>Typical line items in private practice billing</h2>
<p>An itemized medical invoice lists each service so the patient can see exactly what they are paying for. Common lines include:</p>
<ul>
<li>New patient or follow-up consultations, often by length (30, 45 or 60 minutes).</li>
<li>Procedures performed in the office, such as an ECG, wound care or a joint injection.</li>
<li>Diagnostic tests and lab work, including pass-through lab fees where an outside lab bills the practice.</li>
<li>Supplies, medications or devices dispensed in the clinic.</li>
<li>Telehealth visits.</li>
<li>Administrative services: medical reports, forms, records copies, missed-appointment fees where your policy allows them.</li>
<li>Package or membership fees for direct-care or treatment programs.</li>
<li>Adjustments: self-pay discounts, prompt-pay discounts, write-offs or insurance payments received.</li>
</ul>
<p>The more specific each line is, the fewer billing calls you get. Our <a href="/blog/itemized-invoice">itemized invoice guide</a> shows how to write descriptions that answer the patient's questions before they ask.</p>

<h2>Worked example: a self-pay patient invoice</h2>
<p>A self-pay patient visits a private practice on 14 October 2026. The practice offers a 10% prompt-pay discount on invoices settled within 14 days, and the patient paid $100 at the visit.</p>
<table><thead><tr><th>Date of service</th><th>Description</th><th>Code</th><th>Qty</th><th>Fee</th><th>Amount</th></tr></thead><tbody>
<tr><td>14 Oct 2026</td><td>New patient consultation, 60 minutes</td><td>99204</td><td>1</td><td>$220.00</td><td>$220.00</td></tr>
<tr><td>14 Oct 2026</td><td>Resting ECG with interpretation</td><td>93000</td><td>1</td><td>$85.00</td><td>$85.00</td></tr>
<tr><td>14 Oct 2026</td><td>Blood panel (outside laboratory, passed through at cost)</td><td>—</td><td>1</td><td>$64.50</td><td>$64.50</td></tr>
<tr><td colspan="5">Subtotal</td><td>$369.50</td></tr>
<tr><td colspan="5">Prompt-pay discount 10% (if paid by 28 Oct 2026)</td><td>−$36.95</td></tr>
<tr><td colspan="5">Total after discount</td><td>$332.55</td></tr>
<tr><td colspan="5">Less: paid at visit (card)</td><td>−$100.00</td></tr>
<tr><td colspan="5"><strong>Balance due by 28 October 2026</strong></td><td><strong>$232.55</strong></td></tr>
</tbody></table>
<p>The maths: $220.00 + $85.00 + $64.50 = $369.50. Ten percent of $369.50 is $36.95, leaving $332.55. Subtracting the $100.00 paid at the visit leaves $232.55. The codes shown are for illustration only. Use the codes that accurately describe the care you provided. If you offer a discount, state the condition and the deadline clearly; our guide to <a href="/blog/early-payment-discount">early payment discounts</a> explains how to word one.</p>

<h2>Medical invoice vs superbill vs insurance claim</h2>
<table><thead><tr><th>Document</th><th>Sent to</th><th>Purpose</th><th>Typical content</th></tr></thead><tbody>
<tr><td>Medical invoice</td><td>Patient or third-party payer</td><td>Request payment</td><td>Services, fees, payments, balance, due date</td></tr>
<tr><td>Superbill</td><td>Patient, who submits it to their insurer</td><td>Support an out-of-network reimbursement claim</td><td>Provider identifiers, procedure and diagnosis codes, amounts paid</td></tr>
<tr><td>Insurance claim</td><td>Insurer or government program</td><td>Bill the insurer directly</td><td>Standardized form or electronic format set by the payer</td></tr>
</tbody></table>
<p>An invoice template can be adapted into a superbill by adding the codes and identifiers the patient's insurer asks for, but it cannot replace the standardized formats insurers require when the practice bills them directly.</p>

<h2>Privacy, pricing and compliance notes</h2>
<p>Healthcare billing comes with obligations a general business invoice does not. The points below are general information, not legal advice. Check the rules that apply to your practice with a healthcare attorney, compliance adviser or professional body.</p>
<ul>
<li><strong>Patient privacy.</strong> An invoice that names a patient and describes their care can be protected health information under HIPAA in the US, and is personal health data under laws such as the UK and EU GDPR. Include only the detail the payer needs, send invoices through secure channels, and avoid putting diagnoses in email subject lines.</li>
<li><strong>Good faith estimates.</strong> Under the US No Surprises Act, many providers must give uninsured or self-pay patients a good faith estimate of expected charges for scheduled care, and patients may dispute a bill that substantially exceeds it. Keep your invoice consistent with any estimate you gave.</li>
<li><strong>Tax.</strong> Medical care is commonly exempt from VAT and sales tax, though exceptions exist, for example some cosmetic procedures and retail products. Confirm with an accountant before adding tax to a patient invoice.</li>
<li><strong>Record retention.</strong> Billing records may need to be kept for several years, and medical records rules can be longer. Our guide on <a href="/blog/how-long-to-keep-invoices">how long to keep invoices</a> covers the general principles.</li>
</ul>

<h2>Adapting the template for therapists and independent practitioners</h2>
<p>Solo practitioners (counselors, psychotherapists, physical therapists, chiropractors, dietitians, speech therapists, massage therapists and private nurses) often bill in simpler patterns than a multi-provider clinic. The same medical invoice template works if you adjust a few things:</p>
<ul>
<li><strong>Bill by session.</strong> One line per session, with the date, length and type of session, for example "Individual therapy session, 50 minutes". Monthly invoices that list every session in the period save time for clients who attend weekly.</li>
<li><strong>Packages and prepayments.</strong> If a client buys a block of sessions, invoice the package once, then show sessions used and remaining on later statements so the client can track their balance.</li>
<li><strong>Cancellation and no-show fees.</strong> Charge these only if your written policy allows them and the client agreed to it before treatment. Show them as a separate line with the date of the missed appointment.</li>
<li><strong>Sliding-scale fees.</strong> Show your standard fee and the agreed reduction as a separate adjustment line, so the invoice reflects both the usual price and what the client actually pays.</li>
<li><strong>Discretion.</strong> Some clients prefer that the invoice describes a service generically ("Professional services" rather than a specific therapy type), particularly if an employer or family member pays. Agree on wording with the client, but keep full detail in your clinical and billing records.</li>
</ul>
<p>Whatever your discipline, keep the layout calm and easy to read. Patients and clients are not accountants, and an invoice they understand at a glance is one they are more likely to pay promptly.</p>

<h2>How to get patient invoices paid</h2>
<ol>
<li><strong>Collect at the time of service where you can.</strong> Taking payment at the desk avoids most follow-up. Card terminals and online payment links both make this easy.</li>
<li><strong>Send the invoice promptly</strong>, ideally the same day as the visit or as soon as lab charges are known.</li>
<li><strong>Use clear terms.</strong> Many practices ask for payment within 14 or 30 days; see <a href="/blog/invoice-payment-terms">invoice payment terms explained</a>.</li>
<li><strong>Give a receipt for every payment.</strong> Patients often need proof of payment for reimbursement or health spending accounts; our <a href="/blog/payment-receipt-template">payment receipt template</a> guide shows what to include.</li>
<li><strong>Follow up kindly.</strong> Medical bills can be stressful. A courteous reminder, and an offer of a payment plan where appropriate, works better than a stern letter. See our <a href="/blog/payment-reminder-emails">payment reminder email templates</a>.</li>
</ol>

<h2>Create your medical invoice now</h2>
<p>A well-structured medical invoice template makes patient billing faster and clearer for everyone. Open the generator with <a href="/invoice-generator/usa">US presets</a>, choose a calm, readable layout such as the <a href="/invoice-templates/minimal">Minimal template</a>, add your practice details and services, and download a PDF ready to send securely.</p>
`,
  },
  {
    slug: "web-development-invoice-template",
    title: "Web Development Invoice Template: Milestones, Hours and Fees",
    description:
      "Free web development invoice template guide: bill fixed-price milestones, hourly work, change requests, hosting and licenses, with a worked invoice example.",
    category: "industry-invoices",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["milestone-payments", "retainer-invoice"],
    faqs: [
      {
        q: "How do web developers usually invoice clients?",
        a: "Web developers commonly bill fixed-price projects in milestones, such as a deposit, design approval and launch, or bill hourly for open-ended work. Ongoing maintenance is often billed as a monthly retainer.",
      },
      {
        q: "Should I charge a deposit for a website project?",
        a: "Many developers ask for a deposit before starting a fixed-price project to secure the schedule and reduce risk. The amount and terms should be set in your contract and invoiced separately before work begins.",
      },
      {
        q: "How do I bill a client for hosting, domains and plugin licenses?",
        a: "List each third-party cost as its own line with the service, term and amount, and say whether it is passed through at cost or includes a handling fee. Where possible, register domains and licenses in the client's name.",
      },
      {
        q: "How do I invoice for change requests or scope creep?",
        a: "Agree on a change request process in your contract. Price each approved change in writing, then invoice it as a separate line or a separate invoice that references the change request, rather than folding it into a milestone.",
      },
      {
        q: "Do I charge sales tax or VAT on web development?",
        a: "It depends on where you and your client are. Some US states tax certain digital or software services, and VAT may apply in the UK and EU, with reverse charge rules for many business clients abroad. Check with an accountant.",
      },
      {
        q: "How much should I charge for a website?",
        a: "Website prices vary with scope, so estimate rather than picking a number. Break the project into tasks such as discovery, design, templates, content entry, integrations, testing and launch, estimate hours for each, multiply by your rate and add a buffer for unknowns. Price hosting and maintenance separately. Put the scope and assumptions in your proposal so change requests are easy to spot.",
      },
      {
        q: "Who owns the website code after the client pays?",
        a: "Your contract decides. Many developers assign ownership of custom code to the client once the final invoice is paid, while keeping rights to reusable libraries, frameworks and tools they built before the project. Third-party themes and plugins stay under their own licenses. Set out ownership in the contract and repeat in the invoice notes that the transfer takes effect on full payment.",
      },
      {
        q: "Should I invoice weekly or monthly for hourly development work?",
        a: "Weekly or every two weeks suits new clients and long hourly projects, because it limits how much unpaid work builds up and gives the client regular visibility. Monthly invoicing is simpler for established clients and retainers. Whichever cycle you choose, put it in the contract, attach the time log for the period and invoice on the same day each cycle.",
      },
      {
        q: "What can I do if a client never pays the final website invoice?",
        a: "Send polite reminders, then a formal final notice referencing the contract. If your contract allows, you can delay launch, withhold the ownership transfer or suspend services you host and manage, but avoid taking down or altering a live site without clear contractual rights, as that can expose you to legal claims. Small claims court or a collections agency are options for unpaid amounts.",
      },
      {
        q: "Should I bill clients for my own software subscriptions?",
        a: "Usually not. Your own tools, such as your code editor, design software or project management apps, are business overheads covered by your rate. Bill a subscription to the client only when it is bought specifically for their project and they will keep using it, such as a premium plugin or SaaS account in their name. Agree pass-through costs in the proposal before buying.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A web development invoice template is a billing layout developers and agencies use to charge for building and maintaining websites and web apps. It should show the project name, the billing basis (milestone, hours or retainer), a clear description of what was delivered, any approved change requests, pass-through costs such as hosting or plugin licenses, tax where applicable, the total and payment terms. Linking each invoice to a milestone or approved estimate is what keeps payments on schedule.</p>

<p>This guide covers the common billing models for web development, what to include on the invoice, how to bill change requests and third-party costs, a worked milestone invoice, and tips for international clients. You can produce a professional developer invoice in minutes with our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>Web development billing models compared</h2>
<table><thead><tr><th>Model</th><th>How you invoice</th><th>Best for</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>Fixed price with milestones</td><td>A percentage of the project fee at each agreed milestone</td><td>Brochure sites, e-commerce builds, well-defined projects</td><td>Scope creep; needs a clear change request process</td></tr>
<tr><td>Hourly or daily rate</td><td>Hours logged × rate, usually weekly or monthly</td><td>Open-ended development, bug fixing, legacy code</td><td>Clients want visibility; send time logs</td></tr>
<tr><td>Monthly retainer</td><td>A fixed fee each month for a block of hours or a service level</td><td>Maintenance, updates, security monitoring, small improvements</td><td>Define what happens to unused or extra hours</td></tr>
<tr><td>Value or package pricing</td><td>One price per package, such as "Starter site"</td><td>Productized services</td><td>Package contents must be explicit</td></tr>
</tbody></table>
<p>Many projects combine models: a fixed-price build invoiced in milestones, hourly billing for anything outside scope, and a retainer after launch. Our guides to <a href="/blog/milestone-payments">milestone payments</a> and <a href="/blog/retainer-invoice">retainer invoices</a> cover each model in depth.</p>

<h2>What to include on a web development invoice template</h2>
<ul>
<li><strong>Your details:</strong> name or business name, address, email, tax ID or VAT number if registered.</li>
<li><strong>Client details:</strong> the legal entity that signed the contract, billing address and any PO or project code.</li>
<li><strong>Invoice number, issue date and due date.</strong></li>
<li><strong>Project reference:</strong> project name, contract or proposal reference, milestone number.</li>
<li><strong>Deliverables:</strong> what was completed, such as "Homepage and 6 inner page templates built in staging, approved 15 Oct 2026".</li>
<li><strong>Hours and rate</strong> for time-based work, with a link to or attachment of the time log.</li>
<li><strong>Change requests:</strong> each one listed separately with its reference.</li>
<li><strong>Third-party costs:</strong> hosting, domain registration, premium themes or plugins, SaaS subscriptions, stock assets.</li>
<li><strong>Tax:</strong> only if you are registered and it applies.</li>
<li><strong>Payment terms and methods</strong>, plus how intellectual property or code ownership transfers on payment, if your contract says so.</li>
</ul>
<p>Number invoices consistently across all clients and projects. Our <a href="/tools/invoice-number-generator">invoice number generator</a> can create a format such as <code>WEB-2026-027</code>.</p>

<h2>Worked example: milestone invoice for a website build</h2>
<p>A developer is building a small-business website for a fixed price of $12,000, billed in three milestones: 30% deposit, 40% on completion of design and front-end build, and 30% at launch. The deposit is paid. During the build, the client approved one change request for a booking form integration at six hours of work at $95 per hour, and the developer bought a premium plugin license and a domain on the client's behalf.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Milestone 2 of 3: design and front-end build complete (40% of $12,000 fixed fee)</td><td>1</td><td>$4,800.00</td><td>$4,800.00</td></tr>
<tr><td>Change request CR-03: booking form integration (hours, approved 8 Oct 2026)</td><td>6</td><td>$95.00</td><td>$570.00</td></tr>
<tr><td>Premium forms plugin license, 1 year, passed through at cost</td><td>1</td><td>$249.00</td><td>$249.00</td></tr>
<tr><td>Domain registration, 1 year, registered in client's name, at cost</td><td>1</td><td>$18.00</td><td>$18.00</td></tr>
<tr><td colspan="3"><strong>Total due by 5 November 2026</strong></td><td><strong>$5,637.00</strong></td></tr>
</tbody></table>
<p>The maths: 40% of $12,000 is $4,800.00; the change request is 6 × $95 = $570.00; pass-through costs are $249.00 + $18.00 = $267.00. Total: $4,800.00 + $570.00 + $267.00 = $5,637.00. The final milestone invoice at launch will be 30% of $12,000 = $3,600.00, plus any further approved changes. A short note on the invoice ("Paid to date: $3,600.00 deposit (INV WEB-2026-019). Remaining after this invoice: $3,600.00 at launch") helps the client follow the project budget. No tax is shown here; whether tax applies depends on your location and your client's (see below).</p>

<h2>Billing change requests, hosting and licenses</h2>
<h3>Change requests</h3>
<p>Scope creep is the biggest threat to profitability in web projects. Your contract should say how changes are requested, estimated and approved. Then, on the invoice, list each approved change as a separate line with its reference number, so the client sees the milestone price hasn't moved and the extras were agreed. Write the process into the contract before the project starts, not after the first dispute.</p>
<h3>Third-party costs</h3>
<p>Hosting, domains, premium plugins and SaaS tools are best registered in the client's name and paid by the client directly, so they own their assets if you part ways. Where you do pay on their behalf, invoice each cost with its term ("1 year, renews 8 Oct 2027") and be transparent about whether you add a handling fee.</p>
<h3>Ongoing maintenance</h3>
<p>After launch, a monthly maintenance retainer (updates, backups, security monitoring and a few hours of small changes) gives clients peace of mind and you predictable income. Invoice it on the same date each month and list what the retainer covered.</p>

<h2>Writing line items clients approve quickly</h2>
<p>Clients who aren't technical often can't judge a development invoice from code-level detail, and finance teams can't judge it at all. The goal is a description that connects each charge to something the client asked for and can recognize. Compare these examples:</p>
<table><thead><tr><th>Vague</th><th>Clear</th></tr></thead><tbody>
<tr><td>Development work</td><td>Milestone 2: responsive front-end build of homepage and 6 page templates, approved in staging 15 Oct 2026</td></tr>
<tr><td>Fixes</td><td>Fixed checkout error on mobile Safari and broken image uploads in admin (tickets #41, #44): 3.5 hours</td></tr>
<tr><td>Extras</td><td>Change request CR-03: booking form integrated with client's calendar tool: 6 hours, approved by email 8 Oct 2026</td></tr>
<tr><td>Hosting</td><td>Managed hosting, 12 months from 1 Nov 2026, passed through at cost</td></tr>
</tbody></table>
<p>A few habits make this easier:</p>
<ul>
<li><strong>Use the client's language.</strong> Name pages and features the way the client does in meetings, not by component or repository names.</li>
<li><strong>Reference approvals.</strong> A date and the name of the person who approved a milestone or change removes most questions before they arise.</li>
<li><strong>Group hourly work by task.</strong> Summarize hours per feature or ticket on the invoice and attach the detailed time log rather than listing every 15-minute entry.</li>
<li><strong>Show the project budget.</strong> On fixed-price work, a short "paid to date / this invoice / remaining" note lets the client see they are on track.</li>
</ul>
<p>For more on presenting freelance work clearly, see our freelance invoice template guide.</p>

<h2>Taxes and international clients</h2>
<p>Web developers often work for clients in other states or countries, which makes tax more complicated:</p>
<ul>
<li><strong>US sales tax:</strong> most states don't tax custom web development services, but some tax certain digital products, software or data processing services. Rules vary by state, so check with an accountant.</li>
<li><strong>UK and EU VAT:</strong> if you are VAT-registered, domestic business clients are usually charged VAT. For business clients in another country, the reverse charge often applies, and the invoice needs specific wording. See our <a href="/blog/reverse-charge-invoice">reverse charge invoice</a> guide.</li>
<li><strong>Currency and payments:</strong> state the currency explicitly, agree who pays transfer fees, and include the correct bank details. Our guide to <a href="/blog/invoice-international-clients">invoicing international clients</a> covers the practicalities.</li>
</ul>

<h2>Tips to get paid on time for web projects</h2>
<ol>
<li><strong>Invoice the deposit before starting.</strong> Don't begin work until it's paid, and send it as its own invoice.</li>
<li><strong>Tie each milestone to client approval.</strong> Get sign-off in writing, then invoice the same day.</li>
<li><strong>Add a pay-now option.</strong> A card or bank payment link on the invoice removes friction for busy clients.</li>
<li><strong>Hold the launch until the final payment clears</strong>, if your contract allows it, or transfer code ownership only on full payment.</li>
<li><strong>Send time logs with hourly invoices</strong> so clients can see exactly where the hours went; our guide on <a href="/blog/how-to-invoice-for-hourly-work">how to invoice for hourly work</a> shows how to present them.</li>
</ol>

<h2>Create your web development invoice now</h2>
<p>A clear web development invoice template ties every payment to a milestone or approved piece of work, so clients pay without debate. Open the generator with <a href="/invoice-generator/uk">UK presets</a> or <a href="/invoice-generator/usa">US presets</a>, pick the clean, tech-friendly <a href="/invoice-templates/startup">Startup template</a>, add your milestone and extras, and download your PDF.</p>
`,
  },
  {
    slug: "tutoring-invoice-template",
    title: "Tutoring Invoice Template: How Tutors Bill Parents (2026)",
    description:
      "Free tutoring invoice template guide for private tutors: bill sessions, packages and cancellations, invoice parents clearly, plus a worked monthly example.",
    category: "industry-invoices",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["how-to-invoice-for-hourly-work"],
    faqs: [
      {
        q: "How do private tutors invoice parents?",
        a: "Most private tutors send a monthly invoice to the parent or guardian listing each session date, length and rate, plus any materials or cancellation fees. Others bill per session or sell prepaid packages and invoice each package up front.",
      },
      {
        q: "Should tutors charge for late cancellations?",
        a: "Many tutors charge all or part of the session fee for cancellations made with less than 24 hours' notice. It is fair only if the policy was agreed in writing before lessons started, so include it in your terms and show it as a separate invoice line.",
      },
      {
        q: "Do I need a business to send a tutoring invoice?",
        a: "In many countries, a self-employed tutor can invoice under their own name without forming a company. You will usually need to report the income and may need to register as self-employed, so check the rules with your tax authority.",
      },
      {
        q: "Do tutors charge VAT or sales tax?",
        a: "Usually not. Most US states do not tax tutoring services, and in the UK private tuition by an independent individual tutor in a subject ordinarily taught in schools or universities is generally VAT-exempt. Agencies and some subjects can be treated differently, so confirm with an accountant.",
      },
      {
        q: "Should tutors take payment in advance?",
        a: "Taking payment in advance, through monthly prepayment or session packages, reduces late payments and no-shows. Whatever you choose, state the due date clearly on each invoice and in your terms.",
      },
      {
        q: "How much should I charge for tutoring?",
        a: "Rates vary by subject, level, location and experience, so set yours from local research and your costs. Check what tutors with similar qualifications charge nearby or on platforms, then adjust for exam specialisms, travel time for home visits and marking outside lessons. Many tutors charge more for exam preparation and advanced levels. Review rates yearly and give families written notice of changes.",
      },
      {
        q: "Can parents pay for tutoring with a 529 plan?",
        a: "In the US, a 2025 federal law expanded qualified K-12 expenses for 529 plans to include certain tutoring, for withdrawals from July 5, 2025, within an annual K-12 limit. Conditions apply, including rules about who provides the tutoring, and state tax treatment can differ. Parents should confirm with their plan administrator, and your invoice should clearly show your name, session dates and amounts.",
      },
      {
        q: "Should I send separate tutoring invoices for siblings?",
        a: "Either works, so ask the family what they prefer. One combined invoice with a section per child is simpler for parents who pay together, while separate invoices help when different relatives pay for each child or a school or scheme funds one child's lessons. Always show each student's name on the session lines so the family can check dates quickly.",
      },
      {
        q: "What if a parent disputes a session on my tutoring invoice?",
        a: "Check your records first: the lesson date, start and end time, and any messages confirming or cancelling it. Share them calmly with the parent. If you made an error, correct it with a credit on the next invoice or a corrected invoice with a new number, rather than altering the old one. A simple lesson log with dates and topics prevents most disagreements.",
      },
      {
        q: "Should tutors charge for lesson preparation time?",
        a: "Most tutors build normal preparation into their session rate rather than billing it separately. Extra work beyond a regular lesson, such as marking full practice papers, writing a custom revision plan or preparing for an unfamiliar exam specification, can be billed as its own line if the family agreed in advance. Put this in your terms so parents know what the rate covers.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A tutoring invoice template is a simple billing layout private tutors use to charge parents or adult students for lessons. It should show your name and contact details, the person paying, the student's name, the billing period, each session with date, subject, length and rate, any materials or cancellation fees, discounts, the total and how and when to pay. Most tutors send one invoice per student each month.</p>

<p>This guide covers how tutoring billing usually works, what to put on the invoice, how to handle packages, cancellations and discounts, a worked monthly example and tax basics for tutors. You can make a friendly, professional tutor invoice with our <a href="/invoice-generator">free invoice generator</a> in a couple of minutes.</p>

<h2>How tutoring billing works</h2>
<p>Tutors usually choose one of four billing patterns. The right one depends on how regular your students are and how much admin you want to do.</p>
<table><thead><tr><th>Billing pattern</th><th>How it works</th><th>Pros</th><th>Cons</th></tr></thead><tbody>
<tr><td>Per session</td><td>Invoice after each lesson</td><td>Simple for occasional students</td><td>Lots of small invoices to track</td></tr>
<tr><td>Monthly in arrears</td><td>One invoice at month-end listing all sessions</td><td>Least admin; easy for parents</td><td>You wait up to a month to be paid</td></tr>
<tr><td>Monthly in advance</td><td>Invoice at the start of the month for scheduled sessions</td><td>Steady cash flow; fewer no-shows</td><td>Need a policy for credits on missed lessons</td></tr>
<tr><td>Prepaid package</td><td>Sell a block, such as 10 sessions, paid up front</td><td>Commitment and cash up front</td><td>Must track sessions used and an expiry policy</td></tr>
</tbody></table>
<p>Whichever pattern you use, send invoices on a predictable schedule. Our recurring invoices guide explains how to set up a routine you don't have to think about. If you charge by the hour, the principles in <a href="/blog/how-to-invoice-for-hourly-work">how to invoice for hourly work</a> apply too.</p>

<h2>What to include on a tutoring invoice template</h2>
<ul>
<li><strong>Your details:</strong> name or business name, email, phone and, if registered, your tax ID.</li>
<li><strong>Bill to:</strong> the parent or guardian who pays (not the child), with their email and address.</li>
<li><strong>Student name:</strong> essential if a family has more than one child in lessons.</li>
<li><strong>Invoice number:</strong> a unique number for each invoice; our <a href="/tools/invoice-number-generator">invoice number generator</a> can create a simple format such as <code>TUT-2026-034</code>.</li>
<li><strong>Billing period, issue date and due date.</strong></li>
<li><strong>Session lines:</strong> date, subject or focus, length and rate for each lesson.</li>
<li><strong>Extras:</strong> materials, test papers, travel fees for in-home lessons, online platform fees.</li>
<li><strong>Adjustments:</strong> sibling or package discounts, credits for lessons you cancelled.</li>
<li><strong>Payment details:</strong> bank transfer details, payment link or accepted methods.</li>
<li><strong>A short note:</strong> a line about progress or next month's schedule keeps the invoice friendly.</li>
</ul>

<h2>Typical line items for tutors</h2>
<p>Tutoring invoices are usually short, but these lines cover most situations:</p>
<ul>
<li>One-to-one sessions by subject and length, such as "GCSE Maths, 60 min" or "SAT Reading, 90 min".</li>
<li>Group or small-group sessions, priced per student.</li>
<li>Online sessions, if you price them differently from in-person lessons.</li>
<li>Assessment or placement sessions for new students.</li>
<li>Marking of practice papers or essays outside lesson time.</li>
<li>Materials: workbooks, past papers, printing.</li>
<li>Travel fees for lessons at the student's home.</li>
<li>Late cancellation or no-show fees, per your written policy.</li>
<li>Discounts: sibling, package or loyalty discounts as a negative line.</li>
</ul>

<h2>Worked example: a monthly tutoring invoice</h2>
<p>A math tutor charges $60 per hour and bills monthly in arrears. In October 2026 the student had seven one-hour algebra sessions and one 1.5-hour test-prep session, cancelled one session with less than 24 hours' notice (the tutor's policy is a 50% fee), and the tutor bought a practice workbook. The family has two children with the tutor, so a 5% sibling discount applies to tuition only.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Algebra tutoring, 1 hour: 1, 6, 8, 13, 20, 22, 27 Oct (sessions)</td><td>7</td><td>$60.00</td><td>$420.00</td></tr>
<tr><td>SAT math test prep: 29 Oct (hours)</td><td>1.5</td><td>$60.00</td><td>$90.00</td></tr>
<tr><td>Late cancellation, 15 Oct (50% of 1-hour session, per policy)</td><td>1</td><td>$30.00</td><td>$30.00</td></tr>
<tr><td>SAT math practice workbook</td><td>1</td><td>$32.95</td><td>$32.95</td></tr>
<tr><td colspan="3">Subtotal</td><td>$572.95</td></tr>
<tr><td colspan="3">Sibling discount, 5% of tuition ($510.00)</td><td>−$25.50</td></tr>
<tr><td colspan="3"><strong>Total due by 7 November 2026</strong></td><td><strong>$547.45</strong></td></tr>
</tbody></table>
<p>The maths: 7 × $60 = $420.00 and 1.5 × $60 = $90.00, so tuition is $510.00. Adding the $30.00 cancellation fee and the $32.95 workbook gives a subtotal of $572.95. The discount is 5% of $510.00 = $25.50, applied to tuition only, leaving $547.45. Listing each session date lets the parent check it against their calendar in seconds.</p>

<h2>Packages, cancellations and discounts</h2>
<h3>Prepaid packages</h3>
<p>If you sell a package, invoice it once when sold ("10 × 1-hour English sessions, valid until 31 March 2027") and keep a running tally of sessions used. Showing "Sessions used: 4 of 10" in the notes on later receipts or statements prevents confusion. Decide in advance what happens to unused sessions when the package expires or the student stops, and put it in your terms.</p>
<h3>Cancellation policy</h3>
<p>Late cancellations are the most common source of awkward conversations for tutors. A clear written policy (for example "Cancellations with less than 24 hours' notice are charged at 50%") agreed before the first lesson makes the invoice line uncontroversial. Always show the cancellation as a separate line with the date, never hidden in a session total. If you cancel a lesson yourself, credit or reschedule it.</p>
<h3>Discounts</h3>
<p>Show discounts as their own line rather than lowering your rate. It keeps your standard price visible, and makes it easy to end the discount later without seeming to raise prices.</p>

<h2>Tax basics for tutors</h2>
<p>Most private tutors are self-employed, and the main tax obligation is reporting the income. Sales taxes rarely apply, but the details depend on where you work:</p>
<ul>
<li><strong>United States:</strong> most states do not apply sales tax to tutoring services. Self-employed tutors generally report the income on their tax return and may owe self-employment tax; check with the IRS or a tax professional.</li>
<li><strong>United Kingdom:</strong> self-employed tutors usually register for Self Assessment. Private tuition provided by an individual tutor acting independently, in a subject ordinarily taught in schools or universities, is generally exempt from VAT, but tuition through some agencies or in other subjects may be treated differently, so check HMRC guidance or ask an accountant. The <a href="/invoice-generator/uk">UK invoice generator</a> defaults to GBP, and our guide to <a href="/blog/sole-trader-invoice-uk">invoicing as a sole trader in the UK</a> covers the required details.</li>
<li><strong>No company needed:</strong> in many countries you can invoice in your own name. See how to invoice without a business for what to include.</li>
</ul>

<h2>Online tutoring, adult learners and agencies</h2>
<p>The same tutoring invoice template adapts easily to other teaching setups, with a few tweaks:</p>
<ul>
<li><strong>Online tutoring.</strong> Note "online" on each session line and state the time zone if your students are abroad. For international families, state the currency clearly and agree who pays any transfer or conversion fees before the first lesson.</li>
<li><strong>Adult learners.</strong> When the student pays for themselves, bill them directly. If an employer pays for language or professional exam coaching, the employer's finance team may need a purchase order reference, their company name as the bill-to party and a tax ID on your invoice.</li>
<li><strong>Schools and organizations.</strong> Schools that hire you for intervention groups or exam workshops usually pay on longer terms and want an invoice per term or per month listing groups, dates and hours. Ask for their invoicing requirements before you start.</li>
<li><strong>Agencies and platforms.</strong> If an agency or tutoring platform books and bills the family, you normally invoice the agency for your sessions (or the platform pays you automatically) rather than invoicing the family. Read your agreement, since some agencies forbid direct billing of their clients.</li>
</ul>

<h2>Tips for getting paid on time by families</h2>
<ol>
<li><strong>Agree terms before the first lesson.</strong> Put your rate, billing schedule, due date and cancellation policy in a short written agreement or welcome email.</li>
<li><strong>Invoice on the same day every month.</strong> Parents budget better when your invoice arrives predictably.</li>
<li><strong>Make paying easy.</strong> Include bank details or a payment link on the invoice; our guide to how to send an invoice includes email wording you can adapt.</li>
<li><strong>Send a receipt.</strong> Some parents need proof of payment for childcare benefits or employer schemes; see our <a href="/blog/payment-receipt-template">payment receipt template</a>.</li>
<li><strong>Follow up warmly.</strong> A friendly nudge usually works; our guide on how to ask for payment politely has scripts that won't strain the relationship.</li>
</ol>
<p>A calm, friendly design suits tutoring well: the soft <a href="/invoice-templates/lavender">Lavender template</a> feels approachable while staying professional.</p>

<p>Running regular childcare rather than lessons? The daycare invoice template covers weekly tuition and the details parents need for tax purposes.</p>

<h2>Create your tutoring invoice now</h2>
<p>A clear tutoring invoice template saves you admin and gives families no reason to delay payment. Open the generator with <a href="/invoice-generator/usa">US presets</a>, choose the clean <a href="/invoice-templates/ocean">Ocean template</a>, add your sessions and extras, and download a PDF to send to parents today.</p>
`,
  },
  {
    slug: "catering-invoice-template",
    title: "Catering Invoice Template: Per-Person Pricing, Deposits & Tax",
    description:
      "Free catering invoice template guide: bill per-person menus, staffing, rentals, service charges, deposits and sales tax, with a worked wedding catering example.",
    category: "industry-invoices",
    date: "2026-10-22",
    author: "Invoice Creator Editorial Team",
    related: ["deposit-invoice", "sales-tax-on-invoices-us"],
    faqs: [
      {
        q: "What should a catering invoice include?",
        a: "A catering invoice should include the event name, date, venue and guaranteed guest count, menu items with per-person or per-item prices, staffing hours, rentals, service charges, tax, deposits already paid, the balance due and the due date.",
      },
      {
        q: "Is a service charge the same as a tip on a catering invoice?",
        a: "No. A mandatory service charge is part of the price the client agreed to pay, while a tip is voluntary. In the US the two are often treated differently for sales tax and payroll purposes, so label them clearly and check your state's rules.",
      },
      {
        q: "How much deposit do caterers usually ask for?",
        a: "Deposits vary by caterer and event size, and are set in the catering contract. Many caterers take a deposit to reserve the date and a further payment closer to the event, with the balance due before or shortly after the event.",
      },
      {
        q: "What is a guaranteed guest count?",
        a: "The guaranteed guest count is the final number of guests the client confirms by a deadline before the event. The client is usually billed for at least that number even if fewer people attend, and for actual numbers if more attend.",
      },
      {
        q: "Do caterers charge sales tax?",
        a: "In many US states, catered food and related charges are subject to sales tax, and service charges may be taxable too. In the UK, catering is generally standard-rated for VAT. Rules vary, so confirm with your tax authority or accountant.",
      },
      {
        q: "How should caterers set a per-person price?",
        a: "Start with your food cost per guest for the menu, then add labor, equipment, transport, overhead and profit. Many caterers aim to keep food cost at a set share of the per-person price, but the right share depends on your menu and service style. Price staffing, rentals and service charges separately so clients can see exactly what the per-person rate covers.",
      },
      {
        q: "What happens to a catering deposit if the event is cancelled?",
        a: "That depends on your contract. Many catering contracts make the deposit non-refundable because the date was reserved and other bookings turned away, and some scale cancellation fees by how close to the event it is cancelled. Local consumer law can limit what you keep if it far exceeds your actual loss. Send a statement showing the deposit, any fee retained and any refund due.",
      },
      {
        q: "Should caterers charge for menu tastings?",
        a: "Many caterers charge for tastings, especially for large events, then credit the fee against the final invoice if the client books. Some offer tastings free only after the contract is signed. Whatever you choose, state it in your proposal and show it on the invoice, either as its own line or as a credit on the final bill, such as 'Tasting fee credit, 12 Aug 2026'.",
      },
      {
        q: "Do I need a sales tax permit to cater events?",
        a: "In US states that tax catered food, you generally need a seller's permit or sales tax registration before collecting tax, and you must file returns on the schedule your state sets. Events in another state or city may carry different rates or rules. Show your permit number on invoices where your state expects it, and check with your state revenue department before your first event.",
      },
      {
        q: "Can I charge a fee if the client changes the menu late?",
        a: "Yes, if your contract sets a deadline for menu changes and explains the fee. Late changes can waste ingredients already bought and require extra prep, so many caterers charge for wasted food plus any price difference. Show it as a separate line with the date the change was requested, and confirm the cost with the client in writing before you invoice it.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A catering invoice template is a billing layout caterers use to charge clients for food and event services. It should show the event details and guaranteed guest count, menu items priced per person or per item, staffing hours, equipment and linen rentals, any service charge, sales tax, deposits already received, the balance due and the due date. Because most catering is billed in stages, the invoice should always make clear what has been paid and what remains.</p>

<p>This guide covers how catering billing works from quote to final invoice, what to include, typical line items, a worked wedding example with deposit and tax, and how service charges and tax are commonly handled. You can create a polished catering invoice with our <a href="/invoice-generator">free invoice generator</a> and download it as a PDF.</p>

<h2>How catering billing works</h2>
<p>Catering is rarely a single invoice. A typical event goes through several documents:</p>
<ol>
<li><strong>Quote or proposal:</strong> the menu, estimated guest count and pricing. See invoice vs quotation for how the two differ.</li>
<li><strong>Contract and deposit invoice:</strong> the client signs and pays a deposit to secure the date.</li>
<li><strong>Interim payment:</strong> some caterers take a second payment closer to the event.</li>
<li><strong>Final count:</strong> the client confirms the guaranteed guest count by a deadline, often one to two weeks before.</li>
<li><strong>Final invoice:</strong> the full event cost, less all payments received, with the balance due before or shortly after the event.</li>
</ol>
<p>Our <a href="/blog/deposit-invoice">deposit invoice</a> guide explains how to bill the first stage, and how to show deposits on the final bill.</p>

<h2>What to include on a catering invoice template</h2>
<table><thead><tr><th>Section</th><th>What to show</th></tr></thead><tbody>
<tr><td>Your business</td><td>Name, address, phone, email, tax or sales tax permit number where applicable</td></tr>
<tr><td>Client</td><td>Name or company, billing address, contact on the day</td></tr>
<tr><td>Event details</td><td>Event name, date, venue, start and end times, service style (buffet, plated, family-style)</td></tr>
<tr><td>Guest count</td><td>Guaranteed count and, on the final invoice, actual count if higher</td></tr>
<tr><td>Menu</td><td>Package or items with per-person or per-item prices</td></tr>
<tr><td>Staffing</td><td>Number of servers, bartenders or chefs, hours and hourly rate</td></tr>
<tr><td>Rentals and extras</td><td>Linens, tableware, glassware, equipment, delivery, cake cutting</td></tr>
<tr><td>Charges and tax</td><td>Service charge, gratuity if any, sales tax</td></tr>
<tr><td>Payments</td><td>Deposits and interim payments received with dates</td></tr>
<tr><td>Balance and terms</td><td>Balance due, due date, payment methods, cancellation terms</td></tr>
</tbody></table>
<p>Give the deposit invoice and the final invoice separate numbers (our <a href="/tools/invoice-number-generator">invoice number generator</a> can set up a format like <code>CAT-2026-0087</code>) and reference the deposit invoice number on the final bill.</p>

<h2>Typical catering line items</h2>
<ul>
<li><strong>Menu packages</strong> priced per person, such as "Buffet dinner package: 2 mains, 3 sides, salad, bread".</li>
<li><strong>Per-item food</strong> such as platters, passed appetizers, desserts or late-night snacks.</li>
<li><strong>Beverage service:</strong> soft drinks, coffee and tea, bar packages per person or per hour, where licensed.</li>
<li><strong>Staffing:</strong> servers, bartenders, chefs and event captain by the hour, often with a minimum.</li>
<li><strong>Rentals:</strong> linens, china, flatware, glassware, chafing dishes, tables and chairs.</li>
<li><strong>Delivery, setup and breakdown</strong> fees, and travel fees for distant venues.</li>
<li><strong>Cake cutting or corkage fees</strong> when the client supplies their own cake or wine.</li>
<li><strong>Service charge:</strong> a percentage, typically of food and beverage.</li>
<li><strong>Tax</strong> on taxable items.</li>
</ul>

<h2>Worked example: final wedding catering invoice</h2>
<p>A caterer serves a wedding on 14 November 2026 with a guaranteed count of 120 guests. The contract sets an 18% service charge on food, and the client paid a $2,500 deposit when booking. In this example, sales tax of 8% applies to the full subtotal including the service charge. Your state's rules may differ.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Buffet dinner package (per guest)</td><td>120</td><td>$48.00</td><td>$5,760.00</td></tr>
<tr><td>Passed appetizers, 4 varieties (per guest)</td><td>120</td><td>$9.50</td><td>$1,140.00</td></tr>
<tr><td>Servers: 5 staff × 6 hours (staff hours)</td><td>30</td><td>$35.00</td><td>$1,050.00</td></tr>
<tr><td>Bartenders: 2 staff × 5 hours (staff hours)</td><td>10</td><td>$45.00</td><td>$450.00</td></tr>
<tr><td>Linen, china and glassware rental (package)</td><td>1</td><td>$640.00</td><td>$640.00</td></tr>
<tr><td colspan="3">Subtotal</td><td>$9,040.00</td></tr>
<tr><td colspan="3">Service charge, 18% of food ($6,900.00)</td><td>$1,242.00</td></tr>
<tr><td colspan="3">Sales tax, 8% of $10,282.00</td><td>$822.56</td></tr>
<tr><td colspan="3">Event total</td><td>$11,104.56</td></tr>
<tr><td colspan="3">Less: deposit received 2 June 2026 (invoice CAT-2026-0041)</td><td>−$2,500.00</td></tr>
<tr><td colspan="3"><strong>Balance due by 7 November 2026</strong></td><td><strong>$8,604.56</strong></td></tr>
</tbody></table>
<p>The maths: food is $5,760.00 + $1,140.00 = $6,900.00. Staffing is 30 × $35 = $1,050.00 and 10 × $45 = $450.00. The subtotal is $6,900.00 + $1,050.00 + $450.00 + $640.00 = $9,040.00. The service charge is 18% of $6,900.00 = $1,242.00. Tax is 8% of ($9,040.00 + $1,242.00) = 8% of $10,282.00 = $822.56. The event total is $11,104.56, and after the $2,500.00 deposit the balance is $8,604.56. You can check tax on your own figures with our <a href="/tools/sales-tax-calculator">sales tax calculator</a>.</p>

<h2>Service charges, gratuities and sales tax</h2>
<p>This is the part of catering invoicing that most often causes confusion, so label everything precisely.</p>
<ul>
<li><strong>Service charge vs gratuity.</strong> A mandatory service charge written into the contract is part of the price. A gratuity or tip is voluntary and decided by the client. In the US, the IRS generally treats mandatory service charges paid to staff as wages rather than tips, which affects payroll. Don't call a mandatory charge a "gratuity" on the invoice.</li>
<li><strong>Sales tax.</strong> Many US states tax catered food, and some also tax mandatory service charges, rentals and delivery, while voluntary tips are usually not taxable. Treatment of staffing charges varies. Our guide to <a href="/blog/sales-tax-on-invoices-us">sales tax on invoices in the US</a> covers the general principles; check your state's specific rules or ask an accountant.</li>
<li><strong>VAT.</strong> In the UK, catering services are generally standard-rated for VAT, so VAT-registered caterers charge VAT on food and service. Check HMRC guidance for your situation.</li>
<li><strong>Licensing.</strong> Alcohol service usually requires the right license or permit, and some caterers can only provide bar staff rather than sell alcohol. Bill only what your license allows.</li>
</ul>

<h2>Corporate catering and drop-off orders</h2>
<p>Not every catering job is a full-service event. Office lunches, boxed meals and drop-off platters are billed more like a product sale, and corporate clients have their own expectations:</p>
<ul>
<li><strong>Itemize by order.</strong> List each item with quantity and unit price ("Boxed lunch, turkey and avocado, 18 × $16.50"), plus delivery and any packaging or disposables fee.</li>
<li><strong>Reference the order.</strong> Include the order date, delivery date and time, delivery address and the name of the person who ordered, so the company's accounts team can match the invoice to an internal request or purchase order.</li>
<li><strong>Consolidate regular orders.</strong> For clients who order weekly, agree to a monthly statement-style invoice listing every order with its date and amount, instead of dozens of small invoices.</li>
<li><strong>Agree payment terms.</strong> Businesses often expect 14 or 30 days to pay, unlike private event clients who pay before the day. Decide what credit you are comfortable giving, and take card payment at order time for new or occasional customers.</li>
<li><strong>Note dietary labels.</strong> Labeling vegetarian, vegan or allergen-free items on the invoice and delivery note helps the client confirm they received what they ordered.</li>
</ul>

<h2>Changes after the final invoice</h2>
<p>Events change. If the actual guest count exceeded the guarantee, issue a supplementary invoice for the extra guests at the agreed per-person rate. If you need to refund or reduce something after the invoice was issued (for example a rental item that never arrived), issue a <a href="/blog/credit-note-guide">credit note</a> rather than editing the original invoice, so your records stay consistent. Lower actual attendance usually doesn't reduce the bill below the guaranteed count, which is exactly why the guarantee exists; make sure your contract says so.</p>

<h2>Tips to protect your cash flow as a caterer</h2>
<ul>
<li><strong>Never buy food on credit for an unpaid event.</strong> Time your interim payment so it covers ingredient costs.</li>
<li><strong>Set the final balance due before the event</strong> where possible, so you are not chasing payment after the party. Our guide to <a href="/blog/invoice-due-date">invoice due dates</a> explains how to set and state them.</li>
<li><strong>Put cancellation terms in the contract</strong> and repeat them on the deposit invoice.</li>
<li><strong>Agree late terms up front.</strong> If a corporate client pays late, our guide to <a href="/blog/late-payment-fees">late payment fees</a> explains how to apply agreed charges.</li>
<li><strong>Match the design to the event.</strong> Weddings and private events suit a refined layout such as the <a href="/invoice-templates/elegant">Elegant template</a>; corporate lunches suit something plainer.</li>
</ul>

<p>If you operate as an independent catering business, consult <a href="/blog/freelancer-invoice-guide">The Freelancer's Invoice Guide</a> for proven strategies on deposits and follow-ups.</p>

<p>If you plan the whole event rather than just the food, the <a href="/blog/event-planner-invoice-template">event planner invoice template</a> covers retainers and vendor pass-through costs.</p>

<h2>Create your catering invoice now</h2>
<p>A detailed catering invoice template keeps deposits, guest counts and tax clear from booking to the last plate. Open the generator with <a href="/invoice-generator/usa">US presets</a>, choose the warm <a href="/invoice-templates/sunset">Sunset template</a>, add your menu, staffing and payments, and download a PDF ready to send.</p>
`,
  },
];
