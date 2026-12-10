import type { PostDraft } from "../blog";

export const DESIGN_INDUSTRY_2026_POSTS: PostDraft[] = [
  {
    slug: "e-invoice-template-en-16931",
    title: "E-Invoice Template: EN 16931 Fields Your Invoice Needs",
    description:
      "Map an EN 16931 e-invoice template field by field: mandatory BT codes, the semantic data model, a worked VAT example and how a PDF layout relates to it.",
    category: "design-templates",
    date: "2026-10-24",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "European Union",
    related: [],
    faqs: [
      {
        q: "Is EN 16931 a file format?",
        a: "No. EN 16931-1 is a semantic data model: it defines what information an invoice carries and what each item means. The actual files use a syntax bound to that model, mainly UBL 2.1 or UN/CEFACT Cross Industry Invoice (CII). Formats such as Peppol BIS Billing 3.0, XRechnung and the EN 16931 profile of ZUGFeRD/Factur-X are specifications built on top of the model.",
      },
      {
        q: "Can I make an EN 16931 invoice in Word or Excel?",
        a: "Not on its own. Word, Excel and PDF generators produce a document for people to read. An EN 16931 e-invoice is a structured XML file that software validates against business rules. You can design a readable template that mirrors the same fields, then use e-invoicing software, an accounting package or a Peppol access point to produce and send the XML.",
      },
      {
        q: "What does BT stand for in e-invoicing?",
        a: "BT means business term: a single piece of information such as BT-1 Invoice number or BT-112 Invoice total amount with VAT. BG means business group: a set of related terms, such as BG-4 Seller or BG-25 Invoice line. Rules in the standard (labelled BR-xx) state which terms are mandatory and how amounts must add up.",
      },
      {
        q: "Does the UK use EN 16931?",
        a: "The UK is no longer bound by EU invoicing rules, and at the time of writing it has no general B2B e-invoicing mandate. UK public bodies and many Peppol users still work with Peppol BIS Billing 3.0, which is built on EN 16931, so the field model is useful in UK projects too. Check GOV.UK for current plans.",
      },
      {
        q: "What changed in EN 16931-1:2026?",
        a: "CEN approved a revised EN 16931-1 in March 2026, linked to the EU's ViDA reforms. Reported additions include richer delivery details, references to multiple orders and deliveries, and support for automated VAT reporting. The previous version remains in use during a transition period. Check which version your country's format and your software follow before changing anything.",
      },
      {
        q: "Which VAT category code should I use for reverse charge?",
        a: "In EN 16931 the VAT category code for reverse charge is AE, and the invoice must then show the buyer's VAT identifier (BT-48) and a VAT exemption reason, as text (BT-120) or code (BT-121). Other common codes are S for standard rate, Z for zero rated, E for exempt and K for intra-community supply of goods.",
      },
      {
        q: "What is a CIUS in e-invoicing?",
        a: "A CIUS, or core invoice usage specification, is a set of extra rules that tightens EN 16931 for a particular country, sector or network. It can make optional fields mandatory or restrict code lists, but it cannot add data the core model does not allow. Peppol BIS Billing 3.0 and Germany's XRechnung are well-known examples. Check which CIUS your customer's country expects.",
      },
      {
        q: "What is the difference between UBL and CII?",
        a: "UBL 2.1 and UN/CEFACT CII are the two XML syntaxes that can carry an EN 16931 invoice. They hold the same business information but use different element names and structures. Peppol BIS Billing 3.0 normally uses UBL, while ZUGFeRD and Factur-X embed CII inside a PDF/A-3. You rarely choose directly: your software or access point picks the syntax the format requires.",
      },
      {
        q: "How do I check that an EN 16931 invoice is valid?",
        a: "E-invoices are checked against the published validation artefacts, which test the structure and the business rules, such as totals that must add up. Most e-invoicing software and Peppol access points validate automatically before sending. National bodies also publish validators, for example for XRechnung in Germany. If an invoice fails, fix the source data in your system rather than editing the XML by hand.",
      },
      {
        q: "Do small businesses have to send EN 16931 e-invoices?",
        a: "It depends on the country. Belgium has required structured B2B e-invoices since 1 January 2026. Germany has required businesses to be able to receive e-invoices since 2025, with issuing phased in from 2027 for larger firms and 2028 for everyone. France is phasing in reception and issuing from September 2026. Confirm the current dates with your national tax authority.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An e-invoice template built on EN 16931 must carry the core business terms: invoice number (BT-1), issue date (BT-2), type code (BT-3), currency (BT-5), seller and buyer names and countries, at least one invoice line with quantity, unit, price and VAT category, a VAT breakdown, and the document totals (BT-106 to BT-115).</p>

<p>EN 16931 is the European standard that defines what a structured electronic invoice contains. It sits behind Peppol BIS Billing 3.0, Germany's XRechnung, the EN 16931 profile of ZUGFeRD and Factur-X, and many national mandates. This guide maps an EN 16931 template field by field, shows how the totals must reconcile, and explains where a readable PDF fits. If you only need a clean human-readable invoice today, the <a href="/invoice-generator">free invoice generator</a> lays out the same core fields, but be aware that it produces a PDF, not a structured XML e-invoice.</p>

<h2>What is EN 16931?</h2>
<p>EN 16931 is a family of standards published by CEN, the European Committee for Standardization, under the EU e-invoicing Directive 2014/55/EU. Part 1 (EN 16931-1) is the <strong>semantic data model</strong> of the core elements of an electronic invoice. "Semantic" means it defines the meaning of each piece of information, not how it is written in a file. Part 2 lists the syntaxes that may carry it: UBL 2.1 and UN/CEFACT CII.</p>
<p>Public bodies in the EU must be able to receive invoices that comply with EN 16931. National B2B mandates in Germany, Belgium, France, Poland and elsewhere build on it or on formats aligned with it. For the bigger picture of mandates and networks, see our <a href="/blog/e-invoicing-guide">e-invoicing guide</a> and the country list in <a href="/blog/e-invoicing-mandates-2027">e-invoicing mandates 2027</a>.</p>
<p>A revised version, EN 16931-1:2026, was approved by CEN in March 2026 in connection with the ViDA (VAT in the Digital Age) package, according to the <a href="https://ec.europa.eu/newsroom/digital/items/930407/en" target="_blank" rel="noopener noreferrer">European Commission's announcement</a>. The BT codes in this article follow the model as used in Peppol BIS Billing 3.0. Check which version your format and software implement.</p>

<h2>How the EN 16931 semantic data model is organised</h2>
<p>The model has two building blocks:</p>
<ul>
<li><strong>Business terms (BT)</strong>: single items of information, each with a number such as BT-1. Example: BT-27 Seller name.</li>
<li><strong>Business groups (BG)</strong>: containers for related terms, such as BG-4 Seller, BG-7 Buyer, BG-16 Payment instructions, BG-22 Document totals, BG-23 VAT breakdown and BG-25 Invoice line.</li>
</ul>
<p>Each term has a cardinality: 1..1 (mandatory, once), 0..1 (optional), 1..n (at least one) or 0..n. Business rules labelled BR-xx then add conditions, such as "an invoice shall have an invoice number" (BR-02) or "an invoice with a VAT breakdown in category AE shall show the buyer's VAT identifier". Specifications built on top of the standard, called CIUS (core invoice usage specifications), can tighten these rules. Peppol BIS Billing 3.0, for example, makes the seller and buyer electronic addresses (BT-34 and BT-49) mandatory.</p>

<h2>Mandatory EN 16931 fields: the invoice header</h2>
<table><thead><tr><th>BT code</th><th>Business term</th><th>What to put there</th></tr></thead><tbody>
<tr><td>BT-1</td><td>Invoice number</td><td>Your unique sequential number, e.g. INV-2026-0142</td></tr>
<tr><td>BT-2</td><td>Invoice issue date</td><td>Date the invoice is issued (YYYY-MM-DD in the XML)</td></tr>
<tr><td>BT-3</td><td>Invoice type code</td><td>From the UNTDID 1001 list: 380 commercial invoice, 381 credit note</td></tr>
<tr><td>BT-5</td><td>Invoice currency code</td><td>ISO 4217 code, e.g. EUR</td></tr>
<tr><td>BT-23</td><td>Business process type</td><td>Optional in the core model, mandatory in Peppol</td></tr>
<tr><td>BT-24</td><td>Specification identifier</td><td>Identifies the specification the invoice follows (fixed value per format)</td></tr>
</tbody></table>
<p>Strongly recommended or conditional header terms include BT-9 Payment due date, BT-10 Buyer reference (mandatory in XRechnung, where it carries the Leitweg-ID for German public buyers), BT-13 Purchase order reference, BT-20 Payment terms, BT-22 Invoice note and BT-25 Preceding invoice reference for credit notes. BT-7 Value added tax point date and BT-8 its code are mutually exclusive. If your numbering needs work, our <a href="/blog/invoice-numbering-system">invoice numbering system guide</a> covers sequences that never break, and invoice reference number explains how BT-1 differs from a payment reference.</p>

<h2>Seller and buyer fields (BG-4 and BG-7)</h2>
<table><thead><tr><th>Seller</th><th>Buyer</th><th>Notes</th></tr></thead><tbody>
<tr><td>BT-27 Seller name (mandatory)</td><td>BT-44 Buyer name (mandatory)</td><td>Full legal or registered name</td></tr>
<tr><td>BT-31 Seller VAT identifier</td><td>BT-48 Buyer VAT identifier</td><td>Buyer VAT number required for reverse charge and intra-EU supplies</td></tr>
<tr><td>BT-34 Seller electronic address</td><td>BT-49 Buyer electronic address</td><td>Peppol ID with a scheme identifier; mandatory in Peppol</td></tr>
<tr><td>BT-35 Seller address line 1</td><td>Buyer address lines</td><td>Street address</td></tr>
<tr><td>BT-37 / BT-38 Seller city and post code</td><td>Buyer city and post code</td><td>Required by some national rules</td></tr>
<tr><td>BT-40 Seller country code (mandatory)</td><td>BT-55 Buyer country code (mandatory)</td><td>ISO 3166-1 alpha-2, e.g. DE, FR</td></tr>
</tbody></table>
<p>Seller identifiers such as BT-29 Seller identifier and BT-30 Seller legal registration identifier (company registration number) are optional in the core model but often required nationally. Our guide to the <a href="/blog/tax-id-on-invoice">tax ID on an invoice</a> explains which number goes where.</p>

<h2>Invoice line fields (BG-25)</h2>
<p>Every EN 16931 invoice needs at least one invoice line (rule BR-16). Each line carries:</p>
<ul>
<li><strong>BT-126 Invoice line identifier</strong>: 1, 2, 3 and so on.</li>
<li><strong>BT-129 Invoiced quantity</strong> and <strong>BT-130 unit of measure code</strong>, taken from the UN/ECE Recommendation 20 list (for example HUR for hour, C62 for one unit, DAY for day).</li>
<li><strong>BT-146 Item net price</strong>: the price per unit after any price discount.</li>
<li><strong>BT-131 Invoice line net amount</strong>: quantity times net price, minus line allowances, plus line charges.</li>
<li><strong>BT-151 Invoiced item VAT category code</strong> and <strong>BT-152 VAT rate</strong>.</li>
<li><strong>BT-153 Item name</strong>: a short, specific description.</li>
</ul>
<p>The free-text "Description" column on a typical PDF template maps to BT-153 (and optionally BT-154 Item description). An <a href="/blog/itemized-invoice">itemized invoice</a> layout is the closest PDF equivalent to this structure.</p>

<h2>VAT breakdown and document totals (BG-23 and BG-22)</h2>
<p>The VAT breakdown groups lines by VAT category and rate. There must be at least one breakdown (BR-CO-18), and each one carries BT-116 VAT category taxable amount, BT-117 VAT category tax amount, BT-118 VAT category code and BT-119 VAT category rate. Exempt or reverse-charge categories also need BT-120 VAT exemption reason text or BT-121 the reason code.</p>
<table><thead><tr><th>Code</th><th>Meaning</th></tr></thead><tbody>
<tr><td>S</td><td>Standard rate</td></tr>
<tr><td>Z</td><td>Zero rated goods</td></tr>
<tr><td>E</td><td>Exempt from VAT</td></tr>
<tr><td>AE</td><td>VAT reverse charge</td></tr>
<tr><td>K</td><td>Intra-community supply of goods and services</td></tr>
<tr><td>G</td><td>Free export item, VAT not charged</td></tr>
<tr><td>O</td><td>Services outside scope of tax</td></tr>
</tbody></table>
<p>Document totals then reconcile everything: BT-106 Sum of invoice line net amounts, BT-107 and BT-108 document-level allowances and charges, BT-109 Invoice total amount without VAT, BT-110 Invoice total VAT amount, BT-112 Invoice total amount with VAT, BT-113 Paid amount, BT-114 Rounding amount and BT-115 Amount due for payment. Validators check this arithmetic, so a one-cent rounding error will get an e-invoice rejected.</p>

<h2>Worked example: an EN 16931 invoice with two VAT rates</h2>
<p>A German design studio invoices a German client in EUR: 10 hours of design at €85.00 (standard rate 19%) and 20 printed books at €4.50 (reduced rate 7%), with a €300.00 deposit already paid.</p>
<table><thead><tr><th>BT-126</th><th>BT-153 Item name</th><th>BT-129 / BT-130</th><th>BT-146</th><th>BT-131</th><th>BT-151 / BT-152</th></tr></thead><tbody>
<tr><td>1</td><td>Brand design, October</td><td>10 HUR</td><td>85.00</td><td>850.00</td><td>S / 19%</td></tr>
<tr><td>2</td><td>Printed books</td><td>20 C62</td><td>4.50</td><td>90.00</td><td>S / 7%</td></tr>
</tbody></table>
<p>VAT breakdown (BG-23), one group per rate:</p>
<ul>
<li>Category S, 19%: BT-116 = 850.00; BT-117 = 850.00 x 0.19 = 161.50</li>
<li>Category S, 7%: BT-116 = 90.00; BT-117 = 90.00 x 0.07 = 6.30</li>
</ul>
<p>Document totals (BG-22):</p>
<ul>
<li>BT-106 Sum of line net amounts = 850.00 + 90.00 = 940.00</li>
<li>BT-109 Total without VAT = 940.00 (no document-level allowances or charges)</li>
<li>BT-110 Total VAT = 161.50 + 6.30 = 167.80</li>
<li>BT-112 Total with VAT = 940.00 + 167.80 = 1,107.80</li>
<li>BT-113 Paid amount = 300.00</li>
<li>BT-115 Amount due = 1,107.80 - 300.00 = 807.80</li>
</ul>
<p>Note that the same category code (S) appears twice because the rates differ: the breakdown is per category <em>and</em> rate. If the client were a VAT-registered business in France and the service fell under the general B2B place-of-supply rule, the lines would instead use category AE at 0%, the VAT total would be 0.00, and the buyer's VAT number (BT-48) plus a reverse charge note would be required. Our <a href="/blog/reverse-charge-invoice">reverse charge invoice guide</a> covers the wording.</p>

<h2>How mandatory invoice fields in EU VAT law relate to EN 16931</h2>
<p>Do not confuse two sets of rules. Article 226 of the EU VAT Directive (2006/112/EC) lists the details every VAT invoice must show, paper or electronic: date, sequential number, supplier and customer VAT numbers where relevant, names and addresses, quantity and nature of goods or services, date of supply, taxable amount per rate, rate, VAT payable, and exemption or reverse charge references. EN 16931 covers all of those and adds structure so software can read them. A paper or PDF invoice can meet Article 226 without being an e-invoice. Our <a href="/blog/vat-invoice-guide">VAT invoice guide</a> covers the legal content, and e-invoice vs PDF invoice explains why a PDF is not a structured e-invoice under the new mandates.</p>

<h2>EN 16931 formats: XRechnung, ZUGFeRD, Factur-X and Peppol BIS</h2>
<table><thead><tr><th>Format</th><th>Syntax</th><th>Where it is used</th></tr></thead><tbody>
<tr><td>Peppol BIS Billing 3.0</td><td>UBL 2.1</td><td>Peppol network across Europe, Australia, Singapore and others</td></tr>
<tr><td>XRechnung</td><td>UBL or CII</td><td>German public sector and B2B</td></tr>
<tr><td>ZUGFeRD 2.x / Factur-X (EN 16931 profile and above)</td><td>CII XML embedded in a PDF/A-3</td><td>Germany and France; the Minimum and Basic WL profiles do not meet EN 16931</td></tr>
</tbody></table>
<p>The Peppol specification and its validation rules are public on the <a href="https://docs.peppol.eu/poacc/billing/3.0/bis/" target="_blank" rel="noopener noreferrer">Peppol BIS Billing 3.0 documentation</a>. For the German formats, see XRechnung vs ZUGFeRD, and for sending, how to send a Peppol invoice.</p>

<h2>How to design a PDF template that mirrors EN 16931</h2>
<p>Even if you still send PDFs to some clients, building your template around the EN 16931 field list makes the switch easier and reduces queries:</p>
<ol>
<li><strong>Use the same labels.</strong> "Invoice number", "Issue date", "Due date", "Buyer reference", "PO number".</li>
<li><strong>Show both VAT numbers</strong> near the party names.</li>
<li><strong>Give every line a quantity, unit, unit price, VAT rate and net amount.</strong> Avoid lines like "Services: €940".</li>
<li><strong>Add a VAT summary table per rate</strong> under the lines, matching BG-23.</li>
<li><strong>Show totals in the EN 16931 order</strong>: net, VAT, gross, paid, amount due.</li>
<li><strong>Put IBAN and BIC in a payment block</strong> (BT-84 Payment account identifier and BT-86 Payment service provider identifier). See bank details on an invoice.</li>
<li><strong>Use ISO codes</strong> for currency and country.</li>
</ol>

<h2>Common EN 16931 validation errors</h2>
<ul>
<li><strong>Totals that do not add up</strong> because VAT was rounded per line instead of per category.</li>
<li><strong>Missing buyer reference</strong> for German public buyers (XRechnung rejects it).</li>
<li><strong>Reverse charge without the buyer VAT number</strong> or exemption reason.</li>
<li><strong>Wrong unit code</strong>, such as "hrs" instead of HUR.</li>
<li><strong>Free-text dates</strong> instead of the ISO date format.</li>
<li><strong>Using a ZUGFeRD Basic WL or Minimum profile</strong> where an EN 16931-compliant invoice is required.</li>
</ul>

<h2>EN 16931 template checklist</h2>
<ul>
<li>BT-1, BT-2, BT-3, BT-5 filled</li>
<li>Seller and buyer names (BT-27, BT-44) and country codes (BT-40, BT-55)</li>
<li>VAT identifiers where required (BT-31, BT-48)</li>
<li>Electronic addresses for Peppol (BT-34, BT-49)</li>
<li>Each line: BT-126, BT-129, BT-130, BT-131, BT-146, BT-151, BT-153</li>
<li>One VAT breakdown per category and rate (BT-116 to BT-119)</li>
<li>Totals reconcile: BT-106, BT-109, BT-110, BT-112, BT-115</li>
<li>Payment instructions (BG-16) with BT-81 payment means code</li>
</ul>

<p><strong>Important:</strong> This is general information, not tax or legal advice. Field requirements vary by country, by format (CIUS) and by version of the standard. Confirm current rules with your national tax authority and the official specification, such as the <a href="https://docs.peppol.eu/poacc/billing/3.0/bis/" target="_blank" rel="noopener noreferrer">Peppol BIS documentation</a>, or speak to an adviser.</p>

<h2>Next step</h2>
<p>If you are not yet in scope for a mandate, set up a PDF layout with the same fields in the <a href="/invoice-generator?template=corporate">invoice generator using the Corporate template</a>, which has room for both VAT numbers and a clear totals block. When you are ready to issue structured e-invoices, use accounting software or a Peppol access point that validates EN 16931 output, and keep your field habits the same.</p>
`,
  },
  {
    slug: "invoice-notes-examples",
    title: "Invoice Notes and Footer: 30 Examples to Copy",
    description:
      "30 invoice notes examples to copy: payment terms, late fees, thank you notes, tax wording and footer text, plus where to place each note on your invoice.",
    category: "design-templates",
    date: "2026-10-24",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-terms-and-conditions", "invoice-payment-terms", "late-payment-fees"],
    faqs: [
      {
        q: "What is the difference between invoice notes and terms and conditions?",
        a: "Notes are short, job-specific messages: a thank you, a reference to the project, a reminder about the deposit. Terms and conditions are the standing rules of your business: payment terms, late fees, ownership and cancellation. Terms usually live in your contract and are summarised on the invoice. Notes change from invoice to invoice; terms rarely do.",
      },
      {
        q: "Are terms printed on an invoice legally binding?",
        a: "Often not on their own. Terms usually need to be agreed before the work starts, in a contract, quote or order acceptance. Printing a late fee on an invoice for the first time may not make it enforceable. In the UK, statutory late payment interest applies to B2B debts even without a clause. Put key terms in your contract and repeat them on the invoice.",
      },
      {
        q: "How long should an invoice note be?",
        a: "Keep each note to one or two sentences and the whole notes area under about 60 words. Clients scan invoices for the amount, due date and payment details. A long block of small print is skipped and can hide the information that actually gets you paid. Move long terms to your contract or a linked page.",
      },
      {
        q: "Should I write thank you on an invoice?",
        a: "Yes, a brief thank you is professional and costs nothing. Some small-business owners report that a polite note helps payment, but treat any claim of a specific percentage uplift with caution. Pair the thank you with the practical details: the due date and how to pay. A friendly tone does not replace clear terms.",
      },
      {
        q: "What should I put in an invoice footer?",
        a: "The footer is for information that is the same on every invoice: your legal business name, registered address, company and VAT numbers, contact email and website, and sometimes your bank details. Many countries require company registration details on business documents, so the footer is a good permanent home for them.",
      },
      {
        q: "What should I write in the notes of an overdue invoice?",
        a: "Keep it factual and polite: the original due date, the amount still outstanding, how to pay and a new date by which you expect payment. If your contract allows late fees or interest, mention that they now apply. For example: 'This invoice was due on 16 November 2026. Please pay the balance of $1,800 by 30 November.' Save firmer wording for later reminders.",
      },
      {
        q: "Do invoice notes appear on structured e-invoices?",
        a: "Yes, but in a defined field. EN 16931 e-invoices, including Peppol BIS Billing 3.0, have an invoice note field (BT-22) for free text, and payment terms have their own field. The buyer's software may show the note on screen or ignore it, so put information the client must act on, such as a PO number or due date, in the proper structured fields as well.",
      },
      {
        q: "Should I put a returns or refund policy in the invoice notes?",
        a: "If you sell products, a one-line summary is helpful, such as 'Returns accepted within 30 days in original condition. See our full returns policy at [link].' The full policy should live on your website or in your terms, where the customer saw it before buying. Consumer law in many countries sets minimum return rights you cannot remove, so check local rules.",
      },
      {
        q: "What language should invoice notes be in for international clients?",
        a: "Usually the language you use with the client, which is often English for cross-border work. Some countries have language rules for tax invoices: Saudi Arabia requires Arabic, for example, and other countries may require the local language for certain documents. If you are unsure, write the notes in both languages and check with the client's accounts team or the local tax authority.",
      },
      {
        q: "Can I save standard invoice notes so I do not retype them?",
        a: "Yes. Keep your standard wording in a text file and paste it into each new invoice. In our free invoice generator, drafts are saved in your browser's local storage, so you can keep a draft with your usual notes and payment terms and reuse it as a starting point. Update dates, names and references each time so stale details do not slip through.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Good invoice notes examples are short and specific: a thank you, the payment terms and due date, how to pay, the late fee policy, any tax wording such as reverse charge, and a project reference. Put job-specific notes above the totals or below the line items, and standing details like company and VAT numbers in the footer.</p>

<p>The notes and footer are the least designed part of most invoices, yet they answer the questions that delay payment: when, how, and what happens if it is late. Below are 30 invoice notes examples you can copy, grouped by purpose, plus guidance on placement and wording. Paste any of them into the Notes field of the <a href="/invoice-generator">free invoice generator</a> and edit the details.</p>

<h2>What are invoice notes?</h2>
<p>Invoice notes are free-text messages printed on the invoice, usually under the line items or near the totals. They cover anything the structured fields do not: a thank you, payment instructions, a reference to a contract, or tax wording. The <strong>invoice footer</strong> sits at the bottom of each page and holds information that never changes, such as your registered business details. <strong>Invoice terms and conditions</strong> are your standing rules on payment and liability, and they belong primarily in your contract.</p>

<table><thead><tr><th>Area</th><th>Purpose</th><th>Changes per invoice?</th></tr></thead><tbody>
<tr><td>Notes</td><td>Job-specific messages, thank you, references</td><td>Often</td></tr>
<tr><td>Payment terms</td><td>Due date, methods, late fee</td><td>Rarely</td></tr>
<tr><td>Terms and conditions</td><td>Summary of contract rules</td><td>Rarely</td></tr>
<tr><td>Footer</td><td>Legal name, registration and tax numbers, contact</td><td>Never</td></tr>
</tbody></table>

<h2>Thank you note invoice examples</h2>
<ol>
<li>Thank you for your business. It was a pleasure working with you on this project.</li>
<li>Thanks for choosing [Business Name]. We look forward to working with you again.</li>
<li>Thank you for your prompt payment on previous invoices. We appreciate it.</li>
<li>Thanks again for the referral to [Name]. It means a lot to a small business like ours.</li>
<li>Thank you for being a client since [year]. Here is to the next project.</li>
</ol>
<p>Keep the thank you to one line, and put it first or last so it does not interrupt the payment details.</p>

<h2>Payment terms notes</h2>
<ol start="6">
<li>Payment is due within 30 days of the invoice date (by [date]).</li>
<li>Payment is due on receipt.</li>
<li>Payment terms: Net 14. Please include invoice number [INV-0000] as your payment reference.</li>
<li>This invoice covers milestone 2 of 3. The final 30% will be invoiced on delivery.</li>
<li>A 50% deposit of [amount] was received on [date] and has been deducted from the total above.</li>
<li>Take 2% off if paid within 10 days; otherwise the full amount is due in 30 days.</li>
</ol>
<p>Always state an actual date as well as the term. "Net 30" is clear to you, but a calendar date removes any argument about when the clock started. Our guide to <a href="/blog/invoice-payment-terms">invoice payment terms</a> explains each option, and <a href="/blog/early-payment-discount">early payment discount</a> shows how 2/10 Net 30 is calculated.</p>

<h2>How-to-pay notes</h2>
<ol start="12">
<li>Pay by bank transfer to the account below. Use invoice number [INV-0000] as the reference.</li>
<li>Pay online by card using the payment link: [link]. Card payments may carry a processing fee where permitted by law.</li>
<li>We accept ACH, wire and check. Make checks payable to [Legal Business Name].</li>
<li>International clients: please choose "OUR" charges so the full amount arrives, or add [amount] for bank fees.</li>
<li>Please send remittance advice to [email] when you pay so we can match your payment.</li>
</ol>
<p>Payment details are covered in depth in bank details on an invoice and <a href="/blog/add-payment-link-to-invoice">how to add a payment link to an invoice</a>. Note that this generator does not process payments: it prints the details you enter.</p>

<h2>Late payment notes</h2>
<ol start="17">
<li>Invoices unpaid after the due date incur a late fee of 1.5% per month, as agreed in our contract dated [date].</li>
<li>Overdue balances are subject to a flat late fee of [amount] after 15 days.</li>
<li>UK B2B: we reserve the right to claim interest and compensation under the Late Payment of Commercial Debts (Interest) Act 1998.</li>
<li>Please contact us before the due date if there is any problem with this invoice, so we can resolve it quickly.</li>
</ol>
<p>A late fee is easier to enforce when it was agreed in advance, and some US states cap the rate you can charge. Read <a href="/blog/late-payment-fees">how to charge late payment fees</a> before you add one, and for UK debts see <a href="/blog/statutory-late-payment-interest">statutory late payment interest</a> for the 8% over base rate calculation and the fixed compensation amounts.</p>

<h2>Tax and legal wording notes</h2>
<ol start="21">
<li>Reverse charge: customer to account for VAT to HMRC. (UK domestic reverse charge wording varies by sector; check the specific rule that applies.)</li>
<li>Reverse charge: VAT to be accounted for by the recipient under Article 196 of Council Directive 2006/112/EC.</li>
<li>Zero rated: export of goods outside the UK.</li>
<li>Not registered for VAT. No VAT has been charged.</li>
<li>Sales tax has not been charged on [item]; it is exempt in [state]. Resale certificate on file.</li>
</ol>
<p>Tax notes must match your actual treatment, so use them only when they are true. The <a href="/blog/reverse-charge-invoice">reverse charge invoice guide</a> and <a href="/blog/zero-rated-vs-exempt-vat">zero-rated vs exempt VAT</a> give the full wording rules. If you are unsure, ask your accountant or check with your tax authority.</p>

<h2>Project and reference notes</h2>
<ol start="26">
<li>PO number: [PO-0000]. Please quote it on all correspondence.</li>
<li>Work completed under the Statement of Work dated [date].</li>
<li>Hours are detailed in the attached timesheet for [period].</li>
<li>This invoice replaces invoice [INV-0000], which has been cancelled by credit note [CN-0000].</li>
<li>Usage rights for the delivered files transfer on receipt of full payment.</li>
</ol>
<p>A PO number on the invoice is often the single thing that decides whether a larger client pays on time, because their accounts payable team cannot match the invoice without it.</p>

<h2>Invoice terms and conditions examples</h2>
<p>If you summarise your terms on the invoice, keep them to a few short lines that match your contract. Examples you can adapt:</p>
<ul>
<li>All work is supplied under our terms of business at [link] and the agreement dated [date].</li>
<li>Ownership of goods remains with [Business Name] until payment is received in full.</li>
<li>Queries about this invoice must be raised within 7 days of the invoice date.</li>
<li>Cancellations within 48 hours of the booked date are charged at 50% of the fee.</li>
<li>Prices are in USD and exclude bank or card fees, which are the payer's responsibility.</li>
</ul>
<p>These are summaries, not a substitute for a signed agreement. The freelance contract template lists the clauses worth agreeing upfront.</p>

<h2>Invoice footer examples</h2>
<p>The footer holds details that are the same on every invoice. Many jurisdictions require some of them on business documents. A typical footer for each type of business:</p>
<ul>
<li><strong>US sole proprietor:</strong> Jane Doe Design LLC · 100 Main St, Austin, TX 78701 · jane@example.com · example.com</li>
<li><strong>UK limited company:</strong> Example Studio Ltd · Registered in England and Wales, company no. 01234567 · Registered office: 1 High Street, Leeds LS1 1AA · VAT reg. no. GB123456789</li>
<li><strong>EU business:</strong> Example GmbH · Musterstraße 1, 10115 Berlin · HRB 123456 · USt-IdNr. DE123456789 · IBAN DE00 0000 0000 0000 0000 00</li>
<li><strong>UAE business:</strong> Example Trading LLC · Dubai, UAE · TRN 100000000000003</li>
</ul>
<p>For the right registration and tax numbers by country, see <a href="/blog/tax-id-on-invoice">tax ID on an invoice</a>.</p>

<h2>Where to put notes on an invoice</h2>
<ul>
<li><strong>Under the line items, above or beside the totals:</strong> job-specific notes, deposit deductions, milestone context.</li>
<li><strong>Next to the totals:</strong> due date and payment terms, because that is where the eye lands.</li>
<li><strong>Payment block:</strong> bank details, payment link, reference instructions.</li>
<li><strong>Footer:</strong> legal and registration details, contact information.</li>
</ul>
<p>Design matters here. Notes in 7-point grey text get missed. Our professional invoice design tips cover hierarchy and type size, and the <a href="/invoice-templates/minimal">Minimal template</a> leaves a clean notes area below the totals.</p>

<h2>Worked example: notes on a real invoice</h2>
<p>A freelance copywriter bills $2,400 for a website rewrite: 16 hours at $150. The client paid a $600 deposit. The balance is $2,400 - $600 = $1,800, due Net 15 from an invoice dated 1 November 2026, so the due date is 16 November 2026. The notes area reads:</p>
<blockquote>Thank you for your business. A deposit of $600 was received on 6 October 2026 and has been deducted. The balance of $1,800 is due by 16 November 2026. Please pay by ACH to the account below and use INV-2026-031 as the reference. Late balances incur a 1.5% monthly fee as agreed in our contract of 2 October 2026.</blockquote>
<p>That is 59 words and it answers every question a client's accounts team would ask: what was paid, what is owed, when, how, and what happens if it is late.</p>

<h2>Common mistakes with invoice notes</h2>
<ul>
<li><strong>Introducing new terms on the invoice.</strong> A late fee or ownership clause the client never agreed to is hard to enforce.</li>
<li><strong>Contradicting the contract</strong>, such as Net 30 in the contract and Net 15 in the notes.</li>
<li><strong>Wrong tax wording</strong>, such as a reverse charge note on a domestic sale.</li>
<li><strong>Too much text.</strong> Long paragraphs bury the due date.</li>
<li><strong>Stale notes</strong> copied from the last client, with the wrong name or project.</li>
<li><strong>Aggressive tone</strong> on a first invoice. Save firmer language for <a href="/blog/payment-reminder-emails">payment reminder emails</a>.</li>
</ul>

<h2>Invoice notes checklist</h2>
<ul>
<li>One-line thank you</li>
<li>Due date as a calendar date plus the term</li>
<li>How to pay and the reference to use</li>
<li>Deposit or prior payments, if any</li>
<li>Late fee policy that matches your contract</li>
<li>Tax wording only where it applies</li>
<li>PO or project reference</li>
<li>Footer with legal name, registration and tax numbers</li>
</ul>

<h2>Next step</h2>
<p>Pick three or four notes from this list, edit them for your business, and save them as your standard wording. Open the <a href="/invoice-generator">invoice generator</a>, paste them into the Notes field, and download a PDF. When you send it, a clear invoice email subject line helps the invoice get opened and paid.</p>
`,
  },
];
