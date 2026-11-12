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
<p>Use a prefix that cannot be confused with an invoice: QT, QUO, Q or EST (if you call them estimates). Keep it to two or three letters. If you also issue proforma invoices, give them their own prefix, such as PF; our comparison of a <a href="/blog/proforma-invoice-vs-quotation">proforma invoice vs quotation</a> explains when each is used.</p>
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
<p>Keep quotes and invoices in <strong>separate number series</strong>. Many quotes are never accepted, and if invoice numbers were derived from quote numbers, your invoice sequence would have gaps that tax auditors and accountants ask about. Our guide to <a href="/blog/invoice-numbering-system">building an invoice numbering system</a> explains why an unbroken invoice sequence matters. If you issue order confirmations, see the <a href="/blog/sales-order-template">sales order template</a> for the middle step.</p>
<p>On the invoice itself, put the quote or PO number in a labelled reference field, not buried in the notes. The difference between your own reference and the customer's is covered in <a href="/blog/invoice-reference-number">invoice reference numbers</a>.</p>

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
  {
    slug: "invoice-rounding-rules",
    title: "Invoice Rounding Rules for Tax and Totals",
    description:
      "Invoice rounding rules explained: line vs total tax rounding, UK VAT, Australian GST, Indian GST round-off, cash rounding and currency decimals, with examples.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["how-to-calculate-invoice-total", "vat-invoice-guide", "how-to-calculate-gst"],
    faqs: [
      {
        q: "Should tax be rounded per line or on the invoice total?",
        a: "Both methods are widely used and generally accepted, as long as you apply one consistently. Rounding per line makes each line self-contained; rounding once on the total gives a figure exactly equal to the rate times the taxable amount. The two can differ by a cent or penny on invoices with many lines. Check what your tax authority allows and what your accounting software does.",
      },
      {
        q: "What is round half up?",
        a: "Round half up means that a value exactly halfway between two cents goes to the higher one, so 0.125 becomes 0.13 and 0.124 becomes 0.12. It is the most common rule on invoices, and the Australian Taxation Office describes rounding half a cent upwards. Some systems use banker's rounding, where halves go to the nearest even digit, so 0.125 becomes 0.12. Make sure your tools agree.",
      },
      {
        q: "Can I round VAT down in the UK?",
        a: "HMRC's VAT guidance includes a rounding concession that lets businesses round down the total VAT payable on an invoice to a whole penny, and offers alternative rules for line-level calculations such as rounding to the nearest penny or half penny. The detailed conditions are in VAT Notice 700. Whichever method you use should be applied consistently across your invoices.",
      },
      {
        q: "What is the round off line on Indian GST invoices?",
        a: "Many Indian invoices show a Round off line that adjusts the grand total to the nearest whole rupee, for example a total of 11,799.62 rounded up by 0.38 to 11,800.00. Indian GST law allows tax, interest and similar amounts to be rounded to the nearest rupee. Keep the round-off amount small and visible, and post it to a rounding account in your books.",
      },
      {
        q: "Why is my invoice total one cent different from my customer's calculation?",
        a: "Usually because one side rounds tax per line and the other rounds it on the total, or because a spreadsheet stores hidden decimals. For example, three lines of 1.10 at 5 percent tax give 0.055 each, which rounds to 0.06 per line and 0.18 in total, but 3.30 times 5 percent is 0.165, which rounds to 0.17. Agree the method and show the tax rate on the invoice.",
      },
    ],
    content: `
<p>Rounding sounds trivial until a customer's accounts team rejects an invoice because your tax figure is one cent higher than theirs. Invoice rounding rules decide three things: whether you round tax on each line or once on the total, which direction a half cent goes, and how many decimal places the currency uses. Get those right and be consistent, and your invoices will match your customer's records and your tax return.</p>
<p>This guide explains the main methods with worked numbers, then summarises the rules used in the UK, Australia, India and for cash payments. It is general information; check your tax authority's guidance or your accountant for your own situation.</p>

<h2>Line-level vs total-level rounding</h2>
<p>There are two basic ways to calculate tax on a multi-line invoice:</p>
<ul>
  <li><strong>Line-level (per line):</strong> calculate and round the tax on each line, then add the rounded amounts.</li>
  <li><strong>Total-level (per invoice or per rate):</strong> add the net amounts for each tax rate, calculate the tax once, then round.</li>
</ul>
<h3>Worked example where the methods differ</h3>
<p>Three lines, each $1.10 net, with tax at 5%:</p>
<table>
  <thead><tr><th>Line</th><th>Net</th><th>Tax (exact)</th><th>Tax rounded per line</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>$1.10</td><td>$0.055</td><td>$0.06</td></tr>
    <tr><td>2</td><td>$1.10</td><td>$0.055</td><td>$0.06</td></tr>
    <tr><td>3</td><td>$1.10</td><td>$0.055</td><td>$0.06</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>$3.30</strong></td><td><strong>$0.165</strong></td><td><strong>$0.18</strong></td></tr>
  </tbody>
</table>
<p>Line-level rounding (half up) gives $0.18. Total-level rounding gives 3.30 &times; 5% = 0.165, which rounds to $0.17 (half up) or $0.16 (if rounded down). Three different answers from the same invoice, all from legitimate methods. On a 200-line wholesale invoice, the gap can grow to a dollar or more.</p>
<h3>Which should you use?</h3>
<ul>
  <li><strong>Total-level</strong> is simpler to check (rate &times; taxable amount) and is common in service invoicing.</li>
  <li><strong>Line-level</strong> suits retail and wholesale, where each line may be returned or credited separately, and where customers' purchasing systems match line by line.</li>
</ul>
<p>The key is consistency. Pick one, configure your software to match, and use the same method on credit notes as on the original invoices.</p>

<h2>Rounding direction: half up, half even and rounding down</h2>
<table>
  <thead><tr><th>Method</th><th>0.125 becomes</th><th>0.135 becomes</th><th>Where you see it</th></tr></thead>
  <tbody>
    <tr><td>Round half up</td><td>0.13</td><td>0.14</td><td>Most invoices; Excel's ROUND (rounds halves away from zero)</td></tr>
    <tr><td>Round half even (banker's rounding)</td><td>0.12</td><td>0.14</td><td>Some programming languages and databases by default</td></tr>
    <tr><td>Round down (truncate)</td><td>0.12</td><td>0.13</td><td>Permitted by some tax rules for the tax total</td></tr>
  </tbody>
</table>
<p>If you build invoices in a spreadsheet and your customer uses software written in another language, these defaults can disagree. A related trap: computers store some decimals inexactly, so 1.005 may be held as 1.00499999 and round to 1.00. Rounding the tax amount explicitly with ROUND(value, 2) at each step avoids most surprises. Our guide to <a href="/blog/how-to-calculate-invoice-total">calculating invoice totals</a> shows where to place the ROUND functions.</p>

<h2>UK VAT rounding</h2>
<p>HMRC's VAT guide (VAT Notice 700) includes a long-standing rounding concession. HMRC's internal manual explains that it allows the total VAT payable on an invoice to be rounded down to a whole penny, and provides alternative rules for line or unit calculations, such as rounding to the nearest 1p or 0.5p, or rounding down to a tenth of a penny for unit prices. See HMRC's manual on <a href="https://www.gov.uk/hmrc-internal-manuals/vat-trader-records/vatrec12010" target="_blank" rel="noopener noreferrer">the invoice rounding concession</a> for the background. Retailers who calculate VAT at line level have specific guidance on applying it.</p>
<p>In practice, most UK small businesses calculate VAT on the invoice total for each rate and round to the nearest penny or round down. Our <a href="/blog/vat-invoice-guide">VAT invoice guide</a> covers the other fields a VAT invoice must show.</p>

<h2>Australian GST rounding</h2>
<p>The Australian Taxation Office's <a href="https://www.ato.gov.au/businesses-and-organisations/gst-excise-and-indirect-taxes/gst/tax-invoices" target="_blank" rel="noopener noreferrer">tax invoices guidance</a> sets out the rules:</p>
<ul>
  <li><strong>One taxable sale on the invoice:</strong> round GST to the nearest cent, rounding 0.5 cents up.</li>
  <li><strong>Several taxable sales:</strong> use either the <strong>total invoice rule</strong> (add up the GST and round once) or the <strong>taxable supply rule</strong> (work out GST for each sale and round the sum).</li>
  <li>If GST on every sale is exactly 1/11 of its price, you can calculate GST on the total GST-exclusive value and round once.</li>
</ul>
<p>Example: two items at A$9.99 GST-inclusive. GST on each is 9.99 &divide; 11 = 0.90818... Total invoice rule: 19.98 &divide; 11 = 1.8163... = <strong>A$1.82</strong>. Taxable supply rule, rounding at the end: 0.90818 + 0.90818 = 1.81636 = <strong>A$1.82</strong>. Here the methods agree; with more lines, they can differ by a cent, which is acceptable as long as you stay consistent.</p>

<h2>Indian GST rounding and the "Round off" line</h2>
<p>Indian GST law allows tax, interest, penalty and similar amounts to be rounded off to the nearest rupee, and many businesses round the invoice grand total too. That is why Indian invoices often show a separate <strong>Round off</strong> line:</p>
<table>
  <tbody>
    <tr><td>Taxable value</td><td>&#8377;9,999.68</td></tr>
    <tr><td>CGST 9%</td><td>&#8377;899.97</td></tr>
    <tr><td>SGST 9%</td><td>&#8377;899.97</td></tr>
    <tr><td>Round off</td><td>+&#8377;0.38</td></tr>
    <tr><td><strong>Grand total</strong></td><td><strong>&#8377;11,800.00</strong></td></tr>
  </tbody>
</table>
<p>The math: 9,999.68 + 899.97 + 899.97 = 11,799.62, rounded up by 0.38. Post the round-off amount to a dedicated rounding account so it does not distort sales or tax figures. The broader GST calculation is covered in our guide on <a href="/blog/how-to-calculate-gst">how to calculate GST</a>, and other invoice fields are in the <a href="/blog/gst-invoice-guide">GST invoice guide</a>.</p>

<h2>Cash rounding</h2>
<p>Some countries have withdrawn their smallest coins, so cash totals are rounded to the nearest 5 cents at the point of payment. Canada stopped distributing the penny in 2013, and Australia removed 1c and 2c coins in the early 1990s. Cash rounding normally applies only to the final cash payment; card and bank transfer payments are charged to the exact cent. On the invoice, keep the exact total and, if you accept cash, show the cash rounding adjustment on the receipt.</p>

<h2>Currency decimals</h2>
<p>Not every currency uses two decimal places. Japanese yen and Korean won have no minor unit in everyday invoicing, while the Kuwaiti dinar, Bahraini dinar and Omani rial use three decimals. When you invoice in a foreign currency, round to that currency's decimals and state the currency code. Exchange rate conversions are another source of small differences; see our guide to the <a href="/blog/foreign-currency-invoice">foreign currency invoice</a> for how to show converted amounts.</p>

<h2>Rounding unit prices and quantities</h2>
<p>Rounding also bites when unit prices have more than two decimals. If you sell screws at $0.0425 each, show the unit price to four decimals and round only the line total: 2,000 &times; 0.0425 = $85.00. Rounding the unit price to $0.04 first would give $80.00, a $5.00 loss. Quantities measured in decimals, such as 12.75 square metres, need the same care; see <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a>.</p>

<h2>Rounding on credit notes and partial payments</h2>
<p>Credit notes should reverse the original invoice exactly. If the original invoice charged $0.18 tax on three lines using line-level rounding, a credit note for one of those lines should credit $0.06, not 1.10 &times; 5% recalculated on a different basis. Copy the original figures rather than recalculating.</p>
<p>Partial payments raise a similar question. If a customer pays 50% of a $1,124.27 invoice, the payment is $562.135, which has to be rounded. Agree that the first instalment rounds down ($562.13) and the final instalment clears the exact remaining balance ($562.14). That way the two payments always add up to the invoice total.</p>

<h2>How to set up rounding in a spreadsheet</h2>
<table>
  <thead><tr><th>Purpose</th><th>Formula</th><th>Result for 0.165</th></tr></thead>
  <tbody>
    <tr><td>Round half up to 2 decimals</td><td>=ROUND(A2,2)</td><td>0.17</td></tr>
    <tr><td>Round down to 2 decimals</td><td>=ROUNDDOWN(A2,2)</td><td>0.16</td></tr>
    <tr><td>Round to nearest whole unit (e.g. rupee)</td><td>=ROUND(A2,0)</td><td>0</td></tr>
    <tr><td>Cash rounding to nearest 0.05</td><td>=MROUND(A2,0.05)</td><td>0.15 or 0.20 depending on stored value</td></tr>
  </tbody>
</table>
<p>Avoid formatting a cell to two decimals as a substitute for rounding: formatting changes only what you see, while the full value is still used in later calculations. MROUND is sensitive to how the number is stored, so test it with your own values before relying on it for cash receipts. For line-level tax, put ROUND inside each line's tax cell; for total-level tax, apply it once to the tax total.</p>

<h2>Practical rules to stay consistent</h2>
<ol>
  <li>Decide line-level or total-level rounding and write it down for your team.</li>
  <li>Use round half up unless your tax authority or software requires otherwise.</li>
  <li>Round each tax amount explicitly to the currency's decimals before adding it to the total.</li>
  <li>Show the tax rate on the invoice so customers can recalculate.</li>
  <li>Use the same method on credit notes as on the original invoice.</li>
  <li>If a customer's figure differs by a cent, explain your method rather than reissuing every invoice.</li>
</ol>
<p>Our <a href="/invoice-generator">online invoice generator</a> rounds tax and totals to two decimals consistently, so the figures on the page always add up. It is free, needs no sign-up and exports straight to PDF.</p>
`,
  },
  {
    slug: "unit-of-measure-on-invoice",
    title: "Unit of Measure on Invoices: Quantity, Unit and Unit Price",
    description:
      "How to show unit of measure on an invoice: common units and abbreviations, UN/ECE codes, decimal quantities, pack pricing and worked unit price examples.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-line-item-descriptions", "itemized-invoice", "invoice-rounding-rules"],
    faqs: [
      {
        q: "What is a unit of measure on an invoice?",
        a: "The unit of measure (UOM) tells the customer what one unit of the quantity column means, such as an hour, a piece, a kilogram, a square metre or a box of 50. It links quantity and unit price so the line total makes sense: 12 hours at 80 per hour is 960. Without a unit, a line showing quantity 3 can be read as 3 pieces, 3 boxes or 3 pallets.",
      },
      {
        q: "What does EA mean on an invoice?",
        a: "EA stands for each, meaning a single item. It is one of the most common unit abbreviations on invoices and purchase orders, alongside PCS (pieces) and NOS (numbers) in India. If a line shows 24 EA at 3.50, the customer is buying 24 individual items at 3.50 each, for a line total of 84.00. Use the same abbreviation the customer's purchase order uses.",
      },
      {
        q: "Can the quantity on an invoice be a decimal?",
        a: "Yes. Decimal quantities are normal for time, weight, length, area and volume, such as 2.5 hours, 12.75 square metres or 0.35 tonnes. Show enough decimals to be accurate, multiply before rounding, and round only the line total to two decimals. Whole-unit items such as chairs or licences should stay as whole numbers to avoid confusion.",
      },
      {
        q: "What unit codes are used on e-invoices?",
        a: "Many e-invoicing standards, including the European EN 16931 model, use unit codes from UN/ECE Recommendation 20, a list of three-character codes for trade units. Common examples are HUR for hour, DAY for day, KGM for kilogram, MTR for metre, MTK for square metre, LTR for litre and C62 or H87 for a single unit or piece. India's GST system uses its own unit quantity codes such as NOS and KGS.",
      },
      {
        q: "Should I price per box or per piece?",
        a: "Price in the unit the customer orders in. If they order boxes, invoice boxes and state the pack size in the description, such as Box of 100. If they order individual pieces from open stock, invoice pieces. Mixing the two, for example a quantity in boxes and a price per piece, is one of the most common causes of invoice disputes in wholesale.",
      },
    ],
    content: `
<p>A line that reads "Qty 3 &ndash; Cable &ndash; $45.00" leaves the customer guessing: three metres, three reels or three boxes? The unit of measure on an invoice answers that question. It sits between the quantity and the unit price and tells the reader what "one" means, so that quantity &times; unit price = line total is obvious. This guide covers common units and abbreviations, the standard codes used in e-invoicing, decimal quantities, pack pricing and the mistakes that trigger disputes.</p>

<h2>Quantity, unit and unit price: how they fit together</h2>
<p>Every invoice line rests on one equation:</p>
<p><strong>Quantity (in a stated unit) &times; Unit price (per that unit) = Line total</strong></p>
<table>
  <thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Unit price</th><th>Line total</th></tr></thead>
  <tbody>
    <tr><td>Bookkeeping, October reconciliation</td><td>6.5</td><td>hr</td><td>$60.00</td><td>$390.00</td></tr>
    <tr><td>Cat6 network cable, grey</td><td>3</td><td>reel (305 m)</td><td>$118.00</td><td>$354.00</td></tr>
    <tr><td>Porcelain floor tiles 600&times;600</td><td>12.75</td><td>m&sup2;</td><td>$34.00</td><td>$433.50</td></tr>
    <tr><td>Office chair, mesh back</td><td>8</td><td>ea</td><td>$145.00</td><td>$1,160.00</td></tr>
    <tr><td>Event photography</td><td>1</td><td>day</td><td>$950.00</td><td>$950.00</td></tr>
  </tbody>
</table>
<p>The math: 6.5 &times; 60 = 390.00; 3 &times; 118 = 354.00; 12.75 &times; 34 = 433.50; 8 &times; 145 = 1,160.00. Each line can be checked in seconds because the unit is stated. This column is the backbone of an <a href="/blog/itemized-invoice">itemized invoice</a>.</p>

<h2>Common units of measure and abbreviations</h2>
<p>Use clear, conventional abbreviations. Where an e-invoice or a customer's purchasing system needs a code, the UN/ECE Recommendation 20 code list is the usual reference; it provides three-character codes for units of length, area, volume, mass, time and more, published by the <a href="https://digitallibrary.un.org/record/635432?ln=en" target="_blank" rel="noopener noreferrer">United Nations Economic Commission for Europe (UN/CEFACT)</a>.</p>
<table>
  <thead><tr><th>Unit</th><th>Common abbreviation</th><th>UN/ECE Rec 20 code</th><th>Typical use</th></tr></thead>
  <tbody>
    <tr><td>Each / one unit</td><td>ea, unit</td><td>EA or C62</td><td>Individual products, licences</td></tr>
    <tr><td>Piece</td><td>pc, pcs</td><td>H87</td><td>Parts, components</td></tr>
    <tr><td>Hour</td><td>hr, hrs</td><td>HUR</td><td>Labour, consulting</td></tr>
    <tr><td>Day</td><td>day</td><td>DAY</td><td>Day rates, equipment hire</td></tr>
    <tr><td>Month</td><td>mo</td><td>MON</td><td>Retainers, subscriptions, rent</td></tr>
    <tr><td>Kilogram</td><td>kg</td><td>KGM</td><td>Food, chemicals, scrap</td></tr>
    <tr><td>Tonne (metric ton)</td><td>t</td><td>TNE</td><td>Aggregates, steel, grain</td></tr>
    <tr><td>Metre</td><td>m</td><td>MTR</td><td>Cable, fabric, piping</td></tr>
    <tr><td>Square metre</td><td>m&sup2;, sqm</td><td>MTK</td><td>Flooring, painting, cleaning</td></tr>
    <tr><td>Square foot</td><td>sq ft</td><td>FTK</td><td>US flooring, roofing, painting</td></tr>
    <tr><td>Cubic metre</td><td>m&sup3;</td><td>MTQ</td><td>Concrete, soil, timber</td></tr>
    <tr><td>Litre</td><td>L, ltr</td><td>LTR</td><td>Fuel, paint, beverages</td></tr>
    <tr><td>Kilowatt hour</td><td>kWh</td><td>KWH</td><td>Energy, EV charging</td></tr>
    <tr><td>Set</td><td>set</td><td>SET</td><td>Kits, matched items</td></tr>
    <tr><td>Pair</td><td>pr</td><td>PR</td><td>Shoes, gloves</td></tr>
    <tr><td>Box</td><td>box, bx</td><td>BX</td><td>Packed goods (state pack size)</td></tr>
  </tbody>
</table>
<p>If you issue structured e-invoices, the unit code is a required field for each line; our guide to <a href="/blog/e-invoice-template-en-16931">EN 16931 e-invoice fields</a> shows where it sits. For an ordinary PDF invoice, the plain abbreviation is enough.</p>

<h3>Units on Indian GST invoices</h3>
<p>India's GST system uses its own Unit Quantity Codes (UQC) for returns and e-invoices, such as NOS (numbers), PCS (pieces), KGS (kilograms), MTR (metres), LTR (litres), SQM (square metres) and BOX. Show the UQC alongside the HSN code on goods invoices; our article on <a href="/blog/hsn-sac-code">HSN and SAC codes</a> explains how they are reported together.</p>

<h2>Units for services: hours, days, milestones and lump sums</h2>
<p>Services need units too:</p>
<ul>
  <li><strong>Hourly work:</strong> unit "hr", quantity to two decimals (6.25 hr = 6 hours 15 minutes). Attach a timesheet if the client requires one; our <a href="/blog/timesheet-template">timesheet template</a> converts minutes to decimal hours.</li>
  <li><strong>Day rates:</strong> unit "day"; half days as 0.5.</li>
  <li><strong>Monthly services:</strong> unit "month", with the period in the description.</li>
  <li><strong>Fixed-price work:</strong> quantity 1, unit "job", "project" or "lot".</li>
  <li><strong>Milestones:</strong> quantity 1, unit "milestone", with the percentage of the total in the description.</li>
</ul>
<p>Watch the minutes-to-decimals conversion: 1 hour 20 minutes is 1.33 hours, not 1.20. At $75 per hour, billing 1.20 instead of 1.33 loses about $9.75 on every such entry.</p>

<h2>Decimal quantities and rounding</h2>
<p>Measured goods and services often need decimals. Rules of thumb:</p>
<ul>
  <li>Show the quantity to the precision you actually measured (12.75 m&sup2;, 0.35 t, 2.5 hr).</li>
  <li>Multiply first, round the line total to two decimals at the end.</li>
  <li>If the unit price has more than two decimals (for example $0.0425 per screw), show it in full.</li>
</ul>
<p>Example: 0.35 t of aggregate at $62.40 per tonne = 0.35 &times; 62.40 = $21.84. Our guide to <a href="/blog/invoice-rounding-rules">invoice rounding rules</a> covers what happens when tax is added to decimal lines.</p>

<h2>Pack sizes: per box or per piece?</h2>
<p>This is the most frequent unit-of-measure dispute in wholesale and retail supply. The rule: <strong>invoice in the unit the customer ordered</strong>, and state the pack size in the description or unit.</p>
<table>
  <thead><tr><th>Approach</th><th>Description</th><th>Qty</th><th>Unit</th><th>Unit price</th><th>Line total</th></tr></thead>
  <tbody>
    <tr><td>Per box</td><td>Nitrile gloves, size M, box of 100</td><td>3</td><td>box</td><td>$9.50</td><td>$28.50</td></tr>
    <tr><td>Per piece</td><td>Nitrile gloves, size M</td><td>300</td><td>pcs</td><td>$0.095</td><td>$28.50</td></tr>
    <tr><td>Wrong</td><td>Nitrile gloves, size M</td><td>3</td><td>(blank)</td><td>$0.095</td><td>$28.50?</td></tr>
  </tbody>
</table>
<p>The third line does not multiply: 3 &times; 0.095 = 0.285, not 28.50. Customers will query it, and their system may reject it. For trade-supply examples with mixed units, see the <a href="/blog/building-materials-invoice-template">building materials invoice template</a>.</p>

<h2>Matching the customer's purchase order</h2>
<p>Larger customers match invoices to purchase orders and delivery notes line by line (often called three-way matching). If their PO says "10 BX" and your invoice says "1,000 EA", the totals may agree but the match can still fail. Use the same unit as the PO, or show both: "10 box (1,000 ea)". The same applies to your descriptions; our list of <a href="/blog/invoice-line-item-descriptions">invoice line item description examples</a> shows how to include pack sizes and references cleanly.</p>

<h2>Units of measure by industry</h2>
<table>
  <thead><tr><th>Industry</th><th>Typical units</th><th>Example line</th></tr></thead>
  <tbody>
    <tr><td>Consulting, accounting, legal</td><td>hr, day, month</td><td>Tax advisory, 4.5 hr &times; $150.00 = $675.00</td></tr>
    <tr><td>Painting, flooring, cleaning</td><td>m&sup2;, sq ft, room</td><td>Interior painting, 420 sq ft &times; $3.20 = $1,344.00</td></tr>
    <tr><td>Landscaping and groundworks</td><td>m&sup3;, t, load, visit</td><td>Topsoil, 6 m&sup3; &times; $48.00 = $288.00</td></tr>
    <tr><td>Electrical and plumbing</td><td>ea, m, hr, call-out</td><td>Copper pipe 15 mm, 18 m &times; $4.10 = $73.80</td></tr>
    <tr><td>Food and catering</td><td>kg, head (per person), tray</td><td>Buffet lunch, 60 head &times; $22.50 = $1,350.00</td></tr>
    <tr><td>Transport and logistics</td><td>km, mile, trip, pallet</td><td>Pallet delivery, 4 pallets &times; $65.00 = $260.00</td></tr>
    <tr><td>Software and SaaS</td><td>user, licence, month</td><td>Project tool, 12 users &times; 1 month &times; $9.00 = $108.00</td></tr>
    <tr><td>Equipment hire</td><td>day, week</td><td>Mini excavator hire, 3 days &times; $210.00 = $630.00</td></tr>
  </tbody>
</table>
<p>Two-factor quantities, such as users &times; months, can either go on one line with the multiplication in the description or be split so the quantity column holds the combined figure (12 user-months). The second approach keeps the line math simple: 12 &times; $9.00 = $108.00.</p>

<h2>Converting between units</h2>
<p>Customers sometimes order in one unit while you buy or measure in another. Convert before invoicing and show the unit the customer ordered. Common conversions:</p>
<ul>
  <li>1 square metre = 10.764 square feet, so 40 m&sup2; = about 430.6 sq ft.</li>
  <li>1 kilogram = 2.2046 pounds, so 25 kg = about 55.1 lb.</li>
  <li>1 metre = 3.2808 feet, so 305 m of cable = about 1,000.6 ft.</li>
  <li>1 US gallon = 3.785 litres; 1 imperial gallon = 4.546 litres.</li>
  <li>15 minutes = 0.25 hours; 40 minutes = 0.67 hours; 50 minutes = 0.83 hours.</li>
</ul>
<p>Convert the quantity and recalculate the unit price so the line total stays the same. If you price at $34.00 per m&sup2;, the equivalent is 34.00 &divide; 10.764 = about $3.16 per sq ft; quoting $3.20 per sq ft instead would increase the bill slightly, so decide which unit is the contractual one.</p>

<h2>Minimum charges and rounding quantities up</h2>
<p>Many trades charge a minimum, such as one hour for a call-out or a 15-minute billing increment for professional time. That is fine, as long as it is agreed in advance and shown on the invoice. Two clear ways to do it:</p>
<ul>
  <li><strong>State the rule in the description:</strong> "Labour, 0.75 hr actual, billed at 1 hr minimum call-out charge".</li>
  <li><strong>Use a separate line:</strong> "Minimum call-out charge, 1 visit &times; $85.00", followed by any time beyond the first hour.</li>
</ul>
<p>Silently rounding 0.75 hr up to 1 hr, or 12.75 m&sup2; up to 13 m&sup2;, is a common source of complaints even when the difference is small.</p>

<h2>Common unit of measure mistakes</h2>
<ul>
  <li><strong>No unit column</strong>, so quantities are ambiguous.</li>
  <li><strong>Unit price per piece, quantity in boxes.</strong> The line will not multiply.</li>
  <li><strong>Minutes typed as decimals</strong> (1.30 for 1 hour 30 minutes instead of 1.5).</li>
  <li><strong>Imperial and metric mixed</strong> on the same invoice without labels.</li>
  <li><strong>Rounding quantities</strong> (12.75 m&sup2; billed as 13) without saying so; if you bill minimum or rounded quantities, state the rule.</li>
  <li><strong>Inconsistent abbreviations</strong> (pcs, pc, piece, nos) across invoices for the same product.</li>
</ul>
<p>Our <a href="/invoice-generator">invoice generator</a> lets you enter decimal quantities and name the unit in each line, then calculates the totals for you. It is free to use, needs no account and saves your invoice as a PDF.</p>
`,
  },
  {
    slug: "invoice-line-item-descriptions",
    title: "Invoice Line Item Descriptions: 40 Examples",
    description:
      "40 invoice line item description examples for services, trades, creative work and wholesale, plus a simple formula for writing descriptions clients approve.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["unit-of-measure-on-invoice", "itemized-invoice", "invoice-checklist"],
    faqs: [
      {
        q: "What is a line item description on an invoice?",
        a: "A line item description is the text that explains what each line of an invoice is charging for. It sits beside the quantity, unit and price. A good description tells the customer what was supplied, the scope or specification, and when, so that someone who was not involved in the work can approve the invoice without asking questions. Vague descriptions are a common reason invoices are delayed.",
      },
      {
        q: "How detailed should an invoice description be?",
        a: "Detailed enough that an accounts payable clerk can match it to a purchase order or contract, but short enough to read in a few seconds. Aim for one line, or two at most: the service or product, the key specification, the date or period and any reference. Put long explanations, such as timesheets or task lists, in an attachment rather than the line itself.",
      },
      {
        q: "Should I itemize my invoice or use one line?",
        a: "Itemize when the customer wants to see what they are paying for, when parts of the work have different prices or tax rates, or when the customer's purchase order has several lines. A single line works for fixed-price packages, as long as the description summarises what the package includes. When in doubt, itemize: it answers questions before they are asked.",
      },
      {
        q: "Can I use the same description every month?",
        a: "You can reuse a template, but always change the period and any variable details, such as Monthly bookkeeping, November 2026, 142 transactions. Identical descriptions every month make it hard for the customer to tell invoices apart and can lead to a duplicate payment being suspected. Including the period also helps when the customer's auditors review a year of invoices.",
      },
      {
        q: "What should I avoid in invoice descriptions?",
        a: "Avoid internal jargon, project code names the client does not use, vague words like misc or services, and descriptions that do not match the quantity and unit. Do not hide extra charges inside a general line. Also avoid including sensitive information, such as a patient's medical details, unless it is genuinely required and handled appropriately.",
      },
    ],
    content: `
<p>"Consulting &ndash; $2,400." It is accurate, but the client's finance team cannot approve it without emailing someone to ask what it covers. Good invoice line item descriptions remove that step. They tell the reader what was supplied, to what specification, and when, in one readable line. Below is a simple formula for writing them and 40 examples across services, trades, creative work and goods that you can adapt.</p>

<h2>The formula for a clear line item description</h2>
<p>Most strong descriptions follow the same pattern:</p>
<p><strong>What + scope or specification + date or period + reference (if any)</strong></p>
<ul>
  <li>Weak: "Website work"</li>
  <li>Strong: "Homepage redesign incl. 2 revision rounds, delivered 4 Nov 2026 (SOW-14)"</li>
</ul>
<p>Pair the description with the right quantity and unit so the line multiplies cleanly. If you are not sure whether something should be "1 job" or "6.5 hr", see our guide to <a href="/blog/unit-of-measure-on-invoice">units of measure on invoices</a>. UK guidance on <a href="https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" target="_blank" rel="noopener noreferrer">what an invoice must include</a> lists "a clear description of what you're charging for" as a required item, and most tax systems expect the same.</p>

<h2>Example: one invoice, written well</h2>
<table>
  <thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Brand strategy workshop, half day, on site, 21 Oct 2026</td><td>1</td><td>session</td><td>$1,200.00</td><td>$1,200.00</td></tr>
    <tr><td>Logo design: 3 concepts, 2 revision rounds, final files (SVG, PNG, PDF)</td><td>1</td><td>project</td><td>$1,800.00</td><td>$1,800.00</td></tr>
    <tr><td>Additional revisions requested 3 Nov 2026 (outside agreed scope)</td><td>2.5</td><td>hr</td><td>$90.00</td><td>$225.00</td></tr>
    <tr><td>Stock photo licences, standard web use, 4 images</td><td>4</td><td>ea</td><td>$15.00</td><td>$60.00</td></tr>
  </tbody>
</table>
<p>Total: 1,200 + 1,800 + 225 + 60 = $3,285.00. Each line answers "what is this?" without a phone call, and the out-of-scope work is clearly separated. This is the essence of an <a href="/blog/itemized-invoice">itemized invoice</a>.</p>

<h2>40 invoice line item description examples</h2>

<h3>Professional and consulting services</h3>
<ol>
  <li>Strategy consulting, market entry review for UAE, 14&ndash;18 Oct 2026</li>
  <li>Monthly bookkeeping, October 2026 (184 transactions reconciled, 2 bank accounts)</li>
  <li>Year-end accounts preparation, FY ending 31 Mar 2026</li>
  <li>Legal review of supplier agreement (12 pages), incl. one call</li>
  <li>HR policy drafting: remote work policy and leave policy</li>
</ol>
<p>Consultants who bill by phase or retainer will find more layouts in our <a href="/blog/consulting-invoice-template">consulting invoice template</a> guide.</p>

<h3>Digital, IT and software</h3>
<ol start="6">
  <li>WordPress site maintenance, November 2026: updates, backups, uptime monitoring</li>
  <li>Bug fix: checkout payment error (ticket #4471), 3.5 hr</li>
  <li>Mobile app development, Milestone 2 of 4: user login and profile screens (25%)</li>
  <li>Cloud hosting pass-through, AWS invoice for October 2026, at cost</li>
  <li>SEO audit: 120-page technical crawl, keyword report and recommendations</li>
</ol>

<h3>Creative and marketing</h3>
<ol start="11">
  <li>Social media management, November 2026: 12 posts, 3 platforms</li>
  <li>Product photography, 30 edited images, white background, delivered 6 Nov</li>
  <li>Copywriting, 4 blog articles of approx. 1,500 words each</li>
  <li>Video editing: 3-minute promo, 2 revision rounds, 1080p and vertical cut</li>
  <li>Print design: A5 flyer, double-sided, print-ready PDF</li>
</ol>

<h3>Construction and trades</h3>
<ol start="16">
  <li>Labour: bathroom tiling, 2 tradespeople, 12&ndash;14 Nov 2026</li>
  <li>Supply and fit 2 double sockets, kitchen, incl. testing certificate</li>
  <li>Emergency call-out, burst pipe, Saturday 8 Nov 2026, 7:40 pm</li>
  <li>Exterior painting, front elevation, 2 coats masonry paint (approx. 85 m&sup2;)</li>
  <li>Waste removal, 1 &times; 6-yard skip, incl. disposal fees</li>
</ol>

<h3>Home and personal services</h3>
<ol start="21">
  <li>End-of-tenancy deep clean, 2-bed flat, incl. oven and carpets</li>
  <li>Weekly lawn mowing and edging, 4 visits, November 2026</li>
  <li>Dog walking, 30-minute walks, 10 visits (3&ndash;14 Nov)</li>
  <li>Private tutoring, GCSE maths, 4 sessions of 1 hour</li>
  <li>Personal training, 8-session package, Nov&ndash;Dec 2026</li>
</ol>

<h3>Events and hospitality</h3>
<ol start="26">
  <li>Wedding photography, full day coverage (10 hours), 2 photographers</li>
  <li>Catering, buffet menu B, 80 guests at per-head rate</li>
  <li>Venue hire, main hall, 6 pm&ndash;midnight, 20 Dec 2026</li>
  <li>DJ and sound system, 5 hours incl. setup</li>
  <li>Event staffing, 4 servers &times; 6 hours</li>
</ol>

<h3>Goods, retail and wholesale</h3>
<ol start="31">
  <li>A4 copy paper, 80 gsm, box of 5 reams</li>
  <li>Nitrile gloves, size L, box of 100 (SKU NG-L-100)</li>
  <li>Office chair, mesh back, black, model OC-220</li>
  <li>Cement, OPC 53 grade, 50 kg bag</li>
  <li>Laptop, 14-inch, 16 GB RAM, 512 GB SSD, serial no. listed on delivery note</li>
</ol>

<h3>Charges, adjustments and pass-throughs</h3>
<ol start="36">
  <li>Delivery to site, Leeds LS1, flat rate</li>
  <li>Travel: mileage 64 miles at agreed rate, client site visit 21 Oct</li>
  <li>Materials at cost plus 10% handling (receipts attached)</li>
  <li>Deposit received 3 Oct 2026, quote QT-2026-0089 (deducted)</li>
  <li>Loyalty discount, 10% on services</li>
</ol>
<p>For delivery and handling lines in particular, see our guide to <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on invoices</a>.</p>

<h2>Tips for writing descriptions clients approve</h2>
<ul>
  <li><strong>Use the client's language.</strong> If their PO says "Phase 2 discovery", use that, not your internal project name.</li>
  <li><strong>Include the period</strong> for recurring work, so monthly invoices are easy to tell apart.</li>
  <li><strong>Separate out-of-scope work</strong> on its own line with the date it was requested.</li>
  <li><strong>Show pass-through costs as their own lines</strong> and say whether they are at cost or marked up.</li>
  <li><strong>Add references</strong> (PO, ticket, SOW, quote number) where the client uses them to match invoices.</li>
  <li><strong>Keep it to one or two lines.</strong> Attach timesheets, task lists or delivery notes for detail.</li>
  <li><strong>Be specific about quantities</strong> in the description when the unit alone is not enough: "box of 100", "4 sessions of 1 hour".</li>
</ul>

<h2>Descriptions that cause delays</h2>
<table>
  <thead><tr><th>Avoid</th><th>Use instead</th></tr></thead>
  <tbody>
    <tr><td>Services</td><td>IT support, November 2026, 6.5 hr (tickets attached)</td></tr>
    <tr><td>Misc</td><td>Courier: same-day documents to Manchester office, 10 Nov</td></tr>
    <tr><td>Project work</td><td>Website build, Milestone 3 of 4: content migration (25%)</td></tr>
    <tr><td>Extras</td><td>Additional revisions requested 3 Nov (outside agreed scope), 2.5 hr</td></tr>
    <tr><td>Goods as per order</td><td>Nitrile gloves, size M, box of 100, per PO-55120 line 2</td></tr>
  </tbody>
</table>
<p>If a client still comes back with a question, a calm, specific reply usually resolves it quickly; our templates for <a href="/blog/reply-to-invoice-query">replying to an invoice query</a> help. And before sending, run through our <a href="/blog/invoice-checklist">invoice checklist</a> to make sure nothing else is missing.</p>

<h2>Writing descriptions for recurring invoices</h2>
<p>Recurring invoices are where descriptions most often go stale. A retainer invoice that says "Monthly services" every month for two years gives the client's auditors nothing to work with. A better pattern keeps a fixed core and changes the variable part:</p>
<ul>
  <li>"Marketing retainer, November 2026: 12 social posts, 1 newsletter, monthly report"</li>
  <li>"Marketing retainer, December 2026: 10 social posts, 2 newsletters, monthly report"</li>
</ul>
<p>If the work varies, add the main deliverables. If it does not, the period alone is enough to make each invoice unique. The same applies to subscriptions and maintenance contracts: "Server maintenance, Q4 2026 (1 Oct&ndash;31 Dec)" is far easier to match than "Maintenance".</p>

<h2>Descriptions for milestone and deposit invoices</h2>
<p>When you bill a project in stages, each description should say which stage it is, what proportion of the total it represents and what was delivered:</p>
<ul>
  <li>"Deposit, 30% of quotation QT-2026-0089 (total $12,000.00)"</li>
  <li>"Milestone 2 of 4: design approved 28 Oct 2026, 25% of contract value"</li>
  <li>"Final payment: balance of contract, site handed over 10 Nov 2026"</li>
</ul>
<p>This lets the client see at a glance how much of the project has been billed, and stops two invoices for the same stage being paid twice.</p>

<h2>Descriptions on tax invoices</h2>
<p>Tax rules add a few requirements to descriptions. A VAT or GST invoice usually needs enough detail to identify the goods or services, and many systems expect each line's tax rate to be clear. In India, goods lines also carry an HSN code and services an SAC code. Where one invoice mixes taxable and exempt or zero-rated items, keep them on separate lines with their own descriptions, so the tax treatment of each is obvious.</p>

<h2>How long should a description be?</h2>
<p>Most invoice layouts show 60 to 100 characters comfortably on one line in a PDF. Aim for that length for the main description and use a second line only for references or specifications. If you find yourself writing a paragraph, move the detail into an attached statement of work, timesheet or delivery note and reference it: "Per timesheet attached (14 entries)".</p>

<h2>Itemized vs single-line invoices</h2>
<p>A single line is fine for a clearly defined fixed-price package, as long as the description summarises what is included ("Website package: 5 pages, contact form, 1 month support"). Itemize when parts of the work have different prices or tax treatment, when the client's purchase order has multiple lines, or when you want the client to see the value of each part. For hourly, flat-fee and retainer layouts, our <a href="/blog/service-invoice-template">service invoice template</a> shows both approaches.</p>
<p>You can type these descriptions straight into our <a href="/invoice-generator">free invoice generator</a>, add the quantity, unit and rate, and the totals calculate themselves. There is no sign-up, and the finished invoice downloads as a PDF ready to send.</p>
`,
  },
  {
    slug: "shipping-and-handling-charges-invoice",
    title: "Shipping and Handling Charges on Invoices",
    description:
      "How to show shipping and handling charges on an invoice: separate lines, flat vs weight-based pricing, tax on delivery in the US, UK and India, with an example.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["shipping-invoice-template", "sales-tax-on-shipping", "how-to-calculate-invoice-total"],
    faqs: [
      {
        q: "How do I add shipping charges to an invoice?",
        a: "Add shipping as its own line below the products, with a clear description such as Delivery, standard courier, 2 parcels, and the amount. Place it before the tax calculation if shipping is taxable where you sell, or after the taxable subtotal if it is not. Showing shipping separately lets the customer see the product price and delivery cost clearly and lets you apply the correct tax rule.",
      },
      {
        q: "What is the difference between shipping and handling?",
        a: "Shipping is the cost of transporting goods to the customer, such as a courier or freight charge. Handling covers your own work and materials to prepare the order, such as picking, packing, boxes, pallets and labels. Some sellers combine them as shipping and handling; others list them separately. In some US states, combining them can change whether the charge is taxable.",
      },
      {
        q: "Is shipping taxable on an invoice?",
        a: "It depends on where you sell. In the UK, delivery that is part of the contract for goods generally follows the VAT treatment of the goods. In India, transport supplied with goods is usually part of a composite supply taxed at the rate of the goods. In the US, rules vary by state: some tax delivery charges, some do not, and some depend on how the charge is shown.",
      },
      {
        q: "Can I charge more for shipping than it costs me?",
        a: "Generally yes, as long as the charge is agreed or clearly disclosed before purchase and is not described misleadingly. If you label a charge as postage at cost but add a margin, that can be misleading. A clearer approach is to call it delivery or shipping and handling, show the amount up front in your quote or checkout, and keep your carrier invoices for your records.",
      },
      {
        q: "Who pays shipping on international orders?",
        a: "The agreed Incoterm decides who pays for transport, insurance and duties on international sales. Under EXW the buyer arranges and pays almost everything; under DAP the seller pays to deliver to the named place, and under DDP the seller also pays import duties. State the Incoterm and named place on the quotation and invoice so the shipping line matches what was agreed.",
      },
    ],
    content: `
<p>You can show shipping and handling charges on an invoice as one combined line or as two separate lines, but either way they should sit apart from the products, with a clear label and amount. That keeps the price of the goods transparent, lets the customer check delivery costs against what you quoted, and, most importantly, lets you apply the right tax treatment, which differs between the US, the UK, India and elsewhere.</p>
<p>This guide explains how to word and price shipping and handling lines, how they affect tax, and how to handle international orders, with a worked invoice example. It is general information; tax treatment of delivery varies, so check local guidance for your situation.</p>

<h2>Shipping vs handling: what each covers</h2>
<ul>
  <li><strong>Shipping (delivery, freight, postage):</strong> the cost of moving the goods to the customer, such as a courier, postal service, freight carrier or your own van.</li>
  <li><strong>Handling:</strong> the cost of preparing the order: picking, packing, packaging materials, pallets, labels and sometimes insurance arrangements.</li>
</ul>
<p>Many small sellers show a single "Shipping &amp; handling" line. Larger or B2B sellers often separate them, especially when handling has a fixed per-order cost and shipping varies by weight. Whatever you do, describe it accurately: a charge labelled "postage" should be broadly the cost of postage.</p>

<h2>How to show shipping on an invoice: worked example</h2>
<p>A wholesaler ships 3 cartons of goods to a retailer. Shipping is taxable in this example, so it goes into the taxable amount before tax at 8%.</p>
<table>
  <thead><tr><th>Description</th><th>Qty</th><th>Unit</th><th>Unit price</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Ceramic mugs, 350 ml, white, carton of 24</td><td>2</td><td>carton</td><td>$96.00</td><td>$192.00</td></tr>
    <tr><td>Glass tumblers, 300 ml, carton of 36</td><td>1</td><td>carton</td><td>$118.80</td><td>$118.80</td></tr>
    <tr><td>Shipping: ground freight, 3 cartons, 28 kg total</td><td>1</td><td>shipment</td><td>$42.50</td><td>$42.50</td></tr>
    <tr><td>Handling: packing and fragile protection</td><td>1</td><td>order</td><td>$6.00</td><td>$6.00</td></tr>
  </tbody>
</table>
<table>
  <tbody>
    <tr><td>Products subtotal</td><td>$310.80</td></tr>
    <tr><td>Shipping and handling</td><td>$48.50</td></tr>
    <tr><td>Taxable amount</td><td>$359.30</td></tr>
    <tr><td>Sales tax 8%</td><td>$28.74</td></tr>
    <tr><td><strong>Total due</strong></td><td><strong>$388.04</strong></td></tr>
  </tbody>
</table>
<p>The math: 192.00 + 118.80 = 310.80; 42.50 + 6.00 = 48.50; 310.80 + 48.50 = 359.30; 359.30 &times; 8% = 28.744, rounded to 28.74; 359.30 + 28.74 = 388.04. If shipping were not taxable here, tax would apply only to $310.80 (tax $24.86) and shipping would be added after tax. Our guide to <a href="/blog/how-to-calculate-invoice-total">calculating invoice totals</a> shows where each step goes.</p>
<p>Ship-to details matter too. If the goods go somewhere other than the billing address, show both; our article on <a href="/blog/billing-address-vs-shipping-address">billing address vs shipping address</a> explains why accounts teams and tax rules care about the difference.</p>

<h2>Ways to price shipping and handling</h2>
<table>
  <thead><tr><th>Method</th><th>How it works</th><th>Example</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td>Actual cost (pass-through)</td><td>Charge exactly what the carrier charges you</td><td>Courier invoice $18.40 &rarr; invoice $18.40</td><td>B2B, large or irregular shipments</td></tr>
    <tr><td>Flat rate</td><td>One price per order or zone</td><td>$9.95 per order within the state</td><td>Retail and online stores</td></tr>
    <tr><td>Weight or volume based</td><td>Rate per kg or per carton</td><td>$1.50 per kg, 28 kg = $42.00</td><td>Wholesale and heavy goods</td></tr>
    <tr><td>Percentage of order</td><td>A percentage of the product subtotal</td><td>5% of $310.80 = $15.54</td><td>Mixed baskets, simple setup</td></tr>
    <tr><td>Free over a threshold</td><td>No charge above a minimum order</td><td>Free delivery on orders over $250</td><td>Encouraging larger orders</td></tr>
    <tr><td>Cost plus handling</td><td>Carrier cost plus a fixed handling fee</td><td>$42.50 + $6.00 handling</td><td>Fragile or bulky goods</td></tr>
  </tbody>
</table>
<p>Whichever you choose, put it in your quotation and shipping policy so the invoice simply confirms it. Our <a href="/blog/shipping-policy-template">shipping policy template</a> covers the wording for online stores.</p>

<h2>Tax on shipping and handling charges</h2>
<h3>United States</h3>
<p>Sales tax on delivery charges is set state by state. Some states tax shipping charges, some exempt them when they are separately stated, and some treat a combined "shipping and handling" charge differently from shipping alone. Showing shipping as its own separately stated line is often what makes it exempt where an exemption exists. For a state-by-state overview, see <a href="/blog/sales-tax-on-shipping">is shipping taxable?</a></p>
<h3>United Kingdom</h3>
<p>HMRC's guidance on <a href="https://www.gov.uk/guidance/vat-on-postage-delivery-and-direct-marketing-notice-70024" target="_blank" rel="noopener noreferrer">postage and delivery charges (VAT Notice 700/24)</a> says that where your contract is to supply delivered goods, a delivery charge follows the VAT liability of the goods, whether or not it is shown separately. So delivery of zero-rated books is zero-rated, and delivery of standard-rated goods is standard-rated. Where delivery is an optional extra the customer chooses, it is generally standard-rated. Charging postage to a customer is not exempt just because the postal service's charge to you was.</p>
<h3>India</h3>
<p>Under GST, transport supplied by the seller along with goods is typically treated as part of a composite supply, so freight charged on the invoice is taxed at the GST rate of the main goods. Include it in the taxable value rather than adding it after tax.</p>
<h3>Other countries</h3>
<p>Most VAT and GST systems treat delivery charged by the seller as part of the price of the goods. If you are unsure, include it in the taxable amount and confirm with your tax adviser.</p>

<h2>International shipments and Incoterms</h2>
<p>On cross-border sales, who pays for freight, insurance and import duties is set by the Incoterm in the contract. Under EXW the buyer collects and pays for transport; under FOB or FCA the seller pays to hand the goods over at the named point; under DAP the seller pays delivery to the destination; under DDP the seller also pays import duties and taxes. State the Incoterm and named place on the invoice (for example "DAP Rotterdam, Incoterms 2020") so the shipping line matches the agreed terms. Our guide to <a href="/blog/incoterms-on-invoice">Incoterms on invoices</a> explains each term, and exporters will also need a commercial invoice with weights and HS codes. A worked layout for online sellers is in our <a href="/blog/shipping-invoice-template">shipping invoice template</a>.</p>

<h2>How to word shipping and handling lines</h2>
<p>The description should let the customer check the charge without asking. Useful details are the service level, the number of parcels or cartons, the weight and, for freight, the route or carrier service. Examples:</p>
<ul>
  <li>"Delivery: tracked courier, next working day, 2 parcels"</li>
  <li>"Freight: LTL, 2 pallets, 640 kg, Chicago to Denver"</li>
  <li>"Postage: standard letter post, 1 item" (only if the amount is the actual postage)</li>
  <li>"Handling: picking, packing and fragile protection, per order"</li>
  <li>"Delivery: free on orders over $250 (order value $310.80)" with an amount of $0.00</li>
</ul>
<p>Showing free delivery as a $0.00 line is a small touch that reminds the customer of the value they received and confirms that delivery has not been forgotten.</p>

<h2>Recording shipping in your books</h2>
<p>Shipping you charge to customers is normally recorded as income (often in a separate "delivery income" account), and the carrier's bill to you as a cost of sales or delivery expense. Keeping the two in separate accounts shows whether your shipping charges actually cover what carriers charge you. If delivery income is $1,200 for the month and carrier costs are $1,550, you are subsidising $350 of shipping, which may be fine as a sales tactic but should be a deliberate choice.</p>

<h2>Partial shipments, backorders and returns</h2>
<p>If an order ships in two parts, decide in advance whether you charge delivery once or per shipment, and say so on the quote. Common approaches:</p>
<ul>
  <li><strong>Seller's split, seller pays:</strong> if you split the order because items were out of stock, charge delivery once and absorb the second shipment.</li>
  <li><strong>Customer's request:</strong> if the customer asks for staggered deliveries, charge each delivery on the invoice for that shipment.</li>
  <li><strong>Returns:</strong> state whether return shipping is refunded. If you refund the original delivery charge on a return, include it on the credit note so the tax on it is reversed too.</li>
</ul>

<h2>Supporting documents</h2>
<p>For physical goods, the invoice is usually accompanied by a packing slip or delivery note. The packing slip lists contents without prices; the delivery receipt proves the customer received the goods. If a customer disputes a delivery charge or claims non-delivery, a signed <a href="/blog/delivery-receipt-format">delivery receipt</a> is your best evidence.</p>

<h2>Common mistakes with shipping on invoices</h2>
<ul>
  <li><strong>Hiding shipping inside product prices</strong> on one invoice and charging separately on the next, which confuses customers and tax reporting.</li>
  <li><strong>Adding shipping after tax</strong> when it should have been taxed (or the reverse).</li>
  <li><strong>Calling a marked-up charge "postage at cost".</strong></li>
  <li><strong>No weight, carton count or service level</strong> in the description, so the customer cannot check the charge.</li>
  <li><strong>Ignoring the Incoterm</strong> and charging freight the buyer already arranged.</li>
  <li><strong>Forgetting to bill shipping at all</strong> on part-shipments and backorders.</li>
</ul>
<p>You can add shipping and handling as separate lines in our <a href="/invoice-generator">free invoice generator</a>, choose whether tax applies, and download the finished invoice as a PDF. No sign-up is needed.</p>
`,
  },
];
