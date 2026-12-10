import type { PostDraft } from "../blog";

export const INVOICE_BASICS_2026_D_POSTS: PostDraft[] = [
  {
    slug: "quotation-number-format",
    title: "Quotation Number Format: How to Number Quotes",
    description:
      "Choose a quotation number format that stays tidy: prefix, year and sequence patterns, revision suffixes, linking quotes to invoices, and Excel formulas.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-validity-period", "invoice-numbering-system", "quotation-format"],
    faqs: [
      {
        q: "What is a good quotation number format?",
        a: "A good format combines a short prefix, the year and a zero-padded sequence number, such as QT-2026-0001. The prefix tells everyone it is a quote rather than an invoice, the year resets the count each January without creating duplicates, and the padding keeps numbers sorting correctly in folders and spreadsheets. Add a revision suffix such as R1 when you change an issued quote.",
      },
      {
        q: "Do quotations need to be numbered sequentially?",
        a: "Usually not by law. Sequential numbering rules in VAT and GST systems normally apply to invoices, not quotes. Sequential quote numbers are still worth using because they make it easy to find a quote, track how many you send, measure your conversion rate and spot a missing document. Keep quotes in a separate series from invoices so the invoice sequence stays unbroken.",
      },
      {
        q: "Should a quote number and invoice number be the same?",
        a: "No. Use separate number series so that each invoice number is unique and sequential within your invoice records. Instead, reference the quote on the invoice, for example: Invoice INV-2026-0215, ref. Quotation QT-2026-0089. Some businesses reuse the numeric part (QT-0089 becomes INV-0089), but that breaks the invoice sequence when some quotes are never accepted.",
      },
      {
        q: "How do I number a revised quotation?",
        a: "Keep the original number and add a revision suffix, such as QT-2026-0089-R1 for the first revision and R2 for the second. This shows the customer and your team that the documents are versions of the same offer, and it makes clear which is current. State on the revised quote that it replaces the earlier version, so the customer does not accept an outdated price.",
      },
      {
        q: "Can I include the client name in a quote number?",
        a: "You can add a short client code, such as QT-ACME-2026-003, which helps when you send many quotes to a few large clients. Avoid full names, which make numbers long and change if the client rebrands. A client code works best when you also keep a global sequence, so you can still count total quotes sent in a year.",
      },
    ],
    content: `
<p>QT-2026-0001. That is the quotation number format most small businesses settle on after trying a few alternatives: a short prefix, the year, and a four-digit sequence. It tells the customer the document is a quote, keeps numbers unique across years, and sorts correctly in any folder or spreadsheet. This guide covers the common patterns, how to handle revisions, how to link a quote number to the invoice that follows, and how to generate numbers automatically.</p>

<h2>Why quotation numbers matter</h2>
<p>A quote number is the reference the customer will quote back to you when they accept, ask a question or raise a purchase order. Without one, "the quote from last Tuesday" can mean three different documents. A consistent format also lets you:</p>
<ul>
  <li>Find any quote in seconds in your email or files.</li>
  <li>Track how many quotes you send and how many convert to orders.</li>
  <li>Show which version of a revised quote is current.</li>
  <li>Link the quote to the resulting sales order and invoice for a clean audit trail.</li>
</ul>
<p>Unlike invoices, quotations generally do not have to follow a legally required sequence. Official invoice guidance, such as the UK government's list of <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what an invoice must include</a>, asks for a unique identification number on invoices; quotes sit outside those rules. That gives you flexibility, but it is still worth being consistent.</p>

<h2>Common quotation number formats</h2>
<table>
  <thead><tr><th>Format</th><th>Example</th><th>Best for</th><th>Watch out for</th></tr></thead>
  <tbody>
    <tr><td>Prefix + sequence</td><td>Q-0147</td><td>Very small businesses</td><td>No year, so it never resets and grows long</td></tr>
    <tr><td>Prefix + year + sequence</td><td>QT-2026-0147</td><td>Most businesses</td><td>Choose padding (0001) large enough for a year's volume</td></tr>
    <tr><td>Prefix + year/month + sequence</td><td>QT-2611-012</td><td>High volume, monthly reporting</td><td>Sequence resets monthly, so always include YYMM</td></tr>
    <tr><td>Prefix + client code + sequence</td><td>QT-HBF-2026-004</td><td>A few large repeat clients</td><td>Keep a master log to avoid duplicates across clients</td></tr>
    <tr><td>Prefix + branch/salesperson + sequence</td><td>QT-LDS-2026-0031</td><td>Multiple locations or sales reps</td><td>Each branch needs its own counter</td></tr>
    <tr><td>Prefix + project code</td><td>QT-PRJ221-01</td><td>Project businesses quoting several phases</td><td>Harder to count total quotes per year</td></tr>
  </tbody>
</table>
<h3>Choosing a prefix</h3>
<p>Use a prefix that cannot be confused with an invoice: QT, QUO, Q or EST (if you call them estimates). Keep it to two or three letters. If you also issue proforma invoices, give them their own prefix, such as PF; our comparison of a proforma invoice vs quotation explains when each is used.</p>
<h3>Padding the sequence</h3>
<p>Zero-padding (0001 rather than 1) keeps documents in order when sorted alphabetically. Without it, QT-2026-10 sorts before QT-2026-2. If you send fewer than 1,000 quotes a year, three digits are enough; four digits give room to grow.</p>

<h2>How to number revised quotations</h2>
<p>Quotes change: a customer removes an item, asks for a cheaper material, or the validity period lapses and prices need updating. Do not issue a fresh number for each change. Keep the base number and add a revision suffix:</p>
<ul>
  <li>QT-2026-0089 (original, issued 3 November)</li>
  <li>QT-2026-0089-R1 (removed item 4, issued 6 November)</li>
  <li>QT-2026-0089-R2 (updated prices after expiry, issued 10 December)</li>
</ul>
<p>Add a line to the revised document: "This quotation replaces QT-2026-0089-R1 dated 6 November 2026." That one sentence stops a customer accepting an outdated price. When a quote expires, our guide to the <a href="/blog/quotation-validity-period">quotation validity period</a> covers whether to extend it or revise it.</p>

<h2>Linking quotation numbers to orders and invoices</h2>
<p>A tidy paper trail runs quote &rarr; order &rarr; invoice, with each document referring back to the one before:</p>
<table>
  <thead><tr><th>Document</th><th>Number</th><th>Reference shown</th></tr></thead>
  <tbody>
    <tr><td>Quotation</td><td>QT-2026-0089-R1</td><td>&ndash;</td></tr>
    <tr><td>Customer purchase order</td><td>PO-55120 (customer's number)</td><td>Ref. QT-2026-0089-R1</td></tr>
    <tr><td>Sales order / order confirmation</td><td>SO-2026-0061</td><td>Ref. QT-2026-0089-R1, PO-55120</td></tr>
    <tr><td>Invoice</td><td>INV-2026-0215</td><td>Ref. SO-2026-0061, PO-55120</td></tr>
  </tbody>
</table>
<p>Keep quotes and invoices in <strong>separate number series</strong>. Many quotes are never accepted, and if invoice numbers were derived from quote numbers, your invoice sequence would have gaps that tax auditors and accountants ask about. Our guide to <a href="/blog/invoice-numbering-system">building an invoice numbering system</a> explains why an unbroken invoice sequence matters. If you issue order confirmations, see the sales order template for the middle step.</p>
<p>On the invoice itself, put the quote or PO number in a labelled reference field, not buried in the notes. The difference between your own reference and the customer's is covered in invoice reference numbers.</p>

<h2>Generating quotation numbers automatically</h2>
<h3>In Excel or Google Sheets</h3>
<p>Keep a quote log with one row per quote. If column A holds the running sequence (1, 2, 3...), this formula builds the number:</p>
<p><strong>="QT-"&amp;TEXT(TODAY(),"yyyy")&amp;"-"&amp;TEXT(A2,"0000")</strong></p>
<p>That returns QT-2026-0001 for row 2. Replace TODAY() with the quote date cell (for example B2) so numbers do not change when you open the file next year. For a revision, add &amp;"-R"&amp;C2 where column C holds the revision number.</p>
<h3>A simple quote log</h3>
<table>
  <thead><tr><th>Quote no.</th><th>Date</th><th>Client</th><th>Value</th><th>Valid until</th><th>Status</th><th>Invoice no.</th></tr></thead>
  <tbody>
    <tr><td>QT-2026-0087</td><td>28 Oct 2026</td><td>Harbour Foods Ltd</td><td>&pound;4,250.00</td><td>27 Nov 2026</td><td>Accepted</td><td>INV-2026-0209</td></tr>
    <tr><td>QT-2026-0088</td><td>30 Oct 2026</td><td>Greenway Dental</td><td>&pound;1,180.00</td><td>29 Nov 2026</td><td>Open</td><td>&ndash;</td></tr>
    <tr><td>QT-2026-0089-R1</td><td>6 Nov 2026</td><td>Marsh &amp; Co</td><td>&pound;2,960.00</td><td>6 Dec 2026</td><td>Revised</td><td>&ndash;</td></tr>
    <tr><td>QT-2026-0090</td><td>9 Nov 2026</td><td>Oakfield School</td><td>&pound;7,400.00</td><td>8 Feb 2027</td><td>Declined</td><td>&ndash;</td></tr>
  </tbody>
</table>
<p>With this log, your conversion rate is simple arithmetic: if 18 of 45 quotes this quarter were accepted, that is 18 &divide; 45 = 40%. The client names above are illustrative.</p>
<p>If you just need a batch of consistent numbers, our <a href="/tools/invoice-number-generator">number generator tool</a> creates sequences with any prefix and padding, and works for quotes as well as invoices.</p>

<h2>Setting up your quote numbering in five steps</h2>
<ol>
  <li><strong>Pick a prefix</strong> that differs from your invoice prefix, such as QT if your invoices use INV.</li>
  <li><strong>Decide whether to include the year</strong> (recommended) and whether to reset the sequence each January.</li>
  <li><strong>Choose the padding</strong> based on volume: three digits for under 1,000 quotes a year, four for more.</li>
  <li><strong>Define the revision rule</strong>: base number plus -R1, -R2 for changes after the quote is sent.</li>
  <li><strong>Start a log</strong> (spreadsheet or software) and record every number as soon as it is issued, including quotes that are later declined.</li>
</ol>
<p>Write the rule down in one sentence, for example "QT-YYYY-NNNN, reset each January, revisions as -R1", and share it with anyone who sends quotes. Most numbering problems start when two people in the same business use different patterns.</p>

<h2>Changing an existing numbering system</h2>
<p>If your current quotes are numbered 1, 2, 3 or have no numbers at all, you do not need to renumber old documents. Start the new format from a clean date, such as 1 January, and note the change in your log: "From QT-2027-0001, previous quotes numbered 1&ndash;412." Old quotes keep their original references, which matters because customers may still quote them back to you. If you move to quoting software, check whether it lets you set the starting number so the sequence continues from your spreadsheet without overlapping.</p>

<h2>What to show next to the quote number</h2>
<p>The quotation number works best when it sits with the other identifying details at the top right of the document:</p>
<ul>
  <li>Quotation number (and revision)</li>
  <li>Quotation date</li>
  <li>Valid until date</li>
  <li>Customer reference or enquiry number, if they gave one</li>
  <li>Your contact name for questions</li>
</ul>

<h2>Should quote numbers be hard to guess?</h2>
<p>Some businesses worry that a quote numbered QT-2026-0012 tells customers how few quotes they send. If that bothers you, start the sequence at a higher number (QT-2026-1001) or use a month-based format. What you should not do is skip numbers randomly, because a log with unexplained gaps is harder to audit and makes missing quotes impossible to spot. A higher starting number gives the same impression without losing the sequence.</p>

<h2>Quotation number format examples by business type</h2>
<ul>
  <li><strong>Freelancer:</strong> Q-26-014 (short; low volume).</li>
  <li><strong>Trades business:</strong> EST-2026-0231, since customers expect "estimate".</li>
  <li><strong>Wholesaler with two warehouses:</strong> QT-MCR-2026-0412 and QT-BHM-2026-0198.</li>
  <li><strong>Agency with retainer clients:</strong> QT-NLS-2026-007 (client code NLS) plus a global log.</li>
  <li><strong>Exporter:</strong> QT-EX-2026-0056, keeping export quotes separate for currency and Incoterms tracking.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
  <li><strong>Same prefix for quotes and invoices</strong>, so accounts teams pay a quote by mistake.</li>
  <li><strong>New numbers for every revision</strong>, leaving the customer with three "final" quotes.</li>
  <li><strong>Dates only, no sequence</strong> (QT-20261112). Two quotes on the same day collide.</li>
  <li><strong>Reusing a number</strong> after a quote is declined. Mark it declined and move on.</li>
  <li><strong>Formats that change every year</strong>, which breaks searching and reporting.</li>
</ul>
<p>For the rest of the document, our <a href="/blog/quotation-format">quotation format guide</a> shows where the number, date and validity go. When the customer accepts, create the invoice in our <a href="/invoice-generator">free invoice generator</a> and add the quote number as the reference. No sign-up is required, and the invoice downloads as a PDF.</p>
`,
  },
];
