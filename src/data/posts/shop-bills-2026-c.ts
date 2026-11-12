import type { PostDraft } from "../blog";

export const SHOP_BILLS_2026_C_POSTS: PostDraft[] = [
  {
    slug: "teacher-invoice-template",
    title: "Teacher Invoice Template for Private Classes",
    description:
      "Teacher invoice template for private classes: fields to include, a filled sample for monthly lessons, cancellation and materials lines, and how to bill parents.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "tuition-fee-receipt",
      "tutoring-invoice-template",
      "monthly-invoice-template",
    ],
    faqs: [
      {
        q: "How do I make an invoice for private classes?",
        a: "Start with your name and contact details, the parent or student's name, an invoice number and the invoice date. List each lesson or block of lessons with the date, length and rate, then add any materials, exam fees or cancellation charges as separate lines. Show the total, any amount already paid and the balance due, followed by your payment terms and the ways parents can pay you.",
      },
      {
        q: "Should a private teacher invoice per lesson or per month?",
        a: "Monthly or term invoices are usually easier for both sides once lessons are regular. Parents get one bill instead of four, and you spend less time on admin. Per-lesson invoices still make sense for occasional or trial students. Whichever you choose, list every lesson date on the invoice so the parent can match it against their own calendar and spot any missed sessions.",
      },
      {
        q: "Do private teachers need to charge tax on lessons?",
        a: "In most places, small private teachers do not add sales tax, VAT or GST to lessons unless they are registered and their turnover is above the local threshold, and some education services are exempt. The income itself is usually taxable, though. Keep copies of every invoice so you can report it correctly. This is general information, not tax advice, so check your own position locally.",
      },
      {
        q: "Can I charge parents for a missed or cancelled class?",
        a: "Yes, if your policy says so and the parent agreed to it before lessons began. A common approach is full or half charge for cancellations with less than 24 hours' notice and no charge for earlier notice. Put the policy in your welcome message or agreement, and on the invoice show the charge as its own line with the date and reason so it does not look like a hidden fee.",
      },
      {
        q: "What payment terms should a private teacher use?",
        a: "Many teachers ask for payment in advance for a month or term, because it reduces no-shows and late payments. Others bill at the end of the month and ask for payment within 7 days. Short terms work well for families. State the due date as an actual date, list your bank or wallet details, and say what happens if a payment is late.",
      },
      {
        q: "Is a tuition fee receipt the same as an invoice?",
        a: "No. The invoice asks for payment and shows what is owed. The receipt confirms that you were paid, how much and how. Some parents need a receipt for their own records or for an employer's education benefit. You can issue a separate receipt or mark the invoice as paid with the payment date and method once the money arrives.",
      },
    ],
    content: `
<p>Most private teachers do not lose money because their lessons are bad. They lose it because nobody wrote down that Rahul missed two Tuesdays, that the workbook was paid for out of the teacher's own pocket, or that the October fee never actually arrived. A <strong>teacher invoice template for private classes</strong> fixes that: one clear document per month or term that lists every lesson, every extra cost and the date payment is due.</p>

<p>This guide covers what a private teacher invoice should include, a filled-in sample for a month of one-to-one lessons, how to handle cancellations, materials and group classes, and the mistakes that cause awkward conversations with parents. It works for school teachers who give home tuition, music and language teachers, Quran and art teachers, and anyone running small group classes from home.</p>

<h2>What is a teacher invoice?</h2>

<p>A teacher invoice is a payment request from a private teacher to a student or, more often, the student's parent. It records the lessons taught (or to be taught, if you bill in advance), the rate, any additional charges and the total due. It is different from a school fee voucher because it comes from you as an individual or small business, not from an institution.</p>

<p>If you already teach under a tutoring brand, our <a href="/blog/tutoring-invoice-template">tutoring invoice template guide</a> covers agency-style billing in more depth. This article focuses on independent teachers who run classes themselves and deal directly with families.</p>

<h2>What to include on a teacher invoice template</h2>

<table>
<thead><tr><th>Field</th><th>Example</th><th>Why it matters</th></tr></thead>
<tbody>
<tr><td>Your name and contact details</td><td>Sana Malik, Maths and Physics, phone, email</td><td>Parents need to know who to pay and how to reach you</td></tr>
<tr><td>Invoice number</td><td>SM-2026-031</td><td>Lets you and the parent reference one specific bill</td></tr>
<tr><td>Invoice date and due date</td><td>1 Nov 2026, due 7 Nov 2026</td><td>A real date is clearer than "due soon"</td></tr>
<tr><td>Billed to</td><td>Parent's name, student's name, grade</td><td>Families with siblings need to see which child the lessons were for</td></tr>
<tr><td>Billing period</td><td>October 2026 or Term 1 (Sep to Dec)</td><td>Stops arguments about which lessons are covered</td></tr>
<tr><td>Lesson lines</td><td>Date, subject, duration, rate, amount</td><td>Parents can check the dates against their calendar</td></tr>
<tr><td>Materials and fees</td><td>Workbooks, exam entry fees, printing</td><td>Keeps out-of-pocket costs visible and recoverable</td></tr>
<tr><td>Adjustments</td><td>Sibling discount, credit for a lesson you cancelled</td><td>Shows goodwill clearly instead of quietly changing totals</td></tr>
<tr><td>Total, paid and balance due</td><td>Total 382.50, paid 0, due 382.50</td><td>The single number the parent is looking for</td></tr>
<tr><td>Payment methods</td><td>Bank transfer, card link, wallet number</td><td>Removes the "how do I pay you?" message</td></tr>
<tr><td>Policy note</td><td>24-hour cancellation policy, late payment note</td><td>Reminds parents of terms they already agreed</td></tr>
</tbody>
</table>

<p>Every new parent should also receive your rates and cancellation policy before the first class. If you are still working out pricing, our guide to <a href="/blog/tutoring-rates">how much to charge for tutoring by subject</a> is a useful starting point.</p>

<h2>Sample teacher invoice for monthly private lessons</h2>

<p>Here is a filled-in example for one month of one-to-one maths lessons, with a workbook, one late cancellation and a sibling discount. Figures are in US dollars, but the layout works in any currency.</p>

<p><strong>Invoice SM-2026-031</strong> | Date: 1 November 2026 | Due: 7 November 2026<br>
From: Sana Malik, Private Maths Teacher<br>
Bill to: Mr. and Mrs. Patel, for Rahul Patel (Grade 9)<br>
Period: October 2026</p>

<table>
<thead><tr><th>Date</th><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Oct 2, 7, 9, 16, 21, 23, 28, 30</td><td>One-to-one maths lesson, 60 min</td><td>8</td><td>$45.00</td><td>$360.00</td></tr>
<tr><td>Oct 3</td><td>Exam practice workbook (receipt available)</td><td>1</td><td>$18.00</td><td>$18.00</td></tr>
<tr><td>Oct 14</td><td>Late cancellation, under 24 hours' notice (50%)</td><td>1</td><td>$22.50</td><td>$22.50</td></tr>
<tr><td></td><td><strong>Subtotal</strong></td><td></td><td></td><td>$400.50</td></tr>
<tr><td></td><td>Sibling discount, 5% of lesson fees ($360 x 5%)</td><td></td><td></td><td>-$18.00</td></tr>
<tr><td></td><td><strong>Total due</strong></td><td></td><td></td><td><strong>$382.50</strong></td></tr>
</tbody>
</table>

<p>The math is easy to follow: 8 lessons at $45 is $360, the workbook adds $18, and half of one lesson fee adds $22.50, for $400.50. The 5% sibling discount applies only to lesson fees, not to the workbook, so it is $18 and the total is $382.50. Notice that the discount line says exactly what it was calculated on. That one detail saves a lot of back-and-forth when a parent checks the figures. For more on presenting reductions, see <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a>.</p>

<h2>How to fill in a private class invoice, step by step</h2>

<ol>
<li><strong>Pick a billing rhythm.</strong> Monthly in arrears (after the lessons), monthly in advance, or per term. Advance billing reduces no-shows; arrears billing is easier when schedules change often.</li>
<li><strong>Number the invoice.</strong> Use a simple sequence such as your initials plus year plus number. Never reuse a number, even if a parent asks you to "redo" a bill; issue a corrected version and note it.</li>
<li><strong>List lessons with dates.</strong> One line per lesson for small volumes, or one line with all dates listed when the rate is the same. Avoid a single "October tuition" line with no dates.</li>
<li><strong>Add materials separately.</strong> Books, exam entry fees, art supplies and printing should be their own lines, at cost or with a stated markup.</li>
<li><strong>Apply your cancellation policy.</strong> Charge only what the policy allows and say why on the line.</li>
<li><strong>Show discounts and credits.</strong> If you cancelled a lesson yourself, either reschedule it or credit it as a negative line.</li>
<li><strong>Write payment details and a due date.</strong> Include account name, bank or wallet details, and a payment reference such as the invoice number.</li>
<li><strong>Send it as a PDF.</strong> A PDF looks the same on every phone and cannot be edited by accident.</li>
<li><strong>Issue a receipt when paid.</strong> Send a <a href="/blog/tuition-fee-receipt">tuition fee receipt</a> or mark the invoice "Paid" with the date and method.</li>
</ol>

<h2>Monthly, term and per-lesson billing compared</h2>

<table>
<thead><tr><th>Billing style</th><th>Works best for</th><th>Watch out for</th></tr></thead>
<tbody>
<tr><td>Per lesson</td><td>Trial students, irregular exam cramming</td><td>Many small invoices; easy to forget one</td></tr>
<tr><td>Monthly in arrears</td><td>Regular weekly students with variable schedules</td><td>You carry the risk of non-payment for a full month</td></tr>
<tr><td>Monthly in advance</td><td>Fixed weekly slots</td><td>Need a clear rule for credits when lessons are missed</td></tr>
<tr><td>Per term</td><td>Language, music and Quran classes that follow a school calendar</td><td>Larger upfront amount; some families need instalments</td></tr>
</tbody>
</table>

<p>If you move to fixed monthly billing, a reusable <a href="/blog/monthly-invoice-template">monthly invoice template</a> saves you rebuilding the same document every four weeks. Music teachers who bill by school term will find our <a href="/blog/music-lesson-invoice-template">music lesson invoice template</a> covers term fees and make-up lessons in detail.</p>

<h2>Variations for different kinds of private teachers</h2>

<h3>Group classes</h3>
<p>For small group classes, invoice each family separately for their child's place, not the whole group. Show the group size or class name (for example "Saturday IELTS group, 6 students") and the per-student fee. If a student joins mid-term, pro-rate clearly: 7 of 10 sessions at $30 is $210.</p>

<h3>Online lessons</h3>
<p>Add the platform or link used and the time zone of the lesson times. For overseas families, state the currency and who pays transfer fees. A line such as "Fees are in GBP; sender pays all bank charges" avoids receiving less than you invoiced.</p>

<h3>Home visits</h3>
<p>If you travel to the student, decide whether travel is included in your rate or billed separately. A separate line such as "Travel, 4 visits x $5" is transparent and easy to defend.</p>

<h3>School teachers giving private tuition</h3>
<p>Some schools and education departments restrict teachers from privately tutoring their own pupils. Check your contract before you start, and keep private tuition invoices in your own name, not the school's.</p>

<h2>Tax basics for private teachers</h2>

<p>Lesson income is normally taxable as self-employment income, even when it is paid in cash. In the UK, HMRC's <a href="https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income" target="_blank" rel="noopener noreferrer">trading allowance guidance</a> explains the £1,000 tax-free allowance for small amounts of trading income; above that you generally need to register and report it. In the US, independent teachers usually report lesson income as self-employment income. Most private teachers do not add sales tax or VAT to lessons, either because they are below the registration threshold or because the service is exempt. This is general information, not tax advice, so confirm the rules where you live.</p>

<p>Whatever your tax position, numbered invoices and receipts are your record of income. They make your annual return much easier and are exactly what an accountant will ask for.</p>

<h2>Common mistakes on private class invoices</h2>

<ul>
<li><strong>No lesson dates.</strong> "4 lessons, $180" invites "but she only came three times". List the dates.</li>
<li><strong>Policy appears for the first time on the invoice.</strong> Cancellation charges must be agreed before lessons start. Learn how to word a policy in our <a href="/blog/cancellation-fee-invoice">cancellation fee guide</a>.</li>
<li><strong>Mixing siblings on one unlabelled line.</strong> Show each child's lessons separately, even on one invoice.</li>
<li><strong>Vague due dates.</strong> "Pay when you can" usually means "pay late". Use a date.</li>
<li><strong>Hiding material costs in the lesson rate.</strong> Parents accept a workbook line far more easily than an unexplained rate increase.</li>
<li><strong>Not sending receipts.</strong> When a parent pays in cash, a receipt protects both of you.</li>
<li><strong>Editing old invoices.</strong> If something was wrong, issue a correction or credit rather than changing a bill the parent has already seen.</li>
</ul>

<h2>Wording you can copy</h2>

<p>Payment terms: "Fees for each month are due by the 7th. Please use the invoice number as your payment reference."</p>
<p>Cancellation note: "Lessons cancelled with less than 24 hours' notice are charged at 50%. Lessons I cancel are always rescheduled or credited."</p>
<p>Email line: "Hi Mrs. Patel, attached is Rahul's invoice for October (SM-2026-031) for $382.50, due on 7 November. Thank you!"</p>

<p>You do not need accounting software to bill like a professional. Fill in your lessons, materials and policy notes in our <a href="/invoice-generator">free invoice generator</a>, save it as a PDF and send it to parents in a couple of minutes, with no account or sign-up required.</p>
`,
  },
  {
    slug: "babysitting-invoice-template",
    title: "Babysitting Invoice Template",
    description:
      "Babysitting invoice template with a filled sample: hourly rates, extra-child and after-midnight rates, travel, and the details parents need for tax credits.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "babysitting-rates",
      "weekly-invoice-template",
      "nanny-invoice-template",
    ],
    faqs: [
      {
        q: "Do babysitters need to give an invoice?",
        a: "There is no general rule that a casual babysitter must issue an invoice, and many families simply pay cash at the end of the night. An invoice still helps when you sit regularly, when the hours vary, or when the parents want records for a dependent care account or tax credit. It also gives you a tidy record of your own income, which you may need at tax time.",
      },
      {
        q: "What should a babysitting invoice include?",
        a: "Include your name and contact details, the family's name, an invoice number and date, and each sitting with the date, start and end times, number of children, hours and rate. Add extras such as travel, late-night hours or meals you paid for, then the total and how to pay. If the parents claim a childcare tax benefit, they may also ask for your address and taxpayer identification number.",
      },
      {
        q: "How do I calculate babysitting hours for an invoice?",
        a: "Count from the agreed start time, or the time you arrived if the parents were late leaving, to the time the parents came home. Agree a rounding rule in advance, such as rounding to the nearest quarter hour. Multiply the hours by your rate, and if you charge a different rate after midnight or for extra children, split the hours into separate lines so the parents can follow the math.",
      },
      {
        q: "Is babysitting money taxable?",
        a: "Generally yes. In the US, a babysitter who controls how they work is often self-employed, while a regular sitter the family directs may be a household employee once cash wages reach the IRS threshold, which is $3,000 for 2026. Wages paid to the family's own child under 21 are not counted. This is general information, not tax advice, so check your own situation.",
      },
      {
        q: "Can I charge more after midnight or for extra kids?",
        a: "Yes, and many sitters do. Typical approaches are a few dollars more per hour for each additional child, a higher rate after midnight, and a holiday rate on dates like New Year's Eve. Tell the family your rates before the booking, then show each rate on its own invoice line so the total is easy to check and nothing looks like a surprise.",
      },
    ],
    content: `
<p>A <strong>babysitting invoice template</strong> is a short bill that a sitter gives a family after one or more sittings, showing the dates, hours, number of children, rate and total owed. It turns "so, what do we owe you?" into a clear number, and it gives regular sitters and parents a record they can rely on if anyone is ever unsure what was paid.</p>

<p>For a one-off Saturday night paid in cash, you probably do not need one. But once you sit for a family every week, sit for several families, or the parents ask for something "for our records", a simple invoice is worth the two minutes it takes. This guide shows what to include, a filled-in example with extra-child and after-midnight rates, and what parents may need for childcare tax benefits.</p>

<h2>When a babysitting invoice makes sense</h2>

<ul>
<li><strong>Regular sittings.</strong> Weekly date nights or after-school care add up, and a weekly or monthly bill is easier than settling up every evening.</li>
<li><strong>Variable hours.</strong> When parents come home late, an invoice shows the actual hours rather than the booked ones.</li>
<li><strong>Extras you paid for.</strong> Pizza for the kids, a taxi home or craft supplies need a record so you get reimbursed.</li>
<li><strong>Parents claiming tax benefits.</strong> Families using a dependent care account or claiming a childcare credit often need written proof of what they paid and to whom.</li>
<li><strong>Your own records.</strong> Babysitting income is usually taxable, and invoices make it simple to total up your year.</li>
</ul>

<h2>Fields to include on a babysitting invoice</h2>

<table>
<thead><tr><th>Field</th><th>What to write</th></tr></thead>
<tbody>
<tr><td>Your details</td><td>Name, phone, email; address if the parents need it for a tax form</td></tr>
<tr><td>Family details</td><td>Parent's name and the children's first names</td></tr>
<tr><td>Invoice number and date</td><td>A simple sequence such as BS-014</td></tr>
<tr><td>Sitting dates and times</td><td>Date, start time and end time for each sitting</td></tr>
<tr><td>Number of children</td><td>Matters if your rate changes with more kids</td></tr>
<tr><td>Hours and rate</td><td>Hours worked, hourly rate, line total</td></tr>
<tr><td>Extras</td><td>Late-night rate, holiday rate, travel, reimbursed purchases</td></tr>
<tr><td>Total and amount paid</td><td>Total, any deposit or cash already received, balance due</td></tr>
<tr><td>Payment options</td><td>Cash, bank transfer, payment app username</td></tr>
</tbody>
</table>

<p>Not sure what to charge in the first place? Our <a href="/blog/babysitting-rates">babysitting rates guide</a> breaks down typical hourly rates and what pushes them up.</p>

<h2>Sample babysitting invoice</h2>

<p>This example covers two evenings for a family with two children. The sitter charges $18 an hour for one child plus $4 an hour for each extra child, so the two-child rate is $22. After midnight, the rate rises by $5 to $27, and the family pays for a ride home after late finishes.</p>

<p><strong>Invoice BS-014</strong> | Date: 9 November 2026 | Due: on receipt<br>
From: Emily Carter, Babysitter<br>
Bill to: The Johnson family (Mia, 6, and Leo, 3)</p>

<table>
<thead><tr><th>Date</th><th>Description</th><th>Hours</th><th>Rate</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Fri 6 Nov</td><td>Babysitting, 2 children, 6:00 pm to 11:30 pm</td><td>5.5</td><td>$22.00</td><td>$121.00</td></tr>
<tr><td>Sat 7 Nov</td><td>Babysitting, 2 children, 7:00 pm to 12:00 am</td><td>5.0</td><td>$22.00</td><td>$110.00</td></tr>
<tr><td>Sun 8 Nov</td><td>After-midnight rate, 12:00 am to 12:30 am</td><td>0.5</td><td>$27.00</td><td>$13.50</td></tr>
<tr><td>Sun 8 Nov</td><td>Rideshare home after late finish (receipt attached)</td><td>1</td><td>$15.00</td><td>$15.00</td></tr>
<tr><td></td><td><strong>Total due</strong></td><td></td><td></td><td><strong>$259.50</strong></td></tr>
</tbody>
</table>

<p>Check the math: Friday is 5.5 hours at $22, which is $121. Saturday splits into 5 hours at $22 ($110) and half an hour at the after-midnight rate of $27 ($13.50). Add the $15 ride and the total is $259.50. Splitting the late half hour onto its own line is what makes the higher rate obvious and fair. For a refresher on adding up line items, see <a href="/blog/how-to-calculate-invoice-total">how to calculate an invoice total</a>.</p>

<h2>How to write a babysitting invoice in six steps</h2>

<ol>
<li><strong>Agree rates first.</strong> Before the first sitting, text the family your hourly rate, extra-child rate, late-night or holiday rate and cancellation rule.</li>
<li><strong>Log each sitting.</strong> Note the start and end time on your phone as soon as the parents leave and return.</li>
<li><strong>Round consistently.</strong> Use the same rule every time, such as the nearest 15 minutes.</li>
<li><strong>Separate different rates.</strong> Put regular hours, after-midnight hours and holiday hours on separate lines.</li>
<li><strong>Add reimbursements with receipts.</strong> Anything you bought for the kids goes on its own line at cost.</li>
<li><strong>Send and confirm payment.</strong> Send the invoice as a PDF and, once paid, reply with a short receipt or mark it paid.</li>
</ol>

<h2>What to agree with a family before the first sitting</h2>

<p>An invoice can only be as clear as the arrangement behind it. Before you sit for a new family, send a short message that covers the points below and ask them to reply "agreed". It takes two minutes and prevents nearly every babysitting billing argument.</p>

<ul>
<li><strong>Hourly rate</strong> for one child, and the extra amount for each additional child.</li>
<li><strong>Minimum booking</strong>, for example three hours, so short evenings are still worth the trip.</li>
<li><strong>Late-night and holiday rates</strong>, with the exact time the late rate starts.</li>
<li><strong>Rounding rule</strong>, such as to the nearest 15 minutes.</li>
<li><strong>Cancellation rule</strong>, for example a two-hour charge if cancelled with less than four hours' notice.</li>
<li><strong>Transport</strong>: whether the family drives you home, pays for a ride, or neither.</li>
<li><strong>Payment timing and method</strong>: cash at the end of the night, weekly transfer, or a payment app.</li>
</ul>

<p>Keep that message. If a question ever comes up about a charge on your invoice, you can point back to what was agreed instead of relying on memory.</p>

<h2>Weekly and monthly babysitting invoices</h2>

<p>If you sit for the same family several times a week, one invoice per week or month is much simpler than settling up every night. List each date on its own line and give the week a clear label such as "Week of 2 to 8 November". A ready-made <a href="/blog/weekly-invoice-template">weekly invoice template</a> works well for after-school care, where the hours are similar but not identical each day.</p>

<p>Regular, scheduled childcare can look a lot like a nanny job. If you are working set hours for one family most days of the week, read our <a href="/blog/nanny-invoice-template">nanny invoice template guide</a>, which covers overtime and household employment in more depth.</p>

<h2>Common add-ons and how to show them</h2>

<table>
<thead><tr><th>Situation</th><th>How to bill it</th><th>Example line</th></tr></thead>
<tbody>
<tr><td>Extra child</td><td>Higher hourly rate, stated on the line</td><td>"3 children, 4 hrs x $26"</td></tr>
<tr><td>After midnight</td><td>Separate line for late hours</td><td>"12:00 to 1:00 am x $27"</td></tr>
<tr><td>Holiday nights</td><td>Holiday rate or flat surcharge</td><td>"New Year's Eve, 1.5x rate"</td></tr>
<tr><td>Late return by parents</td><td>Bill the actual time, per your policy</td><td>"Parents returned 11:45 pm (booked 11:00)"</td></tr>
<tr><td>Last-minute cancellation</td><td>Flat fee or minimum hours, if agreed</td><td>"Cancellation under 4 hrs' notice, 2 hrs minimum"</td></tr>
<tr><td>Supplies and food</td><td>Reimbursement at cost</td><td>"Pizza for children, receipt attached, $14.20"</td></tr>
<tr><td>Travel</td><td>Ride cost or mileage</td><td>"Rideshare home, $15"</td></tr>
</tbody>
</table>

<h2>Tax details parents may ask for</h2>

<p>In the US, parents who claim the child and dependent care credit must list each care provider's name, address and taxpayer identification number on their return. The IRS describes the credit on its <a href="https://www.irs.gov/credits-and-deductions/individuals/child-and-dependent-care-credit" target="_blank" rel="noopener noreferrer">child and dependent care credit page</a>, and many families use Form W-10 to collect these details from the sitter. Some sitters prefer to give an invoice or letter showing their name, address and identification number instead, so think about how you want to share that information safely.</p>

<p>The other side of the question is whether you are self-employed or the family's household employee. According to <a href="https://www.irs.gov/taxtopics/tc756" target="_blank" rel="noopener noreferrer">IRS Topic 756</a>, a family that pays one household employee $3,000 or more in cash wages in 2026 generally has to handle Social Security and Medicare taxes, although wages paid to the family's own child under 21 do not count. Occasional sitters who set their own hours are often treated as self-employed, but the facts decide it. This is general information, not tax advice; if you sit for one family most days, it is worth checking with a tax professional.</p>

<h2>Getting paid without awkwardness</h2>

<p>Most families pay babysitters the same day or within a few days. Put your preferred methods on the invoice so nobody has to ask. If you take payment apps, write your exact username and check it twice; payments to the wrong handle are hard to recover. Our guide to <a href="/blog/venmo-zelle-cash-app-invoice">billing through Venmo, Zelle and Cash App</a> explains the trade-offs. When someone pays cash, a simple <a href="/blog/cash-receipt-template">cash receipt</a> gives both sides proof.</p>

<h2>Mistakes babysitters make on invoices</h2>

<ul>
<li><strong>Rounding up silently.</strong> Turning 4 hours 10 minutes into 5 hours without an agreed rule damages trust quickly.</li>
<li><strong>One line for the whole night.</strong> "Saturday, $123.50" hides the after-midnight rate and invites questions.</li>
<li><strong>Forgetting reimbursements.</strong> Small purchases add up over a month.</li>
<li><strong>No invoice numbers.</strong> Numbering makes it easy to say "invoice 14 is still open" without sounding pushy.</li>
<li><strong>Sharing ID numbers carelessly.</strong> Only provide a taxpayer number when a family needs it, and send it securely.</li>
</ul>

<p>You can make the invoice above in a couple of minutes: enter your sittings and rates in our <a href="/invoice-generator">invoice generator</a>, which is free and does not ask you to sign up, then download a clean PDF to text or email to the family.</p>
`,
  },
  {
    slug: "electronics-shop-bill-format",
    title: "Electronics Shop Bill Format (With Sample)",
    description:
      "Electronics shop bill format with a filled GST sample: serial and IMEI numbers, warranty terms, installation lines, HSN codes and rates that changed in 2025.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "mobile-shop-bill-format",
      "gst-invoice-guide",
      "bill-format",
    ],
    faqs: [
      {
        q: "What should an electronics shop bill include?",
        a: "Include the shop's name, address, phone and tax number if registered, a unique bill number and date, the customer's name and contact, and each product with brand, model, serial or IMEI number, quantity, rate and amount. Then show discounts, tax, the total and the payment method, followed by the warranty and return terms. The serial number is what makes the bill useful for warranty claims later.",
      },
      {
        q: "Why should the serial number be on an electronics bill?",
        a: "Manufacturers usually ask for proof of purchase when a customer makes a warranty claim, and the serial or IMEI number links the bill to that exact unit. It also protects the shop if a different unit is brought back for a refund, and it helps customers with insurance claims or theft reports. Record it at the counter rather than relying on the box label.",
      },
      {
        q: "What is the GST rate on TVs and air conditioners in India?",
        a: "Under the GST changes that took effect on 22 September 2025, TVs above 32 inches, air conditioners and dishwashers moved from 28% to 18%, according to the government's published summary. Many other electronics are also at 18%. Always check the rate for the specific HSN code before billing, because rates are set by product classification. This is general information, not tax advice.",
      },
      {
        q: "Should installation be on the same bill as the product?",
        a: "It can be, but show it as a separate line. Installation is a service, so under GST it carries its own SAC code and rate, and in other countries it may be taxed differently from the goods. A separate line also makes it clear what the customer paid for if the installer has to come back, and it helps when the brand's authorised installer bills directly instead.",
      },
      {
        q: "Can an electronics shop refuse a refund?",
        a: "It depends on the country and the reason. Many places give consumers rights when a product is faulty or not as described, regardless of the shop's own policy, but a shop is often allowed to refuse returns for change of mind if it states that clearly. Print your return policy on the bill so customers see it before they leave the counter.",
      },
      {
        q: "Can I give a handwritten bill for electronics?",
        a: "A handwritten bill from a pre-numbered book can be valid if it has all the required details, but warranty desks and insurers often prefer a printed bill with the serial number clearly visible. A printed or PDF bill is also easier to resend when a customer loses the original, which happens often with electronics that fail a year after purchase.",
      },
    ],
    content: `
<p>An <strong>electronics shop bill format</strong> needs a few things that a grocery bill never does: the model and serial number of every unit sold, warranty terms, and often a separate line for installation. Get those right and the bill becomes the document your customer brings back for warranty claims, insurance and exchanges. Get them wrong and you will spend a lot of time arguing about which TV left your shop.</p>

<p>Below is a field-by-field format for electronics and appliance shops, a filled-in GST bill for a TV sale with installation, notes on how the format changes in the US, UK and Pakistan, and the mistakes that cause warranty problems later.</p>

<h2>What makes an electronics bill different</h2>

<p>The basic structure of any shop bill is the same: who sold, who bought, what, how much and how it was paid. Our general <a href="/blog/bill-format">shop bill format guide</a> covers those basics. Electronics add four extra demands:</p>

<ul>
<li><strong>Unit identification.</strong> Serial numbers, IMEI numbers for phones, and model numbers. Warranty desks match the bill to the unit.</li>
<li><strong>Higher values.</strong> A single bill can be worth a month's salary, so customers keep it and check it.</li>
<li><strong>Mixed goods and services.</strong> Installation, wall mounting, data transfer and extended warranties often sit on the same bill.</li>
<li><strong>Finance and instalments.</strong> Card instalment plans and store credit mean the payment section needs more detail.</li>
</ul>

<h2>Electronics shop bill format: required fields</h2>

<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Shop name and logo, address, phone, email, tax number (GSTIN, NTN/STRN, VAT number or state permit where applicable)</td></tr>
<tr><td>Bill details</td><td>Bill or invoice number, date and time, salesperson or counter</td></tr>
<tr><td>Customer</td><td>Name, phone, address (needed for delivery and warranty registration), customer GSTIN for business buyers</td></tr>
<tr><td>Item lines</td><td>Brand and model, serial or IMEI number, HSN code (India), quantity, unit price, discount, taxable value, tax rate and amount</td></tr>
<tr><td>Services</td><td>Installation, mounting, delivery, extended warranty, each as its own line</td></tr>
<tr><td>Totals</td><td>Subtotal, discount, tax breakdown, round-off, grand total, amount in words</td></tr>
<tr><td>Payment</td><td>Cash, card (last four digits), bank transfer, finance plan reference, amount paid, balance</td></tr>
<tr><td>Terms</td><td>Warranty provider and period, return and exchange window, what voids the warranty</td></tr>
<tr><td>Signatures</td><td>Authorised signatory; customer signature confirming goods received in good condition</td></tr>
</tbody>
</table>

<h2>Sample electronics shop bill (India, GST)</h2>

<p>This example is an intra-state sale in India, so GST splits equally into CGST and SGST. The shop sells a 55-inch LED TV, a wall bracket and an HDMI cable, and charges for installation.</p>

<p><strong>Tax Invoice No. ES/26-27/0843</strong> | Date: 12 November 2026<br>
Seller: Bright Electronics, GSTIN on bill, Pune, Maharashtra<br>
Buyer: R. Deshmukh, Pune, phone on file</p>

<table>
<thead><tr><th>Description</th><th>HSN/SAC</th><th>Serial no.</th><th>Qty</th><th>Taxable value</th><th>GST rate</th><th>GST</th></tr></thead>
<tbody>
<tr><td>55" 4K LED TV, model X55</td><td>8528</td><td>X55K2611093</td><td>1</td><td>₹45,000.00</td><td>18%</td><td>₹8,100.00</td></tr>
<tr><td>Fixed wall-mount bracket</td><td>(per product)</td><td>-</td><td>1</td><td>₹1,200.00</td><td>18%</td><td>₹216.00</td></tr>
<tr><td>HDMI cable, 2 m</td><td>(per product)</td><td>-</td><td>1</td><td>₹400.00</td><td>18%</td><td>₹72.00</td></tr>
<tr><td>Wall mounting and installation</td><td>(SAC)</td><td>-</td><td>1</td><td>₹500.00</td><td>18%</td><td>₹90.00</td></tr>
<tr><td colspan="4"><strong>Totals</strong></td><td><strong>₹47,100.00</strong></td><td></td><td><strong>₹8,478.00</strong></td></tr>
</tbody>
</table>

<p>Tax breakdown: CGST 9% ₹4,239.00 + SGST 9% ₹4,239.00 = ₹8,478.00. <strong>Grand total: ₹55,578.00</strong> (Rupees fifty-five thousand five hundred seventy-eight only). Paid by card ending 4471.<br>
Warranty: 1 year manufacturer warranty on TV, claims via brand service centre with this bill. Installation warranty 30 days.</p>

<p>The arithmetic: ₹45,000 + ₹1,200 + ₹400 + ₹500 gives taxable value of ₹47,100. At 18%, GST is ₹8,478, split into ₹4,239 each for CGST and SGST, and the total is ₹55,578. In a real bill, use the exact HSN code for each accessory and the correct SAC for the installation service; our <a href="/blog/hsn-sac-code">HSN and SAC code guide</a> explains how to look them up.</p>

<h2>GST rates for electronics after the 2025 changes</h2>

<p>India's GST Council restructured rates from 22 September 2025. According to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary of the changes</a>, TVs (LCD and LED) above 32 inches, air conditioners and dishwashers moved from 28% to 18%. That matters for your bill template: if your software or bill book still has 28% preset for these items, update it. Rates depend on the HSN code, so verify each product category rather than assuming everything is 18%. This is general information, not tax advice.</p>

<p>For the full list of fields a registered dealer must show, see our <a href="/blog/gst-invoice-guide">GST invoice guide</a>. Business buyers who want input tax credit will also expect their own GSTIN on the bill.</p>

<h2>How the format changes in other countries</h2>

<h3>United States</h3>
<p>Prices are usually shown before tax, with state and local sales tax added at the bottom. A $899 TV in an area with an 8.25% combined rate carries $74.17 of tax ($899 x 0.0825 = $74.1675, rounded), for a total of $973.17. Some states add separate fees on certain electronics, so check your state's rules. Our <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps with the figures.</p>

<h3>United Kingdom</h3>
<p>Retail prices include 20% VAT. A VAT-registered shop can give a simplified VAT invoice for sales of £250 or less including VAT; above that, a business customer will expect a full VAT invoice with your VAT number and the VAT amount shown.</p>

<h3>Pakistan</h3>
<p>Registered retailers show their NTN and STRN, the sales tax amount and, where required, the FBR integration details on the receipt. Our <a href="/blog/sales-tax-invoice-pakistan">sales tax invoice guide for Pakistan</a> lists the required fields.</p>

<h2>Warranty and return terms to print on the bill</h2>

<p>Keep these short and specific. A footer like this works for most shops:</p>

<ul>
<li>"Manufacturer's warranty as per brand card. Claims are handled by the authorised service centre; keep this bill as proof of purchase."</li>
<li>"Exchange within 7 days only for manufacturing defects, with original box, accessories and this bill."</li>
<li>"Physical damage, liquid damage and burnt components caused by voltage fluctuation are not covered."</li>
<li>"Installation is warranted for 30 days."</li>
</ul>

<p>Do not promise less than the law gives the customer. Your own return policy sits on top of consumer rights, not in place of them. Our <a href="/blog/return-policy-template">return policy template</a> includes example wording for the US and UK.</p>

<h2>Extended warranties, exchange offers and instalments</h2>

<p>Electronics bills often carry more than the product itself. Each extra needs its own clear line so the customer, the finance company and your accounts all agree on what was sold.</p>

<h3>Extended warranty</h3>
<p>Show it as a separate line with the provider's name, the plan number and the term, for example "Extended warranty, 2 years after manufacturer warranty, plan EW-55-0193". Make it clear whether your shop or a third party honours the cover. If a third party does, add their claims phone number to the footer, because customers will otherwise call you.</p>

<h3>Exchange or trade-in offers</h3>
<p>When a customer trades in an old TV or phone, do not simply reduce the price of the new product. Show the full price of the new item, then a separate line such as "Exchange allowance: old 32-inch TV, working, -₹4,000". This keeps your sales figures accurate and makes the trade-in visible if the customer later claims they were promised more. Depending on your tax registration and local rules, the tax treatment of exchange allowances can differ from a simple discount, so check with your accountant before setting up the template.</p>

<h3>Card instalments and consumer finance</h3>
<p>If the customer pays through a bank instalment plan or a finance company, record the full sale value on the bill and add the finance reference and the down payment in the payment section. The customer's monthly instalments are between them and the lender, so they should not appear as your receivable. For in-house instalment plans, where you collect payments yourself, put the schedule in a written agreement; our <a href="/blog/payment-plan-agreement">payment plan agreement guide</a> shows how to structure one and how to invoice each instalment.</p>

<h3>Demo and open-box units</h3>
<p>Sell display units with a description that says so: "Open-box display unit, full manufacturer warranty, minor scratch on stand". Customers accept a discount for a demo piece easily, but they return it quickly if nobody told them.</p>

<h2>Step-by-step: making an electronics bill at the counter</h2>

<ol>
<li>Scan or type the model and read the serial number from the unit itself, not only the box.</li>
<li>Add accessories as separate lines with their own prices.</li>
<li>Add services (installation, delivery, data transfer) as separate lines.</li>
<li>Apply any discount before tax and show it clearly.</li>
<li>Calculate tax per line or on the total, according to your local rules.</li>
<li>Record the payment method and any finance reference.</li>
<li>Print warranty and return terms in the footer and have the customer sign for delivery.</li>
<li>Email or message a PDF copy, because customers lose paper bills.</li>
</ol>

<p>Phone shops have extra rules around IMEI numbers, used devices and accessories; see our dedicated <a href="/blog/mobile-shop-bill-format">mobile shop bill format</a> for that.</p>

<h2>Common mistakes on electronics bills</h2>

<ul>
<li><strong>No serial number.</strong> The single biggest cause of rejected warranty claims and refund disputes.</li>
<li><strong>Old tax rates still loaded.</strong> After a rate change, bills with the wrong rate cause problems for you and for business buyers claiming credit.</li>
<li><strong>Installation folded into the product price.</strong> It hides a service and makes tax and warranty handling messy.</li>
<li><strong>Vague warranty wording.</strong> "1 year warranty" without saying who honours it leads to customers returning to the shop for every fault.</li>
<li><strong>No copy kept.</strong> Customers often come back a year later; keep a searchable copy of every bill.</li>
</ul>

<p>If you do not have billing software yet, you can build this exact format in our <a href="/invoice-generator">invoice generator</a>: add serial numbers in the item description, put your warranty terms in the notes, and download the bill as a PDF for free without creating an account.</p>
`,
  },
  {
    slug: "furniture-shop-bill-format",
    title: "Furniture Shop Bill Format (With Sample)",
    description:
      "Furniture shop bill format with a filled sample: advance payment, balance on delivery, delivery and assembly lines, custom order specs and warranty terms.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "advance-payment-receipt",
      "furniture-maker-invoice-template",
      "deposit-invoice",
    ],
    faqs: [
      {
        q: "What should be included in a furniture shop bill?",
        a: "Include the shop's name, address, phone and tax number if registered, a unique bill number and date, the customer's name, phone and delivery address, and each item with its description, material, size, finish or fabric code, quantity and price. Then add delivery and assembly charges, discount, tax if applicable, total, advance received and balance due, followed by delivery date and warranty terms.",
      },
      {
        q: "How do I show an advance payment on a furniture bill?",
        a: "Show the full order total first, then a line for the advance received with its date and receipt number, and finally the balance due. For example, total Rs 225,000, advance received on 2 November Rs 75,000, balance due on delivery Rs 150,000. Give the customer a separate receipt for the advance on the day they pay it, so both of you have proof before delivery.",
      },
      {
        q: "Should delivery and assembly be charged separately on a furniture bill?",
        a: "It is clearer to show them as separate lines, even if they are free. A line reading 'Delivery and assembly, Rs 0' tells the customer what is included, and a priced line makes the cost transparent. Separate lines also help if tax rules treat services differently from goods, and they make it easy to refund the delivery charge if the customer collects instead.",
      },
      {
        q: "What GST rate applies to furniture in India?",
        a: "Most furniture is classified under chapter 94 of the tariff, and many common items are taxed at the standard 18% rate, but the rate depends on the material and HSN code, and some related wood products were re-rated in September 2025. Check the current rate for each HSN code before you update your bill template. This is general information, not tax advice.",
      },
      {
        q: "What warranty should a furniture shop mention on the bill?",
        a: "Say what is covered, for how long and what is excluded. A typical wording is a one-year warranty on frame and joinery against manufacturing defects, excluding fabric wear, scratches, sun fading and damage from moisture or misuse. If a brand gives its own warranty, say who handles claims. Keep it short enough that customers actually read it at the counter.",
      },
    ],
    content: `
<p>Selling furniture is rarely a one-step sale. The customer chooses a sofa today, pays an advance, waits three weeks for it to be made or shipped, and pays the rest when it arrives at their door. A <strong>furniture shop bill format</strong> has to handle all of that: detailed product specs, the advance, the balance, delivery and assembly, and a warranty that customers will hold you to.</p>

<p>This guide gives you the fields, a filled-in sample bill with an advance and a balance on delivery, variations for registered and unregistered shops, and the mistakes that lead to disputes when the wrong colour or size arrives.</p>

<h2>Why furniture bills need more detail than most shop bills</h2>

<p>A general <a href="/blog/bill-format">shop bill format</a> is fine for items that leave the counter in a bag. Furniture is different because:</p>

<ul>
<li><strong>The product is specified, not just picked.</strong> Fabric code, wood type, finish, size and configuration (left-hand or right-hand corner sofa) all matter.</li>
<li><strong>Payment is split.</strong> Advance at order, balance at delivery, sometimes instalments in between.</li>
<li><strong>There is a delivery stage.</strong> Damage in transit, stairs, assembly and removal of old furniture all need to be agreed.</li>
<li><strong>Warranty claims are common.</strong> Sagging cushions, loose joints and drawer runners lead customers back to the bill months later.</li>
</ul>

<h2>Furniture shop bill format: fields to include</h2>

<table>
<thead><tr><th>Section</th><th>What to include</th></tr></thead>
<tbody>
<tr><td>Shop details</td><td>Name, logo, showroom address, phone, email, tax registration number if registered</td></tr>
<tr><td>Bill details</td><td>Bill number, order date, expected delivery date, salesperson</td></tr>
<tr><td>Customer details</td><td>Name, phone, delivery address, floor and lift access, landmark</td></tr>
<tr><td>Product lines</td><td>Item name, model or design code, material (sheesham, MDF, oak veneer), fabric or colour code, dimensions, quantity, unit price, amount</td></tr>
<tr><td>Service lines</td><td>Delivery, assembly, wall fixing, disposal of old furniture</td></tr>
<tr><td>Totals</td><td>Subtotal, discount, tax if registered, grand total, amount in words</td></tr>
<tr><td>Payment record</td><td>Advance amount and date, receipt number, balance due and when</td></tr>
<tr><td>Terms</td><td>Delivery terms, cancellation of custom orders, warranty, care instructions</td></tr>
<tr><td>Acknowledgement</td><td>Customer signature for order, and again at delivery for goods received in good condition</td></tr>
</tbody>
</table>

<h2>Sample furniture shop bill with advance and balance</h2>

<p>This example is from a shop in Lahore that is not registered for sales tax, so no tax line appears. The customer orders a made-to-order sofa, a coffee table and six dining chairs.</p>

<p><strong>Bill No. FH-2026-0417</strong> | Order date: 2 November 2026 | Delivery: 23 November 2026<br>
From: Woodline Furniture House, Lahore<br>
Customer: Mr. Imran Qureshi, DHA Phase 5, Lahore (2nd floor, no lift)</p>

<table>
<thead><tr><th>Description</th><th>Spec</th><th>Qty</th><th>Rate (Rs)</th><th>Amount (Rs)</th></tr></thead>
<tbody>
<tr><td>3-seater sofa, design SF-12</td><td>Sheesham frame, fabric code G-204 (grey), 84" x 36"</td><td>1</td><td>145,000</td><td>145,000</td></tr>
<tr><td>Coffee table, design CT-03</td><td>Sheesham, walnut polish, 48" x 24"</td><td>1</td><td>28,000</td><td>28,000</td></tr>
<tr><td>Dining chair, design DC-07</td><td>Sheesham, cushion fabric G-204</td><td>6</td><td>9,500</td><td>57,000</td></tr>
<tr><td>Delivery and assembly</td><td>Includes carrying to 2nd floor</td><td>1</td><td>4,000</td><td>4,000</td></tr>
<tr><td colspan="4"><strong>Subtotal</strong></td><td>234,000</td></tr>
<tr><td colspan="4">Discount (agreed at order)</td><td>-9,000</td></tr>
<tr><td colspan="4"><strong>Grand total</strong></td><td><strong>225,000</strong></td></tr>
<tr><td colspan="4">Advance received 2 Nov 2026, receipt AR-0981 (bank transfer)</td><td>-75,000</td></tr>
<tr><td colspan="4"><strong>Balance due on delivery</strong></td><td><strong>150,000</strong></td></tr>
</tbody>
</table>

<p>The math: Rs 145,000 + 28,000 + 57,000 (6 x 9,500) + 4,000 = Rs 234,000. After the Rs 9,000 discount the total is Rs 225,000. The customer paid one third as an advance (Rs 75,000), leaving Rs 150,000 on delivery. Give a separate <a href="/blog/advance-payment-receipt">advance payment receipt</a> on the day of the order, and reference its number on the final bill as shown.</p>

<h2>How to handle the advance-and-balance flow</h2>

<ol>
<li><strong>At order:</strong> issue an order confirmation or proforma showing the full spec and price, and a receipt for the advance. Many shops use a <a href="/blog/deposit-invoice">deposit invoice</a> for this step.</li>
<li><strong>Before dispatch:</strong> confirm the delivery date, address and access (stairs, lift, door widths) by phone or message.</li>
<li><strong>At delivery:</strong> hand over the final bill showing total, advance and balance. Collect the balance and have the customer sign that items arrived undamaged.</li>
<li><strong>If paid in parts:</strong> list each instalment with date and amount so the balance is always clear. Our <a href="/blog/partial-payment-invoice">partial payment invoice guide</a> shows a running-balance layout.</li>
</ol>

<p>Goods leaving your warehouse before the bill is final can travel with a delivery note instead. In India and Pakistan this is usually a challan; see the <a href="/blog/delivery-challan-format">delivery challan format</a> for what it should contain.</p>

<h2>Tax on furniture bills</h2>

<p>If your shop is registered for sales tax, VAT or GST, the bill must show your registration number and the tax charged. The details vary by country:</p>

<ul>
<li><strong>India:</strong> Most furniture falls under chapter 94 and is commonly billed at 18%, but the rate depends on the material and HSN code. The September 2025 changes moved a few related wood products, such as bamboo flooring and joinery, from 12% to 5%, according to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">government's PIB summary</a>, so check each HSN code rather than applying one rate to the whole store.</li>
<li><strong>Pakistan:</strong> Registered retailers show NTN and STRN and sales tax at the applicable rate. Unregistered shops should not add any tax line at all.</li>
<li><strong>UK:</strong> Prices normally include 20% VAT; business customers buying office furniture will expect a full VAT invoice.</li>
<li><strong>US:</strong> Sales tax is added at the bottom; delivery charges are taxable in some states and not others.</li>
</ul>

<p>This is general information, not tax advice. Confirm the rules with your tax advisor or tax authority.</p>

<h2>Custom orders: what to spell out</h2>

<p>Made-to-order pieces are where most furniture disputes come from. Put these on the order and the bill:</p>

<ul>
<li>Exact dimensions in inches or centimetres, and which way corner units face.</li>
<li>Fabric and polish codes, with a note that natural wood grain and dye lots vary slightly.</li>
<li>A cancellation rule, for example: "Custom orders cannot be cancelled after cutting begins; the advance is non-refundable after 3 days."</li>
<li>Who is responsible if the piece does not fit through the door, if the customer supplied the measurements.</li>
</ul>

<p>Workshops that build pieces to commission rather than selling from a showroom can find a more detailed layout in our <a href="/blog/furniture-maker-invoice-template">custom furniture invoice template</a>.</p>

<h2>Delivery charges and how to show them</h2>

<p>Whether you charge for delivery or not, show it as a line. "Free delivery within city limits, Rs 0" tells the customer what they received; "Delivery to Islamabad, Rs 12,000" is clear and easy to refund if they collect instead. If you add a handling fee for stairs or long carries, label it. Our guide to <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on invoices</a> covers how to word these lines and when tax applies.</p>

<h2>Instalment sales and store credit</h2>

<p>Many furniture shops let regular customers pay over a few months. If you do, keep the bill and the payment record separate. The bill shows the full price of what was sold. A payment schedule, signed by the customer, shows the instalment amounts and dates. Each time a payment comes in, issue a receipt that shows the amount paid and the remaining balance, for example "Instalment 2 of 4, Rs 37,500 received, balance Rs 75,000".</p>

<p>Decide in advance what happens if instalments stop. Common terms are that ownership passes only after the final payment, or that the advance is kept against cancellation costs. Whatever you choose, write it down and have the customer sign it before delivery, not afterwards.</p>

<h2>Pre-delivery checklist for furniture orders</h2>

<ul>
<li>Recheck the item against the order: design code, fabric code, polish, dimensions.</li>
<li>Photograph the piece before it leaves the workshop or warehouse.</li>
<li>Confirm the delivery address, floor, lift access and a contact number for the day.</li>
<li>Measure doors and stairwells for large pieces if the customer is unsure.</li>
<li>Pack corners and legs; note any packaging the customer must keep for returns.</li>
<li>Bring the final bill and a delivery acknowledgement for signature.</li>
<li>Collect the balance before or at unloading, as agreed on the order.</li>
</ul>

<p>Photos and a signed acknowledgement turn most transit-damage disputes into a quick conversation instead of an argument.</p>

<h2>Warranty wording for the bill footer</h2>

<p>"1-year warranty on frame and joinery against manufacturing defects. Not covered: fabric wear, scratches, fading from sunlight, damage from moisture, termites in customer premises, or misuse. Claims require this bill."</p>

<p>Short, specific and easy to read at the counter.</p>

<h2>Common mistakes on furniture bills</h2>

<ul>
<li><strong>No spec on the line.</strong> "Sofa, Rs 145,000" is useless when the customer says they ordered blue.</li>
<li><strong>Advance not referenced.</strong> If the final bill does not show the advance and its receipt number, customers worry they will pay twice.</li>
<li><strong>Delivery date left blank.</strong> An estimated date, even a week range, sets expectations.</li>
<li><strong>No delivery sign-off.</strong> Without a signature, transit damage claims become your word against theirs.</li>
<li><strong>Tax shown by an unregistered shop.</strong> Never add tax you are not registered to collect.</li>
</ul>

<p>You can set up this bill, advance line included, in our <a href="/invoice-generator">free invoice generator</a>. Add your specs to each item, record the advance as a payment, and download the bill as a PDF to share with the customer, all without signing up.</p>
`,
  },
  {
    slug: "stationery-shop-bill-format",
    title: "Stationery Shop Bill Format (With Sample)",
    description:
      "Stationery shop bill format with a school bulk-order sample, units like packs and reams, GST rates on notebooks and pencils after 2025, and credit terms.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "unit-of-measure-on-invoice",
      "bill-format",
      "cash-memo-format",
    ],
    faqs: [
      {
        q: "What is the format of a stationery shop bill?",
        a: "A stationery shop bill shows the shop's name, address and phone, a bill number and date, the customer's name, and a table of items with description, unit (piece, pack, dozen, ream), quantity, rate and amount. Below the table come the subtotal, any discount, tax if the shop is registered, the grand total and the payment method. For school or office orders, add the order reference and due date.",
      },
      {
        q: "Is GST charged on notebooks and pencils?",
        a: "According to the government's summary of the September 2025 GST changes, exercise books, erasers, pencils, crayons and sharpeners moved to 0% GST, and geometry boxes moved from 12% to 5%. Other stationery such as pens, files, staplers and paper has its own HSN code and rate, so check each one. This is general information, not tax advice.",
      },
      {
        q: "How should a stationery shop bill a school bulk order?",
        a: "Prepare a quotation first, then a bill that matches it line by line, with the school's name, the purchase order number if it gave one, units and quantities, any bulk discount and the payment terms. Schools often pay on credit, so state a due date such as 30 days from the bill date and keep a delivery note signed by the school when the goods are received.",
      },
      {
        q: "Do small stationery shops need to give bills?",
        a: "Rules vary. Small unregistered shops often have no strict legal duty for low-value counter sales, but many customers, especially schools, offices and parents claiming reimbursements, will ask for one. Registered businesses usually must issue a bill or invoice for sales, sometimes with exceptions for small amounts. A simple cash memo from a numbered book covers most counter sales.",
      },
      {
        q: "What units should I use on a stationery bill?",
        a: "Use the unit you actually sell in and keep it consistent: piece for single pens, pack of 10 for pens sold in packs, dozen for pencils, ream (500 sheets) for printer paper and box for files or markers. Writing '5' without a unit causes disputes when a customer thinks they ordered five boxes and receives five pieces.",
      },
    ],
    content: `
<p>Picture the first week of term: a queue of parents with school lists, a teacher wanting 200 exercise books on the school's account, and an office manager who needs a proper bill for four reams of paper. A <strong>stationery shop bill format</strong> has to handle all three. It needs clear units, quick counter billing and, for bulk buyers, a proper invoice with credit terms.</p>

<p>Here is the format, a filled-in sample for a school bulk order, how GST applies to stationery in India after the 2025 changes, and the habits that keep a stationery shop's books clean.</p>

<h2>Three kinds of stationery bills</h2>

<table>
<thead><tr><th>Customer</th><th>Typical bill</th><th>Key extras</th></tr></thead>
<tbody>
<tr><td>Walk-in parent or student</td><td>Cash memo or printed counter receipt</td><td>Speed; total and payment method</td></tr>
<tr><td>School or college</td><td>Full invoice on credit</td><td>Purchase order number, delivery note, due date</td></tr>
<tr><td>Office or business</td><td>Tax invoice if you are registered</td><td>Buyer's tax number, tax breakdown</td></tr>
</tbody>
</table>

<p>For walk-in sales, a numbered cash memo is often enough; our <a href="/blog/cash-memo-format">cash memo format guide</a> shows a counter-ready layout. The rest of this article focuses on fuller bills.</p>

<h2>Stationery shop bill format: the fields</h2>

<ul>
<li><strong>Shop details:</strong> name, address, phone, email, and tax registration number if you have one.</li>
<li><strong>Bill number and date:</strong> a continuous sequence, with a separate series per counter if you have more than one.</li>
<li><strong>Customer:</strong> name and address for account customers; school or company name and contact person for bulk orders.</li>
<li><strong>Order reference:</strong> the purchase order or requisition number the school or office gave you.</li>
<li><strong>Item table:</strong> description (brand, size, ruling, pages), unit, quantity, rate, amount; plus HSN code and tax rate if registered under GST.</li>
<li><strong>Totals:</strong> subtotal, discount, tax, round-off, grand total.</li>
<li><strong>Payment:</strong> cash, card, bank transfer or "on account, due by [date]".</li>
<li><strong>Footer:</strong> return policy for unused items, and a thank-you line.</li>
</ul>

<h2>Units: the detail that causes most stationery disputes</h2>

<p>Stationery is sold in pieces, packs, dozens, reams and boxes, and the same item may be sold in more than one unit. Always add a unit column. "Pencils, 5" could mean 5 pencils or 5 boxes of 12. Our guide to <a href="/blog/unit-of-measure-on-invoice">units of measure on an invoice</a> covers the common abbreviations (pc, pkt, dz, rm, box) and how to keep them consistent.</p>

<h2>Sample stationery bill: school bulk order</h2>

<p>This example is from a stationery shop in India registered under the GST composition scheme. Composition dealers cannot collect GST from buyers, so they issue a bill of supply without a tax line. (If your shop is a regular GST registrant, see the next section for how the tax lines would look.)</p>

<p><strong>Bill of Supply No. SS/26-27/0219</strong> | Date: 12 November 2026 | Due: 12 December 2026<br>
From: Vidya Stationers, Jaipur (composition taxable person, GSTIN on bill)<br>
To: Greenfield Primary School, Jaipur | PO No. GPS/2026/88</p>

<table>
<thead><tr><th>Item</th><th>Unit</th><th>Qty</th><th>Rate (₹)</th><th>Amount (₹)</th></tr></thead>
<tbody>
<tr><td>Exercise book, single line, 120 pages</td><td>pc</td><td>200</td><td>38.00</td><td>7,600.00</td></tr>
<tr><td>HB pencils</td><td>box of 12</td><td>50</td><td>72.00</td><td>3,600.00</td></tr>
<tr><td>Erasers</td><td>pc</td><td>100</td><td>6.00</td><td>600.00</td></tr>
<tr><td>Sharpeners</td><td>pc</td><td>100</td><td>8.00</td><td>800.00</td></tr>
<tr><td>Geometry box, student</td><td>pc</td><td>40</td><td>140.00</td><td>5,600.00</td></tr>
<tr><td>Chart paper, assorted colours</td><td>sheet</td><td>150</td><td>12.00</td><td>1,800.00</td></tr>
<tr><td colspan="4"><strong>Subtotal</strong></td><td>20,000.00</td></tr>
<tr><td colspan="4">Bulk discount 5%</td><td>-1,000.00</td></tr>
<tr><td colspan="4"><strong>Total payable</strong></td><td><strong>19,000.00</strong></td></tr>
</tbody>
</table>

<p>Footer: "Composition taxable person, not eligible to collect tax on supplies." Payment by bank transfer within 30 days. Goods delivered against delivery note DN-0219, signed by the school office.</p>

<p>The math: 200 x 38 = 7,600; 50 x 72 = 3,600; 100 x 6 = 600; 100 x 8 = 800; 40 x 140 = 5,600; 150 x 12 = 1,800. That adds to ₹20,000, and 5% off leaves ₹19,000. To understand when this kind of bill is used, read our guide to the <a href="/blog/bill-of-supply-gst">bill of supply under GST</a>.</p>

<h2>GST on stationery after September 2025</h2>

<p>If your shop is a regular GST registrant, each line needs an HSN code and a rate. The 2025 rate changes affected school stationery directly. According to the <a href="https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/sep/doc202594628401.pdf" target="_blank" rel="noopener noreferrer">PIB summary of the GST Council's decisions</a>:</p>

<table>
<thead><tr><th>Item</th><th>GST from 22 Sep 2025</th></tr></thead>
<tbody>
<tr><td>Exercise books</td><td>0%</td></tr>
<tr><td>Pencils, crayons</td><td>0%</td></tr>
<tr><td>Erasers, sharpeners</td><td>0%</td></tr>
<tr><td>Geometry boxes, school cartons, trays</td><td>5% (from 12%)</td></tr>
</tbody>
</table>

<p>Pens, markers, files, staplers, printer paper, glue and art supplies each have their own HSN codes and rates, so look them up rather than assuming. On a mixed bill, group items by rate or show the rate on each line, and total the tax per rate at the bottom. If your billing software still has the old rates loaded, update it; overcharging tax on 0% items is a common post-change error. This is general information, not tax advice. Our <a href="/blog/gst-invoice-guide">GST invoice guide</a> lists the mandatory fields for regular registrants.</p>

<h2>How to bill a school or office order, step by step</h2>

<ol>
<li><strong>Quote first.</strong> Send a quotation listing every item, unit and price, with a validity period.</li>
<li><strong>Get the PO.</strong> Ask the school or office for a purchase order number and put it on your bill.</li>
<li><strong>Deliver with a note.</strong> Send a delivery note listing quantities, and get it signed and stamped.</li>
<li><strong>Bill against the PO.</strong> Match descriptions and units exactly so the accounts office can approve it quickly.</li>
<li><strong>State credit terms.</strong> "Payment due within 30 days" with a date. Our <a href="/blog/net-30-payment-terms">Net 30 payment terms guide</a> explains the wording.</li>
<li><strong>Follow up on the due date.</strong> Schools often pay in batches, so a polite reminder a few days before helps.</li>
</ol>

<h2>Monthly supply accounts for offices</h2>

<p>Offices, clinics and coaching centres often buy stationery every week in small amounts. Instead of a separate bill for each delivery, many shops issue a delivery note each time and one consolidated invoice at the end of the month listing every delivery by date and note number. The office checks the invoice against its signed notes, approves it once and pays once. Agree the arrangement in writing: who may place orders, the price list that applies, the billing date and the payment term. Attach the price list to the first invoice so the accounts team can see that the rates match what was agreed.</p>

<p>If an office orders branded items such as printed letterheads, envelopes or visiting cards, take approval of the proof in writing before printing, and bill the setup or design charge on its own line. Reprints caused by an approved proof with a typo are then the customer's cost, not yours.</p>

<h2>Billing services: photocopies, printing and binding</h2>

<p>Many stationery shops earn as much from services as from goods: photocopies, printouts, lamination, spiral binding, passport photos and courier bookings. Bill these on separate lines with their own unit, because they are priced per page or per job rather than per item.</p>

<table>
<thead><tr><th>Service</th><th>Unit</th><th>Example line</th></tr></thead>
<tbody>
<tr><td>Black-and-white photocopy</td><td>page</td><td>"Photocopy A4 B/W, 120 pages x ₹2 = ₹240"</td></tr>
<tr><td>Colour print</td><td>page</td><td>"Colour print A4, 15 pages x ₹10 = ₹150"</td></tr>
<tr><td>Spiral binding</td><td>job</td><td>"Spiral binding, 3 x ₹40 = ₹120"</td></tr>
<tr><td>Lamination</td><td>sheet</td><td>"Lamination A4, 10 x ₹20 = ₹200"</td></tr>
</tbody>
</table>

<p>If you are registered for tax, services usually carry an SAC code and a rate that may differ from the goods on the same bill, so keep them as separate lines rather than folding them into one "printing and stationery" total. Schools and offices that order printing in bulk will also expect a quotation first, with paper size, colour and quantity spelled out.</p>

<h2>Keeping records: daily sales and stock</h2>

<p>Stationery shops sell many low-value items, which makes it easy for stock and cash to drift apart. Three habits help:</p>

<ul>
<li><strong>Close each day with a sales summary.</strong> Total cash, card and wallet sales from your bills and compare them with the cash drawer and payment app.</li>
<li><strong>Track account customers separately.</strong> Keep a list of open credit bills for schools and offices, with due dates, so nothing falls through the cracks at term end.</li>
<li><strong>Count fast movers weekly.</strong> Exercise books, pens and printer paper move quickly in term time; a weekly count catches errors early.</li>
</ul>

<h2>Counter billing tips for the back-to-school rush</h2>

<ul>
<li>Pre-load common school-list bundles (for example "Class 3 kit") as single items with the contents in the description.</li>
<li>Price loose items and packs separately so cashiers do not guess.</li>
<li>Give parents an itemised receipt; some employers reimburse school supplies and need one.</li>
<li>Keep a separate bill series for account customers so counter bills do not mix with credit sales.</li>
</ul>

<p>Shops that sell groceries and general goods alongside stationery can borrow ideas from our <a href="/blog/grocery-bill-format">grocery bill format</a>, which handles high-volume, low-value lines efficiently.</p>

<h2>Common mistakes on stationery bills</h2>

<ul>
<li><strong>No unit column.</strong> The root of most "I ordered boxes, not pieces" disputes.</li>
<li><strong>Vague descriptions.</strong> "Notebook" instead of "Exercise book, single line, 120 pages" makes reorders and checks harder.</li>
<li><strong>Bill does not match the PO.</strong> Schools and offices delay payment until descriptions match.</li>
<li><strong>Wrong tax on exempt items.</strong> Recheck rates after any rate change.</li>
<li><strong>Collecting tax as a composition dealer.</strong> Composition dealers must not charge GST on the bill.</li>
</ul>

<p>Need a clean bill for a school or office today? Enter your items, units and terms in our <a href="/invoice-generator">invoice generator</a>, then save the bill as a PDF and email it to the buyer. It costs nothing and there is no account to create.</p>
`,
  },
];
