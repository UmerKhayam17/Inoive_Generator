import type { PostDraft } from "../blog";

export const TEMPLATES_2026_POSTS: PostDraft[] = [
  {
    slug: "estimate-template",
    title: "Estimate Template: How to Write a Job Estimate That Wins",
    description:
      "Learn how to write an estimate clients accept: a free estimate template structure, pricing math with markup and contingency, validity terms and follow-up tips.",
    category: "design-templates",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-format", "deposit-invoice"],
    faqs: [
      {
        q: "What should be included in a job estimate?",
        a: "Include your business details, the client's details, an estimate number and date, a clear description of the scope, itemized labor and materials, any other costs, tax, the estimated total, what is excluded, assumptions you made, how long the estimate is valid, payment terms such as a deposit, and how the client can accept. A signature line makes acceptance easy and creates a record.",
      },
      {
        q: "Is an estimate legally binding?",
        a: "Generally an estimate is treated as an informed guess rather than a fixed price, while a quote is usually a firm offer. But the label alone does not decide it. A document called an estimate that sets a fixed price and is signed by the client may be enforceable as an agreement. Consumer rules on how far a final bill can exceed an estimate vary by country, state and trade.",
      },
      {
        q: "How accurate should an estimate be?",
        a: "As accurate as the information you have. Consumer guidance in New Zealand, for example, suggests the final price should generally be within about 10 to 15 percent of an estimate. If you cannot be that confident, say so, give a range, list assumptions, or offer a paid site visit or discovery phase first. When costs change, tell the client before you exceed the estimate.",
      },
      {
        q: "How long should an estimate be valid?",
        a: "There is usually no legal default, so state it. Many businesses use 14, 30 or 60 days. Use a shorter window when material prices are volatile or your schedule fills quickly, and a longer one for complex projects with a long decision process. After expiry, recheck prices and reissue the estimate with a new date rather than honoring old figures automatically.",
      },
      {
        q: "Should I charge for estimates?",
        a: "Many trades give free estimates for routine jobs to win work. Charging makes sense when an estimate needs significant time, such as a detailed site survey, engineering or design work, or diagnostic testing. A common approach is to charge a fee and credit it against the job if the client goes ahead. Whatever you choose, say so before you visit.",
      },
      {
        q: "What is the difference between an estimate and a quote?",
        a: "An estimate is an approximate price that may change as the job becomes clearer. A quote, or quotation, is a fixed price for a defined scope, usually valid for a set period. Both list items and totals. Use an estimate when unknowns remain and a quote when you can commit to a price. Our invoice vs estimate and quotation format guides cover each document.",
      },
      {
        q: "How do I turn an accepted estimate into an invoice?",
        a: "Once the client accepts, keep the signed estimate on file, do the work, then create an invoice with the final quantities and prices. Reference the estimate number in the notes, deduct any deposit already paid and show the balance due. If the final amount differs from the estimate, explain the difference with change orders the client approved during the job.",
      },
      {
        q: "Can I make an estimate with a free invoice generator?",
        a: "Only if the tool lets you change the document title. Our generator's heading is fixed as Invoice, so it is not designed for estimates. Write the estimate in a word processor or spreadsheet using the structure in this guide, then use the invoice generator when the job is done or when you bill a deposit. That keeps estimates and invoices clearly distinct for your client.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A good estimate template lists your details and the client's, a clear scope of work, itemized labor and materials, tax, an estimated total, exclusions and assumptions, how long the price is valid, deposit and payment terms, and a signature line for acceptance. Clients accept estimates that are clear, specific and easy to say yes to.</p>

<p>Most clients collect two or three estimates before choosing a contractor or freelancer, and the cheapest one does not always win. The estimate that wins is usually the one the client understands and trusts: it shows exactly what they get, what it costs, what could change, and how to go ahead. This guide shows you how to write an estimate step by step, gives an estimate template structure you can copy, and walks through a priced example with markup and contingency.</p>
<p>If you are still deciding which document to send, start with invoice vs estimate, and if your client needs a fixed price, our <a href="/blog/quotation-format">quotation format guide</a> covers that document. This article focuses on writing the estimate itself.</p>

<h2>What is a job estimate?</h2>
<p>A job estimate is a written, approximate price for a piece of work, based on what you know before you start. It tells the client what you expect the job to cost and why, while leaving room for things you cannot know yet, such as hidden damage or a scope change. Contractors, cleaners, landscapers, designers, developers and repair shops all use estimates.</p>
<p>Because an estimate can change, it should explain how it might change. Consumer guidance from New Zealand's <a href="https://www.consumerprotection.govt.nz/general-help/guide-to-buying-smart/quotes-and-estimates" target="_blank" rel="noopener noreferrer">Consumer Protection agency on quotes and estimates</a> describes an estimate as a best guess and suggests the final price should generally be within 10 to 15 percent. Rules differ by country, state and trade, so check what applies to you, but the principle is universal: tell the client before you go well over.</p>

<h2>Estimate template: the sections to include</h2>
<table>
<thead><tr><th>Section</th><th>What to write</th><th>Why clients care</th></tr></thead>
<tbody>
<tr><td>Header</td><td>"Estimate", estimate number, date, valid-until date</td><td>Makes it easy to reference and compare</td></tr>
<tr><td>Your details</td><td>Business name, contact person, phone, email, license or tax ID if relevant</td><td>Shows who is accountable</td></tr>
<tr><td>Client details</td><td>Name, address, job site</td><td>Confirms you understood the request</td></tr>
<tr><td>Scope of work</td><td>Plain-language description of what you will do</td><td>The most important part for acceptance</td></tr>
<tr><td>Itemized costs</td><td>Labor, materials, equipment, subcontractors, fees</td><td>Builds trust and allows comparison</td></tr>
<tr><td>Tax and total</td><td>Tax rate, tax amount, estimated total</td><td>Avoids surprise at invoice time</td></tr>
<tr><td>Exclusions and assumptions</td><td>What is not included and what you assumed</td><td>Prevents disputes later</td></tr>
<tr><td>Timeline</td><td>Start date, expected duration</td><td>Clients often choose on timing as much as price</td></tr>
<tr><td>Payment terms</td><td>Deposit, milestones, final payment, methods accepted</td><td>Sets expectations early</td></tr>
<tr><td>Acceptance</td><td>Signature, name and date lines, or reply instructions</td><td>Makes saying yes effortless</td></tr>
</tbody>
</table>

<h2>How to write an estimate, step by step</h2>
<ol>
<li><strong>Understand the job.</strong> Visit the site or hold a short call. Ask what the client wants, any constraints, budget expectations and deadlines. Take photos and measurements.</li>
<li><strong>Define the scope in writing.</strong> Describe deliverables, not activities alone: "Paint walls and ceiling of 12 × 14 ft bedroom, two coats, client-chosen color" is better than "painting".</li>
<li><strong>Break down labor.</strong> Estimate hours per task and multiply by your rate. Our guide to setting your rates helps if you are unsure what to charge.</li>
<li><strong>List materials and other costs.</strong> Use current supplier prices and include delivery, disposal, permits and equipment hire.</li>
<li><strong>Add markup where you resell materials.</strong> Know whether you are thinking in markup or margin; the difference is explained in markup vs margin.</li>
<li><strong>Add a contingency for genuine unknowns.</strong> Show it as a separate line or explain it in the assumptions, so the client sees it is not hidden padding.</li>
<li><strong>Calculate tax.</strong> Apply the rate that applies to the job's location and taxable items. The <a href="/tools/sales-tax-calculator">sales tax calculator</a> does the arithmetic.</li>
<li><strong>State exclusions, assumptions and validity.</strong> For example: "Excludes repair of any rotten timber found; assumes clear access; valid 30 days."</li>
<li><strong>Set payment terms.</strong> If you need a deposit, say how much and when. Our guide to <a href="/blog/deposit-invoice">deposit invoices</a> explains how to bill it once the client accepts.</li>
<li><strong>Proofread and send promptly.</strong> A clear estimate sent within a day or two often beats a cheaper one that arrives a week later.</li>
</ol>

<h2>Worked estimate example</h2>
<p>Here is an illustrative estimate for repainting one bedroom. All prices are examples.</p>
<table>
<thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Prep: fill, sand, mask (hours)</td><td>4</td><td>$55.00</td><td>$220.00</td></tr>
<tr><td>Painting, two coats walls and ceiling (hours)</td><td>10</td><td>$55.00</td><td>$550.00</td></tr>
<tr><td>Paint and primer (cost $180 + 15% markup)</td><td>1</td><td>$207.00</td><td>$207.00</td></tr>
<tr><td>Sundries: tape, sheeting, filler</td><td>1</td><td>$40.00</td><td>$40.00</td></tr>
<tr><td><strong>Subtotal</strong></td><td></td><td></td><td><strong>$1,017.00</strong></td></tr>
<tr><td>Contingency for minor surface repairs (5%)</td><td></td><td></td><td>$50.85</td></tr>
<tr><td><strong>Estimated total before tax</strong></td><td></td><td></td><td><strong>$1,067.85</strong></td></tr>
</tbody>
</table>
<p>The arithmetic: 4 × $55 = $220; 10 × $55 = $550; $180 × 1.15 = $207; $220 + $550 + $207 + $40 = $1,017; 5% of $1,017 = $50.85; $1,017 + $50.85 = $1,067.85. Add any sales tax that applies in your state on top. Under the table, the estimate would list exclusions ("trim and doors not included"), the validity ("valid until 30 November 2026"), the deposit ("30% deposit to book, balance on completion") and a signature line.</p>

<h2>How to make clients more likely to accept</h2>
<ul>
<li><strong>Lead with the outcome.</strong> Open the scope with what the client gets, in their words, before the line items.</li>
<li><strong>Offer options.</strong> A good, better, best structure lets clients choose instead of comparing you against another contractor on price alone.</li>
<li><strong>Be specific about materials.</strong> Name brands, grades or specifications where they matter.</li>
<li><strong>Show your credentials.</strong> License number, insurance, warranties and a short note on similar jobs build trust.</li>
<li><strong>Make acceptance one step.</strong> "Sign and return, or reply 'approved' to this email" removes friction.</li>
<li><strong>Follow up.</strong> A polite check-in two or three days later is normal and often expected. Use a clear, professional design; for layout ideas see the <a href="/invoice-templates/modern">modern invoice template</a>, whose structure works just as well for an estimate.</li>
</ul>
<p>For larger projects, especially in creative and consulting work, an estimate can sit inside a broader proposal that explains your approach and timeline. Our freelance proposal template shows how to combine the two.</p>

<h2>Choosing a pricing method for your estimate</h2>
<p>How you price an estimate depends on how much you know about the job:</p>
<ul>
<li><strong>Fixed-price estimate.</strong> One total for a defined scope. Best when the work is familiar and the risks are low. It reads much like a quote, so be clear about the assumptions behind it.</li>
<li><strong>Time-and-materials estimate.</strong> Hourly or daily rates plus materials at cost or with markup, with an expected total. Best when the extent of the work is uncertain, such as repairs where damage is hidden.</li>
<li><strong>Range estimate.</strong> A low and high figure, such as $2,400 to $3,100, with an explanation of what moves the price within the range. Best for early-stage conversations before a site survey or detailed brief.</li>
<li><strong>Phased estimate.</strong> A firm price for a first phase, such as discovery or demolition, and an estimate for later phases. Best for larger or complex projects.</li>
</ul>
<p>Whichever method you choose, say it on the document. "This is an estimate based on time and materials; the final invoice will reflect actual hours" sets very different expectations from "Fixed price for the scope described."</p>

<h2>Sample wording for terms and exclusions</h2>
<p>Short, plain sentences work best. Adapt these to your business and local rules:</p>
<ul>
<li><em>"This estimate is valid for 30 days from the date above."</em></li>
<li><em>"Prices are based on the scope described. Additional work will be quoted and approved in writing before it begins."</em></li>
<li><em>"Excludes repairs to concealed damage discovered during the work. We will contact you with options and prices before proceeding."</em></li>
<li><em>"A 30% deposit is required to schedule the work. The balance is due on completion."</em></li>
</ul>

<h2>What happens after the client accepts</h2>
<p>Keep the signed estimate. If the scope changes during the job, record each change in writing with its price impact before doing the extra work; our guide on handling scope creep with change orders covers this. For field jobs, open a work order so the crew knows exactly what was approved.</p>
<p>When the work is done, bill it. Our <a href="/invoice-generator">invoice generator</a> creates the final invoice as a PDF: copy the approved lines, add approved changes, enter any deposit in the "Amount already paid" field so the balance due is correct, and reference the estimate number in the notes. The generator's document heading is fixed as "Invoice", so it is not built for writing the estimate itself; draft estimates in a word processor or spreadsheet.</p>

<h2>Common estimate mistakes</h2>
<ul>
<li><strong>A single lump sum with no breakdown.</strong> Clients cannot compare it and tend to distrust it.</li>
<li><strong>Vague scope.</strong> Anything unclear will be read in the client's favor when the invoice arrives.</li>
<li><strong>No exclusions or assumptions.</strong> Hidden damage and access problems become arguments instead of agreed extras.</li>
<li><strong>No validity date.</strong> A client may try to accept a six-month-old price after material costs have risen.</li>
<li><strong>Forgetting tax.</strong> Adding it at invoice time looks like a price increase.</li>
<li><strong>Going over without warning.</strong> Tell the client as soon as you know the job will exceed the estimate, and get approval.</li>
<li><strong>Underpricing to win.</strong> A low estimate you cannot deliver profitably creates pressure to cut corners or argue later.</li>
</ul>

<h2>Estimate checklist</h2>
<ul>
<li>Title "Estimate", estimate number, date and valid-until date</li>
<li>Your business and contact details, license or tax ID if relevant</li>
<li>Client name, address and job site</li>
<li>Specific scope of work and deliverables</li>
<li>Itemized labor, materials and other costs</li>
<li>Markup and contingency handled transparently</li>
<li>Tax and estimated total</li>
<li>Exclusions and assumptions</li>
<li>Timeline and start date</li>
<li>Deposit and payment terms</li>
<li>Signature or acceptance instructions</li>
</ul>
<p>Write your estimate template once, then reuse it for every job. A consistent, detailed estimate is one of the simplest ways to win more work at a fair price.</p>
`,
  },
  {
    slug: "timesheet-template",
    title: "Timesheet Template: Track Hours and Turn Them Into Invoices",
    description:
      "A simple timesheet template for staff and freelancers: fields to track, how to work out decimal hours, a weekly example, and how to bill hours on an invoice.",
    category: "design-templates",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["how-to-invoice-for-hourly-work", "invoice-tracker-spreadsheet"],
    faqs: [
      {
        q: "What should a timesheet include?",
        a: "A timesheet should include the worker's name, the pay or billing period, and for each day the date, start time, end time, unpaid break time and total hours. Freelancers and agencies also record the client, project and a short task description. Add an approval line for a manager or client signature, and a total for the week or period at the bottom.",
      },
      {
        q: "How do I calculate hours worked on a timesheet?",
        a: "Subtract the start time from the end time, then subtract unpaid breaks. Convert minutes to decimal hours by dividing by 60, so 15 minutes is 0.25 and 45 minutes is 0.75. For example, 8:45 to 17:15 is 8 hours 30 minutes; minus a 30-minute lunch leaves 8 hours, or 8.0. Add each day's decimal hours for the weekly total.",
      },
      {
        q: "How do I calculate hours in Excel or Google Sheets?",
        a: "Enter start and end times in time format, then use =(End-Start)*24 to get decimal hours, and subtract the break in hours. For shifts that pass midnight, use =MOD(End-Start,1)*24 so the result is not negative. Format the result cell as a number with two decimals, then multiply by the hourly rate to get the amount to pay or bill.",
      },
      {
        q: "What is the difference between a timesheet and a time card?",
        a: "The terms overlap. A time card traditionally records clock-in and clock-out times, often from a time clock, for payroll. A timesheet is usually a broader record, filled in by the worker, that may also show which project or client each block of time was spent on. Freelancers and agencies typically use timesheets because they bill clients by project.",
      },
      {
        q: "How long do employers need to keep timesheets in the US?",
        a: "Under the Fair Labor Standards Act recordkeeping rules, the US Department of Labor says records on which wage computations are based, such as time cards, should be kept for two years, and payroll records for at least three years. State laws can require longer periods, so check your state's labor department rules as well.",
      },
      {
        q: "Should freelancers attach timesheets to invoices?",
        a: "It is good practice for hourly work, and some clients require it. A timesheet shows the dates, hours and tasks behind each invoiced line, which reduces questions from accounts payable. You can attach it as a separate PDF or summarize it on the invoice as one line per task or per week. Check the client's contract or vendor guide for their preferred format.",
      },
      {
        q: "Is it legal to round time on a timesheet?",
        a: "Many employers round to the nearest five minutes, tenth of an hour or quarter hour. In the US, the Department of Labor accepts rounding practices that average out so employees are fully paid for time worked over a period, but not rounding that always favors the employer. Freelancers should round consistently and state their billing increment in the contract.",
      },
      {
        q: "What is the best timesheet format: daily, weekly or monthly?",
        a: "Weekly timesheets are the most common because they match the US overtime workweek and most payroll cycles. Daily sheets suit shift work or jobs with many short tasks. Monthly sheets suit retainers and slow-moving projects. Whatever you choose, fill it in daily; reconstructing hours from memory at the end of the month is where most errors come from.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A timesheet template records the hours someone worked: the date, start and end times, breaks and daily totals, plus the client or project for billable work. Add up the decimal hours for the period, have them approved, then multiply by the hourly rate to run payroll or create an invoice.</p>

<p>Hours that are not written down are hours that do not get paid, and hours written down badly cause disputes. Whether you are an employer tracking staff time for payroll or a freelancer billing clients by the hour, a consistent timesheet template turns scattered memories into accurate numbers. This guide covers the fields to include, how to calculate hours and convert minutes to decimals, a filled weekly example, the US recordkeeping basics for employers, and how to turn approved hours into an invoice.</p>

<h2>What is a timesheet?</h2>
<p>A timesheet is a record of time worked over a period, usually a day, week or month. Employers use timesheets to calculate wages and overtime. Freelancers, contractors and agencies use them to bill clients and to see where their time goes. Unlike a simple time card that only logs clock-in and clock-out times, a timesheet often records what the time was spent on, which is essential for billing by project.</p>
<p>A timesheet also protects both sides. For an employee, it is evidence of hours worked if pay is ever disputed. For an employer, it supports payroll, overtime and job costing. For a freelancer, an approved timesheet turns a potential argument about an invoice into a simple check against figures the client has already seen and agreed.</p>

<h2>Timesheet template fields</h2>
<table>
<thead><tr><th>Field</th><th>For employees</th><th>For freelancers</th></tr></thead>
<tbody>
<tr><td>Name</td><td>Employee name and ID</td><td>Your business name</td></tr>
<tr><td>Period</td><td>Pay period or workweek start date</td><td>Billing period</td></tr>
<tr><td>Date</td><td>Each working day</td><td>Each working day</td></tr>
<tr><td>Start and end time</td><td>Required for hourly staff</td><td>Useful; some log duration only</td></tr>
<tr><td>Unpaid breaks</td><td>Meal breaks deducted</td><td>Rarely relevant</td></tr>
<tr><td>Client and project</td><td>For job costing</td><td>Essential</td></tr>
<tr><td>Task description</td><td>Optional</td><td>Essential; this becomes the invoice wording</td></tr>
<tr><td>Hours (decimal)</td><td>Regular and overtime</td><td>Billable and non-billable</td></tr>
<tr><td>Approval</td><td>Supervisor signature</td><td>Client sign-off, if required</td></tr>
</tbody>
</table>

<h2>How to calculate hours on a timesheet</h2>
<ol>
<li><strong>Use 24-hour time or mark AM and PM clearly.</strong> 1:00 could mean 1 a.m. or 1 p.m.; 13:00 cannot.</li>
<li><strong>Subtract start from end.</strong> 8:45 to 17:15 is 8 hours 30 minutes.</li>
<li><strong>Subtract unpaid breaks.</strong> 8 hours 30 minutes minus a 30-minute lunch is 8 hours.</li>
<li><strong>Convert to decimal hours.</strong> Divide the minutes by 60.</li>
<li><strong>Add up the period.</strong> Total each day, then the week.</li>
</ol>
<h3>Minutes to decimal hours</h3>
<table>
<thead><tr><th>Minutes</th><th>Decimal</th><th>Minutes</th><th>Decimal</th></tr></thead>
<tbody>
<tr><td>6</td><td>0.10</td><td>30</td><td>0.50</td></tr>
<tr><td>10</td><td>0.17</td><td>40</td><td>0.67</td></tr>
<tr><td>15</td><td>0.25</td><td>45</td><td>0.75</td></tr>
<tr><td>20</td><td>0.33</td><td>50</td><td>0.83</td></tr>
</tbody>
</table>
<p>A common mistake is writing 7 hours 30 minutes as 7.30. It is 7.5. At $60 an hour, that error costs $12 every time it happens.</p>
<h3>Spreadsheet formulas</h3>
<p>In Excel or Google Sheets, put the start time in one cell and the end time in another, both formatted as time. The formula =(End-Start)*24 returns decimal hours. Subtract breaks in hours, for example =(C2-B2)*24-0.5 for a 30-minute break. For a night shift that crosses midnight, use =MOD(C2-B2,1)*24. Multiply the weekly total by the rate for the amount due. If you already keep invoices in a spreadsheet, our <a href="/blog/invoice-tracker-spreadsheet">invoice tracker spreadsheet guide</a> shows how to link the two.</p>

<h2>Filled weekly timesheet example</h2>
<p>Here is an illustrative timesheet for a freelance designer billing one client at $65 per hour.</p>
<table>
<thead><tr><th>Day</th><th>Start</th><th>End</th><th>Break</th><th>Task</th><th>Hours</th></tr></thead>
<tbody>
<tr><td>Mon 2 Nov</td><td>09:00</td><td>12:30</td><td>0</td><td>Homepage wireframes</td><td>3.50</td></tr>
<tr><td>Tue 3 Nov</td><td>13:00</td><td>17:15</td><td>0</td><td>Wireframe revisions</td><td>4.25</td></tr>
<tr><td>Wed 4 Nov</td><td>09:00</td><td>11:45</td><td>0</td><td>Style tiles</td><td>2.75</td></tr>
<tr><td>Thu 5 Nov</td><td>10:00</td><td>15:30</td><td>0:30</td><td>Homepage visual design</td><td>5.00</td></tr>
<tr><td>Fri 6 Nov</td><td>08:30</td><td>10:00</td><td>0</td><td>Client review call and notes</td><td>1.50</td></tr>
<tr><td colspan="5"><strong>Total hours</strong></td><td><strong>17.00</strong></td></tr>
</tbody>
</table>
<p>The arithmetic: 3.50 + 4.25 + 2.75 + 5.00 + 1.50 = 17.00 hours. Thursday is 10:00 to 15:30, which is 5.5 hours, minus a 0.5-hour break, giving 5.0. At $65 per hour, 17 × $65 = $1,105.00 for the week.</p>

<h2>Turning timesheet hours into an invoice</h2>
<p>Once the client approves the timesheet, the invoice almost writes itself. Our guide to <a href="/blog/how-to-invoice-for-hourly-work">invoicing for hourly work</a> covers rates and formats in depth; here is the short version:</p>
<ol>
<li><strong>Decide on the level of detail.</strong> One line per task or per day is clearest; one line per week is acceptable if you attach the timesheet.</li>
<li><strong>Enter hours as the quantity and your rate as the price.</strong> In our <a href="/invoice-generator">free invoice generator</a>, a line reading "Homepage design, week of 2 Nov 2026" with quantity 17 and rate 65 gives $1,105.00.</li>
<li><strong>Add the billing period and client reference.</strong> Put the period in the description or notes and the client's PO number in the PO field.</li>
<li><strong>Apply tax if it applies to your services.</strong> Set one tax rate in the generator if you charge sales tax, VAT or GST.</li>
<li><strong>Attach or reference the timesheet.</strong> The generator creates the invoice PDF only; send your timesheet as a separate file in the same email.</li>
<li><strong>Number and log the invoice.</strong> A unique number from the <a href="/tools/invoice-number-generator">invoice number generator</a> keeps your records tidy.</li>
</ol>
<p>Contractors billing a company directly should also check the client's vendor requirements; see how to invoice as an independent contractor. If you bill a fixed monthly amount against a bank of hours, a timesheet still matters: it shows the client how the <a href="/blog/retainer-invoice">retainer</a> was used.</p>

<h2>Timesheets for employers: US recordkeeping basics</h2>
<p>If you employ hourly staff in the US, timesheets are part of your legal records. The Department of Labor's <a href="https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping" target="_blank" rel="noopener noreferrer">FLSA recordkeeping fact sheet</a> lists what employers must keep for non-exempt workers, including hours worked each day and each workweek, and says no particular form is required as long as the records are complete and accurate. It also states retention periods: at least three years for payroll records and two years for records on which wage computations are based, such as time cards. Under federal law, non-exempt employees must generally be paid overtime at one and a half times their regular rate for hours over 40 in a workweek, so a weekly timesheet that clearly separates regular and overtime hours saves payroll errors. State laws can add daily overtime rules, meal-break rules and longer retention periods, so check your state as well.</p>
<p>Employees are not contractors, and their pay is processed through payroll, not invoices. The pay side is covered in our guide to salary slip format and payslip components.</p>

<h2>Billable and non-billable time</h2>
<p>Freelancers and agencies should log all working time, not just the hours they can bill. Split the timesheet into two kinds of entries: billable time, which goes on a client invoice, and non-billable time, such as admin, proposals, unpaid revisions or learning. Tracking both shows your real effective hourly rate. If you billed 17 hours at $65 but actually worked 24 hours on the project, your effective rate was $1,105 ÷ 24, or about $46 an hour. That number is the evidence you need to raise prices, tighten the scope or charge for extra revision rounds.</p>
<p>Mark each entry with a simple code, such as B for billable and N for non-billable, and total them separately. Only the billable total goes on the invoice, but the full picture belongs in your own records.</p>

<h2>Paper, spreadsheet or time-tracking app?</h2>
<p><strong>Paper timesheets</strong> still work on job sites and in small workshops, but they must be typed up for payroll or invoicing, which adds a step and invites errors. <strong>Spreadsheets</strong> are free, flexible and easy to share; with the formulas above they calculate totals automatically, and a new tab per week keeps history in one file. <strong>Time-tracking apps</strong> add start-stop timers, mobile entry, reminders and reports by client or project, and many can export hours to invoicing or payroll software. Start with a spreadsheet, and switch to an app only when you find yourself forgetting to log time or juggling many clients.</p>

<h2>Choosing a timesheet format</h2>
<ul>
<li><strong>Weekly</strong>: the most common; matches the US overtime workweek and weekly or biweekly billing.</li>
<li><strong>Biweekly or semi-monthly</strong>: matches many payroll schedules; one sheet per pay period.</li>
<li><strong>Monthly</strong>: suits retainers and low-volume consulting.</li>
<li><strong>Project-based</strong>: one sheet per project across weeks, useful for fixed budgets and job costing.</li>
</ul>
<p>Keep the layout clean, with the total clearly at the bottom and room for a signature. Visual consistency with your invoices helps clients recognize your documents; the <a href="/invoice-templates/startup">startup invoice template</a> has a simple layout that pairs well with a spreadsheet timesheet.</p>

<h2>Common timesheet mistakes</h2>
<ul>
<li><strong>Filling it in at the end of the week from memory.</strong> Small tasks disappear. Log time daily or as you go.</li>
<li><strong>Writing minutes as decimals.</strong> 7:30 is 7.5 hours, not 7.3.</li>
<li><strong>Forgetting breaks, or deducting paid ones.</strong> Know which breaks are unpaid under your policy and local law.</li>
<li><strong>No task detail.</strong> "Work" is not an invoice line a client will approve quickly.</li>
<li><strong>Unapproved hours.</strong> Get sign-off before payroll or invoicing, not after a dispute.</li>
<li><strong>Inconsistent rounding.</strong> Pick one increment, apply it every time and state it in your contract.</li>
<li><strong>Losing old timesheets.</strong> Employers have retention duties; freelancers need them if a client queries an old invoice.</li>
</ul>

<h2>Timesheet checklist</h2>
<ul>
<li>Name and period clearly stated</li>
<li>Date, start time and end time for each block</li>
<li>Unpaid breaks recorded</li>
<li>Client, project and task description for billable work</li>
<li>Daily totals in decimal hours</li>
<li>Regular and overtime hours separated for employees</li>
<li>Period total and rate</li>
<li>Approval signature and date</li>
<li>Stored with payroll records or the matching invoice</li>
</ul>
<p>A good timesheet template takes a minute a day to keep and pays for itself on the first invoice. More practical guides for independent workers are in our <a href="/blog/category/freelancing">freelancing articles</a>.</p>
`,
  },
];
