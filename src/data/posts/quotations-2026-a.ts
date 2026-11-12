import type { PostDraft } from "../blog";

export const QUOTATIONS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "how-to-send-quotation-by-email",
    title: "How to Send a Quotation by Email (Templates)",
    description:
      "How to send a quotation by email: subject lines, a short cover message, PDF attachment tips and 4 copy-ready templates for new, revised and urgent quotes.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["quote-follow-up-email", "quotation-format", "how-to-send-an-invoice"],
    faqs: [
      {
        q: "How do I write an email to send a quotation?",
        a: "Keep it short. Use a subject line that names the quote number and the job, greet the client by name, confirm what the quote covers in one sentence, state the total and how long the price is valid, and say how to accept. Attach the quotation as a PDF rather than pasting prices into the body, and sign off with your name and phone number so the client can call with questions.",
      },
      {
        q: "Should I attach the quotation or put it in the email body?",
        a: "Attach it as a PDF and repeat only the headline numbers in the body: total, validity date and deposit. A PDF keeps your layout, line items and terms together, prints cleanly and is easy to forward to whoever approves the spend. Prices typed only in an email body are easy to misread, hard to file and often lose formatting on phones.",
      },
      {
        q: "What subject line should I use for a quotation email?",
        a: "Put the document type, number and job in the subject so the client can find it later. Examples: Quotation Q-2026-041 for kitchen tiling, 14 Oak Lane, or Your quote for website redesign (valid until 30 November). Avoid vague subjects like Hello or Documents, which are easy to miss and look like spam. If the client sent a request, reply in the same thread instead.",
      },
      {
        q: "How soon should I send a quotation after a site visit or call?",
        a: "Aim for the same day or the next working day while the conversation is fresh. Speed signals reliability, and clients who request several quotes often decide in the first few days. If a full quote needs supplier prices, send a short email the same day saying when the quote will arrive, then meet that date.",
      },
      {
        q: "Is it professional to send a quotation from a Gmail address?",
        a: "It works, but an address on your own domain looks more established and is less likely to be filtered. Whichever you use, keep the display name as your business name, add a signature with your phone number and address, and make sure the email on the quotation matches the address you send from, so clients know where replies should go.",
      },
      {
        q: "What should I do if the client does not reply to my quotation email?",
        a: "Send a polite follow-up after three to five working days asking whether they received it and if anything needs adjusting. A second follow-up a week later, close to the validity date, works well. Keep each message short and helpful, offer a quick call, and stop after two or three attempts so you do not damage the relationship.",
      },
    ],
    content: `
<p>The way you send a quotation by email can matter as much as the price on it. A clear subject line, a three-line message and a properly named PDF attachment make it easy for a client to read, forward to a manager and say yes. This guide covers each part of the email, then gives you four templates you can copy for new quotes, revised quotes, quotes that need approval and quotes sent after a site visit.</p>

<h2>What a good quotation email does</h2>
<p>A quotation is a formal offer to supply goods or services at a stated price for a stated period. The email that carries it has a smaller job: get the document opened, make the key numbers obvious and tell the client exactly how to accept. If you are unsure what the attached document itself should contain, start with our guide to a <a href="/blog/quotation-format">standard quotation format with sample fields</a>, then come back to the email.</p>
<p>A strong quotation email does five things:</p>
<ul>
  <li>Identifies the quote with a number and job name the client can search for later.</li>
  <li>Summarises the scope in one sentence so there is no doubt about what is priced.</li>
  <li>States the total, the deposit (if any) and the date the price expires.</li>
  <li>Explains the next step, such as replying "approved", signing the PDF or paying a deposit.</li>
  <li>Makes you easy to contact with a phone number and a name, not just a company logo.</li>
</ul>

<h2>How to send a quotation by email, step by step</h2>
<ol>
  <li><strong>Finish the quotation document first.</strong> Check the client name, site address, line items, quantities, tax and total. Give it a unique quote number; if you do not have a system yet, see our <a href="/blog/quotation-number-format">quotation number format examples</a>.</li>
  <li><strong>Export it as a PDF.</strong> PDF keeps your layout fixed on every device and is harder to edit by accident. Name the file clearly, for example <em>Quotation-Q-2026-041-Patel-Kitchen.pdf</em>, not <em>scan001.pdf</em>.</li>
  <li><strong>Reply in the client's thread if one exists.</strong> If the client emailed a request, answer that email so the quote sits with their original brief. Otherwise start a new email.</li>
  <li><strong>Write a specific subject line.</strong> Include "Quotation" or "Quote", the number and the job.</li>
  <li><strong>Write a short body.</strong> Greeting, one line of thanks or context, the scope summary, the headline figures, the validity date and the next step.</li>
  <li><strong>Attach and check.</strong> Open the attachment from your sent-items preview to confirm it is the right file. Sending the wrong client's quote is one of the most common and most damaging mistakes.</li>
  <li><strong>Set a reminder.</strong> Put a follow-up date in your calendar three to five working days out, and another just before the quote expires.</li>
</ol>

<h3>Subject line examples</h3>
<table>
  <thead><tr><th>Situation</th><th>Subject line</th></tr></thead>
  <tbody>
    <tr><td>New quote</td><td>Quotation Q-2026-041: kitchen tiling, 14 Oak Lane</td></tr>
    <tr><td>Quote with a deadline</td><td>Your website redesign quote (valid until 30 Nov)</td></tr>
    <tr><td>Revised quote</td><td>Revised quotation Q-2026-041 Rev 2: reduced scope</td></tr>
    <tr><td>Reply to a tender or RFQ</td><td>RE: RFQ 118 office chairs: quotation from Northline Supplies</td></tr>
    <tr><td>Quote after a site visit</td><td>Following today's visit: quote for roof repair</td></tr>
  </tbody>
</table>
<p>The same principles apply to invoices, and our list of <a href="/blog/invoice-email-subject-lines">invoice email subject lines</a> has more patterns you can adapt.</p>

<h2>Template 1: New quotation email</h2>
<p>Use this for most first-time quotes. It is deliberately short.</p>
<blockquote>
<p><strong>Subject:</strong> Quotation Q-2026-041: kitchen tiling, 14 Oak Lane</p>
<p>Hi Priya,</p>
<p>Thanks for showing me the kitchen on Tuesday. Please find attached our quotation Q-2026-041 for removing the old tiles and supplying and fitting 18 square metres of porcelain floor tiles.</p>
<p>Total: 2,340.00 including VAT<br>Deposit to book: 30% (702.00)<br>Quote valid until: 12 December 2026<br>Earliest start: week of 5 January</p>
<p>To go ahead, just reply "approved" to this email and I will send the deposit invoice and confirm your start date. Happy to talk through any of the items on 07700 900123.</p>
<p>Best regards,<br>Sam Holt<br>Holt Tiling</p>
</blockquote>

<h2>Template 2: Quotation that needs internal approval</h2>
<p>Business clients often forward quotes to a finance team or manager. Write the email so it still makes sense when forwarded without context.</p>
<blockquote>
<p><strong>Subject:</strong> Quotation Q-2026-052: 12-month IT support for Brightway Ltd</p>
<p>Hi Daniel,</p>
<p>As requested, attached is our quotation for managed IT support covering 25 users at your Leeds office.</p>
<p>Summary: monthly fee 875.00 plus VAT, 12-month term, starting 1 January 2027. The quote includes help desk, patching, backups and two on-site visits per month. Hardware is excluded and would be quoted separately.</p>
<p>The price is held until 15 December. If your finance team needs a purchase order raised, our company details and VAT number are on page 1. Once we receive the PO or your written acceptance, we will schedule onboarding.</p>
<p>Kind regards,<br>Aisha Rahman, Account Manager</p>
</blockquote>
<p>If the client issues a purchase order in response, copy the PO number onto every invoice you send for the job; many accounts teams will not pay an invoice that does not quote it.</p>

<h2>Template 3: Revised quotation email</h2>
<p>When you change a quote, say what changed and make the old version clearly superseded. Never quietly overwrite the number.</p>
<blockquote>
<p><strong>Subject:</strong> Revised quotation Q-2026-041 Rev 2: reduced scope</p>
<p>Hi Priya,</p>
<p>As discussed, I have removed the splashback from the quote and switched to the 60 x 60 cm tile you preferred. The revised quotation (Rev 2) is attached and replaces the version sent on 12 November.</p>
<p>New total: 1,896.00 including VAT (previously 2,340.00). The validity date has been reset to 19 December 2026.</p>
<p>Everything else, including the start date, stays the same.</p>
<p>Thanks,<br>Sam</p>
</blockquote>

<h2>Template 4: Quote sent the same day as a site visit</h2>
<blockquote>
<p><strong>Subject:</strong> Following today's visit: quote for roof repair, 3 Mill Road</p>
<p>Hi Mr Evans,</p>
<p>Thanks for your time this morning. As promised, here is our quotation for replacing the damaged ridge tiles and resealing the chimney flashing. I have included photos of the areas we discussed on page 2.</p>
<p>Total: 1,150.00. No deposit required for this job. The price is valid for 30 days.</p>
<p>If you would like to go ahead, reply to this email or call me and we can book a dry day.</p>
<p>Regards,<br>Lee</p>
</blockquote>

<h2>What to put in the email body and what to leave in the PDF</h2>
<table>
  <thead><tr><th>Put in the email body</th><th>Keep in the quotation PDF</th></tr></thead>
  <tbody>
    <tr><td>Quote number and job name</td><td>Full itemised line items with quantities and rates</td></tr>
    <tr><td>One-sentence scope summary</td><td>Detailed scope, inclusions and exclusions</td></tr>
    <tr><td>Total, deposit and validity date</td><td>Tax breakdown and subtotal</td></tr>
    <tr><td>How to accept</td><td>Terms and conditions, payment terms</td></tr>
    <tr><td>Your name and phone number</td><td>Business registration, tax number and address</td></tr>
  </tbody>
</table>
<p>The validity date deserves a mention in both places. Clients often treat a quote as open-ended unless told otherwise; our guide to the <a href="/blog/quotation-validity-period">quotation validity period</a> covers how long to hold prices and how to word the clause. Payment and cancellation rules belong in the document itself, and our article on <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> has sample clauses.</p>

<h2>Formatting tips that help the quote get read</h2>
<ul>
  <li><strong>Write for a phone screen.</strong> Many clients open quotes on a phone first. Short lines and a figures block (total, deposit, valid until) read well on any screen.</li>
  <li><strong>Use one attachment.</strong> Combine the quote, drawings and photos into one PDF where possible. Several loose files get lost.</li>
  <li><strong>Keep the file size small.</strong> Compress photos so the PDF stays a few megabytes at most; very large attachments can bounce.</li>
  <li><strong>Match names exactly.</strong> The client name and address in the email, the quote and the eventual invoice should all match.</li>
  <li><strong>Offer a formal cover letter only when it adds value.</strong> Tenders and corporate buyers sometimes expect one; see our <a href="/blog/quotation-letter-format">quotation letter format</a> for that case.</li>
</ul>

<h2>Common mistakes when emailing a quotation</h2>
<ul>
  <li><strong>Attaching an editable Word or Excel file.</strong> The client, or anyone they forward it to, can change the figures. Send PDF.</li>
  <li><strong>No validity date.</strong> Without one, a client may try to accept a six-month-old price after material costs have risen.</li>
  <li><strong>Burying the total.</strong> If the client has to open the PDF and scroll to find the price, a competitor's clearer quote wins attention.</li>
  <li><strong>Long sales pitches.</strong> The client asked for a price. A paragraph about your company history slows them down; put credentials in the PDF or a portfolio link.</li>
  <li><strong>Unclear next step.</strong> "Let me know" is weaker than "Reply approved and I will book your start date."</li>
  <li><strong>Sending from a no-reply address.</strong> Clients reply to quotes with questions. Make sure replies reach a person.</li>
</ul>

<h2>After you hit send</h2>
<p>Log the quote in a simple tracker with the number, client, value, date sent, follow-up date and status. When a client goes quiet, a short, friendly nudge is normal and expected; our <a href="/blog/quote-follow-up-email">quote follow-up email templates</a> give you wording for the first, second and final follow-up. When the client accepts, convert the quote into a deposit invoice or a full invoice using the same line items, so the numbers match exactly. The steps for emailing that invoice are in our guide on <a href="/blog/how-to-send-an-invoice">how to send an invoice</a>.</p>

<p>You can build the quotation itself in our <a href="/invoice-generator">free invoice generator</a>: add your logo, line items and terms, change the document title to Quotation, and download a clean PDF ready to attach. There is no sign-up, so you can have a quote in the client's inbox within minutes of leaving the site.</p>
`,
  },
  {
    slug: "quote-follow-up-email",
    title: "Quote Follow-Up Email: Templates That Win Jobs",
    description:
      "Quote follow-up email templates for day 3, day 10 and the final nudge, plus timing, subject lines and what to say when a client goes quiet after a quotation.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["how-to-send-quotation-by-email", "quotation-validity-period", "payment-reminder-emails"],
    faqs: [
      {
        q: "How long should I wait to follow up on a quote?",
        a: "Three to five working days after sending is a good first follow-up for most small jobs. For larger projects that need board or finance approval, wait about a week. Ask the client when they expect to decide at the time you send the quote, then follow up the day after that date. A final follow-up shortly before the quote's validity date gives a natural reason to get in touch.",
      },
      {
        q: "What do you say in a follow-up email after sending a quote?",
        a: "Confirm the client received the quote, mention the job and quote number, and ask one simple question, such as whether anything needs adjusting or whether they have any questions about the scope. Offer something useful, like an available start date or a quick call. Keep it to three or four sentences and avoid sounding impatient or guilt-tripping the client for not replying.",
      },
      {
        q: "How many times should you follow up on a quote?",
        a: "Two or three follow-ups is usually enough. A common sequence is a check-in after three to five days, a value-adding message about a week later and a short final message near the expiry date. After that, stop and move the quote to lost or dormant in your tracker. You can still contact the client months later with a genuinely new reason, such as a seasonal slot.",
      },
      {
        q: "Should I offer a discount in a quote follow-up?",
        a: "Not by default. Offering a discount unprompted teaches clients that your first price is negotiable and cuts your margin. If price is the obstacle, ask what budget they are working with and offer a reduced scope, a phased plan or a simpler material instead. A small, time-limited incentive can work for seasonal work, but make it a deliberate decision rather than a reflex.",
      },
      {
        q: "Is it better to call or email to follow up on a quote?",
        a: "Use both. Email leaves a written record and lets the client reply when convenient, while a short call often surfaces the real objection faster. A good pattern is email first, then a call if there is no reply to the second message. For business clients, check whether they prefer email; for homeowners, a call or text message is often welcome.",
      },
      {
        q: "What if the client says the quote is too expensive?",
        a: "Thank them for the honest feedback and ask which part feels high or what budget they had in mind. Then explain what drives the cost and offer options: remove items, change materials, split the work into phases or adjust the timeline. Send a revised quote with a new revision number rather than editing the original, so both versions remain on record.",
      },
    ],
    content: `
<p>Most quotes that go unanswered are not rejected; they are forgotten. A client asks three businesses for prices, gets busy, and the decision drifts. A polite quote follow-up email, sent at the right time, brings your proposal back to the top of the inbox and often wins the job simply because you were the one who checked in. Below are timing rules, subject lines and five templates you can copy.</p>

<h2>Why a quote follow-up email works</h2>
<p>A follow-up is not pressure. It answers questions the client has not asked yet: did you get my quote, is the price still valid, and when could you start? It also shows how you will communicate once the job begins. Clients who receive a clear quotation and a helpful follow-up tend to assume the work will be managed the same way.</p>
<p>The follow-up only works if the original quote was easy to accept. If you have not sent it yet, start with our guide on <a href="/blog/how-to-send-quotation-by-email">how to send a quotation by email</a>, which covers subject lines, attachments and the figures block that clients look for first.</p>

<h2>When to follow up on a quote</h2>
<table>
  <thead><tr><th>Follow-up</th><th>Small job (under a few thousand)</th><th>Larger or business project</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td>First</td><td>Day 3 to 5</td><td>Day 5 to 7</td><td>Confirm receipt, invite questions</td></tr>
    <tr><td>Second</td><td>Day 8 to 10</td><td>Day 12 to 14</td><td>Add value: start date, option, answer to an objection</td></tr>
    <tr><td>Final</td><td>2 to 3 days before expiry</td><td>About a week before expiry</td><td>Note the price deadline, close the loop politely</td></tr>
  </tbody>
</table>
<p>The final message relies on your quote having an expiry date. If yours does not, add one; our article on the <a href="/blog/quotation-validity-period">quotation validity period</a> explains why 14, 30 or 60 days is typical and how to word the clause.</p>
<p>A simpler rule also works: when you send the quote, ask "When are you hoping to make a decision?" Then follow up the day after that date. Clients rarely mind a follow-up they were told to expect.</p>

<h2>Subject lines for follow-up emails</h2>
<p>Reply in the same thread as the original quote whenever you can, so the attachment is one scroll away. If you must start a new email, use one of these:</p>
<ul>
  <li>Checking in: quotation Q-2026-041 for kitchen tiling</li>
  <li>Any questions on your website redesign quote?</li>
  <li>January start dates for your extension: quote Q-2026-077</li>
  <li>Your quote expires Friday: anything I can adjust?</li>
</ul>

<h2>Template 1: First follow-up (day 3 to 5)</h2>
<blockquote>
<p>Hi Priya,</p>
<p>Just checking that our quotation Q-2026-041 for the kitchen tiling reached you safely. I am happy to talk through any of the line items or adjust the tile choice if you would like to compare prices.</p>
<p>Would a quick call this week be useful?</p>
<p>Best,<br>Sam</p>
</blockquote>
<p>This message asks one question and offers one action. It does not assume the client is ignoring you.</p>

<h2>Template 2: Second follow-up that adds value (day 8 to 10)</h2>
<p>The second message should give the client a new reason to reply: a scheduling update, an option, a relevant example or an answer to a likely concern.</p>
<blockquote>
<p>Hi Priya,</p>
<p>A quick update: I have a gap in our schedule from 5 January, which would mean your kitchen is finished by the 9th. If that timing suits, I can hold it for you until Friday.</p>
<p>Also, a few clients have asked whether the old tiles can stay under the new floor. In your case they need to come up because of the uneven subfloor, which is why the removal line is on the quote.</p>
<p>Let me know if you have any other questions.</p>
<p>Sam</p>
</blockquote>

<h2>Template 3: Final follow-up before the quote expires</h2>
<blockquote>
<p>Hi Priya,</p>
<p>Your quotation Q-2026-041 is valid until 12 December. After that I would need to recheck material prices before confirming the total.</p>
<p>If the timing is not right, no problem at all; just let me know and I will close the quote for now. If you would like to go ahead, reply "approved" and I will send the deposit invoice.</p>
<p>Thanks again for considering us,<br>Sam</p>
</blockquote>
<p>Giving the client permission to say no often prompts a reply either way, and a clear "not now" is more useful than silence.</p>

<h2>Template 4: Follow-up to a business client</h2>
<blockquote>
<p>Hi Daniel,</p>
<p>Following up on our quotation Q-2026-052 for 12-month IT support. Has it reached the right people on your side, or is there anyone else I should send it to?</p>
<p>If it helps your approval process, I can send a one-page summary or join a 15-minute call with your finance team. We would need a purchase order or written acceptance by 15 December to begin onboarding on 1 January.</p>
<p>Kind regards,<br>Aisha</p>
</blockquote>
<p>Business buyers often need a purchase order before they can accept. Asking about the approval route early saves weeks; our explainer on <a href="/blog/purchase-requisition-vs-purchase-order">purchase requisitions and purchase orders</a> shows the internal steps your quote may be waiting on.</p>

<h2>Template 5: Responding when the client says it is too expensive</h2>
<blockquote>
<p>Hi Mark,</p>
<p>Thanks for letting me know; that is really helpful. Could you share the budget you had in mind? There are a few ways to bring the price down without cutting corners:</p>
<ul>
<li>Phase the work: do the front garden now and the rear in spring.</li>
<li>Switch from natural stone to porcelain paving, which saves roughly 18% on materials.</li>
<li>Keep the existing edging rather than replacing it.</li>
</ul>
<p>Tell me which options interest you and I will send a revised quote.</p>
<p>Lee</p>
</blockquote>
<p>Notice the figure: if the materials line on the original quote is 4,200.00 and porcelain costs 3,450.00, the saving is 750.00, or about 18%. Showing the math keeps the conversation about scope, not about whether your price was fair. If you are deciding how much room you have to move, our guide on <a href="/blog/markup-vs-margin">markup vs margin</a> helps you check what a discount does to your profit.</p>

<h2>How to track quotes so follow-ups happen</h2>
<p>A follow-up sequence fails if you forget it. A spreadsheet with these columns is enough for most small businesses:</p>
<table>
  <thead><tr><th>Quote no.</th><th>Client</th><th>Value</th><th>Sent</th><th>Follow-up 1</th><th>Follow-up 2</th><th>Expires</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td>Q-2026-041</td><td>P. Patel</td><td>2,340.00</td><td>12 Nov</td><td>17 Nov</td><td>24 Nov</td><td>12 Dec</td><td>Open</td></tr>
    <tr><td>Q-2026-052</td><td>Brightway Ltd</td><td>10,500.00</td><td>13 Nov</td><td>20 Nov</td><td>27 Nov</td><td>15 Dec</td><td>Awaiting PO</td></tr>
    <tr><td>Q-2026-038</td><td>M. Okafor</td><td>6,900.00</td><td>3 Nov</td><td>7 Nov</td><td>14 Nov</td><td>3 Dec</td><td>Revising</td></tr>
  </tbody>
</table>
<p>Your win rate is simply quotes accepted divided by quotes sent. If you send 20 quotes in a month and 7 are accepted, your win rate is 35%. Tracking it month by month tells you whether changes to your pricing or follow-ups are working. A consistent <a href="/blog/quotation-number-format">quotation numbering system</a> makes this log far easier to keep.</p>

<h2>What to do when the client picks someone else</h2>
<p>Losing a quote is normal; what you do next decides whether you get the next one. Reply graciously, thank the client for considering you and ask one short question: "Would you mind telling me what tipped the decision? It helps me improve my quotes." Clients often answer honestly, and the replies are valuable. If three clients in a row say a competitor started sooner, your problem is scheduling, not price. If they say the other quote was clearer, look again at your layout and scope wording.</p>
<blockquote>
<p>Hi Mark,</p>
<p>Thanks for letting me know, and good luck with the garden. If it is useful for my own planning, I would be grateful to know what made the difference, whether price, timing or something else.</p>
<p>If anything changes, or you need help with the rear garden next year, I would be happy to quote again.</p>
<p>Lee</p>
</blockquote>
<p>Mark the quote as lost in your tracker with the reason. Over a few months, the "reason lost" column becomes one of the most useful pricing tools you have.</p>

<h2>Text messages and phone calls</h2>
<p>Email is the best channel for the quote itself, but a follow-up does not have to be an email. For homeowners and sole traders, a short text message ("Hi Priya, it's Sam from Holt Tiling. Did the quote come through OK? Happy to answer any questions.") often gets a faster reply. For larger business quotes, a phone call after the second email can surface the real blocker, such as a budget freeze or a missing approval. Whatever channel you use, write a one-line note in your tracker so you do not double up.</p>

<h2>Follow-up mistakes to avoid</h2>
<ul>
  <li><strong>"Just bumping this up."</strong> It adds nothing. Every follow-up should contain a question, an update or an option.</li>
  <li><strong>Guilt or pressure.</strong> Lines like "I haven't heard back" or "I need an answer today" push clients away.</li>
  <li><strong>Discounting by reflex.</strong> Offer a scope change before a price cut.</li>
  <li><strong>Following up forever.</strong> After two or three messages, close the quote politely.</li>
  <li><strong>Mixing in marketing.</strong> A follow-up about a quote the client asked for is a business message. If you start adding newsletters or promotions, those are marketing emails. In the US, the FTC's <a href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business" target="_blank" rel="noopener noreferrer">CAN-SPAM compliance guide</a> explains that commercial messages need an opt-out and that the primary purpose of a message decides how it is treated. This is general information, not legal advice.</li>
</ul>

<h2>When the client says yes</h2>
<p>Reply quickly, confirm the start date and send a deposit or first invoice that uses the same line items and quote number as the accepted quotation. Our guide to <a href="/blog/deposit-invoice">deposit invoices</a> shows how to bill an advance and deduct it from the final invoice. If the client later goes quiet on payment rather than on the quote, switch to our <a href="/blog/payment-reminder-emails">payment reminder email templates</a>.</p>

<p>Need the quotation or the deposit invoice itself? Create it in our <a href="/invoice-generator">free invoice generator</a>, which lets you add line items, tax and terms, then download a PDF in a couple of minutes without creating an account.</p>
`,
  },
  {
    slug: "request-for-quotation-format",
    title: "Request for Quotation (RFQ) Format and Sample",
    description:
      "Request for quotation (RFQ) format with required fields, a filled RFQ sample, an email template and tips for comparing supplier quotes fairly and quickly.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["quotation-comparison-format", "purchase-order-template", "procurement-process"],
    faqs: [
      {
        q: "What is a request for quotation?",
        a: "A request for quotation (RFQ) is a document a buyer sends to suppliers asking for prices on clearly specified goods or services. It lists items, quantities, specifications, delivery requirements and the deadline for responses. Suppliers reply with quotations, and the buyer compares them on price and terms before issuing a purchase order to the chosen supplier. RFQs work best when the requirement is well defined.",
      },
      {
        q: "What is the difference between an RFQ and an RFP?",
        a: "An RFQ asks for prices on something already specified, such as 200 office chairs of a stated model, so price and delivery usually decide the award. A request for proposal (RFP) describes a problem or outcome and invites suppliers to propose how they would deliver it, so method, experience and quality are scored alongside price. Use an RFQ when you know exactly what you want.",
      },
      {
        q: "Is a quotation in response to an RFQ legally binding?",
        a: "It depends on the jurisdiction and the wording. In US federal simplified acquisitions, a quotation is not treated as an offer; the government's order is the offer, which the supplier accepts. In many private transactions, a quotation with a fixed price and validity period can be treated as an offer that the buyer accepts. Check local law and state clearly in your RFQ how acceptance works.",
      },
      {
        q: "How many suppliers should receive an RFQ?",
        a: "Three is a common minimum for routine purchases because it gives a meaningful price comparison without too much admin. Many organisations set thresholds in their purchasing policy, such as one quote under a small amount and three written quotes above it. For specialised items you may only find two capable suppliers; record why so the decision can be audited later.",
      },
      {
        q: "What should be included in an RFQ?",
        a: "Include the buyer's details, an RFQ reference number, issue date and response deadline, a clear item list with specifications, quantities and units, delivery address and date, required payment terms, the quote validity you need, evaluation criteria, how to submit and a contact person for questions. Asking suppliers to price in a set table makes comparison much easier.",
      },
      {
        q: "How long should suppliers have to respond to an RFQ?",
        a: "For simple, off-the-shelf items, five to ten working days is usual. Allow longer for custom, imported or technical items where suppliers need to check stock or get prices from manufacturers. Set a specific date and time, publish answers to supplier questions to all bidders and avoid extending the deadline for one supplier only, which is unfair to the others.",
      },
    ],
    content: `
<p>A request for quotation (RFQ) is the buyer's side of a quote: a document you send to several suppliers asking each one to price the same, clearly defined list of goods or services by a set deadline. A good RFQ format makes every reply comparable line by line, so you can choose on price, delivery and terms rather than on whoever wrote the longest email. This page gives you the fields, a filled-in sample and a cover email you can adapt.</p>

<h2>RFQ meaning and when to use one</h2>
<p>An RFQ is used when you already know exactly what you need: the item, the specification and the quantity. Typical examples are stationery, IT hardware, uniforms, packaging, raw materials, a fixed set of cleaning services or a defined printing job. Because the requirement is fixed, the decision usually comes down to price, lead time and payment terms.</p>
<p>If you cannot define the solution yet, for example "we need a new booking system", a request for proposal (RFP) is a better fit, because suppliers need room to propose methods. A request for information (RFI) comes even earlier, when you are still learning what the market offers.</p>
<table>
  <thead><tr><th>Document</th><th>Use it when</th><th>Supplier sends back</th><th>Usually decided on</th></tr></thead>
  <tbody>
    <tr><td>RFI</td><td>You are exploring options</td><td>Information, capabilities</td><td>Shortlist only</td></tr>
    <tr><td>RFQ</td><td>The requirement is fully specified</td><td>A priced quotation</td><td>Price, delivery, terms</td></tr>
    <tr><td>RFP</td><td>You need a solution designed</td><td>A proposal with method and price</td><td>Weighted quality and price</td></tr>
  </tbody>
</table>
<p>The RFQ usually sits in the middle of a wider buying cycle: requisition, RFQ, comparison, purchase order, delivery and invoice. Our overview of the <a href="/blog/procurement-process">procurement process for small businesses</a> shows where each step fits.</p>

<h2>Required fields in a request for quotation format</h2>
<h3>Header</h3>
<ul>
  <li><strong>Title:</strong> "Request for Quotation".</li>
  <li><strong>RFQ number:</strong> a unique reference such as RFQ-2026-118 that suppliers must quote back.</li>
  <li><strong>Issue date</strong> and <strong>closing date and time</strong> for responses, with time zone.</li>
  <li><strong>Buyer details:</strong> organisation name, address, contact person, email and phone.</li>
</ul>
<h3>Requirement</h3>
<ul>
  <li><strong>Item table:</strong> line number, description, specification or model, unit of measure and quantity.</li>
  <li><strong>Acceptable alternatives:</strong> say whether "or equivalent" products may be offered.</li>
  <li><strong>Delivery:</strong> address, required date, Incoterm for international supply and whether installation is needed.</li>
</ul>
<h3>Commercial terms</h3>
<ul>
  <li><strong>Currency</strong> and whether prices should include or exclude tax.</li>
  <li><strong>Payment terms</strong> you intend to offer, such as Net 30.</li>
  <li><strong>Quote validity required</strong>, for example 60 days from the closing date.</li>
  <li><strong>Warranty</strong>, after-sales support or certifications required.</li>
</ul>
<h3>Instructions</h3>
<ul>
  <li><strong>How to respond:</strong> email address or portal, file format and what must be included.</li>
  <li><strong>Evaluation criteria:</strong> for example lowest total price meeting specification, or price 70% and delivery 30%.</li>
  <li><strong>Questions:</strong> a deadline for clarifications and a promise to share answers with all suppliers.</li>
  <li><strong>Statement that the RFQ is not an order</strong> and that no contract exists until a purchase order is issued.</li>
</ul>

<h2>Request for quotation sample</h2>
<p>Here is a filled RFQ sample for a small office fit-out. You can copy the structure into Word, Excel or a PDF.</p>
<table>
  <tbody>
    <tr><th>Request for Quotation</th><td>RFQ-2026-118</td></tr>
    <tr><th>Issued by</th><td>Harbour Design Studio, 22 Quay Street, Bristol. Contact: R. Malik, purchasing@example.com</td></tr>
    <tr><th>Issue date</th><td>12 November 2026</td></tr>
    <tr><th>Closing date</th><td>24 November 2026, 17:00 GMT</td></tr>
    <tr><th>Delivery</th><td>To the address above by 15 December 2026, ground floor, no lift required</td></tr>
    <tr><th>Prices</th><td>In GBP, shown excluding VAT, delivery included</td></tr>
    <tr><th>Payment terms</th><td>Net 30 from receipt of a correct invoice</td></tr>
    <tr><th>Quote validity</th><td>At least 60 days from the closing date</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Line</th><th>Description and specification</th><th>Unit</th><th>Qty</th><th>Unit price</th><th>Line total</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Ergonomic office chair, adjustable lumbar and armrests, BS EN 1335 or equivalent</td><td>each</td><td>18</td><td></td><td></td></tr>
    <tr><td>2</td><td>Desk, 1600 x 800 mm, white top, steel frame</td><td>each</td><td>18</td><td></td><td></td></tr>
    <tr><td>3</td><td>Under-desk pedestal, 3 drawers, lockable</td><td>each</td><td>18</td><td></td><td></td></tr>
    <tr><td>4</td><td>Assembly and removal of packaging</td><td>lot</td><td>1</td><td></td><td></td></tr>
    <tr><td colspan="5"><strong>Subtotal / VAT / Total</strong></td><td></td></tr>
  </tbody>
</table>
<p>Leaving the price columns blank and asking suppliers to complete your table is the single best way to get comparable answers. Add a line at the bottom for the supplier to state lead time, warranty and quote validity.</p>

<h2>RFQ email template</h2>
<blockquote>
<p><strong>Subject:</strong> RFQ-2026-118: office furniture for Harbour Design Studio (closes 24 Nov)</p>
<p>Dear Sales Team,</p>
<p>Harbour Design Studio invites you to quote for the office furniture listed in the attached request for quotation RFQ-2026-118.</p>
<p>Please complete the price table, state your lead time and warranty, and return your quotation as a PDF to purchasing@example.com by 17:00 GMT on 24 November 2026. Questions should reach us by 19 November; we will share answers with all suppliers invited to quote.</p>
<p>This RFQ is not an order. We will issue a purchase order to the selected supplier.</p>
<p>Kind regards,<br>R. Malik, Office Manager</p>
</blockquote>

<h2>How to run an RFQ, step by step</h2>
<ol>
  <li><strong>Write the specification.</strong> Be precise about size, model, standards and quantity. Vague specs produce quotes you cannot compare.</li>
  <li><strong>Pick suppliers.</strong> Three is a common minimum for routine purchases. Check that each can actually deliver to your location and timeline.</li>
  <li><strong>Send the same RFQ to everyone at the same time.</strong> Same documents, same deadline.</li>
  <li><strong>Handle questions openly.</strong> If one supplier asks something that affects price, share the answer with all of them.</li>
  <li><strong>Compare on total cost.</strong> Include delivery, installation, payment terms and warranty, not just unit price. A <a href="/blog/quotation-comparison-format">comparative statement of quotations</a> lays this out side by side.</li>
  <li><strong>Award with a purchase order.</strong> Issue a PO that references the RFQ number and the supplier's quote number. Our <a href="/blog/purchase-order-template">purchase order template</a> shows the fields.</li>
  <li><strong>Tell unsuccessful suppliers.</strong> A short thank-you keeps them willing to quote next time.</li>
</ol>

<h2>RFQs in government purchasing</h2>
<p>Public bodies use RFQs heavily. In the US, the federal government uses Standard Form 18 to request quotations; the Federal Acquisition Regulation states that <a href="https://www.acquisition.gov/far/53.213" target="_blank" rel="noopener noreferrer">SF 18 is used to obtain price, cost, delivery and related information from suppliers</a>. Under the simplified acquisition procedures in <a href="https://www.acquisition.gov/far/part-13" target="_blank" rel="noopener noreferrer">FAR Part 13</a>, a supplier's quotation is not treated as an offer; the government's order is the offer, and a contract forms when the supplier accepts it. If you sell to federal agencies, you will also need an active registration; see our <a href="/blog/sam-gov-registration">SAM.gov registration guide</a>. Rules differ in other countries and in state and local purchasing, so always read the RFQ's own instructions. This is general information, not legal advice.</p>

<h2>Comparing RFQ responses: a worked example</h2>
<p>Suppose three suppliers reply to RFQ-2026-118. On unit prices alone, Supplier B looks cheapest. Once delivery, assembly and payment terms are added, the picture changes.</p>
<table>
  <thead><tr><th></th><th>Supplier A</th><th>Supplier B</th><th>Supplier C</th></tr></thead>
  <tbody>
    <tr><td>Chairs (18)</td><td>18 x 185.00 = 3,330.00</td><td>18 x 162.00 = 2,916.00</td><td>18 x 179.00 = 3,222.00</td></tr>
    <tr><td>Desks (18)</td><td>18 x 210.00 = 3,780.00</td><td>18 x 205.00 = 3,690.00</td><td>18 x 199.00 = 3,582.00</td></tr>
    <tr><td>Pedestals (18)</td><td>18 x 95.00 = 1,710.00</td><td>18 x 88.00 = 1,584.00</td><td>18 x 92.00 = 1,656.00</td></tr>
    <tr><td>Assembly</td><td>Included</td><td>900.00</td><td>350.00</td></tr>
    <tr><td>Delivery</td><td>Included</td><td>250.00</td><td>Included</td></tr>
    <tr><td><strong>Total (excl. VAT)</strong></td><td><strong>8,820.00</strong></td><td><strong>9,340.00</strong></td><td><strong>8,810.00</strong></td></tr>
    <tr><td>Lead time</td><td>3 weeks</td><td>2 weeks</td><td>6 weeks</td></tr>
    <tr><td>Payment terms</td><td>Net 30</td><td>50% upfront</td><td>Net 30</td></tr>
  </tbody>
</table>
<p>Supplier B is the most expensive once extras are included and wants half the money up front. Supplier C is 10.00 cheaper than A, but its six-week lead time misses the 15 December delivery date in the RFQ, so it does not meet the requirement. Supplier A wins: it meets the specification and the date at the lowest compliant total. Record this reasoning in a comparison sheet; auditors and managers care about why a supplier was chosen, not just who.</p>

<h2>If you are the supplier answering an RFQ</h2>
<ul>
  <li>Quote the buyer's RFQ number on every page and in your email subject.</li>
  <li>Price every line in the buyer's table, even if you also attach your own quotation.</li>
  <li>State clearly any line you cannot supply or any alternative product you are offering.</li>
  <li>Give a validity period at least as long as the buyer asked for; our note on the <a href="/blog/quotation-validity-period">quotation validity period</a> explains how to word it.</li>
  <li>Submit before the deadline; late responses are often excluded without being read.</li>
</ul>
<p>Our <a href="/blog/quotation-format">quotation format guide</a> covers the supplier document in detail.</p>

<h2>Common RFQ mistakes</h2>
<ul>
  <li><strong>No quantity or unit.</strong> "Chairs" is not a requirement; "18 each" is.</li>
  <li><strong>Mixing tax-inclusive and tax-exclusive prices.</strong> State which you want.</li>
  <li><strong>Unequal information.</strong> Telling one supplier more than the others undermines a fair comparison.</li>
  <li><strong>Comparing unit prices only.</strong> Delivery charges, minimum order quantities and payment terms can reverse the ranking.</li>
  <li><strong>No closing time.</strong> A date alone invites arguments about whether a 23:58 submission counts.</li>
</ul>

<p>Suppliers replying to your RFQ can build their quotation in our <a href="/invoice-generator">free invoice generator</a>: set the title to Quotation, enter the buyer's RFQ number as the reference, list each line and download a PDF. No account or sign-up is needed.</p>
`,
  },
  {
    slug: "bid-proposal-template",
    title: "Bid Proposal Template for Contractors",
    description:
      "Bid proposal template for contractors: sections to include, a filled sample with pricing math, exclusions, schedule, bonding basics and common bid mistakes.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["construction-quotation-format", "bill-of-quantities-format", "estimate-template"],
    faqs: [
      {
        q: "What is a bid proposal in construction?",
        a: "A bid proposal is a contractor's written offer to complete a defined scope of work for a stated price and schedule. It usually includes the contractor's details, project description, scope of work, itemised or lump-sum pricing, exclusions, timeline, payment terms, insurance and licensing information and a signature block. Once the owner accepts it, it often becomes part of the contract or is replaced by a formal contract.",
      },
      {
        q: "What is the difference between a bid and an estimate?",
        a: "An estimate is an approximate price, often given early to help a client budget, and it can change as details emerge. A bid is a firm offer submitted to win the work, usually based on plans and specifications and often in competition with other contractors. Once accepted, a bid normally binds the contractor to the price unless the scope changes through a change order.",
      },
      {
        q: "How do contractors calculate a bid price?",
        a: "Start with direct costs: materials with waste allowance, labour hours multiplied by loaded hourly cost, equipment and subcontractor quotes. Add site costs such as permits, skips and temporary facilities. Then add overhead to cover office and business costs, and a profit margin. Many contractors also include a small contingency for known risks. Check the final number against similar past jobs before submitting.",
      },
      {
        q: "Do I need a bid bond to submit a bid?",
        a: "Only if the bid documents require one. Many public and larger private projects ask for bid security, often a bid bond, so the owner is protected if the winning bidder refuses to sign. Small private jobs rarely require one. On US federal construction contracts above $150,000, performance and payment bonds are generally required after award under the Miller Act, as set out in the FAR.",
      },
      {
        q: "How long is a bid proposal valid?",
        a: "Thirty to ninety days is common, and public bid documents often set the period for you. State the validity period clearly on the proposal so material price changes do not leave you locked into an old number. If the owner wants to accept after expiry, you can confirm the original price or issue a revised bid with updated costs.",
      },
      {
        q: "What should be listed as exclusions in a bid?",
        a: "List anything a client might reasonably assume is included but is not: permits and fees, engineering or design, removal of hazardous materials, landscaping repair, painting after drywall, utility connection charges, furniture moving, or work hidden behind walls. Clear exclusions prevent disputes and give you a basis for a change order if extra work is requested.",
      },
    ],
    content: `
<p>A bid proposal template gives contractors a consistent way to turn plans, a site visit and a cost estimate into a firm offer the owner can accept. The best bid proposals are not the longest; they are the ones that make the scope, price, exclusions and schedule impossible to misread. Below you will find the sections every bid should include, a filled-in sample with the pricing math shown, and the mistakes that cost contractors jobs or margin.</p>

<h2>What a bid proposal is (and is not)</h2>
<p>A bid proposal is a written offer to complete a defined scope for a defined price. It is usually prepared from drawings, specifications or a bill of quantities, and it is often one of several bids the owner compares. That makes it different from an early budget figure. Our article on <a href="/blog/quote-vs-estimate">quote vs estimate</a> explains why an estimate can move while a bid or quote is generally expected to hold.</p>
<p>For small residential jobs, a detailed quotation may be enough; see our <a href="/blog/construction-quotation-format">construction quotation format</a>. Bid proposals become important when you are competing on a tender, responding to a general contractor as a subcontractor, or pricing work from formal documents.</p>

<h2>Sections in a contractor bid proposal template</h2>
<ol>
  <li><strong>Header:</strong> your business name, licence number where required, address, phone, email and logo; bid number and date.</li>
  <li><strong>Client and project:</strong> owner or general contractor name, project name, site address and the documents your bid is based on (drawing numbers, revision letters, specification sections, addenda received).</li>
  <li><strong>Scope of work:</strong> a plain-language description of what you will do, organised by trade or phase.</li>
  <li><strong>Pricing:</strong> lump sum, unit prices or a schedule of values. Show tax treatment.</li>
  <li><strong>Alternates and options:</strong> priced add or deduct items the owner can choose.</li>
  <li><strong>Exclusions and assumptions:</strong> what is not included and what you have assumed.</li>
  <li><strong>Schedule:</strong> start date, duration, key milestones and lead times for long-lead materials.</li>
  <li><strong>Payment terms:</strong> deposit, progress payments, retainage and due dates.</li>
  <li><strong>Insurance, licensing and bonding:</strong> what you carry and what you can provide.</li>
  <li><strong>Validity period:</strong> how long the price holds.</li>
  <li><strong>Acceptance block:</strong> signature, name, title and date for both parties.</li>
</ol>

<h2>Bid proposal sample: commercial office refurbishment</h2>
<table>
  <tbody>
    <tr><th>Bid no.</th><td>BID-2026-019</td></tr>
    <tr><th>Date</th><td>12 November 2026</td></tr>
    <tr><th>Contractor</th><td>Ridgeway Interiors LLC, Licence no. on file, 410 Market St</td></tr>
    <tr><th>Client</th><td>Elmfield Property Group</td></tr>
    <tr><th>Project</th><td>Suite 300 refurbishment, 1,800 sq ft</td></tr>
    <tr><th>Based on</th><td>Drawings A-101 to A-104 Rev C, Specification sections 09 21 16 and 09 91 23, Addendum 1</td></tr>
  </tbody>
</table>
<h3>Scope of work</h3>
<ul>
  <li>Demolish two existing partitions and remove debris from site.</li>
  <li>Build 140 linear feet of new metal stud and drywall partitions to 9 ft, finished level 4.</li>
  <li>Supply and install 6 solid-core doors with frames and lever hardware.</li>
  <li>Prime and paint all new and existing walls, two coats.</li>
  <li>Supply and install 1,800 sq ft of carpet tile, including floor preparation.</li>
</ul>
<h3>Pricing (schedule of values)</h3>
<table>
  <thead><tr><th>Item</th><th>Basis</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Demolition and disposal</td><td>Lump sum</td><td>2,400.00</td></tr>
    <tr><td>Partitions</td><td>140 lf x 68.00</td><td>9,520.00</td></tr>
    <tr><td>Doors, frames, hardware</td><td>6 x 1,150.00</td><td>6,900.00</td></tr>
    <tr><td>Painting</td><td>4,600 sq ft wall area x 1.85</td><td>8,510.00</td></tr>
    <tr><td>Carpet tile</td><td>1,800 sq ft x 5.40</td><td>9,720.00</td></tr>
    <tr><td>General conditions (supervision, protection, cleanup)</td><td>Lump sum</td><td>3,200.00</td></tr>
    <tr><td colspan="2"><strong>Total bid (sales tax on materials included)</strong></td><td><strong>40,250.00</strong></td></tr>
  </tbody>
</table>
<h3>Alternates</h3>
<ul>
  <li>Alternate 1, add: glass sidelight at conference room door, 1,350.00.</li>
  <li>Alternate 2, deduct: owner supplies carpet tile, labour only, minus 5,940.00.</li>
</ul>
<h3>Exclusions and assumptions</h3>
<ul>
  <li>Excludes electrical, data, HVAC and fire alarm work.</li>
  <li>Excludes permits and plan review fees (can be added at cost).</li>
  <li>Excludes testing or removal of asbestos or other hazardous materials.</li>
  <li>Assumes normal working hours, Monday to Friday, with clear access to the suite.</li>
</ul>
<h3>Schedule and payment</h3>
<p>Start within 10 working days of signed acceptance; duration 4 weeks. Payment: 10% on signing, monthly progress billing against the schedule of values, 5% retainage released at substantial completion, invoices due Net 30. Bid valid for 45 days.</p>

<h2>How the pricing was built</h2>
<p>The unit rates above did not come from guesswork. Take the partition line. Suppose a crew of two installs 35 linear feet per day, so 140 feet takes 4 days or 64 labour hours. At a loaded labour cost of 48.00 per hour, labour is 3,072.00. Materials (studs, track, board, screws, tape, compound) for 140 feet come to 3,150.00 with 10% waste. Direct cost is 6,222.00. Adding 15% overhead (933.30) gives 7,155.30, then a 25% markup on that cost (1,788.83) gives 8,944.13. Rounded to a clean unit rate, 64.00 per foot would cover it; Ridgeway used 68.00 to allow for the 9 ft height and corner details.</p>
<p>If you want a deeper walk-through of building rates from labour and materials, read our guides on <a href="/blog/job-costing">job costing for contractors</a> and <a href="/blog/overhead-costs">calculating an overhead rate</a>.</p>

<h2>Bid bonds, performance bonds and public work</h2>
<p>Public and large private projects often require bid security, usually a bid bond, with the bid. After award, larger contracts may need performance and payment bonds. On US federal construction, the FAR requires performance and payment bonds for construction contracts exceeding $150,000, with some exceptions, as set out in <a href="https://www.acquisition.gov/far/28.102-1" target="_blank" rel="noopener noreferrer">FAR 28.102-1</a>. States and other countries set their own thresholds for public work. Always read the instructions to bidders, because a missing bond or unsigned form can disqualify an otherwise winning bid. This is general information, not legal advice.</p>

<h2>Step-by-step: preparing a bid</h2>
<ol>
  <li><strong>Read every document.</strong> Drawings, specifications, addenda and the instructions to bidders. Record revision letters on your bid.</li>
  <li><strong>Visit the site.</strong> Check access, parking, existing conditions and anything the drawings do not show.</li>
  <li><strong>Take off quantities.</strong> Measure from drawings, or price against a <a href="/blog/bill-of-quantities-format">bill of quantities</a> if one is provided.</li>
  <li><strong>Get subcontractor and supplier quotes</strong> in writing, with their own exclusions.</li>
  <li><strong>Build direct costs, then add overhead, contingency and profit.</strong></li>
  <li><strong>Write the scope and exclusions</strong> in plain language.</li>
  <li><strong>Check for completeness.</strong> Compare your total against similar past jobs per square foot or per unit.</li>
  <li><strong>Submit on time</strong> in the requested format and keep proof of submission.</li>
</ol>

<h2>Lump sum, unit price or cost-plus?</h2>
<p>The pricing method changes how your bid proposal template should look. Pick the one the bid documents ask for, or the one that matches how well the scope is defined.</p>
<table>
  <thead><tr><th>Method</th><th>How the bid shows price</th><th>Who carries quantity risk</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td>Lump sum (stipulated sum)</td><td>One total, usually supported by a schedule of values</td><td>Contractor</td><td>Fully designed work</td></tr>
    <tr><td>Unit price</td><td>Rate per unit with estimated quantities; paid on actual quantities</td><td>Owner</td><td>Earthworks, paving, repetitive items</td></tr>
    <tr><td>Cost-plus</td><td>Actual cost plus a fixed fee or percentage, often with a cap</td><td>Owner (mostly)</td><td>Fast-track or uncertain scope</td></tr>
    <tr><td>Time and materials</td><td>Hourly labour rates plus materials at cost plus markup</td><td>Owner</td><td>Repairs and small undefined jobs</td></tr>
  </tbody>
</table>
<p>For a unit-price bid, the total is only an estimate. If you bid 400 cubic yards of excavation at 18.00 (7,200.00) and the actual quantity is 460, you bill 460 x 18.00 = 8,280.00. Make that mechanism explicit in the proposal, and for cost-plus bids, define exactly which costs are reimbursable and how the fee is calculated.</p>

<h2>Writing the cover letter</h2>
<p>Many owners read the cover letter first. Keep it to one page: thank them for the invitation, state the bid amount and validity, confirm that you have received all addenda, and highlight two or three things that set you apart, such as a similar completed project, a crew available on the required start date or an alternate that saves money. Attach the detailed bid behind it, and sign it with a name and title of someone authorised to commit the company.</p>

<h2>Common bid proposal mistakes</h2>
<ul>
  <li><strong>Pricing from old drawings.</strong> Always state which revision your bid is based on.</li>
  <li><strong>Missing exclusions.</strong> If permits, patching or hazardous materials are not mentioned, the client may assume they are included.</li>
  <li><strong>Forgetting general conditions.</strong> Supervision, protection, skips and cleanup are real costs.</li>
  <li><strong>No mechanism for changes.</strong> State that extra work will be priced by written change order; see our guide to <a href="/blog/scope-creep-change-order">billing scope creep with a change order</a>.</li>
  <li><strong>Unclear retainage and payment terms.</strong> These shape your cash flow for months.</li>
  <li><strong>No validity period.</strong> Material prices move; protect yourself.</li>
</ul>

<h2>After you win the bid</h2>
<p>Turn the schedule of values into your billing plan. Each month, invoice the percentage complete on each line, less retainage. Our guides to <a href="/blog/progress-billing">progress billing</a> and the broader <a href="/blog/construction-invoice-guide">construction invoice guide</a> show how to present those invoices so they are approved quickly.</p>

<p>You can prepare the bid summary or the first deposit invoice in our <a href="/invoice-generator">free invoice generator</a>. Enter your line items, retainage notes and payment terms, then download the finished PDF; you do not need to sign up or install anything.</p>
`,
  },
  {
    slug: "bill-of-quantities-format",
    title: "Bill of Quantities (BOQ) Format",
    description:
      "Bill of quantities (BOQ) format explained: columns, units, sections, a priced BOQ sample with worked math, and how contractors use a BOQ in Excel to tender.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["bid-proposal-template", "construction-quotation-format", "construction-invoice-guide"],
    faqs: [
      {
        q: "What is a bill of quantities?",
        a: "A bill of quantities (BOQ) is a document that lists every measurable item of work in a construction project with its description, unit and quantity. It is usually prepared by a quantity surveyor or estimator from the drawings and specifications. Contractors fill in rates for each item to produce a priced bill, which makes competing tenders directly comparable and later helps value variations and interim payments.",
      },
      {
        q: "What are the columns in a BOQ format?",
        a: "A standard BOQ has six columns: item number or reference, description of the work, unit of measurement, quantity, rate and amount. The amount is the quantity multiplied by the rate. Many BOQs add a column or note for the specification clause, and some split the rate into labour, material and plant. Each page or section ends with a subtotal carried to a summary.",
      },
      {
        q: "Who prepares the bill of quantities?",
        a: "On traditional projects, the client's quantity surveyor or cost consultant prepares the BOQ from the design, and contractors price it during tender. On smaller jobs, or design-and-build work, contractors often prepare their own quantities. Either way, quantities should be measured using a stated method of measurement so everyone understands what each item includes.",
      },
      {
        q: "What is the difference between a BOQ and an estimate?",
        a: "A BOQ is a structured list of quantities measured from the design, and it may be issued unpriced. An estimate is a calculation of what the job will cost, which may use a BOQ as its basis but also includes overheads, risk and profit decisions. A priced BOQ submitted with a tender becomes part of the contractor's offer and is often a contract document.",
      },
      {
        q: "What are preliminaries in a BOQ?",
        a: "Preliminaries cover the costs of running the site that are not tied to a single measured item, such as site management, welfare facilities, temporary fencing, scaffolding, insurance, skips, cleaning and site security. They are usually priced as a lump sum or as a time-related cost per week. Underpricing preliminaries is a common reason contractors lose money on otherwise well-priced jobs.",
      },
      {
        q: "Can I make a BOQ in Excel?",
        a: "Yes, and most small contractors do. Set up columns for item, description, unit, quantity, rate and amount, with a formula multiplying quantity by rate on each row. Group items into sections with subtotals, then link those subtotals to a summary sheet that adds preliminaries, contingencies and tax. Lock the formula cells before sending the sheet for pricing so the totals cannot be broken.",
      },
    ],
    content: `
<p>A bill of quantities (BOQ) breaks a construction project into every measurable item, such as cubic metres of concrete, square metres of plaster or the number of doors, and lists each with a unit and quantity so contractors can price it line by line. The BOQ format is simple: item, description, unit, quantity, rate and amount. What takes skill is measuring consistently and writing descriptions that leave no doubt about what is included. This guide covers the structure, a priced sample and how to build one in Excel.</p>

<h2>Why a BOQ is used</h2>
<p>When five contractors price a building from drawings alone, each measures differently, and the bids cannot be compared fairly. A BOQ fixes the quantities so every bidder prices the same thing. That gives the client a like-for-like comparison and gives everyone a shared basis for later valuations: if 20 extra square metres of blockwork are added, the agreed rate already exists.</p>
<p>In the UK and many Commonwealth markets, building BOQs are commonly measured to the RICS New Rules of Measurement. <a href="https://www.rics.org/content/dam/ricsglobal/documents/standards/october_2021_nrm_2.pdf" target="_blank" rel="noopener noreferrer">NRM 2, detailed measurement for building works</a>, sets out how items are measured and described, and distinguishes firm bills (for a lump-sum price on a fully designed project) from approximate bills that are remeasured as built. Civil engineering work often uses a different method. Whatever method applies, state it in the BOQ preamble.</p>

<h2>Standard bill of quantities format</h2>
<table>
  <thead><tr><th>Column</th><th>What goes in it</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Item / Ref</td><td>A unique reference, often section letter plus number</td><td>C.04</td></tr>
    <tr><td>Description</td><td>The work, materials, standard and location</td><td>Blockwork, 100 mm dense concrete blocks in cement mortar 1:4, internal walls</td></tr>
    <tr><td>Unit</td><td>The unit of measurement</td><td>m2</td></tr>
    <tr><td>Quantity</td><td>Measured amount</td><td>86</td></tr>
    <tr><td>Rate</td><td>Price per unit, filled in by the contractor</td><td>38.50</td></tr>
    <tr><td>Amount</td><td>Quantity x rate</td><td>3,311.00</td></tr>
  </tbody>
</table>

<h3>Common units</h3>
<ul>
  <li><strong>m3</strong> (cubic metres): excavation, concrete, fill.</li>
  <li><strong>m2</strong> (square metres): walls, plaster, paint, floor finishes, roofing.</li>
  <li><strong>m</strong> (linear metres): skirting, pipes, kerbs, gutters.</li>
  <li><strong>nr</strong> (number): doors, windows, sanitary fittings, light points.</li>
  <li><strong>kg or t</strong>: reinforcement steel.</li>
  <li><strong>item</strong> or <strong>sum</strong>: lump-sum items such as a temporary hoarding.</li>
</ul>
<p>In US practice you will see cubic yards, square feet and linear feet instead; the structure is identical.</p>

<h3>Typical sections</h3>
<ol>
  <li>Preliminaries (site set-up, management, welfare, insurance, scaffolding).</li>
  <li>Substructure (excavation, foundations, ground slab).</li>
  <li>Frame and upper floors.</li>
  <li>Walls and partitions.</li>
  <li>Roof.</li>
  <li>Windows and doors.</li>
  <li>Finishes (wall, floor and ceiling).</li>
  <li>Services (plumbing, electrical, mechanical), often priced by specialists.</li>
  <li>External works.</li>
  <li>Provisional sums, prime cost sums and contingencies.</li>
</ol>

<h2>Priced BOQ sample: single-storey rear extension</h2>
<p>The figures below are illustrative. Your rates will depend on location, labour costs and suppliers.</p>
<table>
  <thead><tr><th>Item</th><th>Description</th><th>Unit</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td colspan="6"><strong>Section B: Substructure</strong></td></tr>
    <tr><td>B.01</td><td>Excavate trench for strip foundation, max 1.0 m deep, remove spoil off site</td><td>m3</td><td>9.6</td><td>65.00</td><td>624.00</td></tr>
    <tr><td>B.02</td><td>Concrete C25 in strip foundation, poured against earth</td><td>m3</td><td>7.2</td><td>145.00</td><td>1,044.00</td></tr>
    <tr><td>B.03</td><td>Ground floor slab, 150 mm concrete on DPM, insulation and hardcore</td><td>m2</td><td>24</td><td>92.00</td><td>2,208.00</td></tr>
    <tr><td colspan="5"><strong>Section B subtotal</strong></td><td><strong>3,876.00</strong></td></tr>
    <tr><td colspan="6"><strong>Section C: Walls</strong></td></tr>
    <tr><td>C.01</td><td>Cavity wall, facing brick outer leaf, 100 mm insulation, block inner leaf</td><td>m2</td><td>42</td><td>165.00</td><td>6,930.00</td></tr>
    <tr><td>C.02</td><td>Steel lintel over opening, 2.4 m</td><td>nr</td><td>2</td><td>210.00</td><td>420.00</td></tr>
    <tr><td colspan="5"><strong>Section C subtotal</strong></td><td><strong>7,350.00</strong></td></tr>
    <tr><td colspan="6"><strong>Section F: Finishes</strong></td></tr>
    <tr><td>F.01</td><td>Plasterboard and skim to internal walls</td><td>m2</td><td>48</td><td>28.00</td><td>1,344.00</td></tr>
    <tr><td>F.02</td><td>Emulsion paint, mist coat and two coats, walls and ceiling</td><td>m2</td><td>72</td><td>9.50</td><td>684.00</td></tr>
    <tr><td colspan="5"><strong>Section F subtotal</strong></td><td><strong>2,028.00</strong></td></tr>
  </tbody>
</table>

<h3>BOQ summary</h3>
<table>
  <thead><tr><th>Section</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>A: Preliminaries (6 weeks x 650.00)</td><td>3,900.00</td></tr>
    <tr><td>B: Substructure</td><td>3,876.00</td></tr>
    <tr><td>C: Walls</td><td>7,350.00</td></tr>
    <tr><td>F: Finishes</td><td>2,028.00</td></tr>
    <tr><td>Provisional sum: electrical installation</td><td>2,500.00</td></tr>
    <tr><td>Contingency (5% of measured work: 13,254.00 x 0.05)</td><td>662.70</td></tr>
    <tr><td><strong>Total excluding tax</strong></td><td><strong>20,316.70</strong></td></tr>
  </tbody>
</table>
<p>Check the math: measured work is 3,876.00 + 7,350.00 + 2,028.00 = 13,254.00. Add preliminaries of 3,900.00, the 2,500.00 provisional sum and the 662.70 contingency, and the total is 20,316.70. Sales tax or VAT is added on the summary or the invoice, depending on local rules.</p>

<h2>How quantities are measured: a worked example</h2>
<p>Quantities in a BOQ come from "taking off" the drawings. Here is how the B.01 and C.01 figures in the sample were produced.</p>
<h3>Trench excavation (B.01)</h3>
<p>The extension's foundation runs along three sides: 4.0 m + 6.0 m + 4.0 m = 14.0 m of trench, but the drawings show the trench at 0.6 m wide and 1.0 m deep with corner overlaps, giving an effective length of 16.0 m. Volume = 16.0 x 0.6 x 1.0 = 9.6 m3. The concrete fill (B.02) is 16.0 x 0.6 x 0.75 m deep = 7.2 m3, because the top 250 mm of the trench is taken up by brickwork below ground level.</p>
<h3>Cavity wall (C.01)</h3>
<p>The external wall is 14.0 m long and 2.7 m high from floor to wall plate: 14.0 x 2.7 = 37.8 m2. Add the below-ground section between foundation and floor level, about 14.0 x 0.45 = 6.3 m2, giving 44.1 m2. Deduct the door opening of 2.4 x 2.1 = 5.04 m2 only if it exceeds the minimum deduction set by your measurement rules; here it does, so 44.1 - 5.04 = 39.06 m2. The sample rounds up to 42 m2 to include the returns at each end where the extension meets the house. In a real BOQ, you would measure those returns separately and record each dimension in "dimension sheets" so anyone can check the figure.</p>
<p>The lesson: every quantity should be traceable to a drawing and a calculation. If a client or surveyor questions a number, you should be able to show the working in minutes.</p>

<h2>Provisional sums and prime cost sums</h2>
<p>A <strong>provisional sum</strong> is an allowance for work that cannot be fully defined at tender, such as electrical work awaiting a design. It is adjusted to the actual cost later. A <strong>prime cost (PC) sum</strong> is an allowance for goods or work from a nominated supplier, such as a kitchen chosen by the client, to which the contractor adds handling and profit. Label both clearly so the client knows these figures will change.</p>

<h2>How to make a BOQ in Excel</h2>
<ol>
  <li>Create columns: Item, Description, Unit, Qty, Rate, Amount.</li>
  <li>In the Amount column, use a formula such as =D5*E5 on each row and copy it down.</li>
  <li>Group rows by section and add a subtotal row using SUM for each section.</li>
  <li>Create a Summary sheet that references each section subtotal, then add preliminaries, provisional sums and contingency.</li>
  <li>Add a preamble sheet stating the measurement method, drawings used, tax treatment and what rates include.</li>
  <li>Lock formula cells and protect the sheet before sending it to bidders, so only the Rate column can be edited.</li>
  <li>Export a PDF copy for the record alongside the editable file.</li>
</ol>

<h2>How contractors use a BOQ</h2>
<ul>
  <li><strong>Pricing a tender:</strong> build up each rate from labour, materials and plant, then add overheads and profit. Our guide on <a href="/blog/job-costing">job costing for contractors</a> shows how to build a rate.</li>
  <li><strong>Writing the bid:</strong> the priced BOQ supports your <a href="/blog/bid-proposal-template">bid proposal</a> and makes your number defensible.</li>
  <li><strong>Interim payments:</strong> each month, value work done against BOQ quantities and rates. This is the foundation of <a href="/blog/progress-billing">progress billing</a>.</li>
  <li><strong>Valuing variations:</strong> extra or omitted work is valued at BOQ rates where the work is similar, which speeds up change orders.</li>
  <li><strong>Final account:</strong> remeasured quantities and adjusted provisional sums produce the final contract sum.</li>
</ul>
<p>For smaller jobs that do not need a full BOQ, an itemised <a href="/blog/construction-quotation-format">construction quotation</a> with quantities and unit rates gives the client much of the same clarity.</p>

<h2>BOQ format variations by country</h2>
<p>The six-column structure is the same almost everywhere, but conventions differ. UK and Commonwealth bills often follow NRM 2 and use metric units with VAT added on the summary. In India, Pakistan and the Gulf, public works BOQs frequently follow schedules of rates published by government departments, and items may reference those schedule codes. US contractors more often work from a schedule of values grouped by specification division rather than a full measured bill. Always follow the format the tender documents set.</p>

<h2>Common BOQ mistakes</h2>
<ul>
  <li><strong>Vague descriptions.</strong> "Brickwork" without size, type, mortar or location invites disputes.</li>
  <li><strong>Mixing units.</strong> Measuring the same item in m2 in one section and m in another.</li>
  <li><strong>Missing items.</strong> Lintels, cavity closers, making good and waste disposal are often forgotten.</li>
  <li><strong>Arithmetic errors.</strong> Always use formulas and check that the summary agrees with section subtotals.</li>
  <li><strong>Underpriced preliminaries.</strong> Site management and scaffolding run for the whole programme; price them by time.</li>
  <li><strong>Unclear tax.</strong> State whether rates exclude sales tax or VAT.</li>
</ul>

<h2>From BOQ to invoice</h2>
<p>Once the job starts, your invoices should mirror the BOQ: same item references, same rates, with the quantity completed this period. That makes approval much faster. Our <a href="/blog/construction-invoice-guide">construction invoice guide</a> covers retainage, materials on site and progress claims in more detail.</p>

<p>When it is time to bill against your BOQ, you can enter the items and rates in our <a href="/invoice-generator">free invoice generator</a> and download a professional PDF invoice or quotation. It is free, with no sign-up required.</p>
`,
  },
];
