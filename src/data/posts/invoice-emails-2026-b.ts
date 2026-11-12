import type { PostDraft } from "../blog";

export const INVOICE_EMAILS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "invoice-received-acknowledgement-email",
    title: "Invoice Received Acknowledgement Email Templates",
    description:
      "Invoice received acknowledgement email templates for AP teams: confirm receipt, give an expected payment date, flag missing details, plus a receipt log example.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "invoice-approval-request-email",
      "accounts-payable-process",
      "request-missing-invoice-from-supplier",
    ],
    faqs: [
      {
        q: "How do you acknowledge receipt of an invoice by email?",
        a: "Reply to the supplier confirming the invoice number, amount and date received, and say what happens next, such as approval and the expected payment date. For example: \"We confirm receipt of invoice 4471 for 2,760.00 on 12 November. It is with the budget holder for approval and is scheduled for payment on 3 December.\" Keep it short and factual so it does not read as a commitment beyond your terms.",
      },
      {
        q: "Does acknowledging an invoice mean I agree to pay it?",
        a: "Not by itself, if you word it carefully. Confirming receipt is different from confirming the invoice is correct. Phrases such as \"subject to approval\" or \"we will review it against the purchase order\" make clear that you have only received it. If you later find an error, raise it promptly with the supplier rather than letting the invoice sit unpaid without explanation.",
      },
      {
        q: "Why do suppliers ask for invoice acknowledgement?",
        a: "Suppliers want to know the invoice reached the right person, because lost invoices are a common cause of late payment. In some situations the date the customer receives the invoice also matters legally; for example, UK guidance says that where no payment date is agreed, a business payment is late 30 days after the customer receives the invoice or the goods or service, whichever is later.",
      },
      {
        q: "Should I acknowledge every invoice I receive?",
        a: "Many small businesses acknowledge only new suppliers, large invoices or invoices where the supplier asks. Larger AP teams often send automatic acknowledgements from a shared inbox or their AP software. Whatever you choose, always reply when an invoice is missing information, because a quick note at receipt is much better than a supplier discovering the problem only when payment does not arrive.",
      },
      {
        q: "What should an invoice acknowledgement say if details are missing?",
        a: "Confirm receipt, list exactly what is missing, and explain that the invoice cannot be processed until it is fixed. For example: \"Invoice 4471 does not show our purchase order number. Please reissue it with PO-2215 so we can match and approve it.\" Name the specific field rather than saying the invoice is invalid, and give a contact for questions.",
      },
    ],
    content: `
<p>An invoice received acknowledgement email is a short reply from the customer's accounts team confirming that a supplier's invoice has arrived, and saying what happens next. It reassures the supplier, cuts down on "did you get my invoice?" chasers, and is the best moment to flag a missing purchase order or wrong address before the invoice stalls. The templates below cover routine receipts, incomplete invoices, wrong recipients and automatic replies.</p>

<h2>What an invoice acknowledgement should and should not do</h2>
<p>A good acknowledgement confirms facts: which invoice you received, when, and the amount shown. It can also share the expected payment date and the approval steps. What it should not do is promise payment unconditionally before the invoice has been checked. "Received and scheduled for payment on 3 December, subject to approval" is clearer and safer than "All good, we will pay it".</p>
<p>The receipt date can matter. Under UK guidance, if a business and its customer have not agreed a payment date, payment is late 30 days after the customer receives the invoice or the goods or service, whichever is later (<a href="https://www.gov.uk/late-commercial-payments-interest-debt-recovery" target="_blank" rel="noopener noreferrer">GOV.UK: late commercial payments</a>). Recording the date you received each invoice keeps both sides clear on when it falls due.</p>

<h2>Information to include</h2>
<ul>
<li><strong>Supplier invoice number</strong> and invoice date, exactly as shown.</li>
<li><strong>Amount and currency.</strong></li>
<li><strong>Date received</strong> by your accounts team.</li>
<li><strong>Your reference</strong>, such as a purchase order or internal document number.</li>
<li><strong>Next step</strong>: matching, approval, or a query.</li>
<li><strong>Expected payment date</strong> based on your terms and payment runs, if known.</li>
<li><strong>Contact</strong> for follow-up questions.</li>
</ul>

<h2>Invoice received acknowledgement email templates</h2>

<h3>1. Standard acknowledgement</h3>
<p><em>Subject: Received: invoice BIT-4471 from Brightline IT</em></p>
<p>Dear Brightline accounts team,<br>We confirm receipt of invoice BIT-4471, dated 3 November 2026, for USD 2,760.00, received on 5 November. It has been matched to PO-2215 and sent for approval. Subject to approval, it is scheduled for payment on 3 December in line with our 30-day terms.<br>Kind regards,<br>Ellie Grant, Accounts Payable</p>

<h3>2. Short acknowledgement</h3>
<p>Hi Ravi, thanks, invoice INV-3051 for USD 6,500.00 received today. It is with Laura for approval and should be paid in our 28 November run. Ellie</p>

<h3>3. Acknowledgement with missing PO number</h3>
<p>Hi Coastal Facilities team,<br>We have received invoice CF-0921 for USD 1,150.00, dated 7 November. Unfortunately it does not show a purchase order number, and our system cannot process invoices without one. Please reissue the invoice with PO-2251, keeping the same invoice number and date, and send it to ap@company.example. Once we receive it, it will go straight to approval.<br>Ellie, Accounts Payable</p>

<h3>4. Acknowledgement with incorrect company details</h3>
<p>Hello,<br>Thank you for invoice PS-3307, received on 10 November. It is addressed to "Harbor Media Inc", but our legal entity is "Harbor Media Group LLC", 220 Pier Street, Portland. Please reissue it with the correct name and address so our auditors can accept it. No other changes are needed.<br>Regards,<br>Accounts Payable</p>

<h3>5. Invoice sent to the wrong person</h3>
<p>Hi Tom, thanks for sending invoice NW-778. I have forwarded it to our accounts payable team at ap@company.example, who process all supplier invoices. For future invoices, please send them directly to that address so they are logged on the day you send them.</p>

<h3>6. Acknowledgement that a query has been raised</h3>
<p>Hi Atlas accounts team,<br>We have received invoice AG-5520 for USD 18,600.00. The approver has a question about line 3 (on-site support, 24 hours), as the timesheet we hold shows 20 hours. I will come back to you by 20 November once we have checked. The rest of the invoice is not in question.<br>Ellie</p>

<h3>7. Automatic reply from an AP inbox</h3>
<p>Thank you for your email. This confirms that your message and any attached invoices have been received by Accounts Payable. Invoices are processed within 5 working days. Please make sure each invoice shows our PO number and is sent as a separate PDF. For payment status queries, reply to this email quoting your invoice number.</p>

<h3>8. Acknowledging receipt and confirming payment date to a new supplier</h3>
<p>Hi Maya,<br>Welcome aboard, and thank you for your first invoice, MW-001 for USD 900.00. We pay approved invoices every Thursday, so with 30-day terms this one will be paid on 10 December. Your bank details were verified by phone on 6 November as part of our supplier setup.<br>Ellie</p>

<h2>Sample invoice receipt log</h2>
<p>Recording each acknowledgement in a simple log gives you a dated trail of what arrived and when it is due:</p>
<table><thead><tr><th>Received</th><th>Supplier</th><th>Invoice</th><th>Amount</th><th>PO</th><th>Status</th><th>Due</th></tr></thead><tbody>
<tr><td>5 Nov</td><td>Brightline IT</td><td>BIT-4471</td><td>2,760.00</td><td>PO-2215</td><td>Approval sent</td><td>3 Dec</td></tr>
<tr><td>7 Nov</td><td>Coastal Facilities</td><td>CF-0921</td><td>1,150.00</td><td>Missing</td><td>Returned for PO</td><td>-</td></tr>
<tr><td>10 Nov</td><td>Atlas Group</td><td>AG-5520</td><td>18,600.00</td><td>PO-2198</td><td>Query on line 3</td><td>10 Dec</td></tr>
</tbody></table>
<p>The due date follows your agreed terms. For BIT-4471, dated 3 November on 30-day terms, the due date is 3 November + 30 days = 3 December.</p>

<h2>How to handle incoming invoices, step by step</h2>
<ol>
<li><strong>Use one invoice inbox</strong> and tell suppliers about it during <a href="/blog/vendor-onboarding-checklist">vendor onboarding</a>.</li>
<li><strong>Log each invoice</strong> the day it arrives with the received date.</li>
<li><strong>Check the basics</strong>: legal name, PO number, tax, totals, bank details.</li>
<li><strong>Acknowledge</strong> using one of the templates above, flagging any problem.</li>
<li><strong>Send for approval</strong> with an <a href="/blog/invoice-approval-request-email">invoice approval request email</a>.</li>
<li><strong>Pay and confirm</strong> with a <a href="/blog/remittance-advice">remittance advice</a> so the supplier can match the payment.</li>
</ol>
<p>The whole sequence is part of the <a href="/blog/accounts-payable-process">accounts payable process</a>. If you expected an invoice that never arrives, our template for <a href="/blog/request-missing-invoice-from-supplier">requesting a missing invoice from a supplier</a> covers the opposite problem.</p>

<h2>Useful phrases for invoice acknowledgements</h2>
<table><thead><tr><th>Situation</th><th>Phrase</th></tr></thead><tbody>
<tr><td>Simple receipt</td><td>"We confirm receipt of invoice [number] for [amount], received on [date]."</td></tr>
<tr><td>Not yet checked</td><td>"It will now be reviewed against our purchase order and sent for approval."</td></tr>
<tr><td>Payment timing</td><td>"Subject to approval, it is scheduled for payment on [date]."</td></tr>
<tr><td>Missing details</td><td>"We are unable to process it until it shows [field]. Please reissue it with the same invoice number."</td></tr>
<tr><td>Query on part</td><td>"We have a question about line [x]; the rest of the invoice is not in question."</td></tr>
<tr><td>Wrong address</td><td>"For future invoices, please send them directly to [AP email]."</td></tr>
</tbody></table>
<p>Phrases to avoid include "this is fine" and "we will definitely pay on Friday" before the invoice has been checked, and "your invoice is wrong" without saying which part.</p>

<h2>If you are the supplier: when no acknowledgement arrives</h2>
<p>Suppliers can use the same idea in reverse. If a new client has not confirmed receipt within three to five working days, send a short check: "Could you confirm that invoice INV-3051 for USD 6,500.00, sent on 2 November, reached your accounts team?" That one question finds lost invoices weeks before the due date, when the problem is easy to fix. It is far more effective than discovering on day 31 that the invoice went to someone who left the company. Ask for the correct accounts email at the same time and save it for future invoices.</p>

<h2>Acknowledgements and early payment discounts</h2>
<p>If a supplier offers a discount for early payment, such as 2% within 10 days, the acknowledgement is a good place to confirm whether you intend to take it. "We will pay within the discount period, on 15 November, at USD 4,704.00 (4,800.00 less 2%)" avoids a later dispute over a short payment. Note the discount deadline in your receipt log as well as the due date, because missing it is a direct cost: on a 4,800.00 invoice, a 2% discount is worth 96.00.</p>

<h2>Variations for different businesses</h2>
<p><strong>Freelancers and small businesses receiving invoices from subcontractors:</strong> a one-line reply is enough. "Got it, thanks. I'll pay on Friday" builds trust with small suppliers who rely on prompt payment.</p>
<p><strong>Larger AP teams:</strong> automate the acknowledgement from the AP inbox and send personal replies only for problems.</p>
<p><strong>Public sector and large corporate buyers:</strong> suppliers often submit through a portal that confirms receipt automatically, so email acknowledgements are mainly for invoices outside that system.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Promising payment before approval</strong> and then having to retract it.</li>
<li><strong>Saying an invoice is "invalid"</strong> without explaining which field is wrong.</li>
<li><strong>Asking for a new invoice number</strong> for a simple correction, which can confuse both ledgers.</li>
<li><strong>Not logging the received date</strong>, which makes later payment disputes harder to settle.</li>
<li><strong>Acknowledging invoices that change bank details</strong> without verifying the change by phone using a number you already hold.</li>
</ul>

<p>If you are a supplier, the easiest invoice to acknowledge is one that already shows the customer's PO number and legal name. Create one in our <a href="/invoice-generator">invoice generator</a> at no cost, with no account needed, and send it as a PDF.</p>
`,
  },
  {
    slug: "apology-email-wrong-invoice",
    title: "Apology Email for a Late or Wrong Invoice",
    description:
      "Apology email for a wrong or late invoice: 8 templates for billing errors, overcharges, duplicates and delays, plus how to correct the invoice properly.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "how-to-correct-an-invoice",
      "reply-to-invoice-query",
      "credit-memo-vs-credit-note",
    ],
    faqs: [
      {
        q: "How do I apologise for sending the wrong invoice?",
        a: "Acknowledge the error in one sentence, explain what was wrong without excuses, and tell the client exactly what to do with the incorrect invoice. Then send the correction, either a credit note and new invoice or a corrected copy, depending on your process. For example: \"Invoice INV-1042 showed 20 hours instead of 12. Please disregard it; I have attached credit note CN-014 and corrected invoice INV-1043.\"",
      },
      {
        q: "Should I edit and resend the original invoice or issue a credit note?",
        a: "If the client has not recorded the invoice and you are not VAT or GST registered, some businesses simply cancel and reissue it with a note. Once an invoice has been sent and recorded, or where VAT or GST is involved, the cleaner route is a credit note that cancels all or part of the original, followed by a new invoice if needed. This keeps your invoice numbering complete and your tax records accurate.",
      },
      {
        q: "How do I apologise for a late invoice?",
        a: "Keep it brief and focus on making payment easy. Apologise once for the delay, confirm the invoice details, and if the delay shortens the client's payment window, offer the normal terms from the date you sent it. For example: \"Apologies that this invoice for October is reaching you late. Payment is due 30 days from today, on 12 December.\"",
      },
      {
        q: "What if the client already paid the wrong invoice?",
        a: "If they overpaid, apologise and offer a choice: a refund of the difference or a credit applied to their next invoice. State the exact amount, show the calculation and confirm in writing which option they chose. If they underpaid because of your error, issue a supplementary invoice or debit note for the difference and give them normal payment terms for it.",
      },
      {
        q: "Do I need to apologise for an invoice error at all?",
        a: "A short apology is good practice when the mistake was yours, because it costs the client time to process and correct. It does not need to be long or emotional. One clear sentence, a quick fix and steps to prevent it recurring usually matter more to a client than elaborate wording. If the client was responsible for the error, you can simply explain the correction without apologising.",
      },
    ],
    content: `
<p>You sent an invoice with the wrong amount, the wrong client name, or two weeks after the work finished. An apology email for a wrong or late invoice should do three things quickly: own the mistake in one sentence, tell the client what to do with the incorrect invoice, and deliver the correction. The eight templates below cover the most common billing errors, and the guide explains how to fix the invoice itself so your records stay clean.</p>

<h2>The three parts of a good billing apology</h2>
<ol>
<li><strong>Acknowledge</strong>: name the error precisely. "Invoice INV-1042 showed 20 hours instead of 12" is better than "there was a mistake".</li>
<li><strong>Instruct</strong>: tell the client whether to ignore, delete or keep the original, and whether they need to do anything in their system.</li>
<li><strong>Correct</strong>: attach the corrected document and restate the right amount and due date.</li>
</ol>
<p>Avoid long explanations of how the error happened, blaming software or colleagues, and over-apologising. Clients mostly want to know what they owe now.</p>

<h2>Correcting the invoice: credit note or reissue?</h2>
<p>The email is the easy part. The invoice correction needs to follow a method that keeps your numbering and tax records consistent. Our guide on <a href="/blog/how-to-correct-an-invoice">how to correct an invoice</a> covers every option in detail; this summary matches common errors to fixes.</p>
<table><thead><tr><th>Error</th><th>Usual fix</th></tr></thead><tbody>
<tr><td>Typo in client address, invoice not yet recorded</td><td>Send a corrected copy with the same number, clearly marked as corrected</td></tr>
<tr><td>Overcharge (wrong hours, rate or quantity)</td><td>Issue a <a href="/blog/credit-note-guide">credit note</a> for the difference, or credit in full and reissue</td></tr>
<tr><td>Undercharge</td><td>Issue a supplementary invoice or debit note for the difference</td></tr>
<tr><td>Wrong client entirely</td><td>Credit note to cancel in full, then new invoice to the right client</td></tr>
<tr><td>Same invoice sent twice</td><td>Confirm which number stands; cancel the other</td></tr>
<tr><td>Invoice created in error, never sent</td><td><a href="/blog/how-to-void-an-invoice">Void the invoice</a> in your records, keeping the number</td></tr>
</tbody></table>
<p>For VAT-registered UK businesses, HMRC's general VAT guide explains how to adjust VAT through credit notes when the value of a supply changes (<a href="https://www.gov.uk/guidance/vat-guide-notice-700" target="_blank" rel="noopener noreferrer">VAT Notice 700, section 18</a>). This is general information, not tax advice; check the rules for your country or ask an accountant. The difference between a <a href="/blog/credit-memo-vs-credit-note">credit memo and a credit note</a> is mostly terminology, but use the term your client's AP team expects.</p>

<h2>Worked example: overcharged hours</h2>
<p>A consultant billed 20 hours at 95.00 instead of 12 hours. The client has already logged the invoice.</p>
<table><thead><tr><th>Document</th><th>Calculation</th><th>Amount</th></tr></thead><tbody>
<tr><td>Original invoice INV-1042</td><td>20 h x 95.00</td><td>1,900.00</td></tr>
<tr><td>Correct charge</td><td>12 h x 95.00</td><td>1,140.00</td></tr>
<tr><td>Credit note CN-014 (refers to INV-1042)</td><td>1,900.00 - 1,140.00</td><td>-760.00</td></tr>
<tr><td><strong>Net amount the client owes</strong></td><td>1,900.00 - 760.00</td><td><strong>1,140.00</strong></td></tr>
</tbody></table>
<p>If the client had already paid 1,900.00, they would be owed 760.00, which you can refund or set against their next invoice.</p>

<h2>Apology email templates for a wrong or late invoice</h2>

<h3>1. Overcharge (credit note)</h3>
<p><em>Subject: Correction to invoice INV-1042: credit note attached</em></p>
<p>Hi Sam,<br>I am sorry: invoice INV-1042 billed 20 hours for March, but the correct figure is 12 hours. I have attached credit note CN-014 for USD 760.00, which reduces the balance on INV-1042 to USD 1,140.00. The due date of 2 April is unchanged. Apologies for the extra step on your side.<br>Best regards,<br>Ana</p>

<h3>2. Wrong client name or address</h3>
<p>Hi Priya,<br>Apologies, invoice INV-2001 was addressed to your previous company name. Attached is a corrected copy with the same number and amount, addressed to Northgate Business Park Ltd. Please replace the earlier version in your records. Nothing else has changed.<br>Tom</p>

<h3>3. Invoice sent to the wrong client</h3>
<p>Dear Mr Hughes,<br>Earlier today I sent you invoice INV-5121 in error; it was intended for another client. Please delete it and do not pay it. I have cancelled it with a credit note on our side, and your correct invoice, INV-5120, is attached. I apologise for the confusion.<br>Jamie Park</p>

<h3>4. Duplicate invoice sent</h3>
<p>Hi Kate,<br>You received invoice INV-1063 twice this week, once on Monday and again today as INV-1064, because of a sending error on my side. Please process INV-1063 only; INV-1064 has been cancelled. Sorry for any confusion. Our guide to <a href="/blog/duplicate-invoice-copy">duplicate invoice copies</a> explains how we label genuine copies in future.<br>Ben</p>

<h3>5. Undercharge (supplementary invoice)</h3>
<p>Hi David,<br>I owe you an apology and an explanation. Invoice INV-1078 left out the stock photography licence we agreed on 2 October (USD 180.00). I have attached a separate invoice, INV-1080, for that amount only, with the usual 30-day terms. I am sorry it was not on the original.<br>Sara</p>

<h3>6. Wrong tax rate</h3>
<p>Hi Omar,<br>Invoice INV-0981 applied VAT at the wrong rate. I have issued credit note CN-021 cancelling it in full and attached a replacement, INV-0985, for AED 3,675.00 (3,500.00 plus 5% VAT of 175.00). Please process the replacement only. My apologies.<br>Noor</p>

<h3>7. Late invoice</h3>
<p>Hi Lena,<br>Please accept my apologies for the delay in sending this invoice for the work completed in September. Invoice INV-4110 for USD 2,250.00 is attached. To be fair to you, payment is due 30 days from today, on 12 December, rather than from the completion date.<br>Mike</p>

<h3>8. Client already paid the wrong amount</h3>
<p>Hi Sam,<br>Thank you for paying invoice INV-1042 so quickly. Unfortunately it overstated the hours, so you paid USD 760.00 more than you owed. I have issued credit note CN-014. Would you prefer a refund of USD 760.00 to your account, or for it to be deducted from April's invoice? Either is fine on my side.<br>Ana</p>

<h2>How to handle an invoice mistake, step by step</h2>
<ol>
<li><strong>Confirm the error</strong> against the contract, timesheet or delivery note.</li>
<li><strong>Choose the correction method</strong> from the table above.</li>
<li><strong>Create the documents</strong>: credit note, corrected invoice or supplementary invoice. Our <a href="/invoice-generator">invoice generator</a> lets you produce a clean replacement in minutes.</li>
<li><strong>Send the apology email</strong> with all documents attached in one message.</li>
<li><strong>Update your records</strong> so your ledger shows original, credit and replacement linked by reference.</li>
<li><strong>Fix the cause</strong>: a template error, a wrong saved rate or a missing review step. Keep your <a href="/blog/invoice-numbering-system">invoice numbering system</a> intact throughout.</li>
</ol>
<p>If the client spotted the mistake before you did, the first reply sets the tone; see how to <a href="/blog/reply-to-invoice-query">reply to an invoice query</a> for wording that works before you have checked the facts.</p>

<h2>Should you apologise by phone first?</h2>
<p>For small errors, email alone is fine and gives the client a written record. For bigger ones, such as an invoice sent to the wrong client, a large overcharge, or an error the client has already paid, a short call first shows you take it seriously. Keep the call brief, explain the fix and say the documents are on their way, then send the email immediately so the AP team has the paperwork. Never rely on the call alone: the client accounts team needs the credit note and corrected invoice in writing.</p>

<h2>Apology phrases to use and avoid</h2>
<table><thead><tr><th>Use</th><th>Avoid</th><th>Why</th></tr></thead><tbody>
<tr><td>"I am sorry: invoice INV-1042 showed the wrong hours."</td><td>"Sorry for any inconvenience this may have caused."</td><td>Specific beats generic</td></tr>
<tr><td>"Please disregard INV-5121 and do not pay it."</td><td>"Please ignore the previous email."</td><td>Names the exact document</td></tr>
<tr><td>"The corrected total is USD 1,140.00, due 2 April."</td><td>"The figures should be right now."</td><td>States the outcome</td></tr>
<tr><td>"I have added a second check before invoices go out."</td><td>"This will never happen again."</td><td>A real fix, not a promise</td></tr>
<tr><td>"Our system applied last year's rate."</td><td>"My assistant messed it up."</td><td>Owns the mistake without blame</td></tr>
</tbody></table>

<h2>A pre-send checklist to prevent billing errors</h2>
<p>Most invoice mistakes come from a handful of fields. Check these before every send:</p>
<ul>
<li><strong>Client legal name and address</strong> match the contract or PO.</li>
<li><strong>Quantities and hours</strong> match the timesheet or delivery note.</li>
<li><strong>Rates</strong> match the current agreement, especially after a price change.</li>
<li><strong>Tax rate</strong> is right for the client's location and the type of supply.</li>
<li><strong>Deposits and earlier payments</strong> have been deducted.</li>
<li><strong>Invoice number</strong> is the next in sequence and not reused.</li>
<li><strong>Recipient email</strong> is the client's billing address, not another client with a similar name.</li>
</ul>
<p>A two-minute check against this list costs far less than an apology email, a credit note and a delayed payment.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Silently sending a "new" invoice</strong> with no explanation, which can lead to both being paid.</li>
<li><strong>Deleting the wrong invoice</strong> from your records and leaving a numbering gap.</li>
<li><strong>Changing the amount on an invoice already recorded</strong> instead of crediting it.</li>
<li><strong>Restarting payment terms without saying so</strong>, or failing to extend them when the delay was yours.</li>
<li><strong>Over-explaining</strong>: one sentence of apology is enough.</li>
</ul>

<p>Fewer errors start with a clear template. Build your next invoice in our <a href="/invoice-generator">invoice generator</a>, which totals each line for you and exports a PDF, with no sign-up required.</p>
`,
  },
  {
    slug: "reply-to-invoice-query",
    title: "How to Reply to an Invoice Query From a Client",
    description:
      "How to reply to an invoice query from a client: email templates for questions on hours, prices, tax, missing PO numbers and duplicates, with a worked example.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "invoice-dispute",
      "apology-email-wrong-invoice",
      "invoice-received-acknowledgement-email",
    ],
    faqs: [
      {
        q: "How quickly should I reply to an invoice query?",
        a: "Acknowledge it the same working day if you can, even if the full answer takes longer. A two-line holding reply such as \"Thanks, I am checking the timesheet and will come back to you by Thursday\" keeps the invoice moving. Slow replies often turn a simple question into a late payment, because the client's AP team will hold the invoice until the query is closed.",
      },
      {
        q: "What is the difference between an invoice query and an invoice dispute?",
        a: "A query is a question: the client wants an explanation, a document or a small correction before paying. A dispute is a disagreement: the client says the charge is wrong or the work was not delivered as agreed and refuses to pay all or part of it. Most disputes start as queries, so a fast, factual answer to the query is the best way to prevent one.",
      },
      {
        q: "Should I ask the client to pay the undisputed part of the invoice?",
        a: "Yes, it is reasonable to ask. If the query concerns one line, for example 4 hours of a 40-hour invoice, ask the client to pay the rest while you resolve the question. Some businesses issue a credit note for the queried line and rebill it later once agreed, which lets the AP system approve the remainder without waiting.",
      },
      {
        q: "What documents should I send with my reply?",
        a: "Send whatever proves the charge: the signed quote or contract clause for price questions, timesheets for hours, delivery notes or proof of delivery for goods, approved change orders for extras, and a statement of account for balance questions. Attach only what answers the question, and refer to page or line numbers so the client can check quickly.",
      },
      {
        q: "How do I reply if the client is right and the invoice is wrong?",
        a: "Thank them for spotting it, confirm the error in one sentence and send the correction straight away, usually a credit note and, if needed, a replacement invoice. Do not argue over small amounts or delay the fix to check other lines unless there is reason to. A quick, gracious correction protects the relationship and gets the rest of the invoice paid.",
      },
    ],
    content: `
<p>A client emails: "Can you explain line 3 on this invoice?" How you reply to an invoice query decides whether you are paid on time or the invoice sits on hold for weeks. The best reply acknowledges the question quickly, answers it with evidence, states clearly what the client owes and what happens next, and corrects the invoice immediately if the client turns out to be right.</p>

<p>This guide gives you a reply framework, templates for the most common invoice queries and a worked example showing how to split a queried invoice so the undisputed amount can still be paid.</p>

<h2>Common types of invoice query</h2>
<table><thead><tr><th>Query</th><th>What usually answers it</th></tr></thead><tbody>
<tr><td>"Why is the price higher than the quote?"</td><td>Approved change order, variation email, or price clause</td></tr>
<tr><td>"We expected fewer hours."</td><td>Timesheet with dates and tasks; see our <a href="/blog/timesheet-template">timesheet template</a></td></tr>
<tr><td>"What is this charge?"</td><td>A plain-language description and the contract reference</td></tr>
<tr><td>"The invoice has no PO number."</td><td>Reissue a corrected copy with the PO</td></tr>
<tr><td>"Why is tax charged?" or "Wrong tax rate"</td><td>Your tax registration and the rate that applies</td></tr>
<tr><td>"Have we already paid this?"</td><td>A <a href="/blog/statement-of-account">statement of account</a> showing payments and open items</td></tr>
<tr><td>"Can we have a copy?"</td><td>A copy of the original, clearly labelled; see <a href="/blog/duplicate-invoice-copy">duplicate invoice copy</a></td></tr>
</tbody></table>

<h2>A four-step framework for replying</h2>
<ol>
<li><strong>Acknowledge the same day.</strong> Thank them, restate the question and give a date for the full answer.</li>
<li><strong>Check the facts</strong> against the contract, quote, timesheets and delivery records before replying in substance.</li>
<li><strong>Answer with evidence</strong>, not opinion. Attach the document and point to the exact line.</li>
<li><strong>Close the loop</strong>: state the amount now due, the due date, and whether anything is being corrected.</li>
</ol>

<h2>Templates: how to reply to an invoice query</h2>

<h3>1. Holding reply</h3>
<p>Hi Laura,<br>Thanks for your question about line 3 on invoice INV-3051. I am checking the timesheet and will reply in full by Thursday 14 November. If the rest of the invoice is fine, it would help if it could continue through approval in the meantime.<br>Ravi</p>

<h3>2. Hours questioned, and the invoice is correct</h3>
<p>Hi Laura,<br>Thanks for your patience. Line 3 covers 16 hours of data migration between 6 and 10 October. The attached timesheet breaks this down by day and task, and the extra 6 hours above the estimate were approved by Mark in his email of 7 October (also attached). The invoice total of USD 6,500.00 is therefore correct and due on 2 December. Happy to walk through it on a call if useful.<br>Ravi</p>

<h3>3. Price higher than the quote</h3>
<p>Hi Rachel,<br>The invoice is GBP 480.00 above quote Q-311 because of the additional drainage work on 28 October. You approved this as variation V-02 by email that day; I have attached a copy. All other lines match the quote exactly.<br>Daniel</p>

<h3>4. The client is right</h3>
<p>Hi Sam,<br>You are right, thank you for catching it. Line 2 should have been 12 hours, not 20. I have attached credit note CN-014 for USD 760.00, which brings the balance on INV-1042 to USD 1,140.00. The due date is unchanged.<br>Ana</p>
<p>For more wording when the error is yours, see our <a href="/blog/apology-email-wrong-invoice">apology email for a wrong invoice</a>.</p>

<h3>5. Missing PO number</h3>
<p>Hi Accounts team,<br>Thanks for letting me know. Attached is a corrected copy of invoice CF-0921, with the same number, date and amount, now showing PO-2251. Please replace the earlier version with this one.<br>Coastal Facilities</p>

<h3>6. Tax question</h3>
<p>Hi Omar,<br>We charge VAT because we are VAT registered (TRN shown at the top of the invoice), and our services are standard rated at 5%. The VAT on INV-0981 is 3,500.00 x 5% = 175.00, giving a total of AED 3,675.00. Let me know if your team needs our tax registration certificate.<br>Noor</p>

<h3>7. "Have we already paid this?"</h3>
<p>Hi Kate,<br>I have attached your statement of account. Payments of USD 320.00 (INV-1061) and USD 480.00 (INV-1062) were received on 3 and 10 November, thank you. INV-1063 for USD 960.00 is the only open item, due 14 November.<br>Ben</p>

<h3>8. Partial agreement: pay the undisputed amount</h3>
<p>Hi James,<br>I have looked into line 3 (on-site support) on invoice AG-5520. Our records show 24 hours, while yours show 20, and I am confirming with the engineer. So the rest of the invoice is not held up, I have issued credit note CN-033 for the 4 queried hours (4 x 150.00 = 600.00). The balance of USD 18,000.00 can be approved now, and I will rebill the 4 hours separately if our records are confirmed.<br>Atlas Group accounts</p>

<h2>Worked example: splitting a queried invoice</h2>
<p>Template 8 in numbers. The client queries 4 of the 24 hours billed for on-site support:</p>
<table><thead><tr><th>Line</th><th>Calculation</th><th>Amount (USD)</th></tr></thead><tbody>
<tr><td>Hardware supply</td><td>Agreed</td><td>12,000.00</td></tr>
<tr><td>Installation</td><td>Agreed</td><td>3,000.00</td></tr>
<tr><td>On-site support</td><td>24 h x 150.00</td><td>3,600.00</td></tr>
<tr><td><strong>Invoice AG-5520 total</strong></td><td>12,000 + 3,000 + 3,600</td><td><strong>18,600.00</strong></td></tr>
<tr><td>Credit note CN-033 (queried hours)</td><td>4 h x 150.00</td><td>-600.00</td></tr>
<tr><td><strong>Undisputed amount to approve now</strong></td><td>18,600.00 - 600.00</td><td><strong>18,000.00</strong></td></tr>
</tbody></table>
<p>Waiting for the 600.00 question to be resolved would have held up 18,000.00. Splitting it keeps cash flowing. If the hours are confirmed, a new invoice for 600.00 follows; if not, the credit stands.</p>

<h2>Queries about missing invoice details</h2>
<p>Some queries are not about the amount at all but about whether the invoice contains what the client's AP team or auditors need. In the UK, GOV.UK lists what an invoice must include: a unique invoice number, your business name, address and contact details, the customer's name and address, a clear description of what you are charging for, the supply date, the invoice date, the amount for each item, any VAT and the total owed. VAT-registered businesses selling to other VAT-registered businesses need a full VAT invoice with more detail (<a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">GOV.UK: invoices, what they must include</a>). Other countries have their own lists.</p>
<p>If a query says a required detail is missing, the fix is a corrected copy or a credit note and replacement, not an argument. This is general information, not tax advice.</p>

<h2>Phrases that keep the conversation calm</h2>
<ul>
<li>"Thanks for checking this. I will look into it today."</li>
<li>"Here is the breakdown behind line 3, with the timesheet attached."</li>
<li>"You are right about the rate; I have corrected it below."</li>
<li>"So the rest of the invoice is not held up, could the undisputed amount be approved now?"</li>
<li>"Would a quick call help? I am free Thursday morning."</li>
<li>"To confirm what we agreed: credit of 600.00, balance due 18,000.00 by 10 December."</li>
</ul>
<p>Notice that none of them ask the client to justify the question. Treating queries as normal makes clients more likely to raise issues early, which is when they are cheapest to fix.</p>

<h2>When a query turns into a dispute</h2>
<p>If the client rejects your evidence, stops replying, or says work was not delivered, treat it as an <a href="/blog/invoice-dispute">invoice dispute</a>. Move discussion to a call, propose specific options (partial credit, extra work to fix the issue, or the contract's dispute process) and confirm any agreement in writing. Only start late-payment steps on amounts that are not in genuine dispute.</p>

<h2>Keep a record of every query</h2>
<p>Log each query with the date raised, the invoice and line involved, your answer and the outcome. Over a few months the log shows patterns: perhaps one client always questions travel time, or a particular service description confuses people. Fixing the cause, by adding detail to that line item or agreeing travel charges in the contract, is the best way to reduce future queries. The log also helps if a query later becomes a dispute, because you can show when the client first raised the issue and how quickly you answered.</p>

<h2>Preventing invoice queries</h2>
<ul>
<li><strong>Describe line items clearly</strong>: "Data migration, 6 to 10 October, 16 h" rather than "Services".</li>
<li><strong>Put the PO number and the client's legal name</strong> on every invoice.</li>
<li><strong>Attach timesheets or delivery notes</strong> with the invoice for hourly or variable work.</li>
<li><strong>Get variations approved in writing</strong> before you do the work.</li>
<li><strong>Ask AP for confirmation of receipt</strong> so problems surface early; many teams send an <a href="/blog/invoice-received-acknowledgement-email">invoice received acknowledgement</a>.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Getting defensive</strong> or treating a question as an accusation.</li>
<li><strong>Answering from memory</strong> instead of checking the records.</li>
<li><strong>Letting a small query hold the whole invoice.</strong></li>
<li><strong>Changing figures on a recorded invoice</strong> instead of using a credit note.</li>
<li><strong>Leaving the conversation without a clear amount due and date.</strong></li>
</ul>

<p>Clear invoices get fewer questions. Our <a href="/invoice-generator">invoice generator</a> lets you add detailed line items, PO numbers and notes, then download a PDF for free without creating an account.</p>
`,
  },
  {
    slug: "price-increase-letter",
    title: "Price Increase Letter to Clients: Templates",
    description:
      "Price increase letter templates for clients: B2B, retail, retainers, freelancers and supplier-cost increases, plus notice periods and a worked example.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "how-to-raise-prices",
      "rate-card-template",
      "how-to-price-your-services",
    ],
    faqs: [
      {
        q: "How much notice should I give for a price increase?",
        a: "First check your contract, because many service agreements specify a notice period, often 30 to 90 days. Where there is no contract term, 30 days is a common minimum for small clients and 60 to 90 days is courteous for larger accounts that set annual budgets. Retainer clients should hear about it before their next renewal or billing cycle, never on the invoice itself.",
      },
      {
        q: "Should I explain why I am raising prices?",
        a: "A short, honest reason helps, such as higher material or software costs, inflation, or expanded services. Keep it to one or two sentences and avoid sounding as if you need permission. You do not have to share your margins. A clear reason combined with a reminder of the value you provide is usually received better than a long justification.",
      },
      {
        q: "Can I raise prices in the middle of a contract?",
        a: "Usually only if the contract allows it, for example through a price review or indexation clause, or if the client agrees. Otherwise the agreed prices normally apply until the contract ends or renews. For open-ended arrangements without fixed prices, you can generally change prices for future work after giving reasonable notice. This is general information, not legal advice.",
      },
      {
        q: "How do I tell long-term clients about a price increase?",
        a: "Tell them personally before any general announcement, by email followed by a call for your most important accounts. Thank them for the relationship, state the new price and effective date, and consider options such as a phased increase or honouring current rates for work already booked. Long-term clients mostly want fair notice and no surprises on the invoice.",
      },
      {
        q: "What should I do if a client pushes back on the increase?",
        a: "Listen to the reason, then choose from a few prepared options: keep the new price and explain the value, phase the increase over two steps, offer a reduced scope at the old price, or agree a longer commitment in exchange for a smaller increase. Decide your limits before the conversation and avoid making an exception you cannot offer to everyone.",
      },
      {
        q: "Should the price increase appear on the invoice?",
        a: "The new rate should appear on invoices from the effective date, but the invoice should never be the first time a client learns about it. A short note on the first invoice at the new rate, such as \"Rates updated from 1 January 2027 as advised on 15 November\", helps AP teams approve it without querying the difference.",
      },
    ],
    content: `
<p>A price increase letter tells clients that your prices are changing, by how much, from what date and why, while giving them enough notice to plan. The best ones are short and confident: they state the new price, the effective date and a brief reason, thank the client, and explain what happens to work already booked. This page gives you ready-to-adapt letter templates for different kinds of clients, a calculation example and guidance on notice periods.</p>

<p>For the strategy behind the letter, such as how much to raise prices and how to restore margin, see our guide on <a href="/blog/how-to-raise-prices">how to raise prices without losing customers</a>. This page focuses on the letter itself.</p>

<h2>What to include in a price increase letter</h2>
<table><thead><tr><th>Element</th><th>Example</th></tr></thead><tbody>
<tr><td>Clear subject</td><td>"Updated rates from 1 January 2027"</td></tr>
<tr><td>Current and new price</td><td>"From 95.00 to 105.00 per hour"</td></tr>
<tr><td>Effective date</td><td>A specific calendar date, at least 30 days away</td></tr>
<tr><td>Short reason</td><td>Higher costs, expanded service, or a scheduled annual review</td></tr>
<tr><td>What is not affected</td><td>Signed quotes, booked work, fixed-price contracts</td></tr>
<tr><td>Value reminder</td><td>One line on what the client continues to receive</td></tr>
<tr><td>Thanks and contact</td><td>Who to talk to with questions</td></tr>
</tbody></table>

<h2>How much notice to give</h2>
<p>Check your contract first: many service agreements include a notice period or an annual price review clause, which overrides any rule of thumb. A well-drafted <a href="/blog/service-agreement-template">service agreement</a> should include one. Without a contract term, these are common practice:</p>
<ul>
<li><strong>One-off and occasional clients:</strong> update your public prices and honour existing quotes until they expire.</li>
<li><strong>Regular small clients:</strong> 30 days' notice.</li>
<li><strong>Retainers and subscriptions:</strong> at least one full billing cycle, ideally before renewal.</li>
<li><strong>Corporate clients with annual budgets:</strong> 60 to 90 days, timed before their budget is set.</li>
</ul>
<p>Prices you can change and when depend on your agreements and local consumer law. This is general information, not legal advice.</p>

<h2>Worked example: calculating and presenting the increase</h2>
<p>A bookkeeper charges a client a monthly retainer of 600.00 and an hourly rate of 60.00 for extra work. They plan an 8% increase.</p>
<table><thead><tr><th>Item</th><th>Current</th><th>Calculation</th><th>New</th></tr></thead><tbody>
<tr><td>Monthly retainer</td><td>600.00</td><td>600.00 x 1.08</td><td>648.00, rounded to 650.00</td></tr>
<tr><td>Additional hourly rate</td><td>60.00</td><td>60.00 x 1.08</td><td>64.80, rounded to 65.00</td></tr>
<tr><td>Annual retainer cost to client</td><td>7,200.00</td><td>650.00 x 12</td><td>7,800.00</td></tr>
</tbody></table>
<p>Rounding to clean figures makes the letter easier to read. The real increase on the retainer is (650 - 600) / 600 = 8.3%. Say "about 8%" in the letter, or state the new figures only; whichever you choose, the numbers must be exact.</p>
<p>If you cite inflation as the reason, point to official figures rather than general claims: the <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener noreferrer">US Consumer Price Index from the Bureau of Labor Statistics</a> or the <a href="https://www.ons.gov.uk/economy/inflationandpriceindices" target="_blank" rel="noopener noreferrer">ONS inflation and price indices</a> in the UK.</p>

<h2>Price increase letter templates</h2>

<h3>1. Business-to-business letter</h3>
<p><em>Subject: Updated pricing from 1 January 2027</em></p>
<p>Dear Ms Owen,</p>
<p>Thank you for working with Greenline Landscapes over the past three years. I am writing to let you know that from 1 January 2027 our maintenance rates will increase by 6%. Your monthly maintenance contract will change from GBP 1,200.00 to GBP 1,272.00 (excluding VAT).</p>
<p>This reflects increases in our costs for fuel, plants and labour over the past year. The service you receive, including weekly visits and seasonal planting, stays the same.</p>
<p>Any work already quoted and accepted before 1 January will be invoiced at current prices. If you would like to discuss the change or review the scope of your contract, please call me on 0113 555 0142.</p>
<p>Yours sincerely,<br>Daniel Price, Director</p>

<h3>2. Freelancer to a regular client</h3>
<p>Hi Jordan,</p>
<p>I wanted to give you plenty of notice that my rates will change from 1 February 2027. My hourly rate will rise from USD 95.00 to USD 105.00, and the monthly retainer from USD 3,000.00 to USD 3,300.00 for the same 25 hours.</p>
<p>It has been two years since my last change, and over that time I have added analytics reporting to every month's work. Projects already scheduled for January will be billed at the current rate.</p>
<p>Thanks for being such a great client. If you would like to talk it through, I am happy to set up a call.</p>
<p>Best,<br>Chris</p>

<h3>3. Retail or consumer customers</h3>
<p>Dear customer,</p>
<p>From 1 March 2027, prices for our standard cleaning visits will change from 90.00 to 96.00 per visit. This is the first change in 18 months and helps us continue paying our team fairly and using quality products.</p>
<p>Visits already booked and paid for will not change. If you have any questions, reply to this email or call us on 555-0142. Thank you for choosing Bright Cleaning.</p>

<h3>4. Increase driven by a supplier or material cost</h3>
<p>Dear Mr Hale,</p>
<p>Our steel supplier has increased prices by 12% from 1 December. As a result, from 1 January 2027 our fabricated bracket (part BR-220) will rise from 14.50 to 15.90 per unit. Prices for labour and other parts are unchanged. Orders placed before 31 December will be supplied at the current price, so you may wish to bring forward any planned orders.</p>
<p>Kind regards,<br>Marta Lewis, Sales</p>

<h3>5. Annual review clause in the contract</h3>
<p>Dear Laura,</p>
<p>In line with clause 7.2 of our services agreement, which provides for an annual price review on each anniversary, our rates will be adjusted from 1 April 2027. The day rate will increase from GBP 650.00 to GBP 680.00. All other terms remain the same. An updated rate schedule is attached.</p>
<p>Regards,<br>Ravi</p>

<h3>6. Offering a phased increase</h3>
<p>Hi Kate,</p>
<p>Our rates are increasing by 10% next year. To make the transition easier for long-standing clients, we will apply it in two steps: 5% from 1 January and a further 5% from 1 July. Your monthly invoice will move from 960.00 to 1,008.00 in January (960 x 1.05) and to 1,058.40 in July (1,008 x 1.05).</p>
<p>Thank you for your loyalty. I am happy to talk through it if helpful.</p>
<p>Ben</p>

<h2>Subject lines and delivery</h2>
<p>Price changes should arrive as their own message, not buried in a newsletter or added to an invoice email. Clear subject lines include:</p>
<ul>
<li>"Updated rates from 1 January 2027"</li>
<li>"Notice of price change for your maintenance contract"</li>
<li>"Your 2027 retainer: new monthly fee"</li>
<li>"Price update for part BR-220 from 1 January"</li>
</ul>
<p>Email is fine for most clients. Send a formal letter, on letterhead and signed, when the contract requires written notice to a specific address, or for large accounts where the letter will be filed with the contract. Keep a copy of every notice with the date sent, so that if a client queries the first invoice at the new rate you can point to the notice.</p>

<h2>Sending the letter, step by step</h2>
<ol>
<li><strong>Decide new prices</strong> and update your <a href="/blog/rate-card-template">rate card</a> or <a href="/blog/price-list-template">price list</a> before you announce them.</li>
<li><strong>Check each contract</strong> for notice and review clauses.</li>
<li><strong>Segment clients</strong>: personal emails or calls for key accounts, a standard letter for others.</li>
<li><strong>Send at least 30 days before</strong> the effective date.</li>
<li><strong>Prepare answers</strong> to likely pushback, and decide which concessions you will offer.</li>
<li><strong>Update quotes and invoice templates</strong> from the effective date. In our <a href="/invoice-generator">invoice generator</a> you can add a short note on the first invoice at the new rate.</li>
</ol>
<p>If clients reply with questions about invoices at the new rate, the templates for <a href="/blog/reply-to-invoice-query">replying to an invoice query</a> apply. And if you are unsure what the new rates should be, our guide to <a href="/blog/how-to-price-your-services">how to price your services</a> walks through the calculation.</p>

<h2>What to do on the effective date</h2>
<p>On the day the new prices start, check that every recurring invoice, subscription and saved template uses the new rate, and that any quotes still valid at the old price are clearly marked with their expiry dates. Add a one-line note on the first invoice at the new rate referring back to your letter, for example "Rates updated from 1 January 2027 as advised on 15 November 2026". AP teams compare invoices with previous months, and that note answers their question before they ask it.</p>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Letting the invoice announce the increase.</strong> It almost guarantees a query and a delayed payment.</li>
<li><strong>Apologising repeatedly</strong> or over-justifying.</li>
<li><strong>Vague dates</strong> such as "early next year".</li>
<li><strong>Raising prices mid-contract</strong> without a clause that allows it.</li>
<li><strong>Different stories for different clients</strong> about the reason.</li>
<li><strong>Forgetting quotes already issued</strong>; honour them or state when they expire.</li>
</ul>

<p>Once the new rates take effect, update your invoices to match. Our <a href="/invoice-generator">invoice generator</a> is free to use with no registration, and you can download each invoice as a PDF straight away.</p>
`,
  },
  {
    slug: "request-missing-invoice-from-supplier",
    title: "Missing Invoice: How to Request a Copy From a Supplier",
    description:
      "Missing invoice from a supplier? Email templates to request a copy, what to check first, VAT rules on lost invoices and how to avoid paying twice.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "duplicate-invoice-copy",
      "vendor-statement-reconciliation",
      "check-supplier-invoice-before-paying",
    ],
    faqs: [
      {
        q: "How do I ask a supplier for a copy of an invoice?",
        a: "Email the supplier's accounts team with everything that helps them find it: your account number, the order or PO number, delivery date, approximate amount, and the invoice number if you know it. Ask for a PDF copy of the original with the same number and date, not a new invoice. Request a statement of account at the same time if you think more than one invoice is missing.",
      },
      {
        q: "Can I pay a supplier without an invoice?",
        a: "You can, but it is risky. Without an invoice you cannot easily check the amount, match the payment to the right document or prove the expense later, and you increase the chance of paying the same amount twice when the invoice eventually arrives. If you must pay urgently, use the supplier's statement or order confirmation, record the payment against the PO, and obtain the invoice as soon as possible.",
      },
      {
        q: "Can I reclaim VAT without the original invoice?",
        a: "In the UK, a valid VAT invoice is normally the evidence you need to reclaim input tax. HMRC can accept alternative evidence in exceptional circumstances, but it expects you to ask the supplier for a VAT invoice first and to show genuine attempts to get one. A copy of the original invoice from the supplier is usually the simplest fix. This is general information, not tax advice.",
      },
      {
        q: "What is the difference between a copy invoice and a duplicate invoice?",
        a: "A copy invoice is a reproduction of an original invoice that has already been issued, with the same number, date and amount, often marked \"copy\". A duplicate invoice usually means a second invoice that charges the same thing again, which can happen by mistake. When you request a missing invoice, ask specifically for a copy of the original so it does not get entered as a new charge.",
      },
      {
        q: "What if the supplier never sent an invoice at all?",
        a: "Ask them to issue one, giving the order details and delivery date. Some suppliers forget to bill, especially small businesses. If you are both VAT registered in the UK, HMRC notes that a supplier should normally issue a VAT invoice within 30 days of the supply. If repeated requests fail, keep records of each request, because they may support a claim based on alternative evidence.",
      },
    ],
    content: `
<p>A missing invoice from a supplier is more than an admin nuisance. Without it you cannot approve the payment properly, your books show a gap, and in VAT or GST systems you may not be able to reclaim the tax. The fix is usually simple: ask the supplier for a copy of the original invoice, with the same number and date, and give them enough detail to find it in seconds. This guide gives you request templates, the checks to run first and the tax points to know.</p>

<h2>First, check it is really missing</h2>
<p>Before emailing the supplier, spend five minutes on these checks. Invoices are more often misfiled than unsent.</p>
<ul>
<li><strong>Search every inbox</strong> it might have gone to: the buyer, a shared AP inbox, a former employee's account, and spam folders.</li>
<li><strong>Search by supplier name, amount and PO number</strong>, not only by "invoice".</li>
<li><strong>Check your AP system and supplier portal</strong> for an invoice entered under a different supplier name.</li>
<li><strong>Look at the supplier's statement</strong>, if you have one, to see which invoices they think they issued.</li>
<li><strong>Check whether it was already paid</strong>, so you do not create a <a href="/blog/duplicate-invoice-payments">duplicate payment</a>.</li>
</ul>
<p>Many missing invoices surface during <a href="/blog/vendor-statement-reconciliation">vendor statement reconciliation</a>, when the supplier's statement lists an invoice that is not in your ledger.</p>

<h2>What to include in your request</h2>
<table><thead><tr><th>Detail</th><th>Example</th><th>Why</th></tr></thead><tbody>
<tr><td>Your company name and account number</td><td>Harbor Media Group LLC, account HM-0042</td><td>Lets them find your account</td></tr>
<tr><td>Invoice number, if known</td><td>BIT-4471</td><td>Fastest search</td></tr>
<tr><td>PO number</td><td>PO-2215</td><td>Ties it to an approved order</td></tr>
<tr><td>Delivery or service date</td><td>30 October 2026</td><td>Narrows the search</td></tr>
<tr><td>Approximate amount</td><td>About USD 2,760.00</td><td>Confirms the right document</td></tr>
<tr><td>Format needed</td><td>PDF copy of the original</td><td>Avoids a new invoice number</td></tr>
<tr><td>Where to send it</td><td>ap@company.example</td><td>Stops it going missing again</td></tr>
</tbody></table>

<h2>Email templates to request a missing invoice</h2>

<h3>1. Invoice number known</h3>
<p><em>Subject: Copy request: invoice BIT-4471 (account HM-0042)</em></p>
<p>Hello Brightline accounts team,<br>We have no record of receiving invoice BIT-4471, which appears on your statement dated 31 October. Could you please send a PDF copy of the original invoice, with the same number and date, to ap@company.example? Once received, we will process it for payment straight away.<br>Thank you,<br>Ellie Grant, Accounts Payable, Harbor Media Group LLC</p>

<h3>2. Invoice number unknown</h3>
<p>Hello,<br>We received your delivery against PO-2215 on 30 October (4 laptops and setup), but we have not received an invoice for it. Could you check whether one has been issued and, if so, send a copy to ap@company.example? If it has not been issued yet, please send the invoice when ready, quoting PO-2215.<br>Many thanks,<br>Ellie</p>

<h3>3. Several invoices missing: request a statement</h3>
<p>Hello Atlas accounts team,<br>We are reconciling our account with you (account AT-118) and think some invoices may not have reached us. Could you send a statement of account from 1 July to 31 October 2026 and copies of any invoices on it that are still open? Our ledger currently shows a balance of USD 21,450.00.<br>Regards,<br>Ellie</p>

<h3>4. Copy needed for VAT, original lost on our side</h3>
<p>Hello,<br>We have mislaid our copy of your VAT invoice CF-0921, dated 7 November 2026, for GBP 1,380.00 including VAT. Could you please send a copy of the original for our VAT records? We have already paid this invoice, so no further payment is due.<br>Thank you,<br>Accounts Payable</p>

<h3>5. Second request</h3>
<p>Hello,<br>Following up on my email of 12 November, we still need a copy of invoice BIT-4471 to process payment. It is now holding up our payment run. Could you send it today, or let me know the best person to contact? This is our second request.<br>Ellie</p>

<h3>6. Freelancer or small supplier who has not billed</h3>
<p>Hi Maya,<br>Thanks for the illustrations delivered on 4 November. I do not think we have received your invoice for them yet. Could you send it over when you have a moment, quoting PO-2290, so we can include it in this month's payments?<br>Ellie</p>

<h2>Missing invoices and VAT: the UK example</h2>
<p>For VAT-registered UK businesses, the VAT invoices you receive are the primary evidence for recovering VAT, and HMRC says you must normally issue a VAT invoice within 30 days of the date of supply (<a href="https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021" target="_blank" rel="noopener noreferrer">VAT Notice 700/21</a>). If you cannot get a valid invoice, HMRC's internal guidance says it may accept alternative evidence, such as supplier statements and proof of payment and delivery, but it expects you to have asked the supplier for the invoice first and to show genuine attempts that failed (<a href="https://www.gov.uk/hmrc-internal-manuals/vat-input-tax/vit31200" target="_blank" rel="noopener noreferrer">HMRC VIT31200</a>).</p>
<p>That is why the request emails above matter: they are your record of trying. Similar logic applies in other VAT and GST systems, where a valid tax invoice is generally needed to claim input tax credit. This is general information, not tax advice; check with an accountant for your situation.</p>

<h2>Missing supplier invoices in other situations</h2>
<p><strong>Businesses not registered for VAT or GST:</strong> the tax point is less pressing, but you still need the invoice as evidence for the expense in your accounts and to support your income tax or corporation tax figures. A bank statement shows that you paid, but not what you bought.</p>
<p><strong>GST systems such as India:</strong> claiming input tax credit generally depends on holding a valid tax invoice and on the supplier reporting it in its own returns, so a missing invoice can also signal a supplier filing problem. Ask for the copy and check that the invoice appears in your purchase records.</p>
<p><strong>US businesses:</strong> there is no federal VAT, but supplier invoices support expense deductions and sales tax treatment, and AP teams need them to match payments. If the supplier is an independent contractor, make sure you also have a W-9 on file.</p>
<p><strong>Foreign suppliers:</strong> invoices may arrive in another language or format. Ask for a copy in a format your accountant can use, and confirm the currency and any tax shown.</p>

<h2>Worked example: catching a missing invoice in reconciliation</h2>
<table><thead><tr><th>Invoice</th><th>Supplier statement</th><th>Our ledger</th><th>Difference</th></tr></thead><tbody>
<tr><td>AG-5490</td><td>8,200.00</td><td>8,200.00</td><td>0.00</td></tr>
<tr><td>AG-5505</td><td>4,650.00</td><td>4,650.00</td><td>0.00</td></tr>
<tr><td>AG-5512</td><td>3,150.00</td><td>Not recorded</td><td>3,150.00</td></tr>
<tr><td>AG-5516</td><td>8,600.00</td><td>8,600.00</td><td>0.00</td></tr>
<tr><td><strong>Total</strong></td><td><strong>24,600.00</strong></td><td><strong>21,450.00</strong></td><td><strong>3,150.00</strong></td></tr>
</tbody></table>
<p>The statement total is 8,200 + 4,650 + 3,150 + 8,600 = 24,600.00, and the ledger shows 21,450.00. The 3,150.00 gap is invoice AG-5512, so you request a copy of AG-5512 specifically, as in template 3.</p>

<h2>Who to ask at the supplier</h2>
<p>Send copy requests to the supplier accounts receivable or billing team, not your sales contact, who may not have access to the billing system. If you do not know the address, the supplier statement or an earlier invoice usually shows it. For small suppliers and freelancers, the owner is usually the right person. Copy your buyer or project contact only if they can confirm the order details. Keep the subject line specific, with the invoice or PO number, so it is easy to find when the copy arrives.</p>

<h2>Step by step: from missing invoice to payment</h2>
<ol>
<li><strong>Run the checks</strong> above to confirm it is genuinely missing and unpaid.</li>
<li><strong>Request a copy</strong> using the right template, sent to the supplier's accounts address.</li>
<li><strong>Diary a follow-up</strong> for five working days later.</li>
<li><strong>When the copy arrives, check it</strong>: same number and date as the statement, correct amount, matched to the PO. Our guide to <a href="/blog/check-supplier-invoice-before-paying">checking a supplier invoice before paying</a> lists every check.</li>
<li><strong>Mark it as a copy in your system</strong> so it is not entered twice. See <a href="/blog/duplicate-invoice-copy">duplicate invoice copies</a> for how copies should be labelled.</li>
<li><strong>Acknowledge and pay</strong>; an <a href="/blog/invoice-received-acknowledgement-email">invoice received acknowledgement email</a> closes the loop with the supplier.</li>
<li><strong>Prevent a repeat</strong>: give suppliers one invoice address as part of your <a href="/blog/accounts-payable-process">accounts payable process</a>.</li>
</ol>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Asking for "a new invoice"</strong>, which may produce a second number and a double charge.</li>
<li><strong>Paying from memory</strong> without any document.</li>
<li><strong>Accepting a copy with different bank details</strong> without verifying the change by phone using a number you already hold.</li>
<li><strong>Not keeping your requests</strong>, which you may need as evidence for tax purposes.</li>
<li><strong>Waiting until year-end</strong> to chase missing invoices, when suppliers are busiest.</li>
<li><strong>Chasing by phone only</strong>, which leaves no written record of your request and no clear note of what the supplier promised to send, or when.</li>
</ul>

<p>On the other side of the relationship, if a client asks you for a copy of your invoice, you can recreate it quickly in our <a href="/invoice-generator">invoice generator</a>, keep the original number and date, and send a PDF free with no sign-up.</p>
`,
  },
];
