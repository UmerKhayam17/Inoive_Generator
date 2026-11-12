import type { PostDraft } from "../blog";

export const INVOICE_TOOLS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "online-invoicing",
    title: "Online Invoicing: How It Works for Small Business",
    description:
      "Online invoicing explained for small businesses: how a web invoice is created, sent and paid, what fields it needs, costs, record keeping and mistakes to avoid.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "best-invoice-apps",
      "invoice-generator-vs-accounting-software",
      "convert-invoice-to-pdf",
    ],
    faqs: [
      {
        q: "What is online invoicing?",
        a: "Online invoicing means creating, sending and storing invoices through a web tool instead of writing them by hand or building them in a desktop file. You enter your business details, the client, line items and terms in a browser, the tool calculates totals and tax, and you send the result as a PDF or a payment link. It replaces printing, posting and manual arithmetic with a faster, more consistent process.",
      },
      {
        q: "Is an online invoice legally valid?",
        a: "In most countries, yes. An invoice is valid because of the information it contains, not because it is on paper. A PDF invoice emailed to a client is accepted in the US, UK, India, Pakistan and the UAE as long as it shows the required details, such as a unique number, dates, the parties, a description of the supply and any tax due. Some countries also run mandatory e-invoicing systems for certain businesses, which have extra rules.",
      },
      {
        q: "Is online invoicing the same as e-invoicing?",
        a: "Not quite. Online invoicing usually means making an invoice on the web and sending it as a PDF or link that a person reads. E-invoicing, in the strict sense used by tax authorities, means a structured data file such as XML that the buyer's software can read automatically, often sent through a network like Peppol or a government portal. A PDF made online is not a structured e-invoice.",
      },
      {
        q: "Can I do online invoicing for free?",
        a: "Yes. Free invoice generators let you build a professional invoice in a browser and download it as a PDF without paying or creating an account. Paid accounting tools add features such as automatic reminders, card payments, bank feeds and client portals. Many sole traders and freelancers start with a free generator and only move to paid software once they send dozens of invoices a month.",
      },
      {
        q: "How do I keep records of online invoices?",
        a: "Save every PDF you send in one folder per year, named with the invoice number and client, and log it in a simple tracker with the date, amount, due date and payment status. Back the folder up to cloud storage. Tax authorities generally accept electronic copies as long as they are complete, legible and can be produced on request for the full retention period.",
      },
    ],
    content: `
<p>A client emails at 4 pm asking for your invoice so it can go into this week's payment run. With online invoicing, you open a browser, fill in the client and the work, let the tool do the maths, and send a clean PDF before 4:10. That is the whole idea: online invoicing replaces handwritten bills, copied Word files and manual totals with a web form that produces a consistent, correctly calculated invoice every time.</p>

<p>This guide explains how online invoicing works from start to finish, what information an online invoice must contain, how it differs from formal e-invoicing, what it costs, and the mistakes that still slow payment down even when the paperwork is digital.</p>

<h2>How online invoicing works, step by step</h2>
<p>Whatever tool you use, the workflow has the same five stages.</p>
<ol>
<li><strong>Set up your business details once.</strong> Business name, address, email, phone, logo, tax registration number (if you have one) and bank or payment details. Good tools remember these or let you reuse them.</li>
<li><strong>Add the client.</strong> The legal name of the business you are billing, its billing address, a contact person and, for B2B work in VAT or GST countries, the client's tax number.</li>
<li><strong>Enter line items.</strong> Each line has a description, quantity, unit price and tax rate. The tool multiplies quantity by price, adds the lines, applies any discount and calculates tax.</li>
<li><strong>Set terms and issue.</strong> Choose the invoice date, due date (for example Net 15 or Net 30) and a unique invoice number, then generate the PDF or payment link.</li>
<li><strong>Send, track and record payment.</strong> Email or message the invoice, note it in your tracker, follow up when it is due and mark it paid when money arrives.</li>
</ol>
<p>If you want to see the arithmetic behind stage three, our guide on <a href="/blog/how-to-calculate-invoice-total">how to calculate an invoice total</a> walks through subtotals, discounts and tax in order.</p>

<h3>What happens behind the scenes</h3>
<p>A browser-based invoice generator is essentially a form plus a layout engine. The form collects your data, a script does the calculations, and the layout engine turns the result into a print-ready page that you download as a PDF. Full accounting platforms add a database, so the invoice is also posted to your sales ledger, linked to the client record and matched to a bank payment later. That difference is the main thing to understand when choosing a tool, and it is covered in detail in <a href="/blog/invoice-generator-vs-accounting-software">invoice generator vs accounting software</a>.</p>

<h2>What an online invoice must include</h2>
<p>Moving online does not change what an invoice needs to say. A typical small business invoice should show:</p>
<table><thead><tr><th>Field</th><th>Why it matters</th></tr></thead><tbody>
<tr><td>The word "Invoice" (or "Tax Invoice" where required)</td><td>Tells the client's accounts team what the document is</td></tr>
<tr><td>Unique invoice number</td><td>Lets both sides reference and track it; numbers should not repeat</td></tr>
<tr><td>Invoice date and due date</td><td>Starts the payment clock and makes late payment obvious</td></tr>
<tr><td>Your business name, address and contact details</td><td>Identifies the supplier</td></tr>
<tr><td>Client name and billing address</td><td>Identifies who owes the money</td></tr>
<tr><td>Itemised description, quantity, unit price</td><td>Shows what was supplied and how the total was reached</td></tr>
<tr><td>Subtotal, tax rate, tax amount, total due</td><td>Required for VAT, GST and sales tax purposes where they apply</td></tr>
<tr><td>Payment instructions and terms</td><td>Removes any excuse for not paying</td></tr>
<tr><td>Tax registration numbers</td><td>Mandatory on VAT and GST invoices in many countries</td></tr>
</tbody></table>
<p>If you are unsure how to number invoices consistently, the <a href="/tools/invoice-number-generator">invoice number generator</a> suggests formats such as INV-2026-0042 that sort cleanly and never collide.</p>

<h2>A sample online invoice</h2>
<p>Here is what a straightforward online invoice for a freelance designer billing a UK client might contain, with the calculation shown.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>
<tr><td>Logo design, three concepts and two revision rounds</td><td>1</td><td>£600.00</td><td>£600.00</td></tr>
<tr><td>Brand colour and typography sheet</td><td>1</td><td>£150.00</td><td>£150.00</td></tr>
<tr><td>Additional revision hours</td><td>3</td><td>£45.00</td><td>£135.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td>£885.00</td></tr>
<tr><td colspan="3">VAT at 20%</td><td>£177.00</td></tr>
<tr><td colspan="3"><strong>Total due</strong></td><td><strong>£1,062.00</strong></td></tr>
</tbody></table>
<p>The maths: £600 + £150 + (3 x £45) = £885; 20% of £885 = £177; £885 + £177 = £1,062. The invoice would also show the invoice number (say INV-2026-0118), issue date 12 November 2026, due date 26 November 2026 (14 days), the designer's VAT number and bank details. A designer who is not VAT registered would leave the VAT line off entirely; our guide to <a href="/blog/invoice-not-vat-registered-uk">invoicing when you are not VAT registered</a> explains what to show instead.</p>

<h2>Ways to send an online invoice</h2>
<ul>
<li><strong>Email with a PDF attached.</strong> Still the most widely accepted method, especially for companies with an accounts payable inbox. A short, clear email helps; see these <a href="/blog/please-find-attached-invoice">"please find attached invoice" email examples</a>.</li>
<li><strong>Payment link.</strong> Many paid tools send a hosted invoice page with a card or bank payment button. Convenient for consumers and small clients, though fees apply.</li>
<li><strong>Messaging apps.</strong> Common for local businesses in Pakistan, India and the Gulf. A PDF sent on WhatsApp is still an invoice, provided it has the right details.</li>
<li><strong>Supplier portals and e-invoicing networks.</strong> Larger buyers may require you to upload invoices into their own portal or send structured e-invoices.</li>
</ul>

<h2>Online invoicing vs e-invoicing</h2>
<p>These terms are often used interchangeably, but tax authorities draw a line. A PDF made online is designed for a person to read. A formal e-invoice is a structured file (usually XML in a standard format) that the buyer's system can read without anyone retyping it, often exchanged over a network or reported to a government platform. Several countries are phasing in mandatory e-invoicing for some or all businesses, so check whether it applies to you. The distinction is explained fully in <a href="/blog/e-invoice-vs-pdf-invoice">e-invoice vs PDF invoice</a>. For most freelancers and small service businesses billing other small businesses, a well-made PDF remains standard.</p>

<h2>Costs: free generators, apps and full software</h2>
<table><thead><tr><th>Option</th><th>Typical cost</th><th>Best for</th></tr></thead><tbody>
<tr><td>Free online invoice generator</td><td>Free</td><td>Occasional invoices, freelancers, side businesses, anyone who wants a PDF quickly without an account</td></tr>
<tr><td>Invoicing app with free tier</td><td>Free to start; card processing fees per payment</td><td>Businesses that want online card payments and reminders</td></tr>
<tr><td>Accounting software</td><td>Monthly subscription</td><td>Businesses that need bookkeeping, bank reconciliation, payroll or tax filing in one place</td></tr>
</tbody></table>
<p>Prices and plan limits change often, so compare current plans before committing. Our roundup of the <a href="/blog/best-invoice-apps">best invoice apps</a> compares the main options by what they actually do well.</p>

<h2>Keeping records of online invoices</h2>
<p>Online invoicing makes record keeping easier, but only if you are deliberate about it. Save every invoice you issue as a PDF in a folder per tax year, with file names like <em>2026-0118_ClientName.pdf</em>. Keep a running list (a spreadsheet is fine) with the number, client, date, amount, due date and paid date. Back the folder up to cloud storage.</p>
<p>How long to keep invoices depends on where you are. In the US, the IRS says the general period is three years from filing, with longer periods in specific situations, as set out on its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" target="_blank" rel="noopener noreferrer">How long should I keep records?</a> page. Other countries are often longer; see <a href="/blog/how-long-to-keep-invoices">how long to keep invoices by country</a>. This is general information, not tax advice, so check the rules for your own situation.</p>

<h2>Common online invoicing mistakes</h2>
<ul>
<li><strong>Reusing an old invoice and forgetting to change the number or date.</strong> Duplicate numbers confuse the client's system and can look like a double charge.</li>
<li><strong>Vague descriptions.</strong> "Services, October" invites questions. "Website maintenance, 1 to 31 October 2026, 6 hours at $60" does not.</li>
<li><strong>Missing payment details.</strong> If the bank details or payment link are not on the invoice, payment waits until someone asks.</li>
<li><strong>Wrong client entity.</strong> Billing the person you dealt with instead of their company can get an invoice rejected by accounts payable.</li>
<li><strong>Not saving a copy.</strong> If you only send a link and never download the PDF, you may struggle to prove what you issued later.</li>
<li><strong>Sending without a due date.</strong> "Payable on receipt" is fine if you mean it, but a specific date gets better results.</li>
</ul>

<h2>When to move beyond a simple online invoice tool</h2>
<p>A browser-based generator covers most needs until you hit one of these signs: you send more invoices than you can track in a spreadsheet, you need automatic reminders, clients want to pay by card through a link, or your accountant asks for invoices to be posted into a ledger. At that point, accounting software or an invoicing app earns its fee. Until then, simpler is usually faster.</p>

<h2>Online invoicing for different kinds of business</h2>
<p>The basics are the same everywhere, but the details shift by business type. A freelancer billing a handful of clients a month mostly needs clear descriptions and a reliable PDF. A trades business needs space for labour, materials and call-out fees on the same invoice. A shop selling to walk-in customers needs quick cash or card receipts rather than invoices with payment terms. An exporter needs currency, Incoterms and sometimes a separate commercial invoice for customs. Before choosing a tool, list the fields your invoices always need and check the tool can show them without workarounds.</p>

<p>If you want to try online invoicing now, our <a href="/invoice-generator">free invoice generator</a> lets you add your logo, line items, tax and currency in a browser and download a finished PDF, with no sign-up required.</p>
`,
  },
  {
    slug: "invoice-maker-vs-template",
    title: "Invoice Maker vs Template: Which Is Faster?",
    description:
      "Invoice maker vs template compared: time per invoice, error risk, formatting, cost and record keeping, with a timed example to help you pick the faster option.",
    category: "comparisons",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "online-invoicing",
      "how-to-make-an-invoice-in-excel",
      "blank-invoice-template",
    ],
    faqs: [
      {
        q: "What is the difference between an invoice maker and an invoice template?",
        a: "An invoice template is a pre-formatted file, such as a Word, Excel, Google Sheets or PDF document, that you copy and fill in yourself. An invoice maker is a tool, usually web-based, that asks for your details in a form, does the calculations and produces a finished invoice, usually as a PDF. Templates give you full control over layout; makers save time and reduce arithmetic and formatting errors.",
      },
      {
        q: "Is an invoice maker faster than a template?",
        a: "For most people, yes, once the first invoice is set up. A maker calculates line totals, tax and the grand total automatically and exports a PDF in one click, so a typical invoice takes a few minutes. A spreadsheet template with working formulas can be nearly as fast, but a Word or blank PDF template that needs manual maths and manual export is usually slower and more error-prone.",
      },
      {
        q: "Are invoice templates still worth using?",
        a: "Yes, in some cases. Templates suit businesses that need a highly customised layout, work offline, want everything stored in their own files, or bill the same client the same amount every month. A spreadsheet template with formulas is a good middle ground. The trade-off is that you are responsible for checking calculations, numbering and formatting every time.",
      },
      {
        q: "Can I use an invoice maker without creating an account?",
        a: "Some invoice makers, including ours, let you build and download an invoice without signing up. Others require an account so they can save clients and invoices for you. If privacy or speed matters, a no-sign-up maker is the quickest route; just remember to save your own copy of each PDF, since nothing is stored in a client list for you.",
      },
      {
        q: "Which looks more professional, an invoice maker or a template?",
        a: "Either can look professional. Makers produce consistent, well-aligned layouts with your logo and clear totals, which is hard to get wrong. Templates can look just as good, but layouts often drift when lines are added, columns overflow or fonts change between computers. Exporting a template to PDF before sending fixes most of those display problems.",
      },
    ],
    content: `
<p>An invoice maker is usually faster than an invoice template. With a maker, you type the details into a form and the tool handles the arithmetic, layout and PDF export; with a template, you edit a file yourself, check the formulas (if there are any) and export it. In our timed run-through below, a repeat invoice took about three minutes in a maker and seven to ten minutes from a Word template.</p>

<p>Speed is not the only factor, though. This comparison covers time, accuracy, customisation, cost and record keeping, so you can choose the invoice maker or the invoice template that fits how you actually bill.</p>

<h2>Invoice maker vs template: the quick comparison</h2>
<table><thead><tr><th></th><th>Invoice maker (online)</th><th>Spreadsheet template (Excel, Sheets)</th><th>Document template (Word, Docs, PDF)</th></tr></thead><tbody>
<tr><td>Setup time</td><td>Low: fill a form</td><td>Medium: set up formulas once</td><td>Low to start, but no automation</td></tr>
<tr><td>Time per invoice</td><td>Fastest</td><td>Fast if formulas work</td><td>Slowest</td></tr>
<tr><td>Calculation errors</td><td>Rare: totals and tax are automatic</td><td>Possible if a formula breaks or a row is missed</td><td>Common: maths done by hand</td></tr>
<tr><td>Layout consistency</td><td>High</td><td>Medium: columns can overflow</td><td>Medium: tables shift when edited</td></tr>
<tr><td>Customisation</td><td>Limited to the tool's options</td><td>High</td><td>Very high</td></tr>
<tr><td>Works offline</td><td>Usually needs a browser connection</td><td>Yes</td><td>Yes</td></tr>
<tr><td>PDF output</td><td>One click</td><td>Export or print to PDF</td><td>Export or print to PDF</td></tr>
<tr><td>Cost</td><td>Free to paid</td><td>Free if you own the software</td><td>Free if you own the software</td></tr>
</tbody></table>

<h2>A timed example: the same invoice both ways</h2>
<p>To make the comparison concrete, take a small bookkeeping practice billing a monthly client. The invoice has four lines and 8% sales tax on one taxable item.</p>
<table><thead><tr><th>Line</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Monthly bookkeeping, October 2026</td><td>1</td><td>$450.00</td><td>$450.00</td></tr>
<tr><td>Payroll processing, 2 runs</td><td>2</td><td>$75.00</td><td>$150.00</td></tr>
<tr><td>Catch-up reconciliation hours</td><td>2.5</td><td>$60.00</td><td>$150.00</td></tr>
<tr><td>Printed year-end binder (taxable)</td><td>1</td><td>$40.00</td><td>$40.00</td></tr>
<tr><td colspan="3">Subtotal</td><td>$790.00</td></tr>
<tr><td colspan="3">Sales tax 8% on $40.00</td><td>$3.20</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$793.20</strong></td></tr>
</tbody></table>
<p>Whether a service or item is taxable depends on your state, so treat the taxable line here as an illustration only.</p>
<h3>With an invoice maker</h3>
<ol>
<li>Open the maker; business details are already filled or quickly pasted (30 seconds).</li>
<li>Enter client details (30 seconds).</li>
<li>Type four lines with quantities and rates; totals update automatically (90 seconds).</li>
<li>Set the tax on the taxable line, check dates and number, download PDF (30 seconds).</li>
</ol>
<p>Roughly three minutes, and the arithmetic cannot be off unless a quantity or rate is typed wrongly.</p>
<h3>With a Word template</h3>
<ol>
<li>Open last month's file and save as a new name (30 seconds).</li>
<li>Change the number, dates and month in the description (60 seconds).</li>
<li>Edit lines, add a row for the binder, fix the table formatting that shifted (2 to 3 minutes).</li>
<li>Calculate 2.5 x $60, the subtotal, 8% of $40 and the total on a calculator (2 minutes).</li>
<li>Re-check the total, export to PDF, check the PDF (1 to 2 minutes).</li>
</ol>
<p>Roughly seven to ten minutes, with more chances to miss a changed date or mistype a total. A spreadsheet template with working formulas lands in between, around four or five minutes, which is why many people who prefer templates use one built in <a href="/blog/how-to-make-an-invoice-in-excel">Excel with formulas</a> or <a href="/blog/google-sheets-invoice-template">Google Sheets</a> rather than Word.</p>

<h2>When an invoice maker is the better choice</h2>
<ul>
<li><strong>You bill different clients and items each time.</strong> A maker's form handles variety without breaking formatting.</li>
<li><strong>You charge tax or discounts.</strong> Automatic calculation removes the most common invoice error. Our guide on <a href="/blog/how-to-calculate-invoice-total">how to calculate an invoice total</a> shows how many steps a maker is doing for you.</li>
<li><strong>You want a clean, consistent look without design work.</strong> Logos, alignment and spacing are handled for you.</li>
<li><strong>You work across devices.</strong> A browser-based maker works the same on a laptop, a borrowed computer or a tablet.</li>
<li><strong>You bill in more than one currency.</strong> Makers that support several currencies format symbols and decimals correctly.</li>
</ul>

<h2>When an invoice template makes sense</h2>
<ul>
<li><strong>You need a layout a maker cannot produce.</strong> Some industries need extra columns, such as batch numbers or HS codes, or a specific approved format.</li>
<li><strong>You must work fully offline.</strong> Site-based trades without reliable internet may prefer a local file.</li>
<li><strong>You send one identical invoice a month.</strong> If only the date and number change, a template is barely slower.</li>
<li><strong>You want to design every detail.</strong> Tools such as Canva give creative control, though our look at the <a href="/blog/canva-invoice-template">Canva invoice template</a> covers why calculation is still on you.</li>
</ul>
<p>If you want a starting point to print and fill in by hand, a <a href="/blog/blank-invoice-template">blank invoice template</a> is the simplest option of all, but it is the slowest for regular billing.</p>

<h2>Accuracy: where each method goes wrong</h2>
<p>Most invoice errors fall into a short list, and each method is prone to different ones.</p>
<table><thead><tr><th>Error</th><th>Maker</th><th>Template</th></tr></thead><tbody>
<tr><td>Wrong total or tax</td><td>Unlikely</td><td>Common in document templates; possible in spreadsheets if a row is outside the SUM range</td></tr>
<tr><td>Duplicate invoice number</td><td>Possible if you type numbers manually</td><td>Common when copying last month's file</td></tr>
<tr><td>Old date or client left in</td><td>Less likely, fresh form each time</td><td>Common</td></tr>
<tr><td>Missing required field</td><td>Less likely, the form prompts for it</td><td>Possible</td></tr>
<tr><td>Broken layout on the client's screen</td><td>Rare, output is a PDF</td><td>Possible if you send the editable file instead of a PDF</td></tr>
</tbody></table>
<p>Whichever you use, run through an <a href="/blog/invoice-checklist">invoice checklist</a> before you send: number, dates, client entity, line descriptions, tax, total, payment details.</p>

<h2>Record keeping with each approach</h2>
<p>With templates, every invoice is already a file on your computer, which some people like. With a no-account invoice maker, you must download and save the PDF yourself. Either way, keep a copy of everything you issue for as long as your tax authority requires. In the US, the IRS explains its general three-year rule and the exceptions on its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" target="_blank" rel="noopener noreferrer">record retention page</a>; other countries often require longer.</p>

<h2>The hybrid many small businesses use</h2>
<p>A practical setup is to use a maker for day-to-day invoices and keep a template for the occasional unusual document. Save each maker PDF into a yearly folder, log it in a simple tracker, and you get the speed of a tool with the control of your own files. When volume grows past what a tracker can handle, look at accounting software.</p>

<h2>Verdict</h2>
<p>For speed and accuracy, an invoice maker wins for nearly everyone who bills different clients or items, charges tax, or wants a polished PDF without design work. A spreadsheet template with formulas is a reasonable second choice if you want everything offline and in your own files. Plain document templates are best kept for rare or highly customised invoices. You can browse layouts in our <a href="/invoice-templates">invoice templates gallery</a> to see what a maker produces.</p>

<h2>Cost over a year: a simple calculation</h2>
<p>Time is the hidden cost in this comparison. Suppose you send 20 invoices a month and value your time at $40 an hour. If a maker saves five minutes per invoice compared with a document template, that is 100 minutes a month, or 20 hours a year, worth $800. Against a spreadsheet template with working formulas, the saving might be closer to one or two minutes per invoice, or four to eight hours a year. If you only send two invoices a month, the difference is small and the right choice is whichever you find more comfortable.</p>
<p>Errors cost money too. A single under-calculated invoice, say $790 billed as $709 because a digit was transposed, is a direct loss unless you notice and reissue it, which then means an awkward email and a corrected invoice. Automatic totals do not remove the risk of typing a wrong rate, but they remove the arithmetic risk entirely.</p>
<h2>How to switch from a template to a maker</h2>
<ol>
<li>Note the last invoice number you issued from your template so the sequence continues without gaps or duplicates.</li>
<li>Copy your business details, payment instructions and standard terms into the maker exactly as they appear on your template.</li>
<li>Rebuild one recent invoice in the maker and compare the PDF with the original side by side.</li>
<li>Keep the old template files in your records; they are part of your sales history.</li>
<li>Save each new PDF into the same yearly folder structure you used before.</li>
</ol>

<p>One last practical point: whichever method you choose, use it for every invoice in a given period. Switching back and forth between a maker and several templates is the most common cause of duplicate numbers and inconsistent layouts.</p>

<p>To test the speed difference yourself, build your next invoice in our <a href="/invoice-generator">free invoice maker</a>: no account needed, totals and tax calculate as you type, and the finished invoice downloads as a PDF.</p>
`,
  },
  {
    slug: "convert-invoice-to-pdf",
    title: "How to Convert an Invoice to PDF",
    description:
      "How to convert an invoice to PDF from Word, Excel, Google Docs, Sheets, a phone or a scan, plus page size, file naming, PDF/A archiving and mistakes to avoid.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "invoice-template-pdf",
      "invoice-maker-vs-template",
      "please-find-attached-invoice",
    ],
    faqs: [
      {
        q: "How do I convert an invoice from Word to PDF?",
        a: "In Word, open the invoice, choose File, then Save As (or Export), and pick PDF as the file type. On a Mac you can also use File, Print, then PDF, Save as PDF. Check the page size matches your client's region, A4 or US Letter, and open the PDF afterwards to confirm the table, logo and totals all fit on the page.",
      },
      {
        q: "Why should I send invoices as PDF instead of Word or Excel?",
        a: "A PDF looks the same on every device, cannot be accidentally edited by the client, and keeps your fonts, logo and alignment intact. Editable files can display differently on another computer, expose formulas or hidden rows, and make it easy for someone to change an amount. Most accounts payable teams expect a PDF and some systems read PDFs automatically.",
      },
      {
        q: "Can I convert an invoice to PDF on my phone?",
        a: "Yes. On iPhone, open the invoice, tap Share, then Print, pinch outward on the preview and share the resulting PDF, or use the Files app scanner for paper invoices. On Android, open the file, choose Print and select Save as PDF as the printer. Office and Google apps on mobile also have a direct export or download as PDF option.",
      },
      {
        q: "What is PDF/A and do I need it for invoices?",
        a: "PDF/A is an ISO standard version of PDF designed for long-term archiving. It requires fonts to be embedded and bans features such as encryption and embedded scripts, so the file should still open correctly years later. Small businesses do not usually need it, but it is a sensible choice for archive copies, and some public-sector buyers or archives request it.",
      },
      {
        q: "Is a PDF invoice an e-invoice?",
        a: "Not in the strict sense used by tax authorities. A PDF is a visual document designed for people to read. A formal e-invoice is a structured data file, such as XML in a standard format, that the buyer's software processes automatically. Some hybrid formats embed structured data inside a PDF, but a normal exported PDF is simply an electronic copy of a traditional invoice.",
      },
      {
        q: "How should I name an invoice PDF?",
        a: "Use a consistent pattern that sorts well and tells the client what it is, such as INV-2026-0042_ClientName.pdf or 2026-11-12_INV-0042_YourBusiness.pdf. Avoid generic names like invoice.pdf or final_v2.pdf, which get lost in an accounts inbox and make your own archive hard to search.",
      },
    ],
    content: `
<p>To convert an invoice to PDF, open it in the program you made it in and use that program's Save as PDF, Export or Download as PDF option; if there is none, choose Print and select a PDF printer such as Microsoft Print to PDF. That takes under a minute in Word, Excel, Google Docs, Google Sheets, Pages or Numbers. The rest is making sure the PDF fits the page, keeps your totals readable and has a sensible file name.</p>

<p>Below are exact steps for each common program, how to turn a paper invoice into a PDF, settings that matter, and the mistakes that make a PDF invoice look careless.</p>

<h2>Why convert an invoice to PDF at all?</h2>
<ul>
<li><strong>It looks the same everywhere.</strong> Fonts, logo and table alignment do not shift on the client's computer.</li>
<li><strong>It is hard to edit by accident.</strong> Nobody can change a quantity or delete a line while viewing it.</li>
<li><strong>It hides your working.</strong> Spreadsheet formulas, hidden rows and comments do not travel with a PDF.</li>
<li><strong>Accounts teams expect it.</strong> Many accounts payable systems are set up to receive PDF invoices by email.</li>
</ul>
<p>A PDF invoice is still an ordinary invoice in electronic form. It is not the same as a structured e-invoice, which some governments now require for certain businesses; <a href="/blog/e-invoice-vs-pdf-invoice">e-invoice vs PDF invoice</a> explains the difference.</p>

<h2>How to convert an invoice to PDF, program by program</h2>
<table><thead><tr><th>Program</th><th>Steps</th></tr></thead><tbody>
<tr><td>Microsoft Word (Windows)</td><td>File, Save As (or Export), choose PDF in "Save as type", then Save. Use "Standard" quality for sending.</td></tr>
<tr><td>Microsoft Excel (Windows)</td><td>Set the print area first (Page Layout, Print Area, Set Print Area), then File, Export, Create PDF/XPS, or File, Save As and choose PDF.</td></tr>
<tr><td>Word or Excel on Mac</td><td>File, Save As, File Format: PDF; or File, Print, then the PDF menu, Save as PDF.</td></tr>
<tr><td>Google Docs</td><td>File, Download, PDF Document (.pdf).</td></tr>
<tr><td>Google Sheets</td><td>File, Download, PDF. In the export panel, choose "Current sheet", set page size, set "Fit to width" and untick gridlines.</td></tr>
<tr><td>Apple Pages and Numbers</td><td>File, Export To, PDF. In Numbers, use "Fit each sheet to a single page" if the invoice spills over.</td></tr>
<tr><td>Any program on Windows</td><td>Ctrl+P, choose "Microsoft Print to PDF" as the printer, Print, then choose where to save.</td></tr>
<tr><td>Online invoice generator</td><td>Usually a single Download PDF button; no conversion needed.</td></tr>
</tbody></table>

<h3>Excel and Sheets: the step most people miss</h3>
<p>Spreadsheet invoices cause most PDF problems because the program does not know where your invoice ends. If you skip setting a print area, the PDF may include helper columns, a rate table you keep to the side, or a second blank page. In Excel, select the invoice range and set it as the print area, then check Page Break Preview. In Google Sheets, select the range and choose "Selected cells" in the export panel. Our guide to <a href="/blog/how-to-make-an-invoice-in-excel">making an invoice in Excel</a> covers layouts that print cleanly from the start.</p>

<h2>Converting a paper invoice to PDF</h2>
<p>If you wrote an invoice by hand or received a paper one, you can still produce a clean PDF.</p>
<ol>
<li><strong>Phone scanner apps.</strong> On iPhone, the Notes and Files apps have a "Scan Documents" option that detects edges, flattens the page and saves a PDF. On Android, Google Drive has a Scan button that does the same.</li>
<li><strong>A flatbed scanner or office copier.</strong> Choose PDF as the output format and 200 to 300 dpi, which is sharp enough to read small print without making a huge file.</li>
<li><strong>Check legibility.</strong> Zoom in on the invoice number, dates and total. If they are blurry, rescan in better light.</li>
</ol>
<p>If you received a paper invoice and need a usable copy for your books, see our guide on <a href="/blog/duplicate-invoice-copy">duplicate invoice copies</a> for how to label it correctly.</p>

<h2>Settings that make a PDF invoice look professional</h2>
<h3>Page size</h3>
<p>Use A4 (210 x 297 mm) for clients in the UK, Europe, Pakistan, India, the Gulf and most of the world, and US Letter (8.5 x 11 inches) for clients in the US and Canada. A mismatch usually still prints, but text can be cut off at the margins. More detail is in <a href="/blog/invoice-paper-size">invoice paper size: A4 vs Letter</a>.</p>
<h3>Margins and scaling</h3>
<p>Keep at least 12 mm (about half an inch) of margin so home and office printers do not crop your footer. Avoid shrinking a long invoice to tiny text; let it run to a second page and repeat the table header instead.</p>
<h3>Fonts and images</h3>
<p>Most programs embed fonts automatically when exporting to PDF. Use a logo image of at least 300 pixels wide so it stays sharp, but compress very large photos so the file stays well under the 10 MB limit many mail servers impose.</p>
<h3>File size</h3>
<p>A one-page invoice should normally be under 500 KB. If yours is several megabytes, the logo or a pasted screenshot is probably uncompressed.</p>

<h2>PDF/A for long-term archive copies</h2>
<p>PDF/A is the ISO 19005 family of standards for documents that need to be readable for many years. According to the Library of Congress <a href="https://loc.gov/preservation/digital/formats/fdd/fdd000318.shtml" target="_blank" rel="noopener noreferrer">format description for the PDF/A family</a>, it prohibits encryption and features such as JavaScript and embedded media, and requires all fonts to be embedded. Word on Windows offers a "PDF/A compliant" tick box under Options in the Save As dialog. Small businesses rarely need PDF/A for the copy they send, but it is a sensible choice for the archive copy you keep for tax purposes.</p>

<h2>Naming and sending the PDF</h2>
<p>A clear file name helps the client's accounts team and your own archive. Good patterns:</p>
<ul>
<li><em>INV-2026-0042_BrightLeafStudio.pdf</em></li>
<li><em>2026-11-12_INV-0042_ClientName.pdf</em></li>
</ul>
<p>Bad patterns are <em>invoice.pdf</em>, <em>Document1.pdf</em> or <em>final FINAL v3.pdf</em>. Put the invoice number in the email subject too, and keep the email itself short; these <a href="/blog/please-find-attached-invoice">"please find attached invoice" email templates</a> are ready to adapt.</p>

<h2>A quick worked example</h2>
<p>Say you built a two-page invoice in Google Sheets for a client in Texas. You select the range A1:F48, open File, Download, PDF, choose "Selected cells", set page size to Letter, scale to "Fit to width", untick gridlines and set margins to Normal. The export is a 140 KB, two-page PDF with the table header repeated on page two because you froze row 12. You rename it <em>INV-2026-0097_Harlow-Dental.pdf</em>, open it to check that the total of $2,416.50 sits on page two with the payment details beneath it, and send it.</p>

<h2>Common mistakes when converting an invoice to PDF</h2>
<ul>
<li><strong>Sending the Word or Excel file instead of the PDF.</strong> It looks different on the client's screen and can be edited.</li>
<li><strong>Exporting the whole spreadsheet.</strong> Rate tables, notes or other clients' data end up in the PDF.</li>
<li><strong>Totals split from the table.</strong> The grand total lands alone on page two. Adjust spacing so totals and payment details stay together.</li>
<li><strong>Password-protecting the PDF.</strong> It often blocks automatic processing in the client's system. Only do it if the client asks.</li>
<li><strong>Never opening the PDF before sending.</strong> Always check it once, especially the totals and bank details.</li>
</ul>

<h2>Skip the conversion step entirely</h2>
<p>If converting files is the slow part of your invoicing, consider building invoices in a tool that outputs PDF directly. The trade-offs are covered in <a href="/blog/invoice-maker-vs-template">invoice maker vs template</a>, and if you want ready-made printable layouts, see <a href="/blog/invoice-template-pdf">invoice template PDF options</a>.</p>

<h2>Combining, splitting and correcting invoice PDFs</h2>
<p>Sometimes you need more than a straight conversion. Clients occasionally ask for an invoice and supporting documents, such as a timesheet or delivery note, in one file. On a Mac, open the invoice in Preview, show thumbnails and drag the second PDF into the sidebar to merge them. On Windows, most free PDF tools can combine files. Put the invoice first so the accounts team sees it immediately.</p>
<p>If you spot an error after converting, do not edit the PDF itself. Correct the source file and export a new PDF with the same invoice number if it has not been sent yet, or issue a credit note and a new invoice if it has. Editing amounts directly in a PDF breaks the link between your records and what the client received.</p>

<h2>Quick checklist before you send the PDF</h2>
<ul>
<li>Correct page size for the client's country.</li>
<li>Everything on the page: no cut-off columns or orphaned totals.</li>
<li>Invoice number, dates, totals and bank details readable at 100% zoom.</li>
<li>Sensible file name containing the invoice number.</li>
<li>A copy saved in your own records folder.</li>
</ul>

<p>Our <a href="/invoice-generator">free invoice generator</a> produces a correctly sized PDF in one click, with your logo, tax and totals already laid out, and you do not need to sign up to use it.</p>
`,
  },
  {
    slug: "how-to-price-your-services",
    title: "How to Price Your Services: A Simple Method",
    description:
      "How to price your services with a simple four-step method: cost floor, market check, value ceiling and package design, with worked numbers and pricing mistakes.",
    category: "freelancing",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "freelance-hourly-rate-calculator",
      "how-to-set-freelance-rates",
      "value-based-pricing",
    ],
    faqs: [
      {
        q: "How do I decide how much to charge for my services?",
        a: "Start with your floor: the minimum hourly rate that covers your desired income, business costs, taxes and non-billable time. Then check what comparable providers charge in your market, and estimate the value of the result to the client. Your price should sit above the floor, within or justifiably above the market range, and well below the value the client receives.",
      },
      {
        q: "Should I charge hourly or a flat fee for services?",
        a: "Charge hourly when the scope is unclear or likely to change, such as ongoing support or exploratory work. Charge a flat fee when you can define the deliverable and estimate the effort, because clients prefer a known cost and you keep the benefit if you work efficiently. Many service businesses quote flat fees but calculate them from an internal hourly rate.",
      },
      {
        q: "How do I price my services as a beginner?",
        a: "Calculate your cost-based floor first so you never work at a loss, then price at the lower middle of the market range for your field and location. Raise rates after a few successful projects, testimonials or once you are booked consistently. Avoid pricing below your floor to win work; it is hard to raise prices with the same clients later.",
      },
      {
        q: "What is a good profit margin for a service business?",
        a: "It varies widely by industry and business model, so there is no single right figure. Rather than chasing a benchmark, build margin into your rate deliberately: add a profit line on top of your salary and costs, so the business can save for quiet months, equipment and growth. Then track your actual margin on each project and adjust prices if it falls short.",
      },
      {
        q: "How often should I raise my service prices?",
        a: "Review prices at least once a year, and whenever your costs rise, demand outpaces your capacity, or your skills and results improve noticeably. Give existing clients written notice, commonly 30 to 60 days, and explain what the new rate covers. New clients can be quoted the new rate immediately.",
      },
    ],
    content: `
<p>Most people price their services by copying a competitor or guessing a number that feels safe. A more reliable way is to find three numbers: a cost floor you must not go below, the market range clients expect, and the value ceiling of the result for the client. Your price belongs above the floor, inside or just above the market range, and comfortably below the value.</p>

<p>This guide shows how to price your services with that simple method, using worked numbers for a freelance bookkeeper, then turns the result into hourly, project and package prices you can put on a quote or invoice.</p>

<h2>The three numbers that set your price</h2>
<table><thead><tr><th>Number</th><th>What it answers</th><th>Where it comes from</th></tr></thead><tbody>
<tr><td>Cost floor</td><td>What is the least I can charge without losing money?</td><td>Your target income, business costs, tax and billable hours</td></tr>
<tr><td>Market range</td><td>What do clients expect to pay for this?</td><td>Competitor quotes, rate surveys, platform listings, client feedback</td></tr>
<tr><td>Value ceiling</td><td>What is the result worth to the client?</td><td>Money saved or earned, risk avoided, time freed</td></tr>
</tbody></table>
<p>If your floor is above the market range, you have a problem to solve (lower costs, more billable hours or a different market). If the value is far above the market, there is room to price higher with the right positioning.</p>

<h2>Step 1: Calculate your cost floor</h2>
<p>The floor is the hourly rate that pays you a fair salary and keeps the business running. Here is the calculation for a freelance bookkeeper in the US.</p>
<table><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody>
<tr><td>Target take-home salary</td><td>$55,000</td></tr>
<tr><td>Business costs (software, insurance, phone, training, accountant)</td><td>$6,000</td></tr>
<tr><td>Allowance for self-employment and income tax</td><td>$14,000</td></tr>
<tr><td>Profit buffer for quiet months</td><td>$5,000</td></tr>
<tr><td><strong>Revenue needed</strong></td><td><strong>$80,000</strong></td></tr>
<tr><td>Billable hours per year (46 weeks x 25 hours)</td><td>1,150</td></tr>
<tr><td><strong>Cost floor per hour</strong></td><td><strong>$80,000 / 1,150 = $69.57, round to $70</strong></td></tr>
</tbody></table>
<p>Two parts of this catch people out. First, tax: US self-employed people pay self-employment tax on top of income tax. The IRS sets the rate at 15.3% (12.4% Social Security and 2.9% Medicare) on net earnings from self-employment, as explained on its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer">self-employment tax page</a>. Your own tax figure depends on your situation; this is general information, not tax advice. Second, billable hours: nobody bills 40 hours a week for 52 weeks. Admin, sales, holidays and sick days typically consume a large share of your time.</p>
<p>For a more detailed walk-through of each input, use our <a href="/blog/freelance-hourly-rate-calculator">freelance hourly rate calculator guide</a>.</p>

<h2>Step 2: Check the market range</h2>
<p>Next, find out what clients in your niche and location actually pay. Useful sources:</p>
<ul>
<li>Published rate guides for your field, such as our pieces on <a href="/blog/bookkeeping-rates">bookkeeping rates</a> or <a href="/blog/consulting-rates">consulting rates</a>.</li>
<li>Competitors' public price lists and packages.</li>
<li>Freelance platform listings filtered by experience and location.</li>
<li>Questions to prospects: "What budget do you have in mind?" or "What did you pay your last provider?"</li>
</ul>
<p>Suppose our bookkeeper finds that local freelancers charge $55 to $90 an hour, with experienced specialists at the top. The $70 floor sits in the lower middle, which is workable.</p>

<h2>Step 3: Estimate the value to the client</h2>
<p>Value is what makes higher prices defensible. For a small business owner, monthly bookkeeping might save eight hours of their own time, avoid late filing penalties and give them accurate numbers for a loan application. If the owner values their time at $100 an hour, eight hours is $800 a month of time alone, before the penalty and financing benefits. A monthly fee of $450 to $600 looks reasonable against that.</p>
<p>You do not need a precise figure. The point is to know whether the value is close to your price (compete on efficiency) or far above it (compete on expertise and outcomes). For a deeper dive, see <a href="/blog/value-based-pricing">value-based pricing for freelancers</a>.</p>

<h2>Step 4: Turn the rate into prices clients see</h2>
<p>Clients rarely want to buy hours. Package your rate into prices they can compare.</p>
<h3>Flat project fee</h3>
<p>Estimate the hours, add a contingency, and multiply by your rate. A year-end catch-up estimated at 12 hours: 12 x 1.2 contingency x $75 = $1,080, quoted as $1,100. If you bill this way, a <a href="/blog/flat-fee-invoice">flat fee invoice</a> keeps the paperwork simple.</p>
<h3>Monthly packages</h3>
<table><thead><tr><th>Package</th><th>Includes</th><th>Estimated hours</th><th>Price</th></tr></thead><tbody>
<tr><td>Essentials</td><td>Up to 100 transactions, monthly reconciliation, P&amp;L</td><td>5</td><td>$375/month</td></tr>
<tr><td>Standard</td><td>Up to 250 transactions, payroll for 5 staff, quarterly review call</td><td>8</td><td>$600/month</td></tr>
<tr><td>Plus</td><td>Up to 500 transactions, invoicing and bill pay, monthly call</td><td>12</td><td>$900/month</td></tr>
</tbody></table>
<p>Each package works out at $75 an hour, a little above the $70 floor, and gives the client a clear choice. Publish these on a <a href="/blog/rate-card-template">rate card</a> so quoting becomes copy and paste.</p>
<h3>Hourly for undefined work</h3>
<p>Keep an hourly rate (here $80 to $85) for ad-hoc work outside packages. Pricing unscoped work slightly higher than package work nudges clients towards the predictable option.</p>

<h2>Choosing a pricing model</h2>
<table><thead><tr><th>Model</th><th>Best when</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>Hourly</td><td>Scope is unclear or keeps changing</td><td>You earn less as you get faster</td></tr>
<tr><td>Flat fee per project</td><td>The deliverable is well defined</td><td>Scope creep; define what is included</td></tr>
<tr><td>Monthly retainer or package</td><td>Ongoing, recurring work</td><td>Unused hours and rollover disputes</td></tr>
<tr><td>Cost-plus</td><td>Materials or subcontractors are a large share of cost</td><td>Ignores value; see <a href="/blog/cost-plus-pricing">cost plus pricing</a></td></tr>
<tr><td>Value-based</td><td>Results are measurable and significant to the client</td><td>Needs confident positioning and evidence</td></tr>
</tbody></table>

<h2>Common pricing mistakes</h2>
<ul>
<li><strong>Pricing from your old salary.</strong> Dividing a former salary by 2,080 hours ignores tax, costs and unbillable time, and usually lands far too low.</li>
<li><strong>Racing to the bottom.</strong> Cheap prices attract price-sensitive clients and leave nothing for slow months.</li>
<li><strong>No written scope.</strong> A flat fee without a list of what is included becomes an hourly rate that keeps falling.</li>
<li><strong>Discounting by default.</strong> Offer a smaller package instead of a lower price for the same work.</li>
<li><strong>Never reviewing prices.</strong> Costs rise every year. Our guide on <a href="/blog/how-to-raise-prices">how to raise prices</a> includes notice wording.</li>
</ul>

<h2>Pricing checklist</h2>
<ol>
<li>Work out revenue needed: salary + costs + tax allowance + profit.</li>
<li>Divide by realistic billable hours to get your floor.</li>
<li>Collect at least five market data points.</li>
<li>Estimate the client's value in money or time.</li>
<li>Set a working rate above the floor, informed by market and value.</li>
<li>Build two or three packages and one hourly rate for extras.</li>
<li>Write the scope into every quote and review prices yearly.</li>
</ol>

<h2>How to present your price to a client</h2>
<p>The same number can feel very different depending on how it is shown. A few habits help prices land well:</p>
<ul>
<li><strong>Lead with the outcome, then the price.</strong> "Monthly books closed by the 10th, ready for your accountant: $600 per month" reads better than "8 hours at $75".</li>
<li><strong>Offer three options.</strong> Many buyers choose the middle one, so make that the package you most want to sell.</li>
<li><strong>Put the scope in writing.</strong> List what is included, what is not, and the rate for extras.</li>
<li><strong>Set a validity date.</strong> A quote valid for 30 days protects you if costs rise.</li>
<li><strong>Keep invoices consistent with the quote.</strong> Use the same package names and descriptions so the client can match them easily.</li>
</ul>
<h2>A second worked example: a local service business</h2>
<p>A two-person house cleaning business wants to price a standard three-bedroom clean. Costs per job: two cleaners for 3 hours at $22 an hour each ($132), supplies $8, travel $10, and a share of insurance, phone and admin of $15. Total cost: $165. Adding a 25% margin on cost gives $206.25, rounded to $210. If the local market for a similar clean runs from $180 to $240, $210 sits comfortably in range. Recurring weekly clients could be offered $195, since repeat visits are faster and reduce travel and booking time.</p>

<h2>When to break your own pricing rules</h2>
<p>There are sensible exceptions. A small first project for a client with clear potential for repeat work can justify a modest introductory discount, provided it is shown as a discount line on the invoice so the full price is visible. Pro bono work for a cause you support is fine if you budget the hours deliberately. What rarely works is quietly charging below your floor because a prospect pushed back once.</p>

<p>Once your prices are set, put them to work on real paperwork. Our <a href="/invoice-generator">free invoice generator</a> lets you list packages, hours and extras as line items and download a polished PDF invoice in minutes, without creating an account.</p>
`,
  },
  {
    slug: "freelance-hourly-rate-calculator",
    title: "Freelance Hourly Rate Calculator: How It Works",
    description:
      "How a freelance hourly rate calculator works: the formula, every input explained, worked US and UK examples, billable hours, taxes and a spreadsheet version.",
    category: "freelancing",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "how-to-price-your-services",
      "how-to-set-freelance-rates",
      "how-much-to-set-aside-for-taxes",
    ],
    faqs: [
      {
        q: "How do I calculate my freelance hourly rate?",
        a: "Add your target annual income, yearly business expenses, an allowance for taxes and a profit buffer to get the revenue you need. Divide that by your realistic billable hours per year, which is working weeks multiplied by billable hours per week. The result is your minimum hourly rate; then compare it with market rates in your field and adjust upwards if the market supports it.",
      },
      {
        q: "How many billable hours does a freelancer have per year?",
        a: "Far fewer than a full-time employee's 2,080 paid hours. After holidays, sick days, admin, marketing, proposals and learning, many freelancers bill somewhere between 20 and 30 hours a week for around 44 to 48 weeks. Track your own time for a month to find your real figure, and use that in any rate calculation.",
      },
      {
        q: "Why is a freelance hourly rate higher than an employee's hourly wage?",
        a: "Because a freelancer pays costs an employer would normally cover: both halves of social security taxes in the US, software, equipment, insurance, retirement savings, holidays and sick days, plus all the unpaid hours spent finding and managing clients. A rate that looks high next to an hourly wage often produces a similar annual income once those costs are paid.",
      },
      {
        q: "Should I include taxes in my hourly rate calculation?",
        a: "Yes. If you leave tax out, your rate will produce the right gross revenue but leave you short once tax is paid. In the US, include self-employment tax as well as income tax; in the UK, include Income Tax and Class 4 National Insurance. Using an approximate effective rate is fine for pricing, but check the actual figure with a tax professional.",
      },
      {
        q: "Can I use the same hourly rate for every client?",
        a: "You can, but many freelancers keep one base rate and adjust it: a higher rate for rush work, short engagements or unclear scopes, and a slightly lower effective rate for long retainers with guaranteed hours. Whatever you charge, never go below the minimum rate your calculation produces, or the work costs you money.",
      },
    ],
    content: `
<p>A freelance hourly rate calculator does one sum: it adds up how much money you need in a year and divides it by how many hours you can actually bill. If you need $90,000 of revenue and can bill 1,100 hours, your minimum rate is about $82 an hour. Everything else in the calculator is about getting those two numbers right.</p>

<p>This guide breaks down each input a freelance hourly rate calculator uses, shows the formula with worked examples for a US developer and a UK copywriter, and explains how to sanity-check the result against the market.</p>

<h2>The freelance hourly rate formula</h2>
<p><strong>Minimum hourly rate = (target income + business expenses + taxes + profit buffer) / billable hours per year</strong></p>
<p>Where billable hours per year = working weeks x billable hours per week.</p>
<p>Each part is simple on its own. The difficulty is that most people underestimate the top line (they forget expenses and tax) and overestimate the bottom line (they assume a full 40-hour week of billable work). Both errors push the rate too low.</p>

<h2>The inputs, one by one</h2>
<h3>1. Target income</h3>
<p>What you want to pay yourself before personal tax, the equivalent of a salary. If you are leaving a job, start with your old salary plus the value of benefits you will lose, such as employer retirement contributions or health cover.</p>
<h3>2. Business expenses</h3>
<p>List everything the business pays for in a year:</p>
<ul>
<li>Software subscriptions and hosting</li>
<li>Computer and equipment (spread over their useful life)</li>
<li>Professional insurance</li>
<li>Phone and internet (business share)</li>
<li>Accountant or bookkeeping fees</li>
<li>Training, books, conferences</li>
<li>Coworking space or a share of home costs</li>
<li>Platform fees, if you find clients through marketplaces</li>
</ul>
<p>Good records make this easy; if you are just setting up, see <a href="/blog/bookkeeping-for-freelancers">bookkeeping for freelancers</a>.</p>
<h3>3. Taxes</h3>
<p>Freelancers pay their own tax, and in the US that includes self-employment tax. The IRS sets self-employment tax at 15.3% (12.4% for Social Security and 2.9% for Medicare), as explained on its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes" target="_blank" rel="noopener noreferrer">self-employment tax page</a>, and income tax comes on top. For pricing, an approximate combined allowance is enough. Our guide on <a href="/blog/how-much-to-set-aside-for-taxes">how much to set aside for taxes</a> explains how to estimate it. This is general information, not tax advice.</p>
<h3>4. Profit buffer</h3>
<p>A margin on top of your salary for slow months, late-paying clients, new equipment and growth. Even 5% to 10% of revenue makes a real difference to how stressful freelancing feels.</p>
<h3>5. Working weeks</h3>
<p>Start with 52 and subtract holidays, public holidays, likely sick days and training time. Many freelancers land between 44 and 48 weeks.</p>
<h3>6. Billable hours per week</h3>
<p>The hours you can actually charge for. Proposals, invoicing, email, marketing and learning are real work but are not billable. If you do not know your figure, track every hour for a month with one of the <a href="/blog/time-tracking-apps-freelancers">time tracking apps for freelancers</a>. A typical full-time freelancer bills 20 to 30 hours a week.</p>

<h2>Worked example 1: US freelance web developer</h2>
<table><thead><tr><th>Input</th><th>Value</th></tr></thead><tbody>
<tr><td>Target income</td><td>$75,000</td></tr>
<tr><td>Business expenses</td><td>$7,500</td></tr>
<tr><td>Health insurance (no employer plan)</td><td>$6,000</td></tr>
<tr><td>Tax allowance (approximate)</td><td>$22,000</td></tr>
<tr><td>Profit buffer</td><td>$6,000</td></tr>
<tr><td><strong>Revenue needed</strong></td><td><strong>$116,500</strong></td></tr>
<tr><td>Working weeks</td><td>46</td></tr>
<tr><td>Billable hours per week</td><td>26</td></tr>
<tr><td><strong>Billable hours per year</strong></td><td><strong>46 x 26 = 1,196</strong></td></tr>
<tr><td><strong>Minimum hourly rate</strong></td><td><strong>$116,500 / 1,196 = $97.41</strong></td></tr>
</tbody></table>
<p>Rounded up, the developer's floor is about $100 an hour. Compared with a $75,000 salary divided by 2,080 hours ($36 an hour), that looks high, but it covers everything an employer would otherwise pay plus all the unbillable time.</p>

<h2>Worked example 2: UK freelance copywriter</h2>
<table><thead><tr><th>Input</th><th>Value</th></tr></thead><tbody>
<tr><td>Target income</td><td>£40,000</td></tr>
<tr><td>Business expenses</td><td>£3,500</td></tr>
<tr><td>Tax and National Insurance allowance (approximate)</td><td>£8,500</td></tr>
<tr><td>Pension contribution</td><td>£2,500</td></tr>
<tr><td>Profit buffer</td><td>£2,500</td></tr>
<tr><td><strong>Revenue needed</strong></td><td><strong>£57,000</strong></td></tr>
<tr><td>Working weeks x billable hours</td><td>45 x 24 = 1,080</td></tr>
<tr><td><strong>Minimum hourly rate</strong></td><td><strong>£57,000 / 1,080 = £52.78</strong></td></tr>
</tbody></table>
<p>The copywriter would set a floor of about £53 an hour, or a day rate of around £420 for an eight-hour day. If the turnover pushes towards the VAT registration threshold, VAT would be charged on top of these figures rather than eating into them.</p>

<h2>What happens when you change one input</h2>
<p>Billable hours have the biggest effect. Using the US developer's $116,500 revenue target:</p>
<table><thead><tr><th>Billable hours per week</th><th>Hours per year (46 weeks)</th><th>Minimum rate</th></tr></thead><tbody>
<tr><td>20</td><td>920</td><td>$126.63</td></tr>
<tr><td>25</td><td>1,150</td><td>$101.30</td></tr>
<tr><td>30</td><td>1,380</td><td>$84.42</td></tr>
<tr><td>35</td><td>1,610</td><td>$72.36</td></tr>
</tbody></table>
<p>Assuming 35 billable hours when you can really manage 25 would underprice you by almost $29 an hour, roughly $33,000 a year at 25 hours a week.</p>

<h2>Sanity-checking the result</h2>
<p>The calculator gives you a floor, not a final price. Next:</p>
<ol>
<li><strong>Compare with the market.</strong> Look up rates for your skill and region, for example <a href="/blog/web-developer-hourly-rate">web developer hourly rates</a> or <a href="/blog/consulting-rates">consulting rates</a>.</li>
<li><strong>If your floor is below the market,</strong> price closer to the market rate; the difference is extra profit.</li>
<li><strong>If your floor is above the market,</strong> look at your inputs: can you bill more hours, cut costs, specialise, or target clients who value the work more?</li>
<li><strong>Consider value.</strong> For work with a big impact on the client's revenue, hourly pricing may undersell you. Our guide on <a href="/blog/how-to-price-your-services">how to price your services</a> covers packages and value pricing built on top of your hourly floor.</li>
</ol>

<h2>Turning an hourly rate into day, week and project rates</h2>
<ul>
<li><strong>Day rate:</strong> hourly rate x 7 or 8. Many freelancers round up to compensate for days that are not fully booked.</li>
<li><strong>Weekly rate:</strong> useful for embedded or retainer work; billing on a <a href="/blog/weekly-invoice-template">weekly invoice</a> keeps cash flow steady.</li>
<li><strong>Project fee:</strong> estimated hours x rate x a contingency of 10% to 25%.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Using 2,080 hours (40 x 52) as billable time.</li>
<li>Forgetting self-employment tax or National Insurance.</li>
<li>Leaving out the cost of holidays, sick days and benefits.</li>
<li>Never recalculating; redo the sums each year or when your costs change.</li>
<li>Quoting the floor itself, with no margin for negotiation.</li>
</ul>

<h2>Building your own calculator in a spreadsheet</h2>
<p>You do not need a special tool. Set up a sheet with these cells:</p>
<table><thead><tr><th>Cell</th><th>Label</th><th>Example</th></tr></thead><tbody>
<tr><td>B1</td><td>Target income</td><td>75000</td></tr>
<tr><td>B2</td><td>Business expenses (including health insurance)</td><td>13500</td></tr>
<tr><td>B3</td><td>Tax allowance</td><td>22000</td></tr>
<tr><td>B4</td><td>Profit buffer</td><td>6000</td></tr>
<tr><td>B5</td><td>Working weeks</td><td>46</td></tr>
<tr><td>B6</td><td>Billable hours per week</td><td>26</td></tr>
<tr><td>B7</td><td>Minimum hourly rate</td><td>=SUM(B1:B4)/(B5*B6)</td></tr>
<tr><td>B8</td><td>Day rate (7.5 hours)</td><td>=B7*7.5</td></tr>
</tbody></table>
<p>With the example inputs, B7 returns 97.41 and B8 returns 730.56. Change one input at a time to see how sensitive your rate is, and save a copy each year so you can compare.</p>
<h2>Adjusting the rate for different kinds of work</h2>
<p>Your calculated figure is a base rate. Many freelancers then apply simple adjustments:</p>
<ul>
<li><strong>Rush work</strong> with under 48 hours' notice: base rate plus 25% to 50%.</li>
<li><strong>Short engagements</strong> under a day: a minimum charge, such as two hours, to cover the admin.</li>
<li><strong>Long retainers</strong> with guaranteed monthly hours: a small reduction, because sales and admin time drop.</li>
<li><strong>Specialist work</strong> outside your usual services: price from value rather than hours.</li>
</ul>
<p>Whatever adjustments you use, write them down and apply them consistently so quotes stay predictable.</p>

<h2>Rechecking your rate during the year</h2>
<p>A calculator gives you a starting point; your actual numbers tell you whether it is working. Every quarter, compare three figures with your plan: billable hours actually worked, average rate actually achieved (total fees divided by billable hours, including discounts and write-offs) and expenses actually paid. If billable hours are running at 20 a week instead of 26, either the rate needs to rise or you need more work in the pipeline. If your average achieved rate is well below your quoted rate, look for unbilled revisions, scope creep or projects that took longer than estimated, and tighten your quotes.</p>
<p>A short record of each project, with estimated hours, actual hours and fee, is the most useful data you can collect. After ten or so projects, patterns appear: certain types of work always overrun, certain clients always ask for extras, and certain services are more profitable than they look.</p>

<p>When the rate is set, bill it clearly: list hours, rate and dates on every invoice. You can do that in our <a href="/invoice-generator">free invoice generator</a> and download the invoice as a PDF straight away, with no sign-up.</p>
`,
  },
];
