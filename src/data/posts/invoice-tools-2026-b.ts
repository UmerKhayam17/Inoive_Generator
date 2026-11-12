import type { PostDraft } from "../blog";

export const INVOICE_TOOLS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "bookkeeping-for-freelancers",
    title: "Bookkeeping for Freelancers: Simple Setup",
    description:
      "Bookkeeping for freelancers made simple: a one-hour setup, the records you need, a sample monthly ledger, a weekly routine, tax set-asides and common mistakes.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "how-to-organize-receipts",
      "bookkeeping-basics",
      "business-bank-account-for-freelancers",
    ],
    faqs: [
      {
        q: "Do freelancers need to do bookkeeping?",
        a: "Yes. Even if you never hire an accountant, tax authorities expect self-employed people to keep records of income and expenses that support their tax return. Bookkeeping also tells you whether you are actually profitable, which clients owe you money and how much to set aside for tax. For most freelancers it takes under an hour a week once a simple system is in place.",
      },
      {
        q: "What is the easiest bookkeeping method for freelancers?",
        a: "Cash-basis, single-entry bookkeeping is the simplest: record money when it actually comes in or goes out, in one list with columns for date, description, category, amount in and amount out. Combine it with a separate business bank account, an invoice log and a folder for receipts. Accounting software automates much of this, but a well-kept spreadsheet is enough for many freelancers.",
      },
      {
        q: "Can I use a spreadsheet for freelance bookkeeping?",
        a: "Yes, a spreadsheet works well for freelancers with a modest number of transactions. Use one tab for income, one for expenses and one for unpaid invoices, with consistent categories that match your tax return. Reconcile it to your bank statement every month. Move to software when the volume becomes hard to manage or when rules such as digital record keeping require it.",
      },
      {
        q: "How long should freelancers keep their records?",
        a: "It depends on the country. In the US, the IRS generally expects records to be kept for three years from filing, with longer periods in certain situations. In the UK, self-employed people must keep records for at least five years after the 31 January submission deadline for the tax year. Other countries set their own periods, so check local rules.",
      },
      {
        q: "Should I hire a bookkeeper as a freelancer?",
        a: "Consider it when bookkeeping regularly takes more than a couple of hours a week, when you fall months behind, when you register for VAT or GST, or when you have staff or subcontractors. Many freelancers keep their own day-to-day records and pay an accountant once a year for the tax return, which is a cost-effective middle ground.",
      },
    ],
    content: `
<p>Bookkeeping for freelancers comes down to four habits: keep business money in its own account, issue numbered invoices, save every receipt, and record each transaction in one place every week. You do not need double-entry accounting or expensive software to start. A business bank account, a simple ledger and a receipts folder can be set up in about an hour and maintained in 20 to 30 minutes a week.</p>

<p>This guide walks through that setup, shows a sample month of freelance books, gives a weekly and monthly routine, and lists the mistakes that cause the most pain at tax time. It is general information, not tax or accounting advice.</p>

<h2>Why freelancers need bookkeeping</h2>
<ul>
<li><strong>Tax returns.</strong> Your income and expense figures must be supported by records if your tax authority asks.</li>
<li><strong>Getting paid.</strong> An invoice log shows who owes you what and when to chase.</li>
<li><strong>Knowing your profit.</strong> Revenue is not income. Books show what is left after costs.</li>
<li><strong>Setting aside tax.</strong> You cannot estimate tax without knowing your profit.</li>
<li><strong>Proof of income.</strong> Lenders and landlords often ask self-employed people for accounts or bank statements.</li>
</ul>

<h2>The one-hour setup</h2>
<h3>1. Open a separate account for business money (15 minutes)</h3>
<p>Mixing personal and business transactions is the single biggest cause of messy freelance books. A dedicated account, even a second personal account used only for business, makes every statement line relevant. See <a href="/blog/business-bank-account-for-freelancers">business bank account for freelancers</a> for the options.</p>
<h3>2. Choose cash or accrual basis (5 minutes)</h3>
<p>Most freelancers use cash basis: income is recorded when paid and expenses when you pay them. Accrual basis records income when invoiced. The trade-offs are explained in <a href="/blog/cash-vs-accrual-accounting">cash vs accrual accounting</a>.</p>
<h3>3. Set up your expense categories (10 minutes)</h3>
<p>Match categories to the lines on your tax return so year-end is a copy-and-paste job. US freelancers can mirror Schedule C; our list of <a href="/blog/business-expense-categories">business expense categories</a> has the standard headings. A typical freelance list:</p>
<ul>
<li>Software and subscriptions</li>
<li>Equipment</li>
<li>Phone and internet</li>
<li>Professional fees (accountant, legal)</li>
<li>Advertising and marketing</li>
<li>Travel</li>
<li>Training and education</li>
<li>Bank and payment fees</li>
<li>Office costs and supplies</li>
</ul>
<h3>4. Create your ledger (15 minutes)</h3>
<p>A spreadsheet with these columns is enough to start: Date, Description, Client or supplier, Category, Money in, Money out, Reference (invoice or receipt number), Notes. Add a separate tab to log invoices with number, client, date issued, due date, amount and date paid. Our <a href="/blog/invoice-tracker-spreadsheet">invoice tracker spreadsheet</a> guide has ready-made columns and formulas.</p>
<h3>5. Make a receipts system (15 minutes)</h3>
<p>Create a folder per tax year with subfolders by month, and decide how receipts get there: photo on your phone, forwarded email, or a scanning app. Details are in <a href="/blog/how-to-organize-receipts">how to organize receipts for taxes</a>.</p>

<h2>A sample month of freelance books</h2>
<p>Here is October for a freelance video editor using cash basis.</p>
<table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>In</th><th>Out</th><th>Ref</th></tr></thead><tbody>
<tr><td>2 Oct</td><td>Editing software subscription</td><td>Software</td><td></td><td>$59.99</td><td>R-1001</td></tr>
<tr><td>5 Oct</td><td>Payment, Northside Gym promo video</td><td>Sales</td><td>$1,200.00</td><td></td><td>INV-0031</td></tr>
<tr><td>9 Oct</td><td>External SSD 2TB</td><td>Equipment</td><td></td><td>$149.00</td><td>R-1002</td></tr>
<tr><td>14 Oct</td><td>Stock music licence</td><td>Cost of services</td><td></td><td>$45.00</td><td>R-1003</td></tr>
<tr><td>20 Oct</td><td>Payment, Clearwater Realty, 3 listing videos</td><td>Sales</td><td>$1,650.00</td><td></td><td>INV-0032</td></tr>
<tr><td>28 Oct</td><td>Payment processor fee</td><td>Bank and payment fees</td><td></td><td>$48.15</td><td>Statement</td></tr>
<tr><td>31 Oct</td><td>Internet, 50% business use of $70</td><td>Phone and internet</td><td></td><td>$35.00</td><td>R-1004</td></tr>
<tr><td colspan="3"><strong>Totals</strong></td><td><strong>$2,850.00</strong></td><td><strong>$337.14</strong></td><td></td></tr>
</tbody></table>
<p>Profit for October: $2,850.00 - $337.14 = $2,512.86. If the editor sets aside 25% of profit for tax, that is $628.22 to move into a tax savings account. The right percentage depends on your income and country; <a href="/blog/how-much-to-set-aside-for-taxes">how much to set aside for taxes</a> explains how to estimate it.</p>

<h2>Your weekly and monthly routine</h2>
<h3>Every week (20 to 30 minutes)</h3>
<ol>
<li>Send invoices for work completed and log them.</li>
<li>Record payments received and mark invoices paid.</li>
<li>Save receipts from the week and log each expense with a category.</li>
<li>Chase any invoice that has passed its due date.</li>
</ol>
<h3>Every month (30 to 45 minutes)</h3>
<ol>
<li><strong>Reconcile.</strong> Tick every bank statement line against your ledger. Anything missing gets added; anything personal gets removed.</li>
<li><strong>Check unpaid invoices.</strong> Sort by due date and follow up.</li>
<li><strong>Move tax money.</strong> Transfer your percentage of the month's profit into a separate savings account.</li>
<li><strong>Review profit.</strong> Compare income and expenses with last month and the same month last year.</li>
</ol>
<h3>Every quarter or year</h3>
<p>Pay estimated tax if your country requires it (US freelancers, see <a href="/blog/quarterly-estimated-taxes-freelancers">quarterly estimated taxes</a>), back up your records, and hand clean books to your accountant.</p>

<h2>How long to keep freelance records</h2>
<p>Keep invoices, receipts, bank statements and your ledger for as long as your tax authority can review your return. The IRS explains its general three-year rule and the longer exceptions on its <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" target="_blank" rel="noopener noreferrer">How long should I keep records?</a> page. In the UK, GOV.UK says self-employed people must keep records for <a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener noreferrer">at least 5 years after the 31 January submission deadline</a>. Digital copies are generally fine if they are complete and legible.</p>

<h2>Spreadsheet or software?</h2>
<table><thead><tr><th></th><th>Spreadsheet</th><th>Accounting software</th></tr></thead><tbody>
<tr><td>Cost</td><td>Free</td><td>Monthly subscription</td></tr>
<tr><td>Bank feeds</td><td>No, manual entry or CSV import</td><td>Yes, transactions import automatically</td></tr>
<tr><td>Reports</td><td>Build your own</td><td>Profit and loss, tax summaries built in</td></tr>
<tr><td>Best for</td><td>Up to a few dozen transactions a month</td><td>Higher volume, VAT or GST, digital tax filing</td></tr>
</tbody></table>
<p>For a more complete grounding in the principles, read <a href="/blog/bookkeeping-basics">bookkeeping basics</a>.</p>

<h2>Common freelance bookkeeping mistakes</h2>
<ul>
<li><strong>Using one account for everything.</strong> Separating later takes far longer than doing it from day one.</li>
<li><strong>Recording payments, not invoices.</strong> Without an invoice log, unpaid work slips through.</li>
<li><strong>Losing small receipts.</strong> Software, fees and travel add up. Capture receipts on the day.</li>
<li><strong>Treating client reimbursements as profit.</strong> Re-billed expenses need recording as both income and cost.</li>
<li><strong>Leaving it until tax season.</strong> Twelve months of catch-up is miserable and error-prone.</li>
<li><strong>Spending the tax money.</strong> Move it out of your main account every month.</li>
</ul>

<h2>Handling tricky freelance transactions</h2>
<h3>Mixed-use costs</h3>
<p>Phone, internet, a car or a home office are often used partly for business. Record only the business share and keep a note of how you worked it out, for example "50% of internet, based on working hours" or a mileage log for vehicle use. Be consistent from month to month.</p>
<h3>Platform fees and payouts</h3>
<p>If a marketplace or payment processor deducts fees before paying you, record the full invoice amount as income and the fee as an expense, rather than only the net payout. Otherwise your income looks lower than what clients actually paid, and your totals will not match any tax forms the platform issues.</p>
<h3>Foreign currency payments</h3>
<p>Record the amount received in your home currency on the day it arrives in your account, and note the original currency amount in the description. Any difference between the invoiced value and the amount received after conversion is usually treated as an exchange difference or a bank charge; ask your accountant which they prefer.</p>
<h3>Re-billed expenses</h3>
<p>If you buy stock music for a client video and add it to their invoice, record the purchase as an expense and the re-billed amount as income. Keep the receipt with a note of which invoice it was charged on.</p>
<h3>Owner's drawings</h3>
<p>Money you move from the business account to your personal account is not an expense. Record it as drawings so it does not reduce your profit figure.</p>

<h2>What to hand your accountant at year-end</h2>
<ul>
<li>Your ledger or software export with income and expenses categorised.</li>
<li>A list of unpaid invoices at the year-end date.</li>
<li>Bank and card statements for every business account.</li>
<li>Receipts for large purchases and equipment.</li>
<li>Details of any loans, vehicle use and home-office costs.</li>
</ul>
<p>Clean, reconciled records usually mean a shorter, cheaper engagement, and fewer follow-up questions.</p>

<p>Clean books start with clean invoices. Our <a href="/invoice-generator">free invoice generator</a> gives every invoice a proper number, date and itemised total and downloads it as a PDF for your records, with no account to create.</p>
`,
  },
  {
    slug: "receipt-scanning-apps",
    title: "Receipt Scanning Apps: Best Options for 2026",
    description:
      "Receipt scanning apps compared for 2026: app types, key features, which suits freelancers or teams, whether scanned receipts meet tax rules, and setup tips.",
    category: "comparisons",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "how-to-organize-receipts",
      "ai-bookkeeping",
      "expense-report-template",
    ],
    faqs: [
      {
        q: "What is the best receipt scanning app?",
        a: "It depends on what happens to the receipt next. If you already use accounting software, its own mobile app is usually best because receipts land next to the matching bank transaction. Teams that submit expense claims are better served by expense management apps. Freelancers who only need tidy digital copies can use the free scanner built into their phone and a well-organised cloud folder.",
      },
      {
        q: "Are scanned receipts accepted by the IRS?",
        a: "Generally, yes. The IRS has long accepted electronic records, including scanned images, provided they are accurate, complete, legible and can be retrieved and reproduced if requested. Revenue Procedure 97-22 sets out the standards for electronic storage systems. Keep the scans for the full retention period and make sure the date, amount, vendor and what was bought are readable.",
      },
      {
        q: "Can I throw away paper receipts after scanning them?",
        a: "In many countries, including the US and UK, a complete and legible digital copy is generally acceptable, so the paper original can be discarded. Check first for exceptions: some documents, certain customs paperwork and receipts that fade or are unreadable when scanned may need special handling. If in doubt, ask your accountant before destroying originals.",
      },
      {
        q: "Are there free receipt scanning apps?",
        a: "Yes. iPhone users can scan documents to PDF from the Notes or Files app, and Android users can scan from Google Drive, both at no cost. Many accounting and expense apps include receipt capture in free tiers or trials, but automatic data extraction, bulk uploads and integrations are often limited to paid plans. Check the current plan details before committing.",
      },
      {
        q: "How accurate is receipt OCR?",
        a: "Modern receipt scanning is usually good at reading the vendor, date and total from clear, flat receipts, but it can misread faded thermal paper, crumpled receipts, foreign currencies and handwritten amounts. Always glance at the extracted fields before approving them, especially the total and tax amount, and keep the image so you can correct mistakes later.",
      },
    ],
    content: `
<p>Receipt scanning apps turn a paper or emailed receipt into a searchable digital record, usually by taking a photo, reading the vendor, date, total and tax with OCR, and filing it against an expense category. The best receipt scanning app for you depends less on scanning quality, which is good across most tools, and more on where the data needs to go next: your accounting software, an expense claim, or simply a tidy folder for tax time.</p>

<p>This 2026 comparison groups the main options by type, lists the features that matter, explains what tax authorities expect from scanned receipts, and gives a setup routine that keeps receipts from piling up.</p>

<h2>Types of receipt scanning apps</h2>
<table><thead><tr><th>Type</th><th>Examples</th><th>Best for</th><th>Limitations</th></tr></thead><tbody>
<tr><td>Built-in phone scanners</td><td>iPhone Notes and Files "Scan Documents", Google Drive scan on Android</td><td>Freelancers who just need clean PDFs in a folder</td><td>No data extraction or categorisation; you file manually</td></tr>
<tr><td>Accounting software mobile apps</td><td>QuickBooks Online, Xero, Zoho Books, FreshBooks</td><td>Businesses already using that software</td><td>Tied to a subscription; features vary by plan</td></tr>
<tr><td>Expense management apps</td><td>Expensify, Zoho Expense, corporate card apps such as Ramp or Brex</td><td>Teams submitting and approving expense claims</td><td>More than a solo freelancer needs</td></tr>
<tr><td>Document capture tools</td><td>Dext, Hubdoc</td><td>Bookkeepers and businesses with high receipt and bill volumes</td><td>Usually paid; best when an accountant manages the books</td></tr>
<tr><td>Mail-in scanning services</td><td>Shoeboxed</td><td>People with shoeboxes of paper backlog</td><td>Slower; you post receipts away</td></tr>
</tbody></table>
<p>Features and pricing change frequently, so treat this as a map of the categories rather than a ranking, and check each provider's current plans. For a broader look at corporate cards with built-in receipt capture, see <a href="/blog/ramp-vs-brex">Ramp vs Brex</a>.</p>

<h2>Features that actually matter</h2>
<h3>Data extraction</h3>
<p>The app should read at least the vendor, date, total and tax amount, and let you correct them. Line-item extraction is a bonus, useful for mixed business and personal purchases.</p>
<h3>Bank matching</h3>
<p>The most time-saving feature for most businesses. When a receipt is matched to the bank or card transaction automatically, reconciliation becomes a matter of ticking boxes.</p>
<h3>Email forwarding</h3>
<p>Many receipts now arrive by email. A unique forwarding address that turns emails and PDF attachments into receipt records saves screenshots and downloads.</p>
<h3>Categories and tax codes</h3>
<p>Look for categories that match your tax return or chart of accounts, and the ability to record VAT or GST separately if you are registered.</p>
<h3>Export and retention</h3>
<p>You must be able to export your receipts as images or PDFs with their data, in case you change tools. Check what happens to your receipts if you cancel the subscription.</p>
<h3>Multi-currency and mileage</h3>
<p>Useful if you travel or work with international clients. Some apps also log mileage, which otherwise needs a separate <a href="/blog/mileage-log-template">mileage log</a>.</p>

<h2>Which receipt scanning app suits you?</h2>
<table><thead><tr><th>Your situation</th><th>Sensible choice</th></tr></thead><tbody>
<tr><td>Freelancer, under 30 receipts a month, spreadsheet bookkeeping</td><td>Phone's built-in scanner plus a cloud folder by year and month</td></tr>
<tr><td>Freelancer or small business using accounting software</td><td>That software's own mobile app and email-in address</td></tr>
<tr><td>Team of 3 or more claiming expenses</td><td>Expense management app with approvals and reimbursements</td></tr>
<tr><td>Business with an external bookkeeper</td><td>Whatever capture tool your bookkeeper already uses</td></tr>
<tr><td>Years of paper backlog</td><td>One-off mail-in or batch scanning, then switch to a phone app</td></tr>
</tbody></table>
<p>If your bookkeeping is still a work in progress, start with <a href="/blog/bookkeeping-for-freelancers">bookkeeping for freelancers</a>, then add a scanning app that fits the system.</p>

<h2>Do scanned receipts count for tax?</h2>
<p>In the US, the IRS accepts electronic records, including scanned images, as long as they are accurate, legible and can be retrieved and reproduced on request; Revenue Procedure 97-22 sets the standards for electronic storage systems. The IRS's <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" target="_blank" rel="noopener noreferrer">record retention guidance</a> explains how long records must be kept, generally three years from filing with longer periods in some cases. In the UK, records can be kept digitally and HMRC requires sole traders to keep them for at least five years after the 31 January filing deadline; those within <a href="/blog/making-tax-digital-income-tax">Making Tax Digital for Income Tax</a> must also keep certain records digitally. This is general information, not tax advice.</p>
<p>A useful scanned receipt shows:</p>
<ul>
<li>Vendor name</li>
<li>Date of purchase</li>
<li>Amount paid and currency</li>
<li>Tax amount (and the supplier's VAT or GST number where relevant)</li>
<li>What was bought</li>
</ul>
<p>If any of those are cut off or blurred, rescan, or add a note explaining the business purpose.</p>

<h2>A worked example: one month with a scanning app</h2>
<p>A self-employed electrician collects 42 receipts in March: 18 fuel, 15 trade supplier purchases, 6 parking and 3 tool purchases. Using the accounting app's camera, each receipt takes about 15 seconds to capture, roughly 11 minutes in total across the month. The app matches 37 to card transactions automatically; the remaining 5 (cash parking and a supplier receipt with a different trading name) take another 5 minutes to match by hand. Compare that with sorting a month of paper receipts and typing them into a spreadsheet, which typically takes much longer and leaves a shoebox to store.</p>

<h2>Setup routine that keeps receipts under control</h2>
<ol>
<li>Set the app's categories to match your tax return or chart of accounts.</li>
<li>Connect your business bank account and card for automatic matching.</li>
<li>Add the app's email-in address to every supplier that emails receipts.</li>
<li>Snap paper receipts at the point of purchase, before they go in a pocket.</li>
<li>Review and approve extracted data once a week.</li>
<li>Export a full backup of receipts at year-end.</li>
</ol>
<p>Our guide on <a href="/blog/how-to-organize-receipts">how to organize receipts for taxes</a> goes further on folder structures and naming, and <a href="/blog/lost-receipt">what to do about a lost receipt</a> covers the gaps every system eventually has.</p>

<h2>Common mistakes with receipt scanning apps</h2>
<ul>
<li><strong>Trusting OCR blindly.</strong> A misread total or tax amount flows straight into your books.</li>
<li><strong>Scanning without a business purpose.</strong> For meals and travel, add who and why.</li>
<li><strong>Paying for features you do not use.</strong> A solo freelancer rarely needs approval workflows.</li>
<li><strong>No export plan.</strong> If you switch tools, make sure you can take every receipt with you.</li>
<li><strong>Scanning faded receipts too late.</strong> Thermal paper fades; capture it on the day.</li>
</ul>
<p>If you need to submit receipts to an employer or client, pair the scans with an <a href="/blog/expense-report-template">expense report template</a>.</p>

<h2>Questions to ask before you choose</h2>
<ol>
<li><strong>Where do my books live?</strong> If the answer is accounting software, try its own receipt capture before paying for anything else.</li>
<li><strong>How many receipts do I handle?</strong> Under a few dozen a month, a free phone scanner is often enough. Hundreds a month justify automatic extraction and matching.</li>
<li><strong>Who else touches the receipts?</strong> Employees, a bookkeeper or an accountant may need access or approval steps.</li>
<li><strong>Do I reclaim VAT or GST?</strong> Then the app must capture tax amounts and supplier tax numbers reliably.</li>
<li><strong>What happens if I leave?</strong> Confirm you can export every image and its data in a standard format.</li>
<li><strong>Where is my data stored?</strong> Check the provider's privacy terms, especially if receipts show client names or personal details.</li>
</ol>
<h2>Making the free option work</h2>
<p>If you go with a phone's built-in scanner, structure does the job an app would otherwise do. Save each scan straight into a cloud folder for the tax year and month, name the file with date, vendor, category and amount, and add a line to your expense spreadsheet at the same time. It takes around 30 seconds a receipt and costs nothing, and the files stay readable whatever software you use later.</p>

<p>Whichever app you pick, give it a fair trial of one full month, including a bank reconciliation, before committing to an annual plan. That single month will show whether matching, categorisation and export really save you time.</p>

<p>Receipts track what you spend; invoices track what you earn. For the earning side, our <a href="/invoice-generator">free invoice generator</a> creates numbered, itemised invoices you can download as PDFs and file alongside your receipts, without signing up.</p>
`,
  },
  {
    slug: "how-to-organize-receipts",
    title: "How to Organize Receipts for Taxes",
    description:
      "How to organize receipts for taxes: a simple digital system, folders and file names, categories, what each receipt must show, how long to keep them, examples.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "receipt-scanning-apps",
      "lost-receipt",
      "business-expense-categories",
    ],
    faqs: [
      {
        q: "What is the best way to organize receipts for taxes?",
        a: "Capture every receipt digitally on the day you get it, save it in a folder for the tax year with subfolders by month or category, name each file with the date, vendor and amount, and log it in your bookkeeping. Match receipts to bank statement lines once a month. This keeps everything searchable and makes year-end totals a simple filter rather than a weekend of sorting.",
      },
      {
        q: "Should I organize receipts by month or by category?",
        a: "Month is easier to maintain and matches how you reconcile bank statements; category is easier at tax time. A good compromise is folders by month, with the category recorded in the file name or your ledger. That way you can file quickly during the year and still total each category for your tax return.",
      },
      {
        q: "What information does a receipt need for tax purposes?",
        a: "A useful receipt shows the vendor's name, the date, the amount paid, what was bought and, where relevant, the tax charged and the supplier's tax registration number. For meals, travel and gifts, also note the business purpose and who was involved. If a receipt is missing any of these details, write them on it or add them to your records straight away.",
      },
      {
        q: "How long should I keep receipts for taxes?",
        a: "In the US, the IRS generally expects records to be kept for three years from the date you file, with longer periods for some situations, such as six years if you significantly underreport income and longer for property records. In the UK, sole traders must keep records for at least five years after the 31 January deadline for the relevant tax year. Check the rules in your own country.",
      },
      {
        q: "Do I need to keep receipts for small purchases?",
        a: "Yes, keep them where you can. Small purchases add up to meaningful deductions, and some rules still require evidence. The IRS, for example, does not require documentary evidence for most travel and gift expenses under $75 (lodging excepted), but you still need records showing the amount, date, place and business purpose. A bank or card statement alone often does not show what was bought.",
      },
    ],
    content: `
<p>The easiest way to organize receipts for taxes is to make one simple rule: every receipt gets captured digitally the day you receive it, filed in a folder for the tax year, named with its date, vendor and amount, and recorded in your books. Do that consistently and tax time becomes a matter of filtering and totalling, not emptying envelopes onto the kitchen table.</p>

<p>This guide sets out a complete receipt organization system for freelancers and small businesses, with folder structures, file naming, categories, a monthly routine, retention periods and a worked example. It is general information, not tax advice.</p>

<h2>What a receipt needs to show</h2>
<p>Before organizing receipts, make sure they are worth keeping. A receipt that supports a business expense should show:</p>
<table><thead><tr><th>Detail</th><th>Why</th></tr></thead><tbody>
<tr><td>Vendor name</td><td>Shows who was paid</td></tr>
<tr><td>Date</td><td>Places the expense in the right tax year</td></tr>
<tr><td>Amount and currency</td><td>The figure you claim</td></tr>
<tr><td>Description of goods or services</td><td>Shows the expense is business-related</td></tr>
<tr><td>Tax amount and supplier's tax number</td><td>Needed to reclaim VAT or GST if you are registered</td></tr>
<tr><td>Business purpose (your note)</td><td>Especially for meals, travel and gifts</td></tr>
</tbody></table>
<p>For example, the IRS says documentary evidence is ordinarily adequate when it shows the amount, date, place and essential character of the expense (<a href="https://www.irs.gov/publications/p463" target="_blank" rel="noopener noreferrer">IRS Publication 463</a>). A card statement alone usually shows the amount and vendor but not what was bought.</p>

<h2>Step 1: Choose digital-first</h2>
<p>Paper receipts fade, tear and get lost. Scanning them to PDF on the day solves all three. Options range from your phone's built-in scanner to dedicated tools; our comparison of <a href="/blog/receipt-scanning-apps">receipt scanning apps</a> explains which type fits which business. For emailed receipts, save the PDF or forward the email to a dedicated folder or address.</p>
<p>Keep paper only where you must, for example if a document cannot be scanned legibly or your accountant advises keeping originals for a specific item.</p>

<h2>Step 2: Build the folder structure</h2>
<p>A simple, durable structure in cloud storage:</p>
<ul>
<li><strong>Receipts 2026</strong>
<ul>
<li>01 January</li>
<li>02 February</li>
<li>...</li>
<li>12 December</li>
<li>Assets (equipment kept for more than a year)</li>
<li>Annual (insurance, subscriptions paid yearly)</li>
</ul></li>
</ul>
<p>Use your tax year rather than the calendar year if they differ, for example 6 April to 5 April in the UK.</p>

<h2>Step 3: Name every file the same way</h2>
<p>Use a pattern that sorts by date and is searchable:</p>
<p><strong>YYYY-MM-DD_Vendor_Category_Amount.pdf</strong></p>
<ul>
<li>2026-03-04_OfficeWorld_Supplies_23.48.pdf</li>
<li>2026-03-11_CityParking_Travel_12.00.pdf</li>
<li>2026-03-19_AdobeCreative_Software_59.99.pdf</li>
</ul>
<p>Searching "Software" across the year's folders then lists every software receipt at once.</p>

<h2>Step 4: Use categories that match your tax return</h2>
<p>Pick categories once and stick to them. US sole proprietors can mirror Schedule C; see our list of <a href="/blog/business-expense-categories">business expense categories</a>. UK sole traders can follow HMRC's headings; see <a href="/blog/allowable-expenses-self-employed-uk">allowable expenses for the self-employed</a>. Common categories:</p>
<ul>
<li>Advertising</li>
<li>Vehicle and travel</li>
<li>Meals (partly deductible in the US; see the <a href="/blog/business-meals-deduction">business meals deduction</a>)</li>
<li>Office supplies</li>
<li>Software and subscriptions</li>
<li>Professional fees</li>
<li>Equipment</li>
<li>Phone and internet</li>
</ul>

<h2>Step 5: Record and reconcile monthly</h2>
<ol>
<li>At month-end, list every expense line from your business bank and card statements.</li>
<li>Find the matching receipt for each one and note its file name in your ledger.</li>
<li>Flag any line without a receipt and chase it: download from the supplier's account, request a copy, or document it as described in our <a href="/blog/lost-receipt">lost receipt guide</a>.</li>
<li>Check for receipts with no bank line (cash purchases) and record them too.</li>
</ol>

<h2>A worked example</h2>
<p>A freelance photographer's March expenses after reconciliation:</p>
<table><thead><tr><th>Date</th><th>Vendor</th><th>Category</th><th>Amount</th><th>Receipt</th></tr></thead><tbody>
<tr><td>3 Mar</td><td>Camera store</td><td>Equipment</td><td>$389.00</td><td>Yes, filed in Assets</td></tr>
<tr><td>7 Mar</td><td>Cloud storage</td><td>Software</td><td>$9.99</td><td>Yes, emailed PDF</td></tr>
<tr><td>12 Mar</td><td>Gas station</td><td>Vehicle</td><td>$54.20</td><td>Yes, scanned</td></tr>
<tr><td>12 Mar</td><td>Client lunch</td><td>Meals</td><td>$68.40</td><td>Yes, with note: client and purpose</td></tr>
<tr><td>20 Mar</td><td>Print lab</td><td>Cost of goods</td><td>$142.75</td><td>Missing, re-downloaded from account</td></tr>
<tr><td>28 Mar</td><td>Parking meter (cash)</td><td>Travel</td><td>$8.00</td><td>Yes, scanned</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$672.34</strong></td><td></td></tr>
</tbody></table>
<p>Total check: 389.00 + 9.99 + 54.20 + 68.40 + 142.75 + 8.00 = $672.34. The single missing receipt was recovered the same month, when it took two minutes, rather than in April of the following year.</p>
<p>If the photographer drives to shoots, a <a href="/blog/mileage-log-template">mileage log</a> is a separate record worth keeping alongside fuel receipts.</p>

<h2>How long to keep receipts</h2>
<table><thead><tr><th>Country</th><th>General rule</th></tr></thead><tbody>
<tr><td>United States</td><td>Generally 3 years from filing; longer in some cases, such as 6 years for substantial underreporting and until the period ends for the year you dispose of property</td></tr>
<tr><td>United Kingdom (self-employed)</td><td>At least 5 years after the 31 January submission deadline for the tax year</td></tr>
</tbody></table>
<p>Sources: the IRS page <a href="https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records" target="_blank" rel="noopener noreferrer">How long should I keep records?</a> and GOV.UK's guidance on <a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener noreferrer">business records if you're self-employed</a>. For other countries and for sales invoices, see <a href="/blog/how-long-to-keep-invoices">how long to keep invoices</a>.</p>

<h2>Paper receipts: if you must keep them</h2>
<ul>
<li>Use a 12-pocket expanding file per year, one pocket per month.</li>
<li>Write the business purpose on the back of the receipt.</li>
<li>Photocopy or scan thermal receipts, which fade within months.</li>
<li>Store the year's file somewhere dry and labelled with the destruction date.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Leaving receipts in wallets, cars and jacket pockets until year-end.</li>
<li>Relying on bank statements instead of receipts.</li>
<li>Mixing personal and business receipts in one folder.</li>
<li>Inconsistent file names that make searching impossible.</li>
<li>Deleting records before the retention period ends.</li>
</ul>

<h2>Organizing receipts by business type</h2>
<h3>Freelancers and consultants</h3>
<p>Volume is usually low, so monthly folders and a single expense spreadsheet work well. Pay most attention to software subscriptions, which renew quietly, and to travel and meals, where a note of the business purpose matters.</p>
<h3>Trades and contractors</h3>
<p>Materials are often bought for specific jobs. Add the job or client name to the file name, for example 2026-03-14_BuildersMerchant_Materials_JobSmith_412.60.pdf, so you can check that every material cost was billed on the right invoice.</p>
<h3>Small shops and online sellers</h3>
<p>Stock purchases are frequent and large. Keep supplier invoices separate from day-to-day receipts, because they feed your cost of goods and stock records rather than general expenses.</p>
<h3>Businesses with employees</h3>
<p>Require receipts with every expense claim and keep them attached to the approved claim. A short written expense policy saves arguments later.</p>
<h2>A year-end receipt checklist</h2>
<ol>
<li>Confirm every month has been reconciled against bank and card statements.</li>
<li>Total each category and compare with last year; investigate big swings.</li>
<li>Move receipts for equipment and other long-life assets into the Assets folder.</li>
<li>Make sure any lost receipts have a written note and supporting evidence.</li>
<li>Back up the whole year's folder to a second location.</li>
<li>Diary the date when the year's records can be safely deleted.</li>
</ol>
<h2>Digital receipts and privacy</h2>
<p>Receipts can show card digits, addresses and the names of people you met. Store them in an account protected by a strong password and two-step verification, share folders only with your accountant, and avoid emailing whole folders as attachments.</p>

<h2>Catching up on a backlog of receipts</h2>
<p>If you are starting with a box or drawer of unsorted receipts, do not try to file them perfectly in one sitting. Instead:</p>
<ol>
<li>Sort them roughly into piles by month, discarding obvious personal receipts.</li>
<li>Download bank and card statements for the same months.</li>
<li>Work one month at a time: scan each receipt, name it, file it and tick the matching statement line.</li>
<li>List any statement lines with no receipt and try to recover copies online or from suppliers.</li>
<li>Once the backlog is cleared, switch to capturing receipts on the day so it never builds up again.</li>
</ol>
<p>An afternoon per quarter of backlog is a realistic pace for a small business.</p>

<p>Receipts cover your costs; invoices cover your income, and both belong in the same tidy system. You can create numbered invoices in our <a href="/invoice-generator">free invoice generator</a>, download each one as a PDF and file it next to your receipts, with no sign-up needed.</p>
`,
  },
  {
    slug: "lost-receipt",
    title: "Lost Receipt: What to Do for Taxes and Expenses",
    description:
      "Lost receipt? How to get a copy, what counts as alternative evidence for taxes, a missing receipt declaration sample, IRS and HMRC rules, and how to prevent it.",
    category: "business-finance",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "how-to-organize-receipts",
      "receipt-scanning-apps",
      "expense-report-template",
    ],
    faqs: [
      {
        q: "Can I claim an expense without a receipt?",
        a: "Often, yes, but you need other evidence. Tax authorities look for proof of the amount, date, vendor and business purpose. A bank or card statement, an order confirmation email, a supplier's duplicate or a written record made at the time can support a claim. The IRS, for example, accepts reconstructed records where receipts were lost for reasons beyond your control, and HMRC asks for best estimates if records cannot be replaced.",
      },
      {
        q: "How do I get a copy of a lost receipt?",
        a: "Start with the vendor: many shops can reprint a receipt from the card number, date and store location, and online sellers keep order histories in your account. Search your email for order confirmations. Check your card provider's app, which sometimes stores itemised receipts. For suppliers you invoice with, ask for a duplicate invoice clearly marked as a copy.",
      },
      {
        q: "What is a missing receipt declaration?",
        a: "A missing receipt declaration, sometimes called a lost receipt form or affidavit, is a signed statement recording the date, vendor, amount, what was bought, the business purpose and why the original is unavailable. Employers commonly use one for expense claims. For tax purposes it is supporting evidence, best combined with a bank statement or other record that confirms the payment.",
      },
      {
        q: "Is a bank statement enough instead of a receipt?",
        a: "Sometimes, but not always. A bank or card statement proves you paid a vendor a certain amount on a certain date, but usually not what you bought or why. Add a note of the business purpose and any other evidence you have. If you are registered for VAT, a statement alone generally will not support reclaiming input VAT, which normally requires a valid VAT invoice.",
      },
      {
        q: "Do I need a receipt for expenses under $75?",
        a: "Under IRS rules for travel, gift and transportation expenses, documentary evidence such as a receipt is generally not required for expenses under $75, except lodging. You still need to record the amount, date, place and business purpose, for example in a log or diary. Employers can set stricter rules for expense claims, so check your company policy.",
      },
    ],
    content: `
<p>A lost receipt rarely means a lost deduction. If you can show what you paid, when, to whom and why, through a duplicate from the vendor, an order email, a bank statement or a written record, most tax authorities and employers will accept the expense. The steps below show how to replace a lost receipt, what alternative evidence works, and how to document an expense when no copy exists.</p>

<p>The rules differ by country and by employer, so treat this as general information, not tax advice. Where large amounts or VAT reclaims are involved, check with your accountant.</p>

<h2>Step 1: Try to get a copy</h2>
<p>Most "lost" receipts can be replaced within a few minutes.</p>
<table><thead><tr><th>Where you paid</th><th>How to get a copy</th></tr></thead><tbody>
<tr><td>Online store or marketplace</td><td>Order history in your account; download the invoice or receipt</td></tr>
<tr><td>Subscription or software</td><td>Billing section of the account settings</td></tr>
<tr><td>Physical shop paid by card</td><td>Ask the store; many can reprint with the card's last four digits, date and time</td></tr>
<tr><td>Fuel, taxi or ride-hailing</td><td>App trip or transaction history; email confirmations</td></tr>
<tr><td>Hotel or airline</td><td>Booking confirmation and folio from the account or by email request</td></tr>
<tr><td>Business supplier</td><td>Request a duplicate invoice, ideally marked "Copy"</td></tr>
</tbody></table>
<p>For suppliers, a short polite email is usually enough; our template for how to <a href="/blog/request-missing-invoice-from-supplier">request a missing invoice from a supplier</a> covers the wording. A replacement should be labelled as a copy so it is not mistaken for a second charge; see <a href="/blog/duplicate-invoice-copy">duplicate invoice copies</a>.</p>

<h2>Step 2: Gather alternative evidence</h2>
<p>If no copy is possible, collect whatever proves the elements of the expense:</p>
<ul>
<li><strong>Bank or card statement line:</strong> proves amount, date and payee.</li>
<li><strong>Email confirmation or booking:</strong> proves what was bought.</li>
<li><strong>Calendar entry, diary or mileage log:</strong> proves the business purpose and location.</li>
<li><strong>Photos:</strong> of the item, the event, or the menu and table for a client meal.</li>
<li><strong>Correspondence:</strong> a client email arranging the meeting or job.</li>
</ul>

<h2>What the tax authorities say</h2>
<h3>United States (IRS)</h3>
<p>IRS Publication 463 explains that for travel, gift and car expenses, documentary evidence is not needed for an expense, other than lodging, of less than $75, though you still need records of the amount, date, place and business purpose. If you do not have complete records, you must prove the missing element with your own detailed written or oral statement and other supporting evidence. And if you cannot produce a receipt because of reasons beyond your control, such as fire or flood, you can prove a deduction by reconstructing your records. See <a href="https://www.irs.gov/publications/p463" target="_blank" rel="noopener noreferrer">IRS Publication 463, chapter 5</a>.</p>
<h3>United Kingdom (HMRC)</h3>
<p>GOV.UK guidance for the self-employed says that if you cannot replace lost records, you must do your best to provide figures, using estimated or provisional figures and telling HMRC that you have done so (<a href="https://www.gov.uk/self-employed-records/how-long-to-keep-your-records" target="_blank" rel="noopener noreferrer">business records if you're self-employed</a>). Provisional figures must be updated once you have the actual numbers.</p>
<h3>VAT and GST reclaims</h3>
<p>Claiming an expense against profit and reclaiming VAT or GST on it are different things. Reclaiming input tax generally requires a valid tax invoice from the supplier, so a lost VAT invoice is worth chasing harder than a lost till receipt.</p>

<h2>Step 3: Write a missing receipt declaration</h2>
<p>When you have pieced the evidence together, record it in one signed note and file it where the receipt would have been. Many employers have their own form; if not, use this structure.</p>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Name</td><td>Jordan Ellis</td></tr>
<tr><td>Date of expense</td><td>14 October 2026</td></tr>
<tr><td>Vendor</td><td>Harbour Street Bistro</td></tr>
<tr><td>Amount and currency</td><td>$86.50</td></tr>
<tr><td>Payment method</td><td>Business debit card ending 4417</td></tr>
<tr><td>Description</td><td>Lunch for two</td></tr>
<tr><td>Business purpose</td><td>Project kickoff with client Mara Lee, Lumen Interiors, to agree site schedule</td></tr>
<tr><td>Supporting evidence</td><td>Bank statement line 14 Oct; calendar invite; client email confirming meeting</td></tr>
<tr><td>Reason receipt unavailable</td><td>Paper receipt lost; restaurant unable to reprint</td></tr>
<tr><td>Signature and date</td><td>Jordan Ellis, 20 October 2026</td></tr>
</tbody></table>
<p>For employee claims, attach the declaration to your <a href="/blog/expense-report-template">expense report</a>. Note that business meals have their own deduction limits in the US; see the <a href="/blog/business-meals-deduction">business meals deduction</a> guide.</p>

<h2>Lost receipts for employees and expense claims</h2>
<p>Employers set their own rules and can be stricter than the tax authority. Common policies:</p>
<ul>
<li>A lost receipt declaration is accepted up to a set amount or a set number of times a year.</li>
<li>Manager approval is needed for any undocumented claim.</li>
<li>Claims must be submitted within a deadline, often 30 to 60 days.</li>
</ul>
<p>Small cash purchases from a shared float should be logged in a <a href="/blog/petty-cash-log">petty cash log</a> at the time, which avoids the problem entirely.</p>

<h2>When a lot of receipts are lost</h2>
<p>A fire, flood, theft or a failed hard drive can wipe out a year of records. In that case:</p>
<ol>
<li>Download statements for every business account and card for the period.</li>
<li>Request order histories and invoices from regular suppliers.</li>
<li>Rebuild the expense list line by line, noting the source of each figure.</li>
<li>Record the event itself (insurance claim, police report or photos).</li>
<li>Speak to an accountant before filing, and keep the reconstruction workings.</li>
</ol>
<p>If an inspection is coming, our guide to <a href="/blog/invoice-audit-preparation">tax audit preparation</a> covers how to present reconstructed records.</p>

<h2>How to avoid lost receipts</h2>
<ul>
<li>Photograph or scan every receipt on the day, before it leaves your hand.</li>
<li>Forward emailed receipts to one folder or app address.</li>
<li>Pay business costs by card or bank so there is always a statement trail.</li>
<li>Reconcile monthly so gaps are found while vendors can still help.</li>
<li>Back up your receipt folder to a second location.</li>
</ul>
<p>Our guides on <a href="/blog/how-to-organize-receipts">how to organize receipts for taxes</a> and the main types of <a href="/blog/receipt-scanning-apps">receipt scanning apps</a> show how to set this up in an afternoon.</p>

<h2>Common mistakes</h2>
<ul>
<li>Inventing round-number estimates with no supporting evidence.</li>
<li>Claiming VAT back without a valid VAT invoice.</li>
<li>Waiting until tax season, when vendors may no longer hold the data.</li>
<li>Forgetting the business purpose, which is often what auditors question.</li>
</ul>

<h2>A worked example: rebuilding a lost week</h2>
<p>A freelance consultant's wallet, containing a week of paper receipts from a client trip, is stolen. The trip costs were: train fare $148, two nights' hotel $312, taxis $46 and meals $97. Here is how each is recovered:</p>
<table><thead><tr><th>Expense</th><th>Amount</th><th>Replacement evidence</th></tr></thead><tbody>
<tr><td>Train fare</td><td>$148.00</td><td>E-ticket and booking confirmation from email</td></tr>
<tr><td>Hotel, 2 nights</td><td>$312.00</td><td>Folio re-sent by the hotel on request</td></tr>
<tr><td>Taxis (3 rides)</td><td>$46.00</td><td>Ride-hailing app history</td></tr>
<tr><td>Meals (4)</td><td>$97.00</td><td>Card statement lines, calendar entries and a written note of each purpose</td></tr>
<tr><td><strong>Total</strong></td><td><strong>$603.00</strong></td><td></td></tr>
</tbody></table>
<p>Check: 148 + 312 + 46 + 97 = $603. Every item has at least one independent record, and the hotel, which needs documentary evidence regardless of amount under the IRS rule above, was replaced with an official copy. The consultant also keeps the police report reference with the records, which explains why the originals are missing.</p>
<h2>What not to do</h2>
<p>Do not create a replacement receipt yourself that looks as if it came from the vendor. A declaration in your own name, clearly labelled as such and backed by other evidence, is legitimate. A fabricated vendor receipt is not, and it can turn a minor documentation gap into a far more serious problem with an employer or tax authority.</p>

<h2>Keeping lost receipts rare</h2>
<p>Track how many lost receipt declarations you write each year. One or two is normal; a dozen suggests the capture habit is not working, and it is worth switching to a scanning app or a stricter routine. Auditors and employers are generally more relaxed about an occasional missing receipt than about a pattern.</p>

<p>If you are on the other side, a customer has lost the receipt you issued, you can recreate the document quickly in our <a href="/invoice-generator">free invoice generator</a>, mark it as a copy and send it as a PDF, all without creating an account.</p>
`,
  },
  {
    slug: "rent-agreement-format",
    title: "Rent Agreement Format: Clauses and Sample",
    description:
      "Rent agreement format with every key clause, a filled-in sample, the 11-month rule, stamp duty and registration basics in India, deposit limits and mistakes.",
    category: "guides",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "India",
    related: [
      "rent-receipt-template",
      "security-deposit-receipt",
      "rent-invoice-template",
    ],
    faqs: [
      {
        q: "What is the format of a rent agreement?",
        a: "A standard rent agreement starts with the title, date and place of execution, then identifies the landlord and tenant, describes the property, and sets out the term, rent, due date, security deposit, maintenance and utilities, permitted use, lock-in and notice period, rent increase, repairs, termination and dispute resolution. It ends with signatures of both parties and two witnesses, plus a schedule of fittings if the property is furnished.",
      },
      {
        q: "Why are rent agreements made for 11 months in India?",
        a: "Under the Registration Act, 1908, leases for a term exceeding one year must be registered, which involves stamp duty, registration fees and a visit to the sub-registrar. An 11-month agreement falls below that threshold, so many landlords and tenants use it to avoid compulsory registration and keep costs lower. Some states have their own rules, such as Maharashtra, where leave and licence agreements must be registered regardless of term.",
      },
      {
        q: "Is a rent agreement on plain paper valid?",
        a: "A rent agreement on plain paper may record what the parties agreed, but in India an agreement should be executed on stamp paper or with e-stamping at the rate set by the state. An unstamped or insufficiently stamped document may not be admissible as evidence until the duty and any penalty are paid. Check your state's stamp duty rate before signing.",
      },
      {
        q: "How much security deposit can a landlord take?",
        a: "It depends on the state. The Model Tenancy Act, 2021, which states can adopt, caps the security deposit for residential premises at two months' rent and for non-residential premises at six months' rent. Where a state has not adopted similar rules, deposits are set by agreement and local custom, and in some cities they are much higher. Check the law in force where the property is located.",
      },
      {
        q: "Can a rent agreement be made online?",
        a: "Yes, in many Indian states you can draft a rent agreement online, buy e-stamp paper and, in some states such as Maharashtra, complete registration online with biometric verification. Several services prepare and deliver the stamped agreement for signature. The legal requirements are the same as for an offline agreement: correct stamp duty, signatures, witnesses and registration where required.",
      },
    ],
    content: `
<p>A rent agreement format is the standard structure of a written tenancy contract between a landlord and tenant: who the parties are, which property is let, for how long, at what rent, with what deposit, and on what conditions it can be ended. In India, most residential rent agreements are made for 11 months on stamp paper, with two witnesses, because leases longer than a year must be registered.</p>

<p>Below you will find each clause a rent agreement should contain, a filled-in sample, notes on stamp duty and registration, and the mistakes that lead to deposit disputes. This is general information, not legal advice; tenancy law varies by state, so check local rules or ask a lawyer before signing.</p>

<h2>Rent agreement format: the clauses</h2>
<table><thead><tr><th>#</th><th>Clause</th><th>What to include</th></tr></thead><tbody>
<tr><td>1</td><td>Title, date and place</td><td>"Rent Agreement" (or "Leave and Licence Agreement"), date and city of execution</td></tr>
<tr><td>2</td><td>Parties</td><td>Full names, parent's or spouse's name, ages, permanent addresses, and ID references of landlord (lessor) and tenant (lessee)</td></tr>
<tr><td>3</td><td>Property description</td><td>Full address, flat or house number, floor, approximate area, parking, and whether furnished</td></tr>
<tr><td>4</td><td>Term</td><td>Start date, end date, renewal terms</td></tr>
<tr><td>5</td><td>Rent</td><td>Monthly amount in figures and words, due date, payment method, late fee if any</td></tr>
<tr><td>6</td><td>Security deposit</td><td>Amount, how it was paid, conditions and timing for refund, permitted deductions</td></tr>
<tr><td>7</td><td>Maintenance and utilities</td><td>Who pays society maintenance, electricity, water, gas and internet</td></tr>
<tr><td>8</td><td>Use of premises</td><td>Residential only or commercial; who may live there; no subletting without consent</td></tr>
<tr><td>9</td><td>Repairs</td><td>Minor repairs by tenant; structural and major repairs by landlord</td></tr>
<tr><td>10</td><td>Lock-in and notice period</td><td>Minimum period neither side can end the agreement; notice required to vacate (often one month)</td></tr>
<tr><td>11</td><td>Rent revision</td><td>Increase on renewal, often a fixed percentage</td></tr>
<tr><td>12</td><td>Landlord's access</td><td>Inspection with reasonable notice</td></tr>
<tr><td>13</td><td>Termination and handover</td><td>Grounds for termination, condition at handover, key return</td></tr>
<tr><td>14</td><td>Dispute resolution</td><td>Jurisdiction or Rent Authority, as applicable</td></tr>
<tr><td>15</td><td>Signatures</td><td>Landlord, tenant and two witnesses with names and addresses</td></tr>
<tr><td>Schedule</td><td>Fixtures and fittings</td><td>List of items such as fans, lights, geyser, AC, wardrobes, with condition</td></tr>
</tbody></table>

<h2>Sample rent agreement (filled in)</h2>
<p>This simplified sample shows how the clauses read in practice. Names and details are fictional.</p>
<p><strong>RENT AGREEMENT</strong></p>
<p>This Rent Agreement is made at Pune on 1 December 2026 between <strong>Mr. Rakesh Kulkarni</strong>, son of Mr. Vinod Kulkarni, aged 52, residing at 14 Shanti Nagar, Kothrud, Pune (the "Landlord"), and <strong>Ms. Ananya Iyer</strong>, daughter of Mr. S. Iyer, aged 28, permanent address 22 Lake View Road, Chennai (the "Tenant").</p>
<ol>
<li><strong>Property.</strong> Flat No. 302, third floor, Green Meadows Society, Baner, Pune 411045, approx. 650 sq ft carpet area, semi-furnished as per Schedule A, with one covered two-wheeler parking.</li>
<li><strong>Term.</strong> 11 months from 1 December 2026 to 31 October 2027, renewable by mutual written consent.</li>
<li><strong>Rent.</strong> Rs. 22,000 (Rupees Twenty-Two Thousand only) per month, payable in advance by the 5th of each month by bank transfer to the Landlord's account.</li>
<li><strong>Security deposit.</strong> Rs. 44,000 (two months' rent), paid by bank transfer on 28 November 2026, refundable without interest within 15 days of handover, after deducting unpaid rent, unpaid bills and the cost of damage beyond normal wear and tear.</li>
<li><strong>Maintenance and utilities.</strong> Society maintenance paid by the Landlord. Electricity, piped gas and internet paid by the Tenant as per actual bills.</li>
<li><strong>Use.</strong> Residential use only by the Tenant and immediate family. No subletting or commercial use.</li>
<li><strong>Repairs.</strong> Minor repairs up to Rs. 1,000 per instance by the Tenant; structural repairs, plumbing lines and appliance replacement by the Landlord.</li>
<li><strong>Lock-in and notice.</strong> Lock-in of 6 months. After lock-in, either party may terminate with one month's written notice.</li>
<li><strong>Renewal.</strong> On renewal, rent will increase by 5%, to Rs. 23,100.</li>
<li><strong>Handover.</strong> The Tenant will return the flat in the same condition as received, subject to normal wear and tear, along with all keys.</li>
</ol>
<p>Signed by Landlord, Tenant, and Witnesses 1 and 2 with names and addresses.</p>
<p><strong>Schedule A:</strong> 4 ceiling fans, 6 LED lights, 1 geyser, 2 wardrobes, 1 modular kitchen with chimney.</p>
<p>The figures check out: deposit = 2 x Rs. 22,000 = Rs. 44,000; renewed rent = Rs. 22,000 x 1.05 = Rs. 23,100.</p>

<h2>Stamp duty, registration and the 11-month rule</h2>
<h3>Why 11 months?</h3>
<p>Under the Registration Act, 1908, leases from year to year, for a term exceeding one year, or reserving a yearly rent must be registered. An 11-month agreement sits below that threshold, which is why it is so common: it avoids compulsory registration, the associated fees and the trip to the sub-registrar's office. Agreements longer than a year should be registered.</p>
<h3>State variations</h3>
<p>Stamp duty rates are set by each state and are usually a percentage of the total rent and deposit for the term, or a fixed amount. Some states go further; in Maharashtra, leave and licence agreements must be registered whatever their length, and online registration is available. Always check the current rules in the state where the property is.</p>
<h3>Model Tenancy Act, 2021</h3>
<p>The central government's Model Tenancy Act, 2021 is a template law for states to adopt. It requires tenancies to be in writing and notified to a Rent Authority, and caps security deposits at two months' rent for residential premises and six months for non-residential premises (<a href="https://prsindia.org/billtrack/the-model-tenancy-act-2021" target="_blank" rel="noopener noreferrer">PRS Legislative Research summary</a>). Whether these rules apply depends on whether your state has adopted them.</p>

<h2>Documents to keep alongside the agreement</h2>
<ul>
<li>Copies of both parties' ID and address proof, and the tenant's police verification where the city requires it.</li>
<li>A <a href="/blog/security-deposit-receipt">security deposit receipt</a> signed by the landlord.</li>
<li>A <a href="/blog/rent-receipt-template">rent receipt</a> for each month's payment, useful for the tenant's HRA claim.</li>
<li>Dated photos of the property's condition at move-in.</li>
<li>If any advance rent is paid, an <a href="/blog/advance-payment-receipt">advance payment receipt</a>.</li>
</ul>
<p>Landlords letting commercial premises to businesses often issue a monthly <a href="/blog/rent-invoice-template">rent invoice</a> instead of a receipt, showing GST where the landlord is registered. Landlords with several properties can log every rent bill and payment in an <a href="/blog/invoice-tracker-spreadsheet">invoice tracker spreadsheet</a> so arrears are easy to spot.</p>

<h2>Residential vs commercial rent agreements</h2>
<table><thead><tr><th></th><th>Residential</th><th>Commercial</th></tr></thead><tbody>
<tr><td>Typical term</td><td>11 months, renewable</td><td>3 to 9 years with escalation, registered</td></tr>
<tr><td>Deposit</td><td>Often 2 to 6 months (2 months under the Model Act)</td><td>Often higher (6 months under the Model Act)</td></tr>
<tr><td>GST</td><td>Generally not charged to individual tenants on residential use</td><td>Charged where the landlord is GST registered</td></tr>
<tr><td>Fit-out and signage</td><td>Rarely relevant</td><td>Separate clauses needed</td></tr>
</tbody></table>

<h2>Common mistakes in rent agreements</h2>
<ul>
<li><strong>Vague deposit terms.</strong> Specify refund timing and what can be deducted.</li>
<li><strong>No fittings schedule.</strong> Without one, handover arguments are hard to settle.</li>
<li><strong>Cash payments without receipts.</strong> Pay rent and deposit by bank transfer, and keep receipts.</li>
<li><strong>Wrong stamp duty.</strong> An understamped agreement may not be admissible as evidence until the shortfall and penalty are paid.</li>
<li><strong>Missing lock-in or notice period.</strong> Either side can be caught out by a sudden exit.</li>
<li><strong>Not renewing in writing.</strong> Staying on after expiry without a new agreement creates uncertainty for both sides.</li>
</ul>

<h2>How to make a rent agreement, step by step</h2>
<ol>
<li><strong>Agree the terms first.</strong> Rent, deposit, term, lock-in, notice, maintenance and who pays which bills.</li>
<li><strong>Draft using the clause list above.</strong> Fill in the property description and fittings schedule carefully.</li>
<li><strong>Check stamp duty.</strong> Find the current rate for your state and buy stamp paper or an e-stamp certificate of the right value.</li>
<li><strong>Print the agreement on the stamp paper</strong>, or attach the e-stamp certificate as the first page.</li>
<li><strong>Sign.</strong> Landlord and tenant sign each page; two witnesses sign the final page with their names and addresses.</li>
<li><strong>Register if required.</strong> For agreements over one year, or where your state requires registration regardless of term, complete registration at the sub-registrar's office or through the state's online system.</li>
<li><strong>Exchange copies and receipts.</strong> Each party keeps a signed copy, and the landlord issues receipts for the deposit and the first month's rent.</li>
</ol>
<h2>Renewing a rent agreement</h2>
<p>At the end of an 11-month term, do not simply carry on. Sign a fresh agreement, or a renewal agreement that refers to the original, with the new rent and dates. Updating the deposit if rent rises, and photographing the property again, keeps the paper trail clean for both sides.</p>

<p>Once the agreement is signed, landlords can bill rent each month with our <a href="/invoice-generator">free invoice generator</a>: add the property, period and amount, set the currency to INR and download a PDF rent invoice without signing up.</p>
`,
  },
];
