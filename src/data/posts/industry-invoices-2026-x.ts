import type { PostDraft } from "../blog";

export const INDUSTRY_INVOICES_2026_X_POSTS: PostDraft[] = [
  {
    slug: "service-report-template",
    title: "Service Report Template for Field Service Visits",
    description:
      "A service report template for field technicians: visit details, equipment, findings, work done, parts, time on site, sign-off and a filled HVAC sample report.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "job-sheet-template",
      "amc-invoice-format",
      "work-order-template",
    ],
    faqs: [
      {
        q: "What is a field service report?",
        a: "A field service report is the record a technician completes after visiting a customer's site to install, inspect, maintain or repair equipment. It records who attended, when they arrived and left, the equipment worked on, what they found, what they did, parts used, readings taken, recommendations and the customer's sign-off. It serves as proof of the visit and as the source document for the invoice.",
      },
      {
        q: "What is the difference between a service report and a job sheet?",
        a: "A job sheet is usually used in a workshop where the customer drops off an item, so it focuses on intake condition, authorisation and collection. A service report is used when the technician goes to the customer's site, so it focuses on arrival and departure times, site conditions, equipment readings and customer sign-off. Both record work done and parts, and both feed into the invoice.",
      },
      {
        q: "Who should sign a service report?",
        a: "The technician signs to confirm the work described was done, and a customer representative on site signs to confirm the visit took place and the times are correct. Ask the customer to print their name and job title too. A customer signature does not always mean they accept that a problem is fixed, so add a short line for customer comments if there is any disagreement.",
      },
      {
        q: "Should a service report include prices?",
        a: "It can, but many companies leave prices off and keep the service report factual: times, parts, findings and work done. The office then prices the visit on the invoice. This works well for maintenance contracts, where most visits are covered by a fixed fee and only extras are billed. If your technicians collect payment on site, adding prices to the report saves a step.",
      },
      {
        q: "What makes a good service report recommendation?",
        a: "A good recommendation states the issue, the risk if nothing is done, the suggested action and a rough cost or a note that a quote will follow. For example, a worn fan belt that may fail within three months, with a recommended replacement at the next visit. Specific recommendations help the customer budget, and they often turn into approved quotes.",
      },
    ],
    content: `
<p>A service report template gives field technicians one consistent way to record each site visit: who went, when, what equipment they worked on, what they found and what they did. The customer signs it before the technician leaves, and the office uses it to raise the invoice. For maintenance contracts it is also the evidence that the visits you promised actually happened.</p>

<p>This guide breaks down the fields a field service report needs, shows a filled-in sample for an HVAC maintenance visit, and explains how to turn the report into an accurate invoice.</p>

<h2>When to use a service report</h2>

<ul>
<li>Preventive maintenance visits under an annual maintenance contract</li>
<li>Breakdown or emergency call-outs</li>
<li>Installation and commissioning of equipment</li>
<li>Inspections and safety checks</li>
<li>Warranty repairs where the manufacturer needs a record</li>
</ul>

<p>Trades that rely on service reports include HVAC, fire and security systems, lifts, generators, medical and laboratory equipment, IT hardware, pest control and commercial kitchen equipment. If the customer brings the item to your workshop instead, a <a href="/blog/job-sheet-template">repair job sheet</a> fits better.</p>

<h2>Service report template: the fields</h2>

<h3>Visit details</h3>
<ul>
<li>Report number and date</li>
<li>Work order or ticket number, and contract number if covered by an AMC</li>
<li>Visit type: preventive, breakdown, installation, inspection</li>
<li>Customer name, site address, on-site contact and phone</li>
<li>Technician name(s)</li>
<li>Travel start, arrival time, departure time</li>
</ul>

<h3>Equipment</h3>
<ul>
<li>Equipment type, make, model, serial number and asset tag</li>
<li>Location on site (for example, roof, plant room 2)</li>
<li>Condition on arrival</li>
</ul>

<h3>Findings and work done</h3>
<ul>
<li>Problem reported by the customer</li>
<li>Findings or diagnosis</li>
<li>Work carried out, in plain steps</li>
<li>Readings and test results (pressures, temperatures, voltages, alarm tests)</li>
<li>Parts and materials used, with quantities</li>
</ul>

<h3>Outcome</h3>
<ul>
<li>Status: completed, temporary fix, follow-up needed, awaiting parts</li>
<li>Recommendations with priority</li>
<li>Next scheduled visit</li>
<li>Photos attached (number)</li>
</ul>

<h3>Sign-off</h3>
<ul>
<li>Technician signature</li>
<li>Customer name, job title, signature and comments</li>
</ul>

<h2>Sample service report (HVAC preventive maintenance)</h2>

<table>
<thead>
<tr><th>Field</th><th>Entry</th></tr>
</thead>
<tbody>
<tr><td>Report no.</td><td>SR-26-1184</td></tr>
<tr><td>Contract / work order</td><td>AMC-2026-031 / WO-7720</td></tr>
<tr><td>Visit type</td><td>Quarterly preventive maintenance</td></tr>
<tr><td>Site</td><td>Northgate Dental Clinic, 48 Elm Street. Contact: R. Singh, practice manager</td></tr>
<tr><td>Technician</td><td>D. Morales</td></tr>
<tr><td>Arrived / departed</td><td>09:10 / 11:40 (2.5 hours on site)</td></tr>
<tr><td>Equipment</td><td>Rooftop packaged unit, serial RTU-55821, asset tag NG-01</td></tr>
<tr><td>Findings</td><td>Filters heavily loaded; fan belt shows cracking; condenser coil dirty</td></tr>
<tr><td>Work done</td><td>Replaced 4 filters; cleaned condenser coil; checked refrigerant pressures; tested thermostat and safety controls</td></tr>
<tr><td>Readings</td><td>Supply air 13 C, return air 24 C, all safeties operating</td></tr>
<tr><td>Parts used</td><td>4 x pleated filter 20x25x2</td></tr>
<tr><td>Status</td><td>Completed</td></tr>
<tr><td>Recommendation</td><td>Replace fan belt at or before next visit (medium priority; risk of failure in hot weather). Quote to follow.</td></tr>
<tr><td>Next visit</td><td>February 2027</td></tr>
<tr><td>Customer sign-off</td><td>R. Singh, practice manager, 11:38, no comments</td></tr>
</tbody>
</table>

<h2>From service report to invoice</h2>

<p>How you bill depends on the contract:</p>

<ul>
<li><strong>Covered by an AMC:</strong> the visit is already paid for in the contract fee. Bill only extras outside the contract, quoting the report number. The contract itself is billed using an <a href="/blog/amc-invoice-format">AMC invoice format</a>.</li>
<li><strong>Time and materials:</strong> bill labour hours from the arrival and departure times, plus parts at your price list.</li>
<li><strong>Flat-rate call-out:</strong> bill the fixed call-out fee plus parts.</li>
</ul>

<p>For the visit above, if the clinic were not on a contract and paid time and materials, the invoice would read:</p>

<table>
<thead>
<tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Preventive maintenance, rooftop unit RTU-55821 (report SR-26-1184)</td><td>2.5 hrs</td><td>$95.00</td><td>$237.50</td></tr>
<tr><td>Pleated filter 20x25x2</td><td>4</td><td>$14.00</td><td>$56.00</td></tr>
<tr><td>Trip charge</td><td>1</td><td>$40.00</td><td>$40.00</td></tr>
<tr><td><strong>Total before tax</strong></td><td></td><td></td><td><strong>$333.50</strong></td></tr>
</tbody>
</table>

<p>The math: 2.5 x $95 = $237.50; 4 x $14 = $56; plus $40 trip charge = $333.50. Add any sales tax your state applies to parts or labour. Our <a href="/blog/hvac-invoice-template">HVAC invoice template</a> shows trade-specific lines such as refrigerant charges.</p>

<h2>Second sample: breakdown call-out report</h2>

<p>Breakdown visits need more detail than routine maintenance, because the customer usually wants to know why the failure happened and whether it will happen again. Here is a shorter example for a commercial kitchen fridge.</p>

<table>
<thead>
<tr><th>Field</th><th>Entry</th></tr>
</thead>
<tbody>
<tr><td>Report no. / ticket</td><td>SR-26-1201 / Call 4471, logged 07:15</td></tr>
<tr><td>Visit type</td><td>Emergency breakdown, same-day response</td></tr>
<tr><td>Arrived / departed</td><td>10:05 / 12:20 (2.25 hours)</td></tr>
<tr><td>Equipment</td><td>Two-door upright refrigerator, serial UF-90312</td></tr>
<tr><td>Problem reported</td><td>Cabinet at 11 C, stock at risk</td></tr>
<tr><td>Findings</td><td>Evaporator fan motor seized; coil iced over</td></tr>
<tr><td>Work done</td><td>Defrosted coil, replaced fan motor, monitored temperature for 45 minutes</td></tr>
<tr><td>Result</td><td>Cabinet at 4 C on departure</td></tr>
<tr><td>Status</td><td>Completed; follow-up call booked for next day to confirm temperature</td></tr>
<tr><td>Cause and prevention</td><td>Motor at end of life; recommend checking fans on the second unit at next service</td></tr>
</tbody>
</table>

<p>Note how the report records the response time and the temperature on departure. Those two facts are what a restaurant owner or insurer will ask about if stock was lost.</p>

<h2>Preventive maintenance checklists by trade</h2>

<p>A checklist section inside the service report keeps visits consistent between technicians. Keep it to the checks that matter for that equipment:</p>

<ul>
<li><strong>HVAC:</strong> filters, belts, coil condition, refrigerant pressures, condensate drain, thermostat, safety controls.</li>
<li><strong>Generators:</strong> oil and coolant levels, battery voltage, fuel level, load test duration, alarms.</li>
<li><strong>Fire alarm systems:</strong> panel status, detectors tested (which zones), sounders, battery standby test, faults logged.</li>
<li><strong>IT hardware:</strong> firmware versions, backup status, disk health, UPS test, physical cleaning.</li>
<li><strong>Water purifiers:</strong> filter and membrane condition, TDS readings before and after, leak checks.</li>
</ul>

<p>Record readings as numbers, not ticks. A tick says the technician looked; a number shows what they found and lets you spot trends between visits.</p>

<h2>Paper or digital service reports</h2>

<p>Carbon-copy service report books are still common and work anywhere. Their weak points are handwriting, missing pages and the delay before the office sees them. Digital forms on a phone or tablet capture photos, timestamps and signatures and reach the office the moment the technician finishes, which means the invoice can go out the same day. Whichever you use, keep a copy for at least as long as the warranty or contract runs.</p>

<h2>Service report vs work order vs completion certificate</h2>

<table>
<thead>
<tr><th>Document</th><th>Created</th><th>Purpose</th></tr>
</thead>
<tbody>
<tr><td><a href="/blog/work-order-template">Work order</a></td><td>Before the visit</td><td>Instructs the technician what to do</td></tr>
<tr><td>Service report</td><td>During and after the visit</td><td>Records what was actually done</td></tr>
<tr><td><a href="/blog/work-completion-certificate">Work completion certificate</a></td><td>End of a project</td><td>Customer confirms the whole job is finished</td></tr>
<tr><td>Invoice</td><td>After the report</td><td>Requests payment</td></tr>
</tbody>
</table>

<h2>How to write the findings and work done sections</h2>

<p>These two sections are what the customer actually reads, so they deserve more care than the rest of the form. A useful pattern is "what I found, why it matters, what I did":</p>

<ul>
<li><strong>Weak:</strong> "Checked unit. Replaced filters. OK."</li>
<li><strong>Better:</strong> "Filters were heavily loaded, which restricts airflow and raises running costs. Replaced all 4 filters. Airflow and temperature split normal after replacement."</li>
</ul>

<p>Write in full sentences, avoid internal abbreviations, and keep opinion separate from fact. If you could not finish something, say so plainly and state what happens next, for example "Part on order, expected Thursday; return visit booked for Friday morning." A customer who understands the report is far more likely to approve recommended work and pay the invoice without questions.</p>

<h2>Tips for better service reports</h2>

<ol>
<li><strong>Write findings for the customer, not just the technician.</strong> "Filters blocked, reducing airflow" beats "filt. dirty".</li>
<li><strong>Record exact times.</strong> Rounded or guessed times are the most disputed item on field service invoices. If you also track hours across many jobs, a <a href="/blog/timesheet-template">timesheet template</a> helps reconcile them.</li>
<li><strong>Take before and after photos</strong> and note how many are attached.</li>
<li><strong>Use a standard checklist</strong> for preventive visits so every unit is checked the same way.</li>
<li><strong>Get the signature before leaving.</strong> Chasing sign-off later delays the invoice.</li>
<li><strong>Turn recommendations into quotes</strong> within a few days while the issue is fresh.</li>
</ol>

<h2>Who keeps which copy</h2>

<p>Give the customer a copy before leaving (or email the PDF the moment the report is signed), keep one with the job file, and send one to whoever prepares invoices. For maintenance contracts, many customers also want a monthly or quarterly summary of all reports for their own records or auditors. Producing it is easy if every report carries the contract number and asset tag, and it is a strong reminder of value when the contract comes up for renewal.</p>

<h2>Common mistakes</h2>

<ul>
<li>No serial number or asset tag, so the visit cannot be matched to the contract.</li>
<li>Parts used but not listed, which means they are never billed.</li>
<li>"Fixed" recorded when it was a temporary repair.</li>
<li>Customer comments ignored, then raised later as a dispute.</li>
<li>Reports filed weeks late, delaying invoices and cash flow.</li>
</ul>

<p>Once the report is signed, price the visit in our <a href="/invoice-generator">free invoice generator</a>, add the report number to the notes, and send the customer a PDF invoice the same day. It is free to use and needs no account.</p>
`,
  },
  {
    slug: "work-completion-certificate",
    title: "Work Completion Certificate Format: Sample Wording",
    description:
      "Work completion certificate format with sample wording: required details, final and stage completion versions, request letter and how it supports your invoice.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "service-report-template",
      "retainage-invoice",
      "bill-of-quantities-format",
    ],
    faqs: [
      {
        q: "What is a work completion certificate?",
        a: "A work completion certificate is a document, usually signed by the client or its engineer, confirming that a contractor has finished the work described in a contract or work order. It records the project, the scope, the start and completion dates, the contract value and any outstanding items. Contractors use it to support the final invoice, release retention money, and show past experience when bidding for new work.",
      },
      {
        q: "Who issues the work completion certificate?",
        a: "Normally the client or the client's representative, such as the project engineer, architect or facility manager, issues and signs it, because it confirms the client is satisfied the work is complete. In practice, the contractor often drafts it on the client's letterhead or on a standard format and sends it for signature. Government departments and large companies usually have their own format, which you should use when they require it.",
      },
      {
        q: "What is the difference between substantial completion and final completion?",
        a: "Substantial completion means the work is complete enough for the client to use it for its intended purpose, though minor items may remain on a punch list. Final completion means every item, including the punch list and handover documents, is finished. Contracts often tie payments to each stage: much of the retention may be released at substantial completion and the balance at final completion.",
      },
      {
        q: "Is a work completion certificate the same as an experience certificate?",
        a: "They are related but different. A work completion certificate confirms that a specific job was finished. An experience certificate, often requested in tenders, summarizes work a contractor has done for a client, sometimes covering several projects, and comments on quality. Many tenders accept a completion certificate as proof of experience if it shows the project value, dates and scope.",
      },
      {
        q: "Can a client refuse to sign a completion certificate?",
        a: "A client can refuse if the work is not finished or not done according to the contract. If they refuse, ask for a written list of the outstanding or defective items, fix them, and request an inspection again. If the client unreasonably withholds the certificate, the contract's dispute process applies. Keep service reports, photos and inspection records, because they help prove the work was completed.",
      },
    ],
    content: `
<p>A work completion certificate format is a short, formal document in which the client confirms that a contractor or service provider has finished the agreed work. It names the project, the work order or contract, the dates and the value, and it is signed by someone with authority on the client side. For the contractor, it is the key that unlocks the final invoice, retention release and future tender eligibility.</p>

<p>Below you will find the fields to include, ready-to-adapt sample wording for final and partial completion, and the way the certificate fits with your invoices.</p>

<h2>When you need a work completion certificate</h2>

<ul>
<li><strong>Final payment:</strong> many contracts say the final invoice is payable only after the client certifies completion.</li>
<li><strong>Retention release:</strong> money held back from each payment is often released on completion. See our guide to <a href="/blog/retainage-invoice">retainage on invoices</a>.</li>
<li><strong>Tenders and pre-qualification:</strong> government and corporate tenders often ask for completion certificates for similar past projects.</li>
<li><strong>Warranty start date:</strong> the completion date usually starts the defects liability or warranty period.</li>
<li><strong>Handover records:</strong> the certificate marks when responsibility for the site or system passes to the client.</li>
</ul>

<h2>Work completion certificate format: what to include</h2>

<ol>
<li><strong>Title:</strong> "Work Completion Certificate" or "Certificate of Completion".</li>
<li><strong>Certificate number and date.</strong></li>
<li><strong>Client details:</strong> name, address, department.</li>
<li><strong>Contractor details:</strong> name, address, registration or tax number.</li>
<li><strong>Contract reference:</strong> work order or contract number and date, tender number if any.</li>
<li><strong>Project name and location.</strong></li>
<li><strong>Scope of work:</strong> a short description, or a reference to the <a href="/blog/bill-of-quantities-format">bill of quantities</a> or specification.</li>
<li><strong>Dates:</strong> start date, scheduled completion date and actual completion date.</li>
<li><strong>Contract value</strong> and final value including approved variations.</li>
<li><strong>Statement of completion:</strong> the sentence confirming the work is complete to satisfaction.</li>
<li><strong>Outstanding items</strong> or "none".</li>
<li><strong>Defects liability or warranty period.</strong></li>
<li><strong>Signature, name, designation and stamp</strong> of the authorized client representative.</li>
</ol>

<h2>Sample wording: final completion certificate</h2>

<p>The following is a general example you can adapt. Use your client's own format where they require it.</p>

<table>
<tbody>
<tr><td><strong>WORK COMPLETION CERTIFICATE</strong></td><td>Certificate No.: WCC/2026/017 &nbsp; Date: 10 November 2026</td></tr>
<tr><td>Client</td><td>Greenfield Public School, 22 Park Road</td></tr>
<tr><td>Contractor</td><td>BrightLine Electrical Services</td></tr>
<tr><td>Work order</td><td>GPS/WO/2026/08 dated 1 August 2026</td></tr>
<tr><td>Scope</td><td>Rewiring of classroom block B (12 classrooms), installation of 96 LED panels and new distribution board, as per BOQ attached to the work order</td></tr>
<tr><td>Start / completion</td><td>18 August 2026 / 31 October 2026 (scheduled 15 November 2026)</td></tr>
<tr><td>Contract value</td><td>$84,500.00; final value including approved variation V-01: $87,200.00</td></tr>
<tr><td>Outstanding items</td><td>None</td></tr>
<tr><td>Defects liability period</td><td>12 months from 31 October 2026</td></tr>
</tbody>
</table>

<p><em>Statement:</em> "This is to certify that BrightLine Electrical Services has satisfactorily completed the work described above in accordance with the terms, specifications and drawings of the work order. The work was inspected on 3 November 2026 and found complete. The site was handed over to the school on 4 November 2026."</p>

<p><em>Signed:</em> name, designation (for example, Facilities Manager), signature, official stamp.</p>

<h2>Sample wording: partial or stage completion</h2>

<p>On longer projects, clients certify completion of stages so the contractor can bill milestone payments:</p>

<p>"This is to certify that Stage 2 (first-floor structural work) under contract C-114 dated 5 March 2026 has been completed by [Contractor] on 28 September 2026 to our satisfaction. This certificate covers Stage 2 only and does not certify completion of the remaining stages."</p>

<p>Each stage certificate supports an interim invoice. The difference between interim and final billing is explained in our guide to the <a href="/blog/interim-invoice-vs-final-invoice">interim invoice vs final invoice</a>.</p>

<h2>Sample wording: completion with punch list</h2>

<p>"The work is substantially complete and fit for use from 31 October 2026, subject to completion of the attached list of 6 minor items, which the contractor will finish by 20 November 2026. Final completion will be certified once these items are done."</p>

<h2>How the certificate connects to your invoices</h2>

<p>Using the school example above, the contract allowed 5% retention on each interim payment. Over the project the contractor billed $87,200 in total, so retention held was $87,200 x 5% = $4,360. Contract terms released half at completion and half at the end of the 12-month defects period:</p>

<table>
<thead>
<tr><th>Invoice</th><th>Supporting document</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Final payment invoice (balance of final value less retention and prior payments)</td><td>Work completion certificate WCC/2026/017</td><td>As per final account</td></tr>
<tr><td>Retention release, part 1 (50%)</td><td>Work completion certificate</td><td>$2,180.00</td></tr>
<tr><td>Retention release, part 2 (50%)</td><td>Certificate of end of defects period</td><td>$2,180.00</td></tr>
</tbody>
</table>

<p>Attach a copy of the certificate to the final invoice and quote its number in the invoice notes. Accounts teams often hold invoices that arrive without it. For a fuller picture of progress billing and retention, see our <a href="/blog/construction-invoice-guide">construction invoicing guide</a>.</p>

<h2>Who signs and how</h2>

<p>The person who signs should have authority under the contract to accept the work, such as the engineer-in-charge, project manager, architect or a director of the client company. Ask for their printed name, designation and the date next to the signature, and an official stamp where that is the local custom (common in South Asia and the Middle East). Electronic signatures are widely accepted for commercial documents in many countries, but some public bodies still require wet-ink originals, so confirm before relying on a scanned copy. Keep both the signed original and a PDF scan in the project file.</p>

<h2>Completion certificates for service work</h2>

<p>The same idea works outside construction. IT installations, solar systems, interior fit-outs, machinery commissioning and event production often end with a one-page completion or acceptance certificate. For routine visits, a signed <a href="/blog/service-report-template">service report</a> is usually enough; save the formal certificate for a whole project or installation.</p>

<h2>Sample request letter for a completion certificate</h2>

<p>Clients are busy and certificates are easy to forget once the site is handed over. A short, polite request letter or email, sent as soon as the work is finished, speeds things up:</p>

<p>"Dear Ms. Grant, We are pleased to inform you that the rewiring of classroom block B under work order GPS/WO/2026/08 was completed on 31 October 2026 and inspected with your facilities team on 3 November 2026. We kindly request you to issue a work completion certificate in the attached format so that we can submit our final bill and the request for retention release under clause 14 of the work order. Please let us know if any further documents are needed. Yours sincerely, [Name], Project Manager."</p>

<p>Attach the draft certificate, the inspection record and any test certificates, so the client can sign without searching for information.</p>

<h2>Handover documents to collect alongside the certificate</h2>

<ul>
<li>Test and commissioning certificates (electrical, pressure, fire safety)</li>
<li>As-built drawings showing any changes from the original design</li>
<li>Operation and maintenance manuals</li>
<li>Manufacturer warranty cards and registration details</li>
<li>Keys, access codes and spare parts handed over, with a signed list</li>
<li>Final measurement sheet or final account agreed with the client</li>
</ul>

<p>Listing these in the certificate, or in a handover note signed at the same time, closes the project cleanly and prevents later claims that something was never handed over.</p>

<h2>Using completion certificates in tenders</h2>

<p>Many public and corporate tenders ask bidders to prove they have completed similar work of a minimum value within a recent period, often the last three to five years. A completion certificate is strongest as evidence when it states the contract value, the completion date and a specific scope that matches the new tender. Keep a register of your certificates with these details, so you can find suitable ones quickly when a tender deadline is close. Some tender authorities only accept certificates signed by an officer of a certain rank, so check the tender conditions before you rely on one.</p>

<h2>Tips for getting the certificate signed quickly</h2>

<ol>
<li><strong>Agree the format at contract stage</strong>, including who has authority to sign.</li>
<li><strong>Book the final inspection</strong> before the last day on site.</li>
<li><strong>Prepare the draft yourself</strong>, filled in, so the client only has to check and sign.</li>
<li><strong>Bring supporting documents:</strong> test certificates, as-built drawings, manuals, warranty cards.</li>
<li><strong>Record outstanding items honestly</strong> rather than refusing to hand over until perfect.</li>
</ol>

<h2>Common mistakes</h2>

<ul>
<li>Missing contract or work order number, so the certificate cannot be matched to the job.</li>
<li>Signed by someone without authority, such as a site guard or junior staff member.</li>
<li>No completion date, which leaves the warranty start date unclear.</li>
<li>Final value omitted, which weakens its use in future tenders.</li>
<li>Not keeping the original. Scan it, store it with the project file, and keep it for tender use.</li>
</ul>

<p>If you are not paid within the contract period after completion, remember that in the US many states give contractors lien rights with strict deadlines; our <a href="/blog/mechanics-lien">mechanics lien guide</a> covers the basics. With your certificate signed, create the final invoice in our <a href="/invoice-generator">free invoice generator</a>, quote the certificate number in the notes, and download it as a PDF to send with the signed copy. No sign-up needed.</p>
`,
  },
  {
    slug: "sample-charges-invoice",
    title: "Sample Charges Invoice: Billing for Product Samples",
    description:
      "How to make a sample charges invoice for product samples: when to charge, sample fee credits on bulk orders, shipping, VAT and customs, plus a worked example.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "no-commercial-value-invoice",
      "customs-invoice",
      "shipping-and-handling-charges-invoice",
    ],
    faqs: [
      {
        q: "Should I charge customers for product samples?",
        a: "It depends on cost and buyer intent. Cheap stock samples are often free to qualified buyers. Custom or expensive samples, such as printed packaging, custom garments or engineered parts, are usually charged because they take setup time and materials. A common middle ground is to charge a sample fee and credit it against the first bulk order, which filters out casual requests while rewarding real buyers.",
      },
      {
        q: "How do I show a sample fee credit on a later invoice?",
        a: "Add a negative line on the bulk order invoice that references the original sample invoice, for example \"Credit for sample fee, invoice SMP-0112: -$135.00\". Make sure the credit is on the agreed terms, such as an order above a minimum quantity within 90 days. Showing it as its own line keeps the bulk prices unchanged and makes the credit easy to trace.",
      },
      {
        q: "Do I charge VAT on samples in the UK?",
        a: "If you charge for a sample, it is a normal sale and VAT applies at the usual rate if you are VAT-registered. HMRC treats genuinely free samples given for marketing purposes as not liable to VAT, but output tax can be due if the item is a discontinued line or the quantity is more than needed to assess the product. Check HMRC guidance or an adviser for your situation.",
      },
      {
        q: "Can I use a no commercial value invoice for samples I charge for?",
        a: "No. A no commercial value or free-of-charge invoice is for goods that are genuinely free. If the buyer pays for the sample, the customs paperwork should show the real transaction value on a commercial invoice. Even for free samples, customs authorities usually expect a realistic value for duty and tax purposes, not zero, so state a fair value and mark the goods as samples.",
      },
      {
        q: "Who pays shipping on samples?",
        a: "Either side can, and it should be agreed before sending. Many suppliers ask buyers to pay courier costs, either through the buyer's own courier account or as a line on the sample invoice. For international samples, also agree who pays import duty and taxes. Write the agreed terms on the sample invoice so there are no surprises when the parcel arrives.",
      },
    ],
    content: `
<p>A buyer asks for three samples of your custom printed tote bags before placing an order for 2,000. Do you send them free, charge for them, or charge and refund later? A sample charges invoice is the document you use when you decide to bill for samples: it lists the sample items, any sample or setup fee, shipping, tax, and the terms under which the fee will be credited against a future order.</p>

<p>This guide covers when charging for samples makes sense, what the invoice should contain, a worked example with the credit applied later, and the tax and customs points that trip up exporters.</p>

<h2>Free samples vs paid samples</h2>

<table>
<thead>
<tr><th>Approach</th><th>Best for</th><th>Risk</th></tr>
</thead>
<tbody>
<tr><td>Free samples</td><td>Low-cost stock items, established buyers</td><td>Costs add up from requests with no intent to buy</td></tr>
<tr><td>Paid samples, no credit</td><td>Retail buyers, one-off requests</td><td>Can put off serious B2B buyers</td></tr>
<tr><td>Paid samples, credited on order</td><td>Custom or costly samples, new B2B buyers</td><td>Needs tracking so the credit is applied correctly</td></tr>
<tr><td>Buyer pays shipping only</td><td>Cheap items with high courier costs</td><td>Courier costs can still be disputed</td></tr>
</tbody>
</table>

<p>The paid-then-credited model is the most common for manufacturers and wholesalers, because it covers your cost if the buyer walks away and costs a serious buyer nothing in the end.</p>

<h2>What a sample charges invoice should include</h2>

<ul>
<li>Your business details, tax number and invoice number. Many businesses use a prefix such as SMP- to keep sample invoices easy to find.</li>
<li>Buyer details and their reference or inquiry number</li>
<li>Each sample item: description, size, color, material, quantity, unit price</li>
<li>Setup, tooling, artwork or mold charges, listed separately</li>
<li>Shipping and courier charges, with service level</li>
<li>Tax at the correct rate</li>
<li>Payment terms (samples are usually paid in advance)</li>
<li>Sample fee credit terms: what qualifies, the minimum order, the time limit</li>
<li>Expected dispatch date and lead time</li>
</ul>

<p>For courier lines, our guide to <a href="/blog/shipping-and-handling-charges-invoice">shipping and handling charges on an invoice</a> covers how to show them and whether to add tax.</p>

<h2>Worked example: sample invoice and later credit</h2>

<h3>Step 1: the sample charges invoice</h3>

<table>
<thead>
<tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Custom printed cotton tote bag sample, 38 x 42 cm, 2-color print, client artwork v2</td><td>3</td><td>$15.00</td><td>$45.00</td></tr>
<tr><td>Screen setup and sample print run</td><td>1</td><td>$90.00</td><td>$90.00</td></tr>
<tr><td>Express courier, 2 to 3 business days</td><td>1</td><td>$38.00</td><td>$38.00</td></tr>
<tr><td><strong>Total due before dispatch</strong></td><td></td><td></td><td><strong>$173.00</strong></td></tr>
</tbody>
</table>

<p>Invoice SMP-0112. Note: "Sample and setup charges of $135.00 will be credited against a confirmed order of 1,000 units or more placed within 90 days of this invoice. Courier charges are not credited."</p>

<p>The math: 3 x $15 = $45; plus $90 setup = $135 creditable; plus $38 courier = $173. Sales tax is not shown because this example is a B2B sale for resale in a state that exempts it with a resale certificate; your situation may differ.</p>

<h3>Step 2: the bulk order invoice with the credit</h3>

<table>
<thead>
<tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Custom printed cotton tote bag, as approved sample SMP-0112</td><td>2,000</td><td>$3.20</td><td>$6,400.00</td></tr>
<tr><td>Credit for sample charges, invoice SMP-0112</td><td>1</td><td>-$135.00</td><td>-$135.00</td></tr>
<tr><td><strong>Total</strong></td><td></td><td></td><td><strong>$6,265.00</strong></td></tr>
</tbody>
</table>

<p>Showing the credit as its own line keeps your unit price intact, which matters for future reorders. It works like any other discount line; see <a href="/blog/discount-on-invoice">how to show a discount on an invoice</a> for formatting options.</p>

<h2>How to price samples</h2>

<p>Sample prices are rarely the same as unit prices on a bulk order, because a sample carries the setup cost of a whole production run. A simple method is to add up the real cost and decide how much of it you want the buyer to carry:</p>

<ul>
<li>Materials for 3 samples: 3 x $4.00 = $12.00</li>
<li>Screen setup and printing time: 1.5 hours x $40.00 = $60.00</li>
<li>Packing and admin: $8.00</li>
<li>Total cost: $80.00</li>
</ul>

<p>Charging $135 (as in the example above) covers the cost with a margin for staff time spent on quoting and follow-up. Some suppliers charge at cost and others charge a round fixed sample fee per design. Either works if it is written down and applied consistently.</p>

<h2>Sample policy wording you can adapt</h2>

<p>Put your sample policy on your website, your quotations and the sample invoice so buyers see the same terms everywhere. Example wording:</p>

<p>"Stock samples are free for trade customers, up to 2 items per product, with courier charges paid by the buyer. Custom samples are charged at the price quoted and are payable in advance. Custom sample and setup charges are credited in full against a bulk order of the approved design of at least 1,000 units placed within 90 days. Courier, duty and import taxes are not refundable. Approved samples are kept on file as the quality reference for the bulk order."</p>

<p>The last sentence matters. When the bulk goods arrive, the approved sample is what both sides compare them with, so record its reference number on the bulk invoice too.</p>

<h2>Recording samples in your books</h2>

<p>Paid samples are sales and belong in your sales income like any other invoice. When you later apply the credit on the bulk order, the credit line reduces the income on that bulk invoice. Free samples are a marketing cost: the cost of the goods given away is usually recorded as an advertising or promotion expense rather than as a sale. Keeping a simple sample log with date, buyer, items, value and outcome also tells you which buyers actually order after sampling.</p>

<h2>Proforma or invoice for samples?</h2>

<p>Because samples are usually paid before dispatch, some suppliers send a proforma invoice first and issue the final invoice once payment arrives. That works, but remember a proforma is not a demand for payment in the accounting sense and does not go in your sales ledger. The difference is explained in <a href="/blog/proforma-invoice-vs-quotation">proforma invoice vs quotation</a>. If you are VAT- or GST-registered and paid in advance, the tax point rules may require a proper tax invoice when payment is received.</p>

<h2>VAT and GST on samples</h2>

<p>When you charge for a sample, it is an ordinary sale, so normal VAT, GST or sales tax rules apply. The trickier case is free samples. In the UK, HMRC's guidance says samples given free to individuals for marketing purposes are not liable to VAT, but output tax becomes due if the samples are discontinued items or the quantity is more than is needed to assess the product (<a href="https://www.gov.uk/hmrc-internal-manuals/vat-supply-and-consideration/vatsc03350" target="_blank" rel="noopener noreferrer">HMRC manual VATSC03350</a>). Other countries have their own rules, and in some, free samples can affect your input tax claims. This is general information, not tax advice.</p>

<h2>Customs paperwork for international samples</h2>

<ul>
<li><strong>Paid samples:</strong> send a commercial invoice showing the real price paid. Our <a href="/blog/commercial-invoice-template">commercial invoice template</a> lists the fields customs needs.</li>
<li><strong>Free samples:</strong> use a free-of-charge or <a href="/blog/no-commercial-value-invoice">no commercial value invoice</a>, but state a realistic value for customs purposes and mark the goods as samples.</li>
<li><strong>Always include:</strong> HS code, country of origin, quantity, weight and a clear description. "Sample" alone is not a description.</li>
<li><strong>Agree who pays duty and taxes</strong> at the destination before sending.</li>
</ul>

<p>Some countries allow commercial samples of negligible value to enter free of duty if they are marked or made unusable for sale. Rules differ, so check the destination country's customs guidance. For more on paperwork at the border, see our guide to the <a href="/blog/customs-invoice">customs invoice</a>.</p>

<h2>Step by step: creating a sample charges invoice</h2>

<ol>
<li><strong>Confirm the sample spec in writing:</strong> design version, size, color, material and quantity.</li>
<li><strong>Price each element:</strong> sample units, setup or tooling, and courier.</li>
<li><strong>Use a recognizable invoice number</strong> or prefix so the credit can be traced later.</li>
<li><strong>Describe each item precisely,</strong> including the artwork or design version approved.</li>
<li><strong>Add tax</strong> at the right rate for the buyer's location.</li>
<li><strong>Write the credit terms in the notes:</strong> minimum order, time limit, and which charges are creditable.</li>
<li><strong>Request payment before dispatch</strong> and send the tracking number once shipped.</li>
<li><strong>Diary the credit expiry date,</strong> so you can remind the buyer before it lapses; that reminder is often what converts the sample into an order.</li>
</ol>

<h2>Common mistakes with sample invoices</h2>

<ul>
<li><strong>No credit terms in writing</strong>, so buyers expect a refund on any order size.</li>
<li><strong>Forgetting to apply the credit</strong> on the bulk order, which annoys a new customer.</li>
<li><strong>Declaring paid samples as no commercial value</strong> to avoid duty.</li>
<li><strong>Vague descriptions</strong> that do not identify the approved sample, leading to disputes about what the bulk order should match.</li>
<li><strong>Shipping before payment</strong> to unknown buyers.</li>
</ul>

<p>Ready to bill for your next samples? Our <a href="/invoice-generator">free invoice generator</a> lets you add sample items, setup fees, courier costs and your credit terms in the notes, then save the invoice as a PDF, all without creating an account.</p>
`,
  },
  {
    slug: "freight-quote-template",
    title: "Freight Quote Template: Fields, Rates and a Sample",
    description:
      "A freight quote template for LTL, FTL, air and ocean shipments: required fields, chargeable weight math, accessorials, validity terms and a filled sample quote.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "transport-quotation-format",
      "freight-invoice",
      "logistics-invoice-template",
    ],
    faqs: [
      {
        q: "What information do I need to give a freight quote?",
        a: "You need the pickup and delivery locations with postal codes, the shipping date, the mode (LTL, FTL, air, ocean), the commodity description, number and type of packages, dimensions, weight, whether the freight is stackable or hazardous, any special handling such as liftgate or temperature control, and the Incoterm or who is paying. Missing or wrong dimensions are the main reason final freight bills differ from quotes.",
      },
      {
        q: "What is chargeable weight in a freight quote?",
        a: "Chargeable weight is the weight the carrier bills on, which is the greater of the actual weight and the dimensional (volumetric) weight. For air freight, dimensional weight is commonly calculated as length x width x height in centimetres divided by 6,000. A light but bulky shipment is billed on its volume. Ocean LCL is usually billed per cubic metre or per 1,000 kg, whichever is greater.",
      },
      {
        q: "What are accessorial charges on a freight quote?",
        a: "Accessorials are charges for services beyond standard dock-to-dock transport. Common ones include liftgate pickup or delivery, residential delivery, inside delivery, limited access locations, appointment or notification fees, detention, redelivery, hazardous materials and reweigh or reclass fees. List any expected accessorials on the quote so the customer knows the full cost, and state the rates for those that may arise.",
      },
      {
        q: "How long is a freight quote valid?",
        a: "Freight quotes are usually valid for a short time because fuel, capacity and carrier rates move quickly. Spot quotes for trucking are often valid for a few days, while ocean and air quotes may be valid for one to four weeks, often subject to surcharge changes. State the validity date clearly and note that the quote is subject to the actual weight, dimensions and class at pickup.",
      },
      {
        q: "Why did my freight bill come in higher than the quote?",
        a: "The most common reasons are a reweigh or re-measure by the carrier, a freight class change, accessorial services not included in the quote such as liftgate or redelivery, detention time, or changes in fuel surcharge. To prevent this, quote from accurate measurements, include likely accessorials, and add a line on the quote explaining that final charges depend on the carrier's inspection.",
      },
      {
        q: "What is the difference between a freight quote and a freight invoice?",
        a: "A freight quote is an offer given before the shipment, estimating the cost based on the information provided. A freight invoice is the bill issued after the shipment moves, based on the actual weight, class, services and any extra charges. Good practice is to quote the same line structure you will invoice, so the customer can compare the two line by line.",
      },
    ],
    content: `
<p>A freight quote template is a standard layout for pricing a shipment before it moves. It captures the lane, the freight details, the base rate, fuel surcharge, accessorial charges, the total, and the terms the price depends on. For freight brokers, forwarders and carriers, a clear quote wins the load; a vague one leads to arguments when the final bill does not match.</p>

<p>This guide lists the fields a freight quote needs, shows how chargeable weight and density work with real numbers, gives a filled-in LTL sample, and covers the terms that protect you when the freight turns out different from what the shipper described.</p>

<h2>Freight quote template: required fields</h2>

<h3>Quote header</h3>
<ul>
<li>Your company name, contact details and authority numbers where relevant (for example, MC and USDOT numbers for US brokers and carriers)</li>
<li>Quote number and date</li>
<li>Valid until date</li>
<li>Customer name, contact, reference number</li>
</ul>

<h3>Shipment details</h3>
<ul>
<li>Origin and destination: city, postal code, location type (business dock, residential, construction site)</li>
<li>Ready date and required delivery date</li>
<li>Mode and service: LTL, FTL (dry van, reefer, flatbed), air, ocean FCL or LCL, expedited</li>
<li>Commodity description</li>
<li>Number and type of handling units (pallets, crates, cartons)</li>
<li>Dimensions per unit and total weight</li>
<li>Freight class (US LTL) or chargeable weight (air) or cbm (ocean LCL)</li>
<li>Stackable or not, hazmat class and UN number if applicable, temperature range</li>
<li>Incoterm for international shipments; our guide to <a href="/blog/incoterms-on-invoice">Incoterms on invoices</a> explains each term</li>
</ul>

<h3>Charges</h3>
<ul>
<li>Base linehaul or freight rate</li>
<li>Fuel surcharge (percentage or per mile)</li>
<li>Accessorials expected (liftgate, residential, inside delivery, appointment)</li>
<li>Origin and destination charges for international (pickup, terminal handling, documentation, customs clearance)</li>
<li>Insurance, if offered, with coverage limit</li>
<li>Total quoted price and currency</li>
</ul>

<h3>Terms</h3>
<ul>
<li>Quote validity and what can change the price</li>
<li>Free time and detention rates</li>
<li>Payment terms</li>
<li>Liability limits and claims process</li>
</ul>

<h2>Chargeable weight: the math behind the quote</h2>

<h3>Air freight</h3>
<p>Airlines bill on the greater of actual weight and volumetric weight. A common divisor is 6,000 cubic centimetres per kilogram. Example: one crate measuring 120 x 100 x 110 cm weighing 180 kg.</p>
<ul>
<li>Volume: 120 x 100 x 110 = 1,320,000 cm3</li>
<li>Volumetric weight: 1,320,000 / 6,000 = 220 kg</li>
<li>Chargeable weight: 220 kg (greater than 180 kg actual)</li>
<li>At a rate of $4.10 per kg: 220 x $4.10 = $902.00 before surcharges</li>
</ul>

<h3>Ocean LCL</h3>
<p>LCL is usually priced per "revenue ton", the greater of cubic metres or metric tons. Three pallets totalling 2.8 cbm and 1,100 kg are billed on 2.8 revenue tons, because 2.8 cbm is greater than 1.1 tons.</p>

<h3>US LTL and freight class</h3>
<p>US LTL rates depend on freight class under the National Motor Freight Classification. NMFC Docket 2025-1, effective July 19, 2025, moved many commodities to a density-based system with 13 density subclasses, according to the <a href="https://info.nmfta.org/2025-nmfc-changes" target="_blank" rel="noopener noreferrer">National Motor Freight Traffic Association</a>. That makes accurate dimensions more important than ever. Density example: two pallets, each 48 x 40 x 60 inches, total weight 900 lb.</p>
<ul>
<li>Volume per pallet: 48 x 40 x 60 = 115,200 in3 = 66.67 ft3 (divide by 1,728)</li>
<li>Total volume: 133.33 ft3</li>
<li>Density: 900 / 133.33 = 6.75 lb per ft3</li>
</ul>
<p>That density then maps to a class using the NMFC tables or the carrier's tariff. Always quote the class you used, so a later reclass is easy to check.</p>

<h2>Sample freight quote (LTL)</h2>

<table>
<thead>
<tr><th>Item</th><th>Detail</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>Quote</td><td>FQ-26-0931, issued 12 Nov 2026, valid to 19 Nov 2026</td><td></td></tr>
<tr><td>Lane</td><td>Columbus, OH 43215 (business dock) to Nashville, TN 37209 (business, no dock)</td><td></td></tr>
<tr><td>Freight</td><td>2 pallets, office chairs (boxed), 48x40x60 in each, 900 lb total, non-stackable, density 6.75 pcf</td><td></td></tr>
<tr><td>Linehaul (LTL, 2 to 3 transit days)</td><td></td><td>$412.00</td></tr>
<tr><td>Fuel surcharge (28% of linehaul)</td><td>$412.00 x 28%</td><td>$115.36</td></tr>
<tr><td>Liftgate at delivery</td><td></td><td>$85.00</td></tr>
<tr><td>Delivery appointment</td><td></td><td>$25.00</td></tr>
<tr><td><strong>Total quoted</strong></td><td></td><td><strong>$637.36</strong></td></tr>
</tbody>
</table>

<p>The math: $412 + $115.36 + $85 + $25 = $637.36. Fuel surcharge percentages change weekly with diesel prices, so state the percentage used and the date. Terms printed below the table: "Rate based on the dimensions and weight provided. Carrier reweigh, reclassification, redelivery, detention or additional services will be billed at cost plus our standard fee."</p>

<h2>FTL and ocean variations</h2>

<p><strong>FTL quotes</strong> are usually an all-in rate per load or per mile, plus fuel if not included, plus stops and detention terms. Example: 540 miles at $2.45 per mile = $1,323 all-in, with 2 hours free loading and unloading time and detention at $75 per hour after that.</p>

<p><strong>Ocean quotes</strong> are split into origin charges, ocean freight, and destination charges, and the Incoterm decides which of those the customer pays. List each surcharge separately so the customer can compare forwarders fairly. For land shipments within a country, our <a href="/blog/transport-quotation-format">transport quotation format</a> shows a simpler layout.</p>

<h2>Common accessorial charges to list</h2>

<p>Accessorials are where quoted and billed freight costs most often drift apart. Even if you do not expect them, list the ones that could apply with your rate, so the customer has agreed to them in advance:</p>

<table>
<thead>
<tr><th>Accessorial</th><th>When it applies</th></tr>
</thead>
<tbody>
<tr><td>Liftgate</td><td>No loading dock or forklift at pickup or delivery</td></tr>
<tr><td>Residential</td><td>Pickup or delivery at a home or home-based business</td></tr>
<tr><td>Limited access</td><td>Schools, farms, construction sites, military bases, storage units</td></tr>
<tr><td>Inside delivery</td><td>Freight moved beyond the dock or door</td></tr>
<tr><td>Appointment or notify</td><td>Consignee requires a call or time slot</td></tr>
<tr><td>Detention</td><td>Truck held beyond the free loading or unloading time</td></tr>
<tr><td>Redelivery</td><td>First delivery attempt fails</td></tr>
<tr><td>Reweigh or reclass</td><td>Carrier finds different weight, dimensions or class</td></tr>
<tr><td>Hazmat</td><td>Regulated dangerous goods</td></tr>
</tbody>
</table>

<h2>Information to collect before quoting</h2>

<p>A short intake checklist saves back-and-forth and makes your quotes more accurate. Ask the shipper for:</p>

<ol>
<li>Full pickup and delivery addresses, with the type of location and opening hours.</li>
<li>Whether each end has a dock or forklift.</li>
<li>What the goods are, how they are packed and whether they can be stacked.</li>
<li>Measured dimensions and weight of each handling unit, including the pallet.</li>
<li>Value of the goods, if insurance is wanted.</li>
<li>Any hazardous, fragile or temperature-sensitive items.</li>
<li>Ready date and latest acceptable delivery date.</li>
</ol>

<h2>Broker margin on a quote</h2>

<p>Freight brokers build quotes on top of the carrier's rate. If a carrier quotes $520 all-in for the LTL shipment above and your target margin is 18% of the selling price, the selling price is $520 / (1 - 0.18) = $634.15. Note the difference between margin and markup here: an 18% markup on $520 would only give $613.60. Keep the carrier cost and your price on separate internal records; the customer sees only your quoted lines.</p>

<h2>Quote terms that protect you</h2>

<ul>
<li><strong>Validity:</strong> keep it short and print the date. Our article on the <a href="/blog/quotation-validity-period">quotation validity period</a> explains how to word it.</li>
<li><strong>Subject to inspection:</strong> final charges depend on the carrier's weight and dimension check.</li>
<li><strong>Accessorial schedule:</strong> list rates for liftgate, residential, redelivery, storage and detention, even if not expected.</li>
<li><strong>Liability:</strong> state the carrier's liability limit and whether cargo insurance is offered.</li>
<li><strong>Payment:</strong> terms such as Net 15 for approved accounts, prepayment for new customers.</li>
</ul>

<h2>How to build a freight quote step by step</h2>

<ol>
<li><strong>Collect the shipment details</strong> using the intake checklist above.</li>
<li><strong>Work out the billing basis:</strong> density and class for LTL, chargeable weight for air, revenue tons for LCL, or a load rate for FTL.</li>
<li><strong>Get carrier or partner rates</strong> for the lane and service level, and note their validity.</li>
<li><strong>Add fuel surcharge</strong> at the current published percentage, with the date.</li>
<li><strong>Add expected accessorials</strong> based on the pickup and delivery location types.</li>
<li><strong>Apply your margin</strong> and round the total sensibly.</li>
<li><strong>Write the terms:</strong> validity, subject to inspection, accessorial schedule, liability and payment.</li>
<li><strong>Number the quote and send it as a PDF,</strong> then reference that number on the booking and the invoice.</li>
</ol>

<h2>From quote to invoice</h2>

<p>When the shipment delivers, invoice using the same lines, replacing quoted figures with actual ones and adding any approved extras with supporting documents (reweigh certificate, detention log). Brokers can follow the structure in our <a href="/blog/freight-broker-invoice-template">freight broker invoice template</a>, and logistics companies that bundle warehousing and transport can use a <a href="/blog/logistics-invoice-template">logistics invoice template</a>. Shippers checking bills should read our guide to auditing a <a href="/blog/freight-invoice">freight invoice</a>.</p>

<h2>Common freight quote mistakes</h2>

<ul>
<li>Quoting from estimated dimensions instead of measured ones.</li>
<li>Leaving out the delivery location type, then getting hit with residential or limited access fees.</li>
<li>No validity date, so customers book weeks later at an old rate.</li>
<li>Fuel surcharge not shown separately, hiding why the price changed.</li>
<li>Hazmat or non-stackable freight not declared.</li>
</ul>

<p>After the load delivers, you can turn the quote into the final freight bill in our <a href="/invoice-generator">free invoice generator</a>: enter the same line items with actual charges, then download it as a PDF. It is free and there is nothing to sign up for.</p>
`,
  },
  {
    slug: "quotation-letter-format",
    title: "Quotation Letter Format: Sample Wording You Can Use",
    description:
      "Quotation letter format with sample wording for goods and services: structure, pricing table, terms, validity, a full example letter and an email version.",
    category: "design-templates",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "quotation-format",
      "how-to-send-quotation-by-email",
      "quotation-terms-and-conditions",
    ],
    faqs: [
      {
        q: "What is a quotation letter?",
        a: "A quotation letter is a formal letter from a supplier to a potential customer offering goods or services at stated prices and terms. It usually answers a request for quotation and includes a reference to that request, a pricing table, taxes, delivery or completion time, payment terms, validity and a signature. Unlike a bare price list, it reads as a business letter and is often printed on letterhead.",
      },
      {
        q: "How do I start a quotation letter?",
        a: "Start with your letterhead, the date, a reference number and the recipient's name and address, followed by a clear subject line such as \"Quotation for supply of 50 office chairs, your RFQ 112\". Then open with a short sentence thanking them for the inquiry and stating that you are pleased to submit your quotation. Get to the prices quickly; buyers want the numbers, not a long introduction.",
      },
      {
        q: "Is a quotation letter legally binding?",
        a: "A quotation can become binding once the customer accepts it, depending on the wording and local contract law. If you state fixed prices, a validity period and terms, and the customer accepts within that period, you may be expected to honour it. Use words like \"subject to\" for conditions, include a validity date, and get legal advice on high-value contracts. This is general information, not legal advice.",
      },
      {
        q: "What is the difference between a quotation letter and a quotation format?",
        a: "A quotation format usually refers to a structured document like an invoice, with a header, item table and totals. A quotation letter wraps the same pricing in letter form, with an introduction, terms written as paragraphs or numbered points, and a closing. Many businesses send both: a covering letter and a quotation table. For simple jobs, an email in letter style is enough.",
      },
      {
        q: "How long should a quotation letter be?",
        a: "Usually one page, two at most. Include only what the buyer needs to decide: what you are offering, the price, tax, delivery, payment terms, validity and how to accept. Put detailed specifications, drawings or long terms and conditions in an attachment and refer to it in the letter, so the main letter stays easy to read.",
      },
    ],
    content: `
<p>A quotation letter format is the layout of a formal business letter that offers prices for goods or services in reply to a customer's inquiry. It combines a short covering letter with a clear pricing table and the key terms: tax, delivery, payment, validity and how to accept. Done well, it fits on one page and gives the buyer everything they need to say yes.</p>

<p>This guide walks through the structure, gives sample wording you can adapt for each section, shows a complete example letter, and includes a shorter email version.</p>

<h2>When to use a quotation letter</h2>

<ul>
<li>Replying to a formal request for quotation (RFQ) from a company or government office</li>
<li>Quoting for supply of goods where the buyer will compare several suppliers</li>
<li>Quoting services such as maintenance, installation, cleaning or consulting</li>
<li>Any situation where the buyer expects letterhead and a signature</li>
</ul>

<p>If the customer just wants prices quickly, a standard <a href="/blog/quotation-format">quotation format</a> with a table and totals may be enough. The letter format adds context and formality.</p>

<h2>Quotation letter format: structure</h2>

<ol>
<li><strong>Letterhead:</strong> business name, logo, address, phone, email, tax number. Our <a href="/blog/letterhead-template">letterhead template guide</a> covers what to include.</li>
<li><strong>Reference number and date:</strong> a unique quotation number, such as Q-2026-084. A consistent system is explained in our guide to the <a href="/blog/quotation-number-format">quotation number format</a>.</li>
<li><strong>Recipient:</strong> name, title, company, address.</li>
<li><strong>Subject line:</strong> what is being quoted and the buyer's reference.</li>
<li><strong>Opening paragraph:</strong> thank them and state the purpose.</li>
<li><strong>Pricing table:</strong> items, quantities, unit prices, totals, tax.</li>
<li><strong>Terms:</strong> delivery, payment, warranty, validity.</li>
<li><strong>Closing paragraph:</strong> how to accept, contact person.</li>
<li><strong>Signature block:</strong> name, title, signature, company stamp if customary.</li>
<li><strong>Attachments:</strong> specifications, brochures, full terms and conditions.</li>
</ol>

<h2>Sample wording for each section</h2>

<h3>Subject line</h3>
<p>"Subject: Quotation for supply and installation of 12 CCTV cameras, your inquiry dated 3 November 2026"</p>

<h3>Opening</h3>
<p>"Dear Mr. Ahmed, Thank you for your inquiry. We are pleased to submit our quotation for the supply and installation of a CCTV system at your warehouse, as detailed below."</p>

<p>Alternatives:</p>
<ul>
<li>"With reference to your RFQ No. 112, please find our best prices below."</li>
<li>"Further to our site visit on 5 November, we are pleased to quote as follows."</li>
</ul>

<h3>Terms paragraph</h3>
<p>"Prices are in US dollars and exclude sales tax, which will be charged at the applicable rate. Delivery and installation will be completed within 10 working days of your purchase order. Payment terms: 50% advance with order, balance within 15 days of completion. This quotation is valid for 30 days from the date above."</p>

<p>For more wording options, see our guide to <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a>, and for choosing a sensible validity, our article on the <a href="/blog/quotation-validity-period">quotation validity period</a>.</p>

<h3>Closing</h3>
<p>"To accept this quotation, please sign and return a copy or send your purchase order quoting reference Q-2026-084. If you have any questions, please contact me directly on 555-0190. We look forward to working with you."</p>

<h2>Complete sample quotation letter</h2>

<p><strong>SecureView Systems</strong>, 14 Harbor Road, Springfield. Tel 555-0190. Tax ID 00-0000000.</p>
<p>Ref: Q-2026-084 &nbsp; Date: 12 November 2026</p>
<p>Mr. Imran Ahmed, Operations Manager, Northside Logistics, 77 Depot Lane, Springfield</p>
<p><strong>Subject: Quotation for supply and installation of CCTV system, your inquiry dated 3 November 2026</strong></p>
<p>Dear Mr. Ahmed,</p>
<p>Thank you for inviting us to quote. Following our site visit on 5 November, we are pleased to offer the following:</p>

<table>
<thead>
<tr><th>No.</th><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
</thead>
<tbody>
<tr><td>1</td><td>4 MP outdoor IP bullet camera with night vision</td><td>8</td><td>$145.00</td><td>$1,160.00</td></tr>
<tr><td>2</td><td>4 MP indoor IP dome camera</td><td>4</td><td>$110.00</td><td>$440.00</td></tr>
<tr><td>3</td><td>16-channel network video recorder with 4 TB drive</td><td>1</td><td>$520.00</td><td>$520.00</td></tr>
<tr><td>4</td><td>Cabling, connectors and mounting materials</td><td>1 lot</td><td>$380.00</td><td>$380.00</td></tr>
<tr><td>5</td><td>Installation, configuration and staff training</td><td>1</td><td>$900.00</td><td>$900.00</td></tr>
<tr><td></td><td>Subtotal</td><td></td><td></td><td>$3,400.00</td></tr>
<tr><td></td><td>Sales tax 6% on equipment and materials ($2,500.00)</td><td></td><td></td><td>$150.00</td></tr>
<tr><td></td><td><strong>Total</strong></td><td></td><td></td><td><strong>$3,550.00</strong></td></tr>
</tbody>
</table>

<p>The math: equipment and materials are $1,160 + $440 + $520 + $380 = $2,500, and 6% tax on that is $150. Installation of $900 is shown untaxed in this example; whether labour is taxable depends on your state or country.</p>

<p><strong>Terms:</strong></p>
<ol>
<li>Completion within 10 working days of purchase order.</li>
<li>Payment: 50% ($1,775.00) with order, balance within 15 days of completion.</li>
<li>Warranty: 2 years on cameras and recorder, 12 months on installation workmanship.</li>
<li>Validity: 30 days from the date of this letter.</li>
<li>Excludes civil works and electrical supply to the recorder location.</li>
</ol>

<p>To accept, please sign below or issue a purchase order quoting Q-2026-084. We look forward to your reply.</p>
<p>Yours sincerely,<br />Sara Collins, Sales Manager, SecureView Systems</p>
<p>Accepted by (customer): Name ______ Signature ______ Date ______</p>

<h2>Email version of a quotation letter</h2>

<p>For most small jobs, an email does the same job. Keep the body short and attach the PDF quotation:</p>

<p>"Subject: Quotation Q-2026-084: CCTV system for Northside Logistics. Dear Mr. Ahmed, thank you for your inquiry. Please find attached our quotation for supply and installation of 12 cameras and a 16-channel recorder. The total is $3,550.00 including tax, with completion within 10 working days of your order. The quote is valid until 12 December 2026. I am happy to walk you through it on a call. Kind regards, Sara."</p>

<p>Our guide on <a href="/blog/how-to-send-quotation-by-email">how to send a quotation by email</a> has more subject lines and templates, and if you hear nothing back, use a <a href="/blog/quote-follow-up-email">quote follow-up email</a> after a few days.</p>

<h2>Quotation letter for services</h2>

<p>When you quote for a service instead of goods, the pricing table describes deliverables, visits or hours, and the terms focus on scope. Sample wording for a monthly office cleaning contract:</p>

<p>"Further to our visit on 4 November, we are pleased to quote for cleaning your office at 12 Queen Street (approximately 3,000 sq ft) five evenings per week. The service covers desks, floors, kitchen and two washrooms as listed in the attached schedule. The monthly fee is $1,350.00 plus applicable tax, invoiced monthly in advance, payable within 14 days. Consumables such as hand towels and soap can be supplied at cost plus 10% or provided by you. Either party may end the agreement with 30 days' written notice. This quotation is valid until 12 December 2026."</p>

<p>Spelling out the frequency, the areas covered and what is excluded does more to prevent later disputes than any amount of legal wording.</p>

<h2>Revised quotation letter</h2>

<p>When the customer changes the requirement or negotiates the price, send a revised quotation instead of editing the original. Give it a revision number (Q-2026-084-R1) and open with a sentence that explains what changed:</p>

<p>"Further to our discussion on 18 November, please find our revised quotation. Item 2 has been reduced from 4 to 2 indoor cameras and the installation charge adjusted accordingly. This revision replaces our quotation Q-2026-084 dated 12 November 2026. All other terms remain unchanged."</p>

<p>The line "this revision replaces" avoids a customer accepting the old price by mistake, and the revision number keeps your records clear when you later invoice.</p>

<h2>Quotation letter for a formal tender or RFQ</h2>

<p>Government offices and large companies often require a specific format. Follow it exactly, even if it differs from your usual layout. Typical extra requirements include quoting the tender or RFQ number in the subject line, signing every page, stating prices in figures and words, confirming acceptance of the buyer's terms, and listing enclosed documents such as registration certificates and tax compliance proof. A quote that is perfect on price can still be rejected for a missing signature or document.</p>

<h2>Tips for a quotation letter that wins</h2>

<ul>
<li><strong>Mirror the buyer's request.</strong> Use their item names and order so they can compare quotes easily.</li>
<li><strong>Show tax separately</strong> and say clearly whether prices include it.</li>
<li><strong>State exclusions.</strong> What is not included prevents scope disputes later.</li>
<li><strong>Be specific on delivery time.</strong> "10 working days from purchase order" beats "ASAP".</li>
<li><strong>Make acceptance easy:</strong> a signature line or a clear instruction to send a PO.</li>
<li><strong>Decide quote or estimate.</strong> If prices are fixed, call it a quotation; if they may change, read our comparison of <a href="/blog/quote-vs-estimate">quote vs estimate</a> first.</li>
</ul>

<h2>Common mistakes</h2>

<ul>
<li>No validity date, so a customer accepts months later at old prices.</li>
<li>Math errors in the pricing table, which damage trust immediately.</li>
<li>Missing the buyer's reference number, so the quote gets lost in their system.</li>
<li>Long paragraphs of sales copy before the prices.</li>
<li>Sending an editable Word file instead of a PDF.</li>
</ul>

<p>Once the customer accepts, you can turn the same line items into an invoice in our <a href="/invoice-generator">free invoice generator</a>. Copy the items, add your terms, and download a PDF in a few minutes, with no sign-up required.</p>
`,
  },
];
