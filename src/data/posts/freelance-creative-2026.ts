import type { PostDraft } from "../blog";

export const FREELANCE_CREATIVE_2026_POSTS: PostDraft[] = [
  {
    slug: "statement-of-work-template",
    title: "Statement of Work (SOW) Template: How It Links to Invoices",
    description:
      "Use this statement of work template guide to define deliverables, acceptance criteria and milestone payments, and learn how to reference the SOW on invoices.",
    category: "freelancing",
    date: "2026-10-27",
    author: "Invoice Creator Editorial Team",
    related: ["service-agreement-template", "milestone-payments"],
    faqs: [
      {
        q: "What is a statement of work?",
        a: "A statement of work, or SOW, is a document that defines a specific project: the scope, deliverables, timeline, acceptance criteria, pricing and payment schedule. It is usually signed by both parties and sits under a broader contract or master services agreement. The SOW answers what will be delivered, when, to what standard and for how much, which makes it the reference point for every invoice issued on the project.",
      },
      {
        q: "What is the difference between a SOW and a contract?",
        a: "A contract sets the legal relationship, such as liability, confidentiality, intellectual property and termination. A SOW describes the work for one project. Some freelancers combine them in a single document for small jobs, but for repeat clients it is common to sign one master agreement and then a new SOW for each project. If the SOW and contract conflict, the contract usually says which document takes priority.",
      },
      {
        q: "What is the difference between a SOW and an MSA?",
        a: "A master services agreement (MSA) contains the general terms that apply to all work with a client, such as payment terms, confidentiality, liability limits and dispute resolution. A SOW is issued under the MSA for a specific project and contains the project details. The MSA is signed once and lasts for years; SOWs are signed project by project, which saves renegotiating legal terms every time.",
      },
      {
        q: "How does a SOW link to invoices?",
        a: "The SOW's payment schedule tells you when you can invoice and how much. Each invoice should reference the SOW number, the milestone or period it covers, and evidence of acceptance where required. Many clients' accounts payable teams match invoices to a SOW and a purchase order before approving payment, so missing references are one of the most common reasons project invoices get stuck in approval.",
      },
      {
        q: "What are acceptance criteria in a SOW?",
        a: "Acceptance criteria are the measurable conditions a deliverable must meet before the client accepts it, such as passing specified tests, matching approved designs or meeting performance targets. A good SOW also sets an acceptance period, for example five business days to review, and says what happens if the client does not respond. Clear criteria matter because milestone invoices are often payable only after acceptance.",
      },
      {
        q: "How should payment be structured in a SOW?",
        a: "Common structures are a fixed price split into milestone payments, time and materials billed monthly against an estimate, or a monthly fixed fee for ongoing work. Many fixed-price SOWs start with a deposit and tie the remaining payments to accepted milestones. Whatever you choose, list each payment with its trigger, amount and percentage, and make sure the payments add up to the total project price.",
      },
      {
        q: "What happens when the scope changes after a SOW is signed?",
        a: "Changes should go through a change order, which is a short written amendment describing the new or altered work, its price and its effect on the timeline. Both parties sign it before the work starts. On the invoice, bill approved change orders as separate lines referencing the change order number, so the client can match them to the SOW and to any updated purchase order.",
      },
      {
        q: "Do freelancers need a statement of work?",
        a: "Not for every small job, but a SOW is valuable whenever a project has multiple deliverables, several payments or more than one stakeholder approving the work. Larger companies often require a SOW before they will issue a purchase order. Even for smaller clients, writing down deliverables, acceptance criteria and a payment schedule prevents most disputes about what was promised and when payment is due.",
      },
      {
        q: "Can I create SOW-linked invoices with a free invoice generator?",
        a: "Yes. Add the SOW number and PO number in the invoice reference or notes fields, describe the milestone in the line item, and include the acceptance date. Then download the PDF and send it to the client's accounts payable contact. The generator builds the invoice in your browser; it does not track milestones or send invoices, so keep your own record of which milestones have been billed and paid.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A statement of work template defines a project's scope, deliverables, timeline, acceptance criteria and payment schedule. Each payment in the SOW becomes an invoice: reference the SOW number, the milestone, the acceptance date and any purchase order, and bill change orders as separate lines so the client can match every charge to signed paperwork.</p>

<p>Many freelancers first meet a statement of work when a larger client sends one over and says, "We need this signed before we can raise a PO." It can feel like extra bureaucracy, but a good SOW is the best tool you have for getting paid on project work. It fixes what you are delivering, how the client will judge it and exactly when each payment becomes due. When the invoice arrives, accounts payable can match it to the SOW and approve it without chasing anyone.</p>

<p>This guide walks through the sections of a statement of work template, how a SOW differs from a contract and an MSA, how to build a milestone payment schedule and how to word invoices so they link cleanly back to the SOW. When you are ready to bill, our <a href="/invoice-generator">free invoice generator</a> lets you add the SOW and PO references, and the <a href="/invoice-templates/corporate">corporate invoice template</a> fits the formal style enterprise clients expect.</p>

<h2>What a statement of work template should include</h2>
<p>SOW formats vary by industry, but most cover the same ground. Use the sections below as a checklist when drafting your own statement of work template.</p>
<ol>
<li><strong>SOW number, parties and date.</strong> A unique identifier such as SOW-2026-014, the legal names of both parties and the effective date. Reference the governing contract or MSA.</li>
<li><strong>Background and objectives.</strong> Two or three sentences on why the project exists and what success looks like.</li>
<li><strong>Scope of work.</strong> The activities you will perform, written plainly. Include an "out of scope" list; it prevents more disputes than anything else in the document.</li>
<li><strong>Deliverables.</strong> Each tangible output, with format and quantity, such as "responsive website, 8 page templates" or "brand messaging guide, PDF, up to 20 pages."</li>
<li><strong>Timeline and milestones.</strong> Key dates, with dependencies on the client noted, such as content supplied by a certain date.</li>
<li><strong>Acceptance criteria and process.</strong> How each deliverable will be reviewed, the standard it must meet and the review period.</li>
<li><strong>Roles and responsibilities.</strong> Who on each side approves work, supplies materials and answers questions.</li>
<li><strong>Pricing and payment schedule.</strong> Fixed price, time and materials or a monthly fee, with each payment's trigger and amount.</li>
<li><strong>Assumptions and change control.</strong> What you are assuming to be true, and how changes are requested, priced and approved.</li>
<li><strong>Signatures.</strong> Authorized signatories for both parties.</li>
</ol>
<p>Government buyers take this structure even further. In the US federal system, for example, performance-based requirements focus on measurable outcomes rather than methods, as described in <a href="https://www.acquisition.gov/far/37.602" target="_blank" rel="noopener noreferrer">FAR 37.602 on performance work statements</a>. You do not need that level of formality for most private clients, but the principle of measurable outcomes is worth borrowing.</p>

<h2>SOW vs contract vs MSA</h2>
<p>These three documents often travel together, and the terms are sometimes used loosely. Here is how they usually relate.</p>
<table><thead><tr><th>Document</th><th>What it covers</th><th>How often it is signed</th><th>Link to invoices</th></tr></thead><tbody>
<tr><td>Master services agreement (MSA)</td><td>General legal terms: payment terms, liability, confidentiality, IP, termination</td><td>Once per client relationship</td><td>Sets default payment terms and late fee rules</td></tr>
<tr><td>Statement of work (SOW)</td><td>One project's scope, deliverables, timeline, acceptance and payment schedule</td><td>Once per project</td><td>Defines when and how much to invoice</td></tr>
<tr><td>Standalone contract</td><td>Legal terms and project details in one document</td><td>Once per job, common for small projects</td><td>Contains both the terms and the payment schedule</td></tr>
<tr><td>Change order</td><td>An amendment to a SOW's scope, price or timeline</td><td>Whenever scope changes</td><td>Authorizes extra invoice lines</td></tr>
<tr><td>Purchase order (PO)</td><td>The client's internal authorization to spend</td><td>Issued by the client after the SOW is signed</td><td>PO number must appear on the invoice</td></tr>
</tbody></table>
<p>For smaller clients, a single document often works best. Our freelance contract template covers the legal clauses, and you can attach a short SOW as a schedule for each project. If you are unsure whether a document is a quote or a commitment, our comparison of an invoice vs an estimate clarifies where each one fits.</p>

<h2>Pricing models in a SOW</h2>
<p>The pricing section determines how your invoices will look for the life of the project.</p>
<table><thead><tr><th>Pricing model</th><th>How payments are triggered</th><th>Risk sits with</th><th>Invoice pattern</th></tr></thead><tbody>
<tr><td>Fixed price with milestones</td><td>Acceptance of each milestone</td><td>Mostly the freelancer, if estimates are wrong</td><td>One invoice per accepted milestone</td></tr>
<tr><td>Time and materials</td><td>Hours and expenses incurred each period</td><td>Mostly the client</td><td>Monthly invoices with timesheets, often with a not-to-exceed cap</td></tr>
<tr><td>Monthly fixed fee</td><td>Calendar month</td><td>Shared</td><td>One invoice per month, usually in advance</td></tr>
<tr><td>Hybrid</td><td>Fixed fee for defined phases, hourly for the rest</td><td>Shared</td><td>Milestone invoices plus monthly hourly invoices</td></tr>
</tbody></table>
<p>For fixed-price work, our guide to <a href="/blog/milestone-payments">milestone payments</a> explains how to size each payment so your cash flow keeps pace with the effort, and the <a href="/blog/deposit-invoice">deposit invoice guide</a> covers the upfront payment many SOWs begin with.</p>

<h2>Sample SOW payment schedule</h2>
<p>Here is an illustrative payment schedule for a fixed-price web application project with a total price of $24,000.00. The percentages are an example, not a standard.</p>
<table><thead><tr><th>Milestone</th><th>Trigger</th><th>Percentage</th><th>Amount</th></tr></thead><tbody>
<tr><td>M0: Mobilization deposit</td><td>SOW signed and PO issued</td><td>20%</td><td>$4,800.00</td></tr>
<tr><td>M1: Discovery and designs</td><td>Written acceptance of designs</td><td>20%</td><td>$4,800.00</td></tr>
<tr><td>M2: Beta release</td><td>Beta passes acceptance tests in Section 6</td><td>35%</td><td>$8,400.00</td></tr>
<tr><td>M3: Final release</td><td>Production launch and final acceptance</td><td>25%</td><td>$6,000.00</td></tr>
<tr><td><strong>Total</strong></td><td></td><td><strong>100%</strong></td><td><strong>$24,000.00</strong></td></tr>
</tbody></table>
<p>Check the arithmetic before anyone signs: 20% × $24,000.00 = $4,800.00; 35% × $24,000.00 = $8,400.00; 25% × $24,000.00 = $6,000.00. Adding $4,800.00 + $4,800.00 + $8,400.00 + $6,000.00 gives $24,000.00, so the schedule matches the contract price. A schedule that does not add up is an easy way to create an argument at the final invoice.</p>

<h3>The matching milestone invoice</h3>
<p>Suppose the beta is accepted on 20 October and the client approved a change order for an extra reporting screen at 10 hours × $150.00. The M2 invoice might look like this:</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>SOW-2026-014, Milestone M2: Beta release, 35% of $24,000.00 (accepted 20 Oct 2026)</td><td>1</td><td>$8,400.00</td><td>$8,400.00</td></tr>
<tr><td>Change order CO-02: additional reporting screen (signed 2 Oct 2026)</td><td>10 hrs</td><td>$150.00</td><td>$1,500.00</td></tr>
<tr><td><strong>Total due</strong></td><td></td><td></td><td><strong>$9,900.00</strong></td></tr>
</tbody></table>
<p>The math: $8,400.00 + (10 × $150.00 = $1,500.00) = $9,900.00. Put the PO number, such as PO 4500123, in the reference field, and note "Payment terms per MSA: Net 30." If sales tax or VAT applies to your services, calculate it on the taxable lines only and show it as a separate line below the subtotal.</p>

<h3>Invoicing time and materials SOWs</h3>
<p>Time and materials SOWs work differently. Instead of milestone triggers, you invoice at a fixed interval, usually monthly, for hours worked and approved expenses. Each invoice should show the SOW number, the period, hours by role or task, the rate for each role and any expenses with receipts. If the SOW sets a not-to-exceed cap, show the cumulative amount billed to date against the cap, for example "Billed to date: $18,250.00 of $30,000.00 cap." That running total warns the client early if the budget is running low and gives you a natural moment to discuss a change order before you hit the ceiling rather than after.</p>

<h2>How to reference a SOW on your invoices</h2>
<p>Enterprise accounts payable teams often run a matching check before paying: does the invoice match an approved PO, and does the PO match a signed SOW? Make that check easy.</p>
<ul>
<li><strong>Use the SOW number in every line description</strong> for milestone or fee lines, not just in the notes.</li>
<li><strong>Add the PO number</strong> in the reference field. Our guide to the PO number on an invoice explains where it goes and why missing POs cause rejections.</li>
<li><strong>Name the milestone and acceptance date</strong>, and attach or mention the acceptance email if the client asks for evidence.</li>
<li><strong>Bill change orders separately</strong> with their own numbers. If the PO has not been increased to cover a change order, ask the client to amend it before you invoice.</li>
<li><strong>Keep invoice numbers sequential</strong> across all clients; the <a href="/tools/invoice-number-generator">invoice number generator</a> can suggest a format.</li>
<li><strong>Send to the right inbox.</strong> Many companies route invoices through an approval process; our overview of the invoice approval workflow shows what happens after you hit send.</li>
</ul>

<h2>Acceptance criteria that protect your invoices</h2>
<p>Milestone invoices are usually payable only after acceptance, so vague acceptance terms can delay payment indefinitely. Write criteria that are objective: "all test cases in Appendix B pass," "matches approved Figma designs at the three listed breakpoints," or "report delivered in agreed template with sections 1 to 6 complete." Set a review window, such as five business days, and add a deemed-acceptance clause: if the client does not reject the deliverable in writing with reasons within that window, it is treated as accepted. That single sentence turns an open-ended wait into a predictable invoice date.</p>
<p>Also define what happens when a deliverable is rejected: how many rounds of fixes are included, and the point at which further changes become a change order. Our guide to handling scope creep with change orders includes wording you can adapt.</p>

<h2>Statement of work checklist</h2>
<ul>
<li>Unique SOW number and reference to the governing MSA or contract.</li>
<li>Objectives in plain language.</li>
<li>In-scope activities and an explicit out-of-scope list.</li>
<li>Deliverables with format, quantity and owner.</li>
<li>Timeline with milestones and client dependencies.</li>
<li>Objective acceptance criteria, review period and deemed-acceptance clause.</li>
<li>Pricing model and a payment schedule that adds up to the total.</li>
<li>Payment terms, or a reference to the MSA's terms; see our guide to <a href="/blog/invoice-payment-terms">invoice payment terms</a>.</li>
<li>Expenses policy: what is reimbursable and whether approval is needed.</li>
<li>Change control process and rates for additional work.</li>
<li>Named contacts for approvals and invoices.</li>
<li>Signatures from authorized people on both sides.</li>
</ul>

<h2>Common mistakes with SOWs and SOW invoices</h2>
<ul>
<li><strong>Starting work before the PO arrives.</strong> Many companies cannot pay an invoice without a PO, no matter how good the work is. Wait for it, or get written confirmation that it is coming.</li>
<li><strong>No out-of-scope list.</strong> Without one, every adjacent request becomes an argument about what was "obviously included."</li>
<li><strong>Subjective acceptance criteria.</strong> "To the client's satisfaction" lets acceptance, and payment, slide indefinitely.</li>
<li><strong>Payment schedule that does not match the price.</strong> Check that percentages add up to 100% and amounts to the total.</li>
<li><strong>Back-loaded payments.</strong> If 70% of the fee is due at final acceptance, you are financing the client's project. Use a deposit and spread payments across milestones.</li>
<li><strong>Invoices without SOW or PO references.</strong> These are the invoices that come back weeks later with "please resubmit."</li>
<li><strong>Unsigned change orders.</strong> Doing extra work on a verbal yes makes it very hard to bill. Get a signature first.</li>
</ul>

<h2>Bringing it together</h2>
<p>A statement of work is where good invoices start. When the SOW names each deliverable, defines acceptance objectively and ties every payment to a clear trigger, invoicing becomes almost mechanical: a milestone is accepted, you issue the invoice with the SOW number, milestone and PO, and the client's matching check passes. The same approach works for consulting engagements; our <a href="/blog/consulting-invoice-template">consulting invoice template</a> shows how to apply it to hourly and retainer work.</p>
<p>Our generator builds the PDF in your browser; it does not track milestones or send invoices for you, so keep a simple tracker listing each SOW milestone, its invoice number, the date sent and the date paid. That log, plus a well-written SOW, covers most of what a freelancer or small studio needs to bill project work with confidence.</p>
`,
  },
];
