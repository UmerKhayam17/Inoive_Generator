import type { PostDraft } from "../blog";

export const EINVOICING_2027_POSTS: PostDraft[] = [
  {
    slug: "e-invoicing-mandates-2027",
    title: "E-Invoicing Mandates 2027: Country-by-Country List",
    description:
      "E-invoicing mandates 2027 by country: Germany, France, Spain, Poland, Croatia, Slovakia, UAE and Saudi Arabia, with deadlines, thresholds and next steps.",
    category: "tax-compliance",
    date: "2026-10-24",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["e-invoicing-guide"],
    faqs: [
      {
        q: "Which countries require B2B e-invoicing in 2027?",
        a: "Countries with new B2B issuing obligations starting or expanding in 2027 include Germany (businesses above €800,000), France (SMEs and micro-businesses), Spain (companies above €8 million, on reported dates), Poland (micro-businesses), Croatia (non-VAT-registered businesses), Slovakia, the UAE and Saudi Arabia's next ZATCA wave. Italy, Belgium, Poland and others already require it.",
      },
      {
        q: "Do e-invoicing mandates apply to foreign businesses?",
        a: "Usually only when the foreign business is established or registered for VAT in that country, and even then rules differ. Most European mandates cover domestic B2B supplies between locally established businesses. A freelancer abroad billing a German or French client normally stays outside the mandate, though the client may still ask for a structured format.",
      },
      {
        q: "Is there an e-invoicing mandate in the United States or the UK?",
        a: "As of October 2026, neither the US nor the UK has a general B2B e-invoicing mandate. The UK government has consulted on and announced plans for mandatory e-invoicing later in the decade, and the US has a voluntary business-led framework. PDF invoices remain the norm in both for now.",
      },
      {
        q: "What happens if I miss an e-invoicing deadline?",
        a: "Consequences vary: penalties per invoice (France), administrative fines (Poland), loss of the buyer's input VAT deduction where the invoice is not legally valid (Germany, Croatia), or rejection by the buyer. Several countries have grace periods for the first months, but you should not plan around them.",
      },
      {
        q: "Will the EU harmonise all these mandates?",
        a: "Partly. Under ViDA, from 1 July 2030 intra-EU B2B transactions need EN 16931 e-invoices and near real-time digital reporting, and national systems must converge with the EU model by 2035. Domestic mandates will still differ in channels and timing.",
      },
      {
        q: "Which e-invoice format do most mandates use?",
        a: "Most European mandates are based on the EU standard EN 16931, usually expressed as UBL or CII XML, often with national rules on top, such as XRechnung in Germany or Factur-X in France. Outside Europe formats vary more: Peppol PINT in the UAE, UBL-based XML in Saudi Arabia and JSON schemas in India and Malaysia. Your software provider should handle the format for each country.",
      },
      {
        q: "Do e-invoicing mandates cover sales to consumers?",
        a: "Mostly not. The mandates expanding in 2027 focus on B2B and B2G invoices. Consumer sales are often handled differently, through e-reporting (France), cash register or receipt rules (Croatia, Spain's Verifactu) or consolidated e-invoices (Malaysia). Italy is an exception where invoices to consumers also pass through its central system. Check each country's B2C rules separately.",
      },
      {
        q: "Do mandates apply to sole traders and freelancers?",
        a: "Usually yes, if they are established and VAT-registered in the country, because most mandates cover all taxable businesses regardless of legal form. Some countries exempt small businesses from issuing, such as Germany's Kleinunternehmer, while France includes micro-entrepreneurs. Even exempt businesses are often required to receive e-invoices. Check your own country's threshold and exemptions.",
      },
      {
        q: "Which European country was first to make B2B e-invoicing mandatory?",
        a: "Italy, which made B2B e-invoicing through its Sistema di Interscambio (SdI) clearance platform mandatory from 1 January 2019. Its experience, including a reported reduction in VAT fraud, has influenced many later mandates in Europe. Italy also extended e-invoicing to most flat-rate small businesses in 2024, so it is one of the most complete systems in the EU.",
      },
      {
        q: "How can I keep track of e-invoicing mandate changes?",
        a: "Use official sources first: each country's tax authority or finance ministry, and the European Commission's eInvoicing country pages for EU states. Many deadlines have been moved at short notice, so diarise reviews every quarter and ask your software provider for their compliance roadmap. Treat dates in vendor blogs, including this list, as a starting point to verify rather than a final answer.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> E-invoicing mandates in 2027 expand across Europe and the Gulf. Germany requires businesses over €800,000 to issue e-invoices from 1 January 2027; France extends issuing to SMEs from 1 September 2027; Spain's B2B mandate starts for companies above €8 million in October 2027 (reported); Poland adds micro-businesses; Croatia adds non-VAT businesses; Slovakia and the UAE go live; and Saudi Arabia's Wave 25 integrates by 1 February 2027.</p>

<p>If you sell to businesses in more than one country, 2027 is the year e-invoicing stops being a large-company topic. This list summarises the main mandatory e-invoicing countries and deadlines as at 24 October 2026, links to our deeper country guides, and explains how to work out which deadlines touch your invoices. If you are new to the topic, start with our <a href="/blog/e-invoicing-guide">e-invoicing guide</a>.</p>

<p><strong>Important:</strong> This is general information, not tax or legal advice. Dates in this list change often, and several come from specialist trackers rather than official texts. Always confirm with the relevant tax authority; for EU-wide rules, the <a href="https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en" target="_blank" rel="noopener noreferrer">European Commission's ViDA page</a> is a good starting point.</p>

<h2>E-invoicing deadlines 2027 at a glance</h2>
<table><thead><tr><th>Country</th><th>2027 milestone</th><th>Who</th><th>Model</th></tr></thead><tbody>
<tr><td>Germany</td><td>1 January 2027</td><td>Businesses with 2026 turnover above €800,000 must issue (everyone from 1 January 2028)</td><td>Post-audit, EN 16931</td></tr>
<tr><td>Saudi Arabia</td><td>1 February 2027</td><td>ZATCA Wave 25: VAT-taxable revenue above SAR 187,500 in 2022-2025</td><td>Clearance</td></tr>
<tr><td>Poland</td><td>1 January 2027</td><td>Micro-businesses using the temporary low-sales exemption join KSeF</td><td>Clearance</td></tr>
<tr><td>Croatia</td><td>1 January 2027</td><td>Non-VAT-registered businesses and certain public bodies must issue</td><td>Real-time reporting</td></tr>
<tr><td>Slovakia</td><td>1 January 2027</td><td>Domestic B2B and B2G e-invoicing with reporting</td><td>Peppol-based, with reporting</td></tr>
<tr><td>UAE</td><td>1 January 2027 / 1 July 2027</td><td>Revenue of AED 50 million or more, then all other businesses (reported)</td><td>Peppol-based, 5-corner</td></tr>
<tr><td>France</td><td>1 September 2027</td><td>SMEs and micro-businesses must issue and e-report (all must receive since 1 September 2026)</td><td>Platform-based (PA), with reporting</td></tr>
<tr><td>Spain</td><td>October 2027 (reported 6 October)</td><td>Businesses with turnover above €8 million (others October 2028)</td><td>Platforms plus public solution</td></tr>
<tr><td>Spain (Verifactu)</td><td>1 January / 1 July 2027</td><td>Billing software rules for companies, then the self-employed</td><td>Software and record integrity</td></tr>
<tr><td>Estonia</td><td>2027 (planned)</td><td>Broader B2B mandate reported by trackers; confirm status</td><td>Buyer-request model today</td></tr>
<tr><td>Oman</td><td>2026 to 2028 (phased)</td><td>Fawtara rollout in phases by size; confirm your phase</td><td>Peppol-based</td></tr>
</tbody></table>

<h2>Mandatory e-invoicing countries already live</h2>
<p>These mandates are not new in 2027, but they shape what your customers expect.</p>
<table><thead><tr><th>Country</th><th>In force since</th><th>Notes</th></tr></thead><tbody>
<tr><td>Italy</td><td>2019 (B2B via SdI)</td><td>EU derogation runs to 31 December 2027; renewal or ViDA convergence expected</td></tr>
<tr><td>Belgium</td><td>1 January 2026</td><td>Domestic B2B via Peppol; e-reporting planned from 2028</td></tr>
<tr><td>Poland</td><td>1 February 2026 (large), 1 April 2026 (most others)</td><td>KSeF clearance; penalties reported to start from 2027</td></tr>
<tr><td>Croatia</td><td>1 January 2026</td><td>VAT-registered businesses</td></tr>
<tr><td>Greece</td><td>2026 (phased)</td><td>Large businesses from spring 2026 after a postponement, others from autumn 2026, via myDATA; confirm with AADE</td></tr>
<tr><td>Malaysia</td><td>Phased 2024 to 2026</td><td>Phase 4 relaxation period reported extended to 31 December 2027</td></tr>
<tr><td>India</td><td>2020 onwards</td><td>E-invoicing for aggregate turnover above ₹5 crore</td></tr>
<tr><td>Saudi Arabia</td><td>2021 (Phase 1), 2023 onwards (Phase 2 waves)</td><td>Clearance for B2B</td></tr>
</tbody></table>
<p>Our country guides go deeper: Belgium and Poland KSeF, France, ZATCA Wave 25 and the UAE.</p>

<h2>Europe: B2B e-invoicing country by country</h2>
<h3>Germany</h3>
<p>All businesses have had to receive e-invoices since 2025. Issuing becomes mandatory on 1 January 2027 for businesses with total 2026 turnover above €800,000, and for everyone on 1 January 2028. Formats: XRechnung or ZUGFeRD (EN 16931 profile). Full details in Germany e-invoicing 2027.</p>
<h3>France</h3>
<p>Since 1 September 2026 all VAT-registered businesses must be able to receive e-invoices, and large and mid-sized businesses must issue them. SMEs and micro-businesses must issue and e-report from 1 September 2027, through approved platforms.</p>
<h3>Spain</h3>
<p>Two reforms: Verifactu billing software rules (1 January 2027 for companies, 1 July 2027 for autónomos) and Crea y Crece B2B e-invoicing (reported 6 October 2027 for turnover above €8 million, 6 October 2028 for others). See Spain e-invoicing and Verifactu.</p>
<h3>Poland</h3>
<p>KSeF became mandatory in 2026. The temporary exemption for the smallest businesses ends on 1 January 2027, and administrative penalties are reported to apply from 2027; confirm with the Ministry of Finance.</p>
<h3>Croatia</h3>
<p>Fiscalization 2.0 covers VAT-registered businesses since 1 January 2026 and non-VAT-registered businesses from 1 January 2027. See Croatia e-invoicing.</p>
<h3>Slovakia</h3>
<p>Parliament approved the e-invoicing law in December 2025, with domestic B2B e-invoicing and reporting from 1 January 2027. Cross-border obligations are expected to align with ViDA in 2030.</p>
<h3>Latvia and Estonia</h3>
<p>Latvia has required e-invoices for public procurement since 2026 and is reported to have deferred its B2B mandate to 2028. Estonia lets buyers request e-invoices and has signalled a wider mandate; check its status before planning.</p>

<h2>Middle East and Asia: 2027 deadlines</h2>
<ul>
<li><strong>Saudi Arabia:</strong> Wave 25 taxpayers (above SAR 187,500) must integrate with Fatoora by 1 February 2027.</li>
<li><strong>UAE:</strong> Peppol-based model with accredited service providers; reported dates are 1 January 2027 for revenue of AED 50 million or more and 1 July 2027 for others.</li>
<li><strong>Oman:</strong> Fawtara is being phased in from 2026, with later phases reported for 2027 and 2028.</li>
<li><strong>Malaysia:</strong> Phase 4 is in force, with a relaxation period reported extended to 31 December 2027.</li>
<li><strong>India:</strong> Not a 2027 change, but taxpayers with aggregate turnover of ₹10 crore or more must report invoices to the IRP within 30 days. Our India e-invoice limit guide has the details.</li>
</ul>

<h2>What about the UK, US and other countries without a mandate?</h2>
<p>Not every major economy has joined. As of October 2026:</p>
<ul>
<li><strong>United Kingdom:</strong> no B2B e-invoicing mandate yet. The government has consulted on e-invoicing and signalled plans to mandate it for VAT invoices later in the decade, but businesses can keep sending PDF invoices. UK sole traders do need to watch Making Tax Digital for Income Tax, which is about digital records, not invoice formats.</li>
<li><strong>United States:</strong> no federal B2B mandate. A voluntary, business-led e-invoicing framework exists and some public buyers require electronic submission, but a PDF from a tool like our <a href="/invoice-generator">free invoice generator</a> is still standard.</li>
<li><strong>Australia and New Zealand:</strong> Peppol is widely used and encouraged, especially for government suppliers, but B2B use is not generally mandatory.</li>
<li><strong>Pakistan:</strong> the FBR requires certain sales tax registered businesses to integrate with its e-invoicing system; our FBR e-invoicing guide covers who is affected.</li>
</ul>
<p>"No mandate" does not mean "no change". Large buyers in these countries increasingly expect structured invoices or portal uploads, so check your customers' supplier requirements as well as the law.</p>

<h2>How to work out which e-invoicing mandates apply to you</h2>
<ol>
<li><strong>List where you are established and VAT-registered.</strong> Mandates mostly follow establishment, not where your customer is.</li>
<li><strong>List where your business customers are.</strong> Domestic B2B sales in a mandate country are the core scope.</li>
<li><strong>Check thresholds.</strong> Germany (€800,000), Spain (€8 million), Saudi Arabia (revenue waves) and the UAE (AED 50 million) use size tests.</li>
<li><strong>Separate B2C and cross-border.</strong> These are usually outside B2B mandates until ViDA in 2030.</li>
<li><strong>Note client requests.</strong> Even where you are out of scope, large buyers may require Peppol or a portal.</li>
</ol>

<h2>Worked example: a design studio with clients in four countries</h2>
<p>A design studio established in Germany, with 2026 turnover of €620,000, sells to:</p>
<table><thead><tr><th>Customer location</th><th>2026 sales (€)</th><th>Share</th><th>Mandate in 2027?</th></tr></thead><tbody>
<tr><td>German businesses</td><td>372,000</td><td>60%</td><td>Not yet: turnover under €800,000, so from 1 January 2028</td></tr>
<tr><td>French businesses</td><td>124,000</td><td>20%</td><td>No: French mandate covers French-established businesses</td></tr>
<tr><td>Spanish businesses</td><td>62,000</td><td>10%</td><td>No: same logic</td></tr>
<tr><td>UK businesses</td><td>62,000</td><td>10%</td><td>No UK mandate</td></tr>
<tr><td><strong>Total</strong></td><td><strong>620,000</strong></td><td><strong>100%</strong></td><td></td></tr>
</tbody></table>
<p>The shares: 372,000 ÷ 620,000 = 60%; 124,000 ÷ 620,000 = 20%; 62,000 ÷ 620,000 = 10% each. In 2027 the studio can keep issuing PDFs for every sale, but must already receive e-invoices in Germany and has 2027 to prepare for German B2B issuing in 2028. Its French and Spanish clients will be receiving e-invoices from their domestic suppliers, so some may ask the studio for a structured invoice too. From 1 July 2030, ViDA will bring the intra-EU sales into scope.</p>

<h2>Common mistakes when tracking mandates</h2>
<ul>
<li><strong>Reading old trackers.</strong> Spain, Greece, Poland and Belgium all changed dates in the last two years.</li>
<li><strong>Assuming customer location decides scope.</strong> It is usually your establishment and the domestic nature of the sale.</li>
<li><strong>Treating a PDF as an e-invoice.</strong> It is not, under any of these mandates.</li>
<li><strong>Forgetting receiving obligations.</strong> Germany and France require receiving before issuing.</li>
</ul>

<h2>2027 e-invoicing checklist</h2>
<ul>
<li>Map each entity's establishment and VAT registrations</li>
<li>Check size thresholds against 2026 figures</li>
<li>Diary each relevant deadline from the table above</li>
<li>Pick software or a provider that covers all your mandate countries</li>
<li>Keep a PDF workflow for out-of-scope invoices, such as our <a href="/invoice-generator">free invoice generator</a></li>
<li>Review again in early 2027; dates will move</li>
</ul>

<h2>Next step</h2>
<p>Pick the one or two countries in this list where you are established and read the full guide for each. Then look ahead to 2030 with our explainer on ViDA (VAT in the Digital Age), which will bring cross-border EU invoices into the same system.</p>
`,
  },
];
