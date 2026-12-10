import type { PostDraft } from "../blog";

export const FINANCE_ADVANCED_POSTS: PostDraft[] = [
  {
    slug: "remittance-advice",
    title: "Remittance Advice: What It Is, Template and Example",
    description:
      "What a remittance advice is, the fields a remittance advice template needs, how it links payments to invoice numbers, ACH remittance data and a worked example.",
    category: "invoicing-basics",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["payment-receipt-template", "statement-of-account"],
    faqs: [
      {
        q: "What is a remittance advice?",
        a: "A remittance advice is a note a customer sends to a supplier to say a payment has been made and which invoices it covers. It usually lists the invoice numbers, the amount paid against each, any discounts or deductions, the payment date and the payment reference.",
      },
      {
        q: "Is a remittance advice the same as a receipt?",
        a: "No. A remittance advice is sent by the payer to explain a payment they made. A receipt is sent by the seller to confirm a payment was received. They often describe the same payment from opposite sides.",
      },
      {
        q: "Is a remittance advice proof of payment?",
        a: "Not on its own. It shows that the payer says they sent money, but the supplier should confirm the funds actually arrived in their bank account before marking invoices as paid. A bank confirmation or the bank statement is stronger evidence.",
      },
      {
        q: "Who sends a remittance advice?",
        a: "The customer or payer sends it, usually from their accounts payable team or software, to the supplier's accounts receivable contact. Small businesses that don't receive one can ask customers to include invoice numbers in the payment reference instead.",
      },
      {
        q: "What does ACH remittance mean?",
        a: "ACH remittance is information sent with an ACH bank payment that explains what the payment is for, such as invoice numbers and amounts. It can travel in addenda records attached to the payment itself or be emailed separately as a remittance advice.",
      },
      {
        q: "What does remittance address mean on an invoice?",
        a: "A remittance address is the address where the customer should send payment, which can differ from your office or registered address. Businesses that receive checks often use a separate mailing address or a bank lockbox that processes payments for them. If you have one, label it clearly as the remit-to address on your invoice so checks and remittance slips do not go to the wrong place.",
      },
      {
        q: "Is a remittance advice legally required?",
        a: "Generally no. It is a business courtesy and a practical matching tool, not a document most laws require. Many larger customers send one automatically from their accounts payable systems, and some suppliers ask for one in their payment terms. If your customers do not send them, ask them to quote the invoice number as the payment reference so you can still match each payment quickly.",
      },
      {
        q: "How long after a remittance advice does the money arrive?",
        a: "It depends on the payment method. Remittance advices are often sent on the day the payer releases the payment, and a US ACH credit typically settles within one or two banking days, or the same day if sent as Same Day ACH. Wires usually arrive the same day, while checks take as long as the post plus your bank's clearing time. Confirm the funds in your bank before marking invoices paid.",
      },
      {
        q: "What is an electronic remittance advice in healthcare?",
        a: "In US healthcare billing, an electronic remittance advice (ERA) is the electronic explanation an insurer sends a provider showing what was paid on each claim, any adjustments with reason codes, and what the patient still owes. It uses the HIPAA standard X12 835 format, so practice management software can post payments automatically. Providers usually have to enroll for ERAs with each payer separately.",
      },
      {
        q: "Can a remittance advice be used instead of an invoice?",
        a: "No. An invoice is the seller's request for payment and, in VAT and GST countries, usually the document that supports the buyer's tax claim. A remittance advice only explains a payment the buyer has already made. If a supplier has not invoiced you, ask for an invoice before paying, and keep the invoice and your remittance advice together in your records.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A remittance advice is a document a customer sends to a supplier to explain a payment: which invoices it pays, how much goes to each, any discounts, credits or deductions taken, the payment date, method and reference. It lets the supplier match money in the bank to the right invoices. It is sent by the payer, unlike a receipt, which the seller issues.</p>

<p>If you have ever received a single bank transfer for an odd amount and spent an hour working out which invoices it covered, you already know why a remittance advice matters. This guide explains what a remittance advice is, what fields a remittance advice template needs, how it ties to invoice numbers, how ACH remittance works, and what to do when customers don't send one. It starts with your own invoices: clear, unique numbers from our <a href="/invoice-generator">free invoice generator</a> make every payment easier to match.</p>

<h2>What is a remittance advice?</h2>
<p>To "remit" is to send money. A remittance advice (also called a remittance slip, payment advice or remittance) is the note that goes with, or follows, that money. It can be:</p>
<ul>
<li>an email or PDF from the customer's accounts payable system,</li>
<li>a tear-off slip at the bottom of an invoice or statement that the customer returns with a check,</li>
<li>structured data attached to an electronic bank payment, or</li>
<li>a line in a supplier portal showing what was paid.</li>
</ul>
<p>Whatever the format, its job is the same: tell the supplier exactly what the payment is for so they can apply it correctly in accounts receivable.</p>

<h2>Remittance advice vs invoice vs receipt</h2>
<table><thead><tr><th>Document</th><th>Sent by</th><th>When</th><th>Purpose</th></tr></thead><tbody>
<tr><td>Invoice</td><td>Seller</td><td>After delivery or on agreed dates</td><td>Requests payment</td></tr>
<tr><td>Statement of account</td><td>Seller</td><td>Periodically</td><td>Summarizes open invoices and payments</td></tr>
<tr><td>Remittance advice</td><td>Buyer</td><td>When payment is made</td><td>Explains what the payment covers</td></tr>
<tr><td>Payment receipt</td><td>Seller</td><td>After payment arrives</td><td>Confirms payment received</td></tr>
</tbody></table>
<p>For the seller's side of the paperwork, see our guides to the <a href="/blog/statement-of-account">statement of account</a> and the <a href="/blog/payment-receipt-template">payment receipt template</a>.</p>

<h2>What to include in a remittance advice template</h2>
<p>Whether you are designing one for your own payments or telling customers what you need from them, these are the fields that matter.</p>
<table><thead><tr><th>Field</th><th>Example</th><th>Why it matters</th></tr></thead><tbody>
<tr><td>Payer name and account number with the supplier</td><td>Northgate Dental Group, customer #C-0182</td><td>Identifies who paid, even if the bank shows a parent company name</td></tr>
<tr><td>Payee (supplier) name</td><td>Brightline Supplies LLC</td><td>Confirms the right recipient</td></tr>
<tr><td>Payment date</td><td>October 20, 2026</td><td>Helps locate the deposit</td></tr>
<tr><td>Payment method</td><td>ACH credit, wire, check, card</td><td>Tells the supplier where to look</td></tr>
<tr><td>Payment reference</td><td>ACH trace number or check number</td><td>Links the advice to the bank entry</td></tr>
<tr><td>Invoice numbers paid</td><td>INV-2026-041, -044, -047</td><td>The heart of the document</td></tr>
<tr><td>Original amount of each invoice</td><td>$3,200.00</td><td>Shows the starting point</td></tr>
<tr><td>Discounts taken</td><td>2% early payment discount</td><td>Explains why less was paid</td></tr>
<tr><td>Credit notes applied</td><td>CN-2026-006</td><td>Links credits to invoices</td></tr>
<tr><td>Deductions or short payments with reasons</td><td>Damaged item withheld, $45.00</td><td>Flags a dispute early</td></tr>
<tr><td>Amount paid per invoice and total</td><td>$7,342.50</td><td>Must equal the bank deposit</td></tr>
<tr><td>Contact for queries</td><td>ap@example.com</td><td>Who to ask if something doesn't match</td></tr>
</tbody></table>

<h2>Worked example: a remittance advice covering three invoices</h2>
<p>A customer pays three invoices in one ACH transfer of $7,342.50. Without a remittance advice the supplier would see only that figure. With one, it looks like this:</p>
<table><thead><tr><th>Invoice</th><th>Invoice amount</th><th>Adjustment</th><th>Paid</th></tr></thead><tbody>
<tr><td>INV-2026-041</td><td>$3,200.00</td><td>None</td><td>$3,200.00</td></tr>
<tr><td>INV-2026-044</td><td>$2,850.00</td><td>2% early payment discount, −$57.00</td><td>$2,793.00</td></tr>
<tr><td>INV-2026-047</td><td>$1,500.00</td><td>Credit note CN-2026-006, −$150.50</td><td>$1,349.50</td></tr>
<tr><td colspan="3"><strong>Total ACH payment, October 20, 2026</strong></td><td><strong>$7,342.50</strong></td></tr>
</tbody></table>
<p>The maths: $3,200.00 + ($2,850.00 − $57.00) + ($1,500.00 − $150.50) = $3,200.00 + $2,793.00 + $1,349.50 = $7,342.50. The supplier can now mark all three invoices as settled, check the discount was earned under the early payment discount terms, and confirm the credit note matches.</p>

<h2>How remittance advice ties to invoice numbers</h2>
<p>A remittance advice is only as good as the invoice numbers behind it. If two invoices share a number, or a customer can't tell your invoice number from your PO reference, matching breaks down.</p>
<ul>
<li><strong>Use unique, sequential invoice numbers</strong> with a consistent format, such as INV-2026-041. Our <a href="/tools/invoice-number-generator">invoice number generator</a> builds one for you, and the <a href="/blog/invoice-numbering-system">invoice numbering guide</a> explains why gaps and duplicates cause trouble.</li>
<li><strong>Put the invoice number near the top</strong> and repeat it in the payment instructions: "Please quote INV-2026-041 as your payment reference."</li>
<li><strong>Include the customer's PO number</strong> if they use one, because their AP system often pays by PO. See PO numbers on invoices.</li>
<li><strong>Number credit notes separately</strong> (CN-...) so a remittance can reference them unambiguously.</li>
</ul>

<h2>ACH remittance: how payment details travel with the money</h2>
<p>In the US, many business payments go by ACH. ACH payments can carry remittance information in <strong>addenda records</strong> attached to the payment:</p>
<ul>
<li><strong>CCD+</strong> (Cash Concentration or Disbursement plus addenda) carries one short addenda record, enough for an invoice number or two.</li>
<li><strong>CTX</strong> (Corporate Trade Exchange) can carry many addenda records, typically formatted as an EDI 820 payment and remittance transaction, so a single payment can explain hundreds of invoices.</li>
</ul>
<p>The catch for small businesses is that many bank statements and online banking screens don't show addenda data by default. Ask your bank whether you can see or download ACH remittance details, or ask customers to email a remittance advice as well. Our guide to <a href="/blog/ach-vs-wire-transfer">ACH vs wire transfers</a> explains the payment types themselves. Wires and international transfers usually have only a short free-text reference field, so a separate remittance email is more important there.</p>

<h2>Recording a remittance in your books</h2>
<p>Once the money has arrived in your bank, the remittance advice tells you how to record it. In the example above, the credit note had already reduced the receivable when it was issued, so the three invoices had an open balance of $3,200.00 + $2,850.00 + $1,349.50 = $7,399.50. The entry for the payment is:</p>
<table><thead><tr><th>Account</th><th>Debit</th><th>Credit</th></tr></thead><tbody>
<tr><td>Bank</td><td>$7,342.50</td><td></td></tr>
<tr><td>Sales discounts (early payment)</td><td>$57.00</td><td></td></tr>
<tr><td>Accounts receivable</td><td></td><td>$7,399.50</td></tr>
</tbody></table>
<p>Debits of $7,342.50 + $57.00 = $7,399.50 equal the credit, and all three invoices now show zero. If you use a spreadsheet rather than accounting software, mark each invoice as paid with the date and payment reference from the remittance advice. Our bookkeeping basics guide explains these entries in more detail.</p>

<h2>What to do when customers don't send remittance advice</h2>
<ol>
<li><strong>Ask for it in your terms.</strong> A line on the invoice such as "Please email remittance advice to accounts@yourbusiness.com" costs nothing.</li>
<li><strong>Ask for the invoice number as the payment reference.</strong> Many small customers pay from online banking and will happily type it.</li>
<li><strong>Match by amount and date</strong> when no reference is given, then confirm with the customer before applying it.</li>
<li><strong>Apply unidentified payments to the oldest invoice</strong> only if your terms allow it and the customer agrees; otherwise hold it as unapplied cash until confirmed.</li>
<li><strong>Send a statement</strong> after applying payments so the customer can see how you allocated them.</li>
</ol>

<h2>Handling short payments and deductions</h2>
<p>When the amount paid is less than the invoice and the remittance advice lists a deduction, treat it as a query rather than a write-off. Check whether the deduction is valid (an agreed discount, a credit note, a returned item). If it is, record it properly with a credit note; if not, raise it with the customer promptly. Our guide to resolving an <a href="/blog/invoice-dispute">invoice dispute</a> covers the next steps. Unexplained short payments left on the ledger are one of the main reasons aging reports drift out of date.</p>

<h2>Beware fake remittance advice emails</h2>
<p>"Remittance advice" is a favorite subject line for phishing emails, because finance teams expect them and open attachments without thinking. Be wary of unexpected remittance emails from unknown senders, attachments that ask you to enable macros or log in to view, and any message that comes with a request to change bank details. Always confirm the payment in your own bank account rather than trusting the email. Our guide to <a href="/blog/invoice-scams">invoice scams</a> explains how these frauds work and how to check.</p>

<h2>Creating your own remittance advice</h2>
<p>If you pay suppliers and your bank doesn't generate one, a simple remittance advice can be a short email or PDF with the fields above. Many businesses reuse an invoice layout for it: change the title to "Remittance Advice", list the supplier's invoice numbers as lines, show any adjustments and the total paid, and add the payment reference. You can build that layout in the <a href="/invoice-generator?template=minimal">invoice generator using the minimal template</a> and export it as a PDF.</p>

<h2>Next step</h2>
<p>Add one line to your invoice template today: "Please quote the invoice number as your payment reference and email remittance advice to [your address]." Then check that every invoice you send has a unique number, so the next payment you receive can be matched in seconds.</p>
`,
  },
  {
    slug: "invoice-scams",
    title: "Invoice Scam Warning Signs: Spot a Fake Invoice",
    description:
      "How to spot an invoice scam or fake invoice: business email compromise, fake PayPal invoices, bank detail fraud, how to verify and what to do if you paid.",
    category: "payments",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["how-to-send-paypal-invoice"],
    faqs: [
      {
        q: "How can I tell if an invoice is fake?",
        a: "Check whether you actually ordered the goods or services, whether the sender's email address and domain exactly match the supplier you know, and whether the bank details match the ones on file. Pressure to pay urgently, new bank details and unfamiliar company names are strong warning signs. When in doubt, call the supplier on a number you already have.",
      },
      {
        q: "What is a fake PayPal invoice scam?",
        a: "Scammers use PayPal's real invoicing or money request feature to send an invoice for a purchase you never made, often with a note telling you to call a phone number if you didn't authorize it. The phone number connects to the scammer, who tries to get remote access, card details or a payment. Don't pay or call; log in to PayPal directly and report it.",
      },
      {
        q: "What is business email compromise?",
        a: "Business email compromise (BEC) is a fraud in which criminals hack or impersonate a supplier's, executive's or client's email to trick a business into sending money to the wrong account. A typical version is an email from a real supplier's address saying their bank details have changed.",
      },
      {
        q: "What should I do if I paid a fake invoice?",
        a: "Contact your bank immediately and ask it to recall the payment and contact the receiving bank. In the US, file a complaint with the FBI's Internet Crime Complaint Center at ic3.gov and report it to the FTC at ReportFraud.ftc.gov. Speed matters, because recovery becomes less likely once the money is moved on.",
      },
      {
        q: "Can I get my money back after paying a scam invoice?",
        a: "Sometimes, especially if you report it to your bank within hours or a few days. Banks can try to recall wires and ACH payments, and the FBI's Recovery Asset Team works with banks to freeze funds in some domestic cases. There is no guarantee, which is why verification before paying matters most.",
      },
      {
        q: "Where do I report an invoice scam in the UK?",
        a: "In England, Wales and Northern Ireland, report it to Report Fraud, the national service run by the City of London Police that replaced Action Fraud in December 2025, either online at reportfraud.police.uk or by phone. In Scotland, report it to Police Scotland on 101. Contact your bank first, though, because a fast call gives you the best chance of stopping the money.",
      },
      {
        q: "Will my bank refund me if I paid a fake invoice in the UK?",
        a: "Possibly. Since 7 October 2024, UK payment firms must reimburse most victims of authorised push payment scams made by Faster Payments or CHAPS, up to £85,000 per claim. The rules cover consumers, micro-enterprises and small charities, so larger businesses may not qualify. Exceptions apply, for example for gross negligence. Report the scam quickly and ask your bank how its reimbursement process works.",
      },
      {
        q: "What is Confirmation of Payee?",
        a: "Confirmation of Payee is a UK name-checking service. When you set up a new payee, your bank checks the name you entered against the account holder's name for that sort code and account number, and tells you whether it matches, nearly matches or does not match. A no-match result on a supplier's new bank details is a strong reason to stop and call the supplier on a number you already have.",
      },
      {
        q: "Can scammers send invoices that look like they come from my email address?",
        a: "Yes. Criminals can spoof your display name or sender address, register a lookalike domain, or use your real account if they have stolen the password. Turn on multi-factor authentication, and ask your email provider or IT support to set up SPF, DKIM and DMARC records for your domain, which help receiving mail servers reject forged messages. Warn your clients quickly if you suspect someone is impersonating you.",
      },
      {
        q: "Do I have to pay an invoice for something I never ordered?",
        a: "Generally no. An invoice on its own does not create a debt; there has to be an agreement to buy. Do not pay, click links or call numbers on the invoice. Check your purchase orders and contracts, ask whoever handles that supplier, and contact the company using details you find independently. If it is fake, report it and keep a copy in case further demands arrive.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An invoice scam tricks a business into paying a fake invoice or sending a real payment to a criminal's account. Watch for invoices for things you didn't order, emails announcing new bank details, slightly misspelled sender addresses and pressure to pay fast. Before paying any changed or unfamiliar details, call the supplier on a number you already have. If you've paid, contact your bank immediately.</p>

<p>Invoice fraud works because paying invoices is routine. A fake invoice that looks like the real thing, arrives at a busy moment and asks for a plausible amount can slip through even careful businesses. This guide explains the common types of invoice scam, the warning signs, how to verify bank detail changes and exactly what to do if you have already paid. It also covers how to make your own invoices harder to fake, starting with consistent invoices from our <a href="/invoice-generator">free invoice generator</a>.</p>

<h2>Common types of invoice scam</h2>
<h3>1. Business email compromise and bank detail changes</h3>
<p>Business email compromise (BEC) is the most damaging version. Criminals either break into a real supplier's or client's email account or register a lookalike domain, then send a message that looks entirely normal: "We've changed banks, please update our details before paying the attached invoice." Because the invoice amount, project and even the email thread can be real, nothing looks out of place except the bank account. The FBI's Internet Crime Complaint Center (IC3) has consistently listed BEC among the costliest frauds reported to it each year, with billions of dollars in reported losses. Its <a href="https://www.ic3.gov/CrimeInfo/BEC" target="_blank" rel="noopener noreferrer">guidance on business email compromise</a> explains the pattern.</p>
<h3>2. Fake invoices for services you never ordered</h3>
<p>The FTC warns small businesses about invoices for things like tech support, domain registration, directory listings or search engine optimization that were never ordered. Some impersonate well-known companies; some carry "past due" notices to rush you. Others are phishing in disguise, designed to get someone to click a link or open an attachment. See the <a href="https://consumer.ftc.gov/consumer-alerts/2026/05/run-small-business-pay-your-bills-not-scammers" target="_blank" rel="noopener noreferrer">FTC's alert on fake invoices for small businesses</a>.</p>
<h3>3. Fake PayPal invoice scams</h3>
<p>Here, scammers use PayPal's genuine invoicing or money request feature, so the email really does come from PayPal. The invoice is for a purchase you didn't make (often a laptop, crypto or antivirus subscription), and the seller's note says something like "If you didn't authorize this, call our support line." The number belongs to the scammer, who will try to get you to install remote access software, share card details or "refund" them. The invoice is not a charge: nothing is taken until you pay it. Log in to PayPal by typing the address yourself, and report the invoice. Our guide on <a href="/blog/how-to-send-paypal-invoice">how to send a PayPal invoice</a> shows what a genuine one looks like.</p>
<h3>4. Phishing "remittance advice" and invoice attachments</h3>
<p>Emails titled "Invoice attached" or "Remittance advice" with a link or attachment that asks you to log in or enable content are a common route to stolen passwords, which then enable BEC. A real <a href="/blog/remittance-advice">remittance advice</a> never needs your login.</p>
<h3>5. Overpayment scams on the seller side</h3>
<p>If you sell, watch for a "customer" who overpays by check or card and asks you to refund the difference by wire or gift card. The original payment later bounces or is charged back, and your refund is gone.</p>

<h2>Invoice scam warning signs</h2>
<table><thead><tr><th>Red flag</th><th>What to check</th></tr></thead><tbody>
<tr><td>New or changed bank details</td><td>Always verify by phone using a number from your own records, not the email</td></tr>
<tr><td>Sender address slightly different</td><td>Compare letter by letter: rn vs m, .co vs .com, extra hyphens</td></tr>
<tr><td>Urgency or secrecy</td><td>"Pay today or service stops", "keep this confidential"</td></tr>
<tr><td>Goods or services you didn't order</td><td>Match to a purchase order or contract</td></tr>
<tr><td>Bank account in a different name or country</td><td>The account name should match the supplier's legal name</td></tr>
<tr><td>Unusual payment method</td><td>Gift cards, crypto or a personal account for a business payment</td></tr>
<tr><td>Invoice number out of sequence or format</td><td>Compare with previous invoices from that supplier</td></tr>
<tr><td>Phone number in a PayPal or app invoice note</td><td>Don't call; contact the platform directly</td></tr>
<tr><td>Request comes from an executive by email only</td><td>Confirm in person or by a known phone number</td></tr>
</tbody></table>

<h2>How to verify a bank detail change</h2>
<p>This single control stops most BEC losses. Make it a written rule that nobody can skip:</p>
<ol>
<li><strong>Never act on bank changes received by email alone,</strong> even from a known address. The account may be compromised.</li>
<li><strong>Call the supplier on a number you already have</strong>, from your records, a past invoice or their official website, not from the email or attached letter.</li>
<li><strong>Speak to someone you know</strong>, and ask them to confirm the new account number and name, rather than reading it out to them.</li>
<li><strong>Get a second person to approve</strong> the change in your payment system.</li>
<li><strong>Log the check:</strong> date, who you spoke to, number called.</li>
<li><strong>Be extra wary after a change.</strong> Watch the first payment to the new account and confirm with the supplier that it arrived.</li>
</ol>
<h3>Worked example: a check that saves $18,400</h3>
<p>A design studio is due to pay a printer's invoice for $18,400. The day before, an email arrives from the printer's real address, in the same thread as the original quote, with a "corrected" invoice for the same $18,400 and new bank details. Everything matches except the account. The studio's rule says call before paying any new details, so the bookkeeper rings the printer's number from last year's invoice. The printer has not changed banks: its email was hacked. The studio pays the original account, and the printer changes its passwords and warns other customers. Total cost of the check: one five-minute call.</p>

<h2>What to do if you paid a fake invoice</h2>
<p>Act within hours, not days. The faster you report, the better the chance of stopping the money.</p>
<ol>
<li><strong>Call your bank's fraud line immediately.</strong> Ask it to recall or reverse the payment and to contact the receiving bank. The FBI recommends asking for a recall as soon as fraud is discovered.</li>
<li><strong>File a complaint with IC3</strong> at ic3.gov if you are in the US, with all the payment details (amount, date, receiving bank and account). The FBI's Recovery Asset Team works with banks to try to freeze funds in some domestic transfer cases.</li>
<li><strong>Report to the FTC</strong> at ReportFraud.ftc.gov, and forward phishing emails to reportphishing@apwg.org, as the FTC suggests.</li>
<li><strong>If you paid through PayPal or another app,</strong> report it to the platform right away and ask for a reversal.</li>
<li><strong>If you paid by card,</strong> call your card issuer and dispute the charge.</li>
<li><strong>Secure your email.</strong> Change passwords, turn on multi-factor authentication, check for forwarding rules you didn't create and tell your IT provider.</li>
<li><strong>Tell the real supplier,</strong> since its systems or customers may also be targeted, and keep paying it only to verified details.</li>
<li><strong>Keep every record:</strong> emails with full headers, invoices, bank confirmations and call notes.</li>
</ol>
<p>Outside the US, contact your bank first and then your national fraud reporting service or police.</p>

<h2>Controls that prevent invoice fraud</h2>
<ul>
<li><strong>Purchase orders and matching.</strong> Only pay invoices that match an approved PO and a delivery. See our <a href="/blog/purchase-order-template">purchase order template</a> guide.</li>
<li><strong>Approved supplier list</strong> with verified bank details, changed only through the call-back process.</li>
<li><strong>Two people</strong> for new suppliers, bank changes and large payments.</li>
<li><strong>Multi-factor authentication</strong> on email and banking.</li>
<li><strong>Payment limits and positive pay</strong> or payee name checks if your bank offers them.</li>
<li><strong>Staff awareness</strong>: a short briefing on the patterns in this article.</li>
</ul>
<p>These controls are part of good accounts payable practice, not just security.</p>

<h2>How to protect your clients from fake invoices in your name</h2>
<p>If you send invoices, criminals may impersonate you to your customers. Make it harder:</p>
<ul>
<li><strong>Keep your bank details consistent</strong> and in the same place on every invoice. Our guide to bank details on an invoice covers what to show.</li>
<li><strong>Add a line such as:</strong> "We will never change our bank details by email. Please call us on [number] to confirm any change."</li>
<li><strong>Use a consistent invoice number format</strong> from a tool like our <a href="/tools/invoice-number-generator">invoice number generator</a>, so out-of-sequence fakes stand out.</li>
<li><strong>Use one recognizable design.</strong> A consistent template, such as the <a href="/invoice-generator?template=corporate">corporate template</a>, makes an odd-looking invoice easier for clients to question.</li>
<li><strong>Tell clients in advance</strong> if you genuinely change banks, by phone as well as in writing.</li>
<li><strong>Protect your email account</strong> with strong, unique passwords and multi-factor authentication.</li>
</ul>
<p>Note that a PDF can be edited by anyone who has it, so these steps reduce risk rather than eliminate it. Verification by phone remains the strongest control.</p>

<h2>Next step</h2>
<p>Write a one-paragraph payment policy today: no bank detail changes without a call-back to a known number, and two approvals for new suppliers and large payments. Share it with everyone who can pay invoices, and add the "we will never change bank details by email" line to your own invoice template.</p>
`,
  },
];
