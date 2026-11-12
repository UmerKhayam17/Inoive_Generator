import type { PostDraft } from "../blog";

export const QUOTATIONS_2026_E_POSTS: PostDraft[] = [
  {
    slug: "solar-panel-quotation-format",
    title: "Solar Panel Quotation Format: Sample, Fields and Pricing",
    description:
      "Solar panel quotation format with a filled 3.3 kWp sample: module and inverter specs, GST lines, subsidy notes, payment stages and key terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "solar-installation-invoice-template",
      "electrical-estimate-template",
      "quotation-terms-and-conditions",
    ],
    faqs: [
      {
        q: "What should a solar panel quotation include?",
        a: "A solar quotation should list the system size in kWp, the module brand, model, wattage and quantity, the inverter make and capacity, the mounting structure type, cabling and protection devices, installation and commissioning, net metering or grid connection work, taxes, the total price, a payment schedule, warranties, the expected completion time and how long the price is valid. An estimated annual generation figure is also useful, as long as it is clearly marked as an estimate.",
      },
      {
        q: "Should the subsidy be deducted on a solar quotation?",
        a: "Only if the scheme actually pays the installer. Under India's PM Surya Ghar scheme, for example, the central subsidy is released to the consumer after the system is installed and inspected, so the quote should show the full price payable to you and list the expected subsidy separately as information. Deducting it from your total makes the customer think they owe you less than they do.",
      },
      {
        q: "How long should a solar quotation be valid?",
        a: "Most installers keep solar quotes valid for 7 to 30 days because module and inverter prices move with supply, exchange rates and tax changes. If you quote for longer, add a clause that equipment prices may be revised if the supplier price changes before the customer pays the advance. State the validity date in the header so nobody has to calculate it.",
      },
      {
        q: "Is the 30% federal solar tax credit still available in the US?",
        a: "Not for new home systems. The IRS has said the section 25D residential clean energy credit is not allowed for expenditures made after December 31, 2025, and an expenditure counts as made when installation is completed. Residential installers should remove credit-based savings claims from new quotations. Business-owned systems fall under different credits with their own rules, so check current IRS guidance or a tax professional.",
      },
      {
        q: "What is the difference between a solar quotation and a solar invoice?",
        a: "A quotation is an offer: it proposes a system and price that the customer can accept or decline. An invoice is a demand for payment after the customer has agreed, usually raised at each payment stage such as advance, material delivery and commissioning. Once the quote is accepted, reuse the same line items on your invoices so the numbers match exactly.",
      },
      {
        q: "Can I write a solar quotation in Excel or as a PDF?",
        a: "Yes. Many installers keep a spreadsheet for the system calculation and send the customer a PDF quotation so the layout and prices cannot be edited. Whatever tool you use, keep the same structure every time: customer and site details, system summary, itemized price table, taxes, subsidy note, payment stages, warranties and validity.",
      },
    ],
    content: `
<p>A solar panel quotation is the document an installer sends before any work starts, setting out the proposed system, every component, the installation work, taxes and the final price. Customers usually collect two or three of them, so a clear solar panel quotation format that lets them compare like with like often decides who gets the job. This guide shows the fields to include, a filled-in sample for a 3.3 kWp rooftop system, and the mistakes that cause disputes later.</p>

<p>The general rules for quotes apply here too (if you want the basics, see our <a href="/blog/quotation-format">general quotation format guide</a>), but solar adds technical detail that buyers now expect to see in writing: panel wattage, inverter capacity, structure height and who handles the grid connection.</p>

<h2>What a solar quotation needs to show</h2>

<p>Solar buyers compare quotes line by line. If one installer lists "5 kW system, all inclusive" and another lists every component with a brand and model, the detailed quote looks more trustworthy even when it costs more. Build your template around these sections.</p>

<h3>Header and customer details</h3>
<ul>
  <li><strong>Your business details:</strong> trading name, address, phone, email, and any tax or registration number that applies (for example GSTIN in India).</li>
  <li><strong>Quotation number and date:</strong> a unique reference such as SQ-2026-114 so revisions can be tracked. Our guide to <a href="/blog/quotation-number-format">quotation number formats</a> covers revision suffixes like R1 and R2.</li>
  <li><strong>Valid until:</strong> a specific date, not just "30 days".</li>
  <li><strong>Customer and site:</strong> name, installation address, electricity consumer number or meter number, sanctioned load and roof type (RCC flat, tin shed, tiled).</li>
</ul>

<h3>System summary</h3>
<p>Put a short summary box above the price table so the customer sees the essentials at a glance:</p>
<ul>
  <li>System type: on-grid, off-grid or hybrid</li>
  <li>Capacity in kWp (DC) and inverter capacity in kW (AC)</li>
  <li>Number and wattage of panels, for example 6 x 550 Wp</li>
  <li>Estimated annual generation, clearly labeled as an estimate</li>
  <li>Roof area required, in square feet or square meters</li>
</ul>

<h3>Itemized price table</h3>
<p>List each component with make, model or specification, quantity, unit price and amount. Separate equipment from services, because in many countries they are taxed differently and customers want to see labor costs on their own. Typical lines are modules, inverter, mounting structure, DC and AC cables, junction boxes, earthing and lightning protection, installation and commissioning, and grid connection or net metering paperwork.</p>

<h3>Commercial terms</h3>
<p>Payment stages, delivery and installation timeline, warranties (product and performance), what is excluded, and how long the price holds. Our article on <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> has wording you can adapt.</p>

<h2>Solar panel quotation format: filled-in sample</h2>

<p>The example below is a 3.3 kWp on-grid rooftop system for a house in India. Prices are illustrative only and will differ by city, brand and month. The tax split assumes 5% GST on solar equipment and 18% on installation services, which is a simplification; contracts that bundle supply and installation can be treated as a single composite supply with its own valuation rules, so confirm the treatment with your tax adviser.</p>

<table>
  <thead>
    <tr><th>#</th><th>Description</th><th>Qty</th><th>Rate (INR)</th><th>Amount (INR)</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Monocrystalline solar module, 550 Wp, 25-year performance warranty</td><td>6</td><td>15,500</td><td>93,000</td></tr>
    <tr><td>2</td><td>On-grid string inverter, 3 kW, single phase, with Wi-Fi monitoring</td><td>1</td><td>38,000</td><td>38,000</td></tr>
    <tr><td>3</td><td>Hot-dip galvanized elevated mounting structure (per kWp)</td><td>3.3</td><td>7,000</td><td>23,100</td></tr>
    <tr><td>4</td><td>DC and AC cables, MC4 connectors, ACDB/DCDB, earthing kit, lightning arrester</td><td>1 lot</td><td>18,500</td><td>18,500</td></tr>
    <tr><td>5</td><td>Installation, testing and commissioning</td><td>1</td><td>15,000</td><td>15,000</td></tr>
    <tr><td>6</td><td>Net metering application and DISCOM liaison</td><td>1</td><td>4,000</td><td>4,000</td></tr>
    <tr><td></td><td><strong>Subtotal</strong></td><td></td><td></td><td><strong>191,600</strong></td></tr>
    <tr><td></td><td>GST 5% on equipment (lines 1-4: 172,600)</td><td></td><td></td><td>8,630</td></tr>
    <tr><td></td><td>GST 18% on services (lines 5-6: 19,000)</td><td></td><td></td><td>3,420</td></tr>
    <tr><td></td><td><strong>Total payable to installer</strong></td><td></td><td></td><td><strong>203,650</strong></td></tr>
  </tbody>
</table>

<p>Check the math before sending: 6 x 15,500 = 93,000; 3.3 x 7,000 = 23,100; equipment lines add to 172,600 and services to 19,000, giving a subtotal of 191,600. Tax is 172,600 x 5% = 8,630 plus 19,000 x 18% = 3,420, so the total is 203,650.</p>

<h3>Subsidy note (shown below the total, not deducted from it)</h3>
<p>Under India's PM Surya Ghar scheme, the central financial assistance for homes is Rs 30,000 per kW for the first 2 kW and Rs 18,000 for the third kW, capped at Rs 78,000 for systems of 3 kW and above, according to the <a href="https://solar.delhi.gov.in/page/central-subsidy" target="_blank" rel="noopener noreferrer">Delhi government solar portal</a>. Because that money is released to the household after inspection, the quotation above shows the full 203,650 payable to the installer and adds a separate line: "Expected central subsidy, credited to customer after commissioning: Rs 78,000 (subject to scheme approval). Effective net cost: Rs 125,650." Some states add their own top-up, so check before mentioning one.</p>

<h3>Generation estimate</h3>
<p>A common rule of thumb in much of India is 4 to 5 units per kWp per day on average. At 4 units, 3.3 kWp produces about 13.2 units a day, or roughly 4,800 units a year (13.2 x 365 = 4,818). Label this "estimated, depends on shading, orientation, weather and maintenance" so it cannot be read as a guarantee.</p>

<h3>Payment schedule</h3>
<table>
  <thead><tr><th>Stage</th><th>Share</th><th>Amount (INR)</th></tr></thead>
  <tbody>
    <tr><td>Advance on order confirmation</td><td>40%</td><td>81,460</td></tr>
    <tr><td>On delivery of modules and inverter to site</td><td>50%</td><td>101,825</td></tr>
    <tr><td>On commissioning and net meter installation</td><td>10%</td><td>20,365</td></tr>
    <tr><td><strong>Total</strong></td><td>100%</td><td><strong>203,650</strong></td></tr>
  </tbody>
</table>
<p>Each stage becomes its own invoice once the customer accepts. Our guides to <a href="/blog/deposit-invoice">billing the advance as a deposit invoice</a> and to <a href="/blog/progress-billing">progress billing by stage</a> explain how to reference the quotation on each one.</p>

<h2>How to write a solar quotation step by step</h2>
<ol>
  <li><strong>Survey the site first.</strong> Record roof dimensions, orientation, shading from trees or water tanks, the sanctioned load and the last 12 months of electricity bills. A quote based on a phone call alone tends to change later, which annoys customers.</li>
  <li><strong>Size the system.</strong> Divide annual consumption by expected annual generation per kWp. A household using 4,500 units a year at roughly 1,460 units per kWp per year needs about 3.1 kWp, so 3.3 kWp (six 550 Wp panels) is a sensible match.</li>
  <li><strong>Choose and name the components.</strong> Write the brand and model. "Tier 1 panels" is vague; "550 Wp mono PERC, brand X, model Y" is checkable.</li>
  <li><strong>Price equipment and labor separately.</strong> This keeps the tax lines correct and lets the customer see what installation costs.</li>
  <li><strong>Add taxes and state the total.</strong> Show the rate and the taxable base for each tax line.</li>
  <li><strong>Explain incentives without promising them.</strong> Note who receives any subsidy, when, and that it depends on approval.</li>
  <li><strong>Set payment stages, timeline and validity.</strong> For example: installation within 15 working days of advance and material availability; quote valid for 15 days.</li>
  <li><strong>List warranties and exclusions.</strong> Module product and performance warranty as per manufacturer, inverter warranty, your workmanship warranty, and exclusions such as civil work, meter charges levied by the utility, and roof waterproofing.</li>
</ol>

<h2>Variations by market</h2>

<h3>India</h3>
<p>Quotes usually show GSTIN, the DISCOM name and the consumer number, because net metering and subsidy applications are tied to them. GST on solar devices was cut to 5% from September 22, 2025, under the rate changes covered in our <a href="/blog/gst-2-0-new-gst-rates">GST 2.0 rate guide</a>. Mention whether the modules use domestically manufactured cells if the customer is applying for a scheme that requires them.</p>

<h3>United States</h3>
<p>Residential quotes used to lead with the 30% federal credit. The IRS <a href="https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb" target="_blank" rel="noopener noreferrer">FAQs on the 2025 law changes</a> say the section 25D credit is not allowed for expenditures made after December 31, 2025, with the expenditure treated as made when installation is completed. Remove that saving from residential templates, quote in dollars per watt as well as the total (for example $16,500 for a 6 kW system is $2.75 per watt), and note any state or utility rebates only where you have confirmed they are still open. Sales tax treatment of solar equipment varies by state.</p>

<h3>Pakistan and other markets</h3>
<p>Quotations are commonly in PKR with panel prices per watt, a separate inverter line (often hybrid with battery), and a note on net metering application through the local distribution company. Net metering rules have been revised in several countries recently, so describe the expected arrangement in general terms and avoid promising a specific buyback rate.</p>

<p>This section is general information, not tax or legal advice. Incentive rules change, so check the current position with the relevant authority before quoting savings.</p>

<h2>Checklist before you send a solar quotation</h2>
<ul>
  <li>System size in kWp matches the number of panels times their wattage (6 x 550 Wp = 3.3 kWp).</li>
  <li>Inverter capacity suits the array and the sanctioned load, and the phase (single or three) is stated.</li>
  <li>Every tax line shows its rate and the amount it is charged on.</li>
  <li>The subsidy, if any, is shown as information and not deducted from the amount payable to you.</li>
  <li>Payment stages add up to exactly 100% of the total.</li>
  <li>Validity date, timeline, warranties and exclusions are all present.</li>
  <li>The generation estimate is labeled as an estimate.</li>
</ul>
<p>A two-minute check against this list catches most of the errors that make customers lose confidence in a quote, such as a 3 kW system priced with five panels or payment stages that add up to 110%.</p>

<h2>Common mistakes on solar quotations</h2>
<ul>
  <li><strong>Showing only a lump sum.</strong> Customers cannot compare it, and you cannot easily revise one component.</li>
  <li><strong>Deducting a subsidy you will not receive.</strong> If the customer receives the subsidy, your invoice total must still match the full price.</li>
  <li><strong>Overstating generation.</strong> Use conservative figures and say they are estimates.</li>
  <li><strong>Leaving out structure height and type.</strong> Elevated structures cost more than flush mounts, and this is a frequent source of "the other installer was cheaper" arguments.</li>
  <li><strong>No validity date.</strong> Module prices can move within weeks.</li>
  <li><strong>Vague warranty wording.</strong> Separate the manufacturer's warranty from your own workmanship warranty and give a period for each.</li>
</ul>

<h2>From quotation to invoice</h2>
<p>When the customer signs, copy the accepted line items into your first stage invoice and reference the quotation number. Our <a href="/blog/solar-installation-invoice-template">solar installation invoice template</a> shows how to bill deposits and the final payment, and the <a href="/blog/electrical-estimate-template">electrical estimate template</a> is useful if you also quote for wiring upgrades or a new distribution board.</p>

<p>You can build the quotation itself in our <a href="/invoice-generator">free invoice generator</a>: change the document title to "Quotation", add your component lines and tax rates, and download a clean PDF. There is no sign-up, and the same details can be turned into the advance invoice once the customer says yes.</p>
`,
  },
  {
    slug: "cctv-installation-quotation-format",
    title: "CCTV Installation Quotation Format: Sample and Checklist",
    description:
      "CCTV installation quotation format with a filled 8-camera sample: cameras, NVR, storage days, cabling, labor, tax, warranty and dispute-proof terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "av-installation-invoice-template",
      "electrical-estimate-template",
      "quotation-letter-format",
    ],
    faqs: [
      {
        q: "How do you write a quotation for CCTV installation?",
        a: "Start with a site survey, then list each camera with type, resolution and location, the recorder (NVR or DVR) and hard drive size, cabling by meter, power supply or PoE switch, accessories, labor, configuration and remote viewing setup. Add tax, the total, payment terms, a validity date, warranty periods and exclusions such as civil work or internet charges. Send it as a PDF with a unique quotation number.",
      },
      {
        q: "How do I calculate storage for a CCTV quotation?",
        a: "Multiply the bitrate of each camera by the recording hours and number of days you need to keep footage. A 4 MP camera recording continuously with H.265 compression at about 2 Mbps uses roughly 21.6 GB per day. Eight such cameras use about 173 GB per day, so a 4 TB drive keeps around 23 days. Actual use depends on scene activity, compression and motion-only settings.",
      },
      {
        q: "Should cabling be quoted per meter or as a lump sum?",
        a: "Per meter is safer for both sides. Estimate the run lengths during the survey and quote a rate per meter, then state that the final bill will reflect the actual length used. A lump sum works only for small, simple jobs where you can measure exactly. Either way, list the cable type, such as Cat6 for IP cameras or RG59 with power for analog systems.",
      },
      {
        q: "What warranty should a CCTV quotation mention?",
        a: "State the manufacturer warranty for each main item, commonly one to three years for cameras and recorders, and separately your own workmanship warranty on the installation, for example 12 months on cabling and terminations. Explain what is not covered, such as lightning damage, power surges, physical damage and hard drives treated as consumables if that is your policy.",
      },
      {
        q: "Do I need permission to install CCTV for a business?",
        a: "Rules vary by country. In the UK, businesses using CCTV must follow data protection law, which means having a clear purpose, displaying signs and keeping footage only as long as needed. Some countries also license security staff who monitor public-space CCTV under contract. Your quotation can recommend signage, but the legal duties sit with the system owner, so suggest they check local rules.",
      },
    ],
    content: `
<p>A CCTV installation quotation lists the cameras, recorder, storage, cabling and labor you will provide for a specific site, with prices, taxes and the terms under which you will do the work. Because security buyers often know little about resolution or storage, the quote doubles as a short technical proposal: it should explain what the customer gets as well as what it costs. Below is a CCTV installation quotation format you can copy, a filled-in 8-camera sample, and the details that most often cause disputes.</p>

<h2>Fields every CCTV quotation should include</h2>

<h3>Header</h3>
<ul>
  <li>Your business name, address, contact details and tax registration number</li>
  <li>Quotation number, issue date and "valid until" date (see our <a href="/blog/quotation-number-format">quotation numbering guide</a>)</li>
  <li>Customer name, site address and contact person on site</li>
  <li>Site survey date and who carried it out</li>
</ul>

<h3>System summary</h3>
<p>A short paragraph or box above the price table: number of cameras (indoor and outdoor), camera technology (IP or analog HD), resolution, recorder type and channels, storage capacity and the expected retention period, and whether remote viewing on a mobile app is included. One line such as "8 x 4 MP IP cameras, 8-channel PoE NVR, 4 TB storage, approx. 20-25 days continuous recording" tells the customer most of what they need.</p>

<h3>Itemized equipment and labor</h3>
<p>Each line should give the item, specification, quantity, unit price and amount. Separate equipment, materials and labor. For cameras, mention lens or field of view, night vision range and weather rating (for example IP67) for outdoor units.</p>

<h3>Terms</h3>
<p>Payment schedule, timeline, warranty, exclusions, and what happens if cable runs turn out longer than surveyed. If you send a covering letter with the quote, our <a href="/blog/quotation-letter-format">quotation letter format</a> shows how to keep it short.</p>

<h2>CCTV installation quotation format: sample</h2>

<p>The sample below is for a small warehouse office in the US, priced in dollars. Figures are illustrative, not market rates.</p>

<p><strong>Quotation No:</strong> CQ-2026-031 &nbsp; <strong>Date:</strong> November 12, 2026 &nbsp; <strong>Valid until:</strong> December 12, 2026<br>
<strong>Customer:</strong> Riverside Storage LLC, 41 Mill Road<br>
<strong>Scope:</strong> 8-camera IP system, 3 indoor and 5 outdoor, PoE recorder, 4 TB storage, remote viewing setup</p>

<table>
  <thead>
    <tr><th>#</th><th>Description</th><th>Qty</th><th>Unit price ($)</th><th>Amount ($)</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>4 MP IP turret camera, 2.8 mm lens, 30 m IR, IP67 (outdoor)</td><td>5</td><td>95.00</td><td>475.00</td></tr>
    <tr><td>2</td><td>4 MP IP dome camera, 2.8 mm lens, vandal resistant (indoor)</td><td>3</td><td>85.00</td><td>255.00</td></tr>
    <tr><td>3</td><td>8-channel NVR with 8 built-in PoE ports</td><td>1</td><td>240.00</td><td>240.00</td></tr>
    <tr><td>4</td><td>4 TB surveillance-grade hard drive</td><td>1</td><td>110.00</td><td>110.00</td></tr>
    <tr><td>5</td><td>Cat6 outdoor-rated cable (per ft, estimated)</td><td>650</td><td>0.45</td><td>292.50</td></tr>
    <tr><td>6</td><td>Junction boxes, RJ45 connectors, conduit and clips</td><td>1 lot</td><td>135.00</td><td>135.00</td></tr>
    <tr><td>7</td><td>Small UPS for NVR and network equipment</td><td>1</td><td>95.00</td><td>95.00</td></tr>
    <tr><td>8</td><td>Installation labor, 2 technicians (hours)</td><td>14</td><td>75.00</td><td>1,050.00</td></tr>
    <tr><td>9</td><td>Configuration, motion zones, mobile app setup and handover training</td><td>1</td><td>150.00</td><td>150.00</td></tr>
    <tr><td></td><td><strong>Subtotal</strong></td><td></td><td></td><td><strong>2,802.50</strong></td></tr>
    <tr><td></td><td>Sales tax 7% on equipment and materials (lines 1-7: 1,602.50)</td><td></td><td></td><td>112.18</td></tr>
    <tr><td></td><td><strong>Total</strong></td><td></td><td></td><td><strong>2,914.68</strong></td></tr>
  </tbody>
</table>

<p>The math: equipment and materials are 475 + 255 + 240 + 110 + 292.50 + 135 + 95 = 1,602.50. Labor and configuration are 1,050 + 150 = 1,200. Subtotal 2,802.50. Tax at 7% on the taxable part is 112.175, rounded to 112.18. Whether labor is taxable depends on the state, which is why the tax line names its base; our guide to <a href="/blog/sales-tax-on-services-by-state">sales tax on services by state</a> covers this.</p>

<p><strong>Payment:</strong> 50% on acceptance ($1,457.34), balance on handover ($1,457.34).<br>
<strong>Timeline:</strong> 2 working days on site, scheduled within 10 days of deposit.<br>
<strong>Cable adjustment:</strong> cable is billed at the rate above for actual footage used; we will tell you before exceeding 750 ft.</p>

<h2>Working out the numbers</h2>

<h3>Storage and retention</h3>
<p>Customers often ask "how many days will it record?" Answer it in the quote. A 4 MP camera using H.265 at about 2 Mbps continuous produces 2 megabits x 86,400 seconds = 172,800 megabits a day, which is 21,600 MB or about 21.6 GB. Eight cameras produce about 173 GB a day, so a 4 TB drive (about 4,000 GB) holds roughly 23 days. Motion-only recording stretches that; busy scenes and higher bitrates shorten it. Write the result as an approximate range.</p>

<h3>Cabling</h3>
<p>Walk every run during the survey and add 10 to 15% for routing around obstacles. Quote cable per foot or meter and say so. PoE over Cat6 is reliable to about 100 meters (328 ft) per run; longer runs need a switch or extender, which should appear as its own line.</p>

<h3>Labor</h3>
<p>Estimate time per camera (mounting, drilling, termination, aiming) plus time for the recorder, configuration and handover. In the sample, 8 cameras at about 1.5 hours each with two people, plus setup, comes to 14 technician hours. For the wider question of markups on parts, see <a href="/blog/materials-markup">materials markup rates</a>, and for billing the finished job, our <a href="/blog/labor-and-materials-invoice">labor and materials invoice guide</a>.</p>

<h2>How to prepare the quote, step by step</h2>
<ol>
  <li><strong>Survey and agree coverage goals.</strong> Entrances, parking, cash points, stock areas. Mark each camera location on a simple floor plan you can attach.</li>
  <li><strong>Choose camera types per location.</strong> Wide lenses for rooms, varifocal or higher resolution for gates and number plates.</li>
  <li><strong>Size the recorder and storage</strong> using the retention the customer needs.</li>
  <li><strong>Measure cable runs</strong> and decide on conduit, trunking or open clips.</li>
  <li><strong>Estimate labor hours</strong> including any work at height or after-hours access.</li>
  <li><strong>Add tax correctly</strong> on the right base.</li>
  <li><strong>Write terms:</strong> deposit, schedule, cable adjustment, warranty, exclusions, validity.</li>
  <li><strong>Attach the camera plan</strong> and send the quotation as a PDF.</li>
</ol>

<h2>Writing the scope so customers understand it</h2>
<p>Most customers buying CCTV are not technical, so the scope section should translate specifications into outcomes. Instead of only "4 MP, 2.8 mm, 30 m IR", add a plain line under each camera group: "covers the full width of the loading bay; faces identifiable at about 5 m, including at night." If a customer expects to read number plates at the gate, say whether the quoted camera can do it, and if not, offer an upgrade line with a varifocal or plate-recognition camera at its own price.</p>
<p>Attach a simple plan showing each camera number, its position and its approximate field of view. When the customer later asks why a corner is not covered, the plan they approved answers the question. It also makes the handover easier, because the camera numbers on the plan match the channel names on the recorder.</p>
<h3>Optional lines that win jobs</h3>
<p>Listing a few optional extras below the main total lets the customer upgrade without asking for a new quote:</p>
<ul>
  <li>Larger hard drive for longer retention, for example 8 TB instead of 4 TB, with the extra cost and the new approximate number of days</li>
  <li>Extra monitor at reception for live viewing</li>
  <li>Warning signage pack</li>
  <li>Annual maintenance visit</li>
  <li>Extended warranty on the recorder</li>
</ul>
<p>Keep optional items outside the main total and mark them clearly so the customer does not think they are included. If they accept one, issue a revised quote with a new revision number before starting work.</p>

<h2>Variations you may need</h2>

<h3>India and Pakistan</h3>
<p>Quotations are usually in rupees with tax shown per line or on the total (GST in India; provincial sales tax on services and federal sales tax on goods can both be relevant in Pakistan). Analog HD (DVR) systems are still common for budget jobs, so specify clearly whether you are quoting IP or analog. Mention power backup, since outages affect recording.</p>

<h3>UK</h3>
<p>Quote prices with VAT shown separately if you are registered. Recommend signage and short footage retention in the proposal, because businesses using CCTV have data protection duties. If you also offer monitoring of public-space CCTV under contract, the operators may need a licence; the government page <a href="https://www.gov.uk/guidance/find-out-if-you-need-an-sia-licence" target="_blank" rel="noopener noreferrer">find out if you need an SIA licence</a> explains which roles are covered. This is general information, not legal advice.</p>

<h3>Maintenance contracts</h3>
<p>Offer an optional annual maintenance line (for example two visits a year to clean lenses, check recording and update firmware) priced separately so the customer can accept or decline it without changing the main total.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>"8 cameras, complete, $2,500"</strong> with no specifications. The customer cannot compare it, and you have no protection if they expected 4K.</li>
  <li><strong>No retention estimate.</strong> The first complaint after a theft is usually "it only kept a week".</li>
  <li><strong>Fixed cable price with no adjustment clause.</strong> One hidden obstruction can wipe out your margin.</li>
  <li><strong>Mixing manufacturer and installer warranties.</strong> Spell out each.</li>
  <li><strong>Forgetting the internet and app setup.</strong> If remote viewing depends on the customer's router or data plan, say so.</li>
</ul>

<p>For related trades, our <a href="/blog/av-installation-invoice-template">AV installation invoice template</a> covers billing for similar low-voltage work, the <a href="/blog/electrical-estimate-template">electrical estimate template</a> helps when the job needs new power points, and our <a href="/blog/workmanship-warranty-template">workmanship warranty template</a> gives wording for your installation guarantee.</p>

<p>When you are ready to send it, open our <a href="/invoice-generator">free invoice generator</a>, title the document "Quotation", add your camera and labor lines, set the tax rate and save it as a PDF. No account is needed, and the same lines can become your deposit invoice when the customer accepts.</p>
`,
  },
  {
    slug: "event-management-quotation-format",
    title: "Event Management Quotation Format: Sample and Tips",
    description:
      "Event management quotation format with a 150-guest sample: decor, AV, staffing, management fee, deposit schedule and cancellation terms that hold up.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "event-planner-invoice-template",
      "catering-quotation-format",
      "event-venue-invoice-template",
    ],
    faqs: [
      {
        q: "What is included in an event management quotation?",
        a: "An event quotation covers the event details (type, date, venue, guest count), each service with quantity and price, such as decor, sound and lighting, staging, staffing and entertainment, plus the planner's management fee, any third-party costs passed through, taxes, a deposit and payment schedule, cancellation and change terms, and the date the quote expires. A short summary of what the client gets on the day helps them approve it quickly.",
      },
      {
        q: "How do event managers charge for their services?",
        a: "Common methods are a flat fee, a percentage of the total event budget (often in the 10 to 20% range), an hourly rate for consultations and partial planning, or a markup on vendor services. Many use a combination: a fixed planning fee plus vendor costs at cost or with a stated markup. Whichever you use, show it as its own line so the client can see what they pay you versus suppliers.",
      },
      {
        q: "How much deposit should an event quotation ask for?",
        a: "Many planners ask for 25 to 50% when the client accepts, because they need to book venues and suppliers who also want deposits. A typical schedule is a deposit on signing, a second payment 30 days before the event and the balance a week before or on the day. State whether each payment is refundable and on what conditions.",
      },
      {
        q: "Should the guest count be fixed on an event quotation?",
        a: "Quote on an estimated count and say when the final number is due, often 7 to 14 days before the event. Explain that per-head items such as catering, chairs and favors will be adjusted to the confirmed number, and whether you charge for guaranteed numbers even if fewer people attend. This avoids arguments when attendance changes.",
      },
      {
        q: "Can I convert an event quotation into an invoice?",
        a: "Yes. Once the client accepts, create a deposit invoice that references the quotation number and the accepted total, then issue stage invoices for later payments. The final invoice should reconcile everything: the original quote, approved changes, guest count adjustments and payments already received, ending with the balance due.",
      },
    ],
    content: `
<p>Picture a client who has asked three event companies to price a 150-guest product launch. Two send a single page that says "Event package: $14,000". The third sends a quotation that breaks the event into venue setup, decor, sound and light, staffing and the planner's fee, with a payment schedule and clear cancellation terms. The third usually wins, even at a higher price. This guide gives you an event management quotation format built that way, with a worked sample and the terms that protect you when plans change.</p>

<h2>What an event management quotation should contain</h2>

<h3>Event details</h3>
<ul>
  <li>Client name, company and contact person</li>
  <li>Event type (conference, launch, wedding, gala, corporate dinner)</li>
  <li>Date, start and end times, setup and teardown windows</li>
  <li>Venue name and address, or "venue to be confirmed"</li>
  <li>Estimated guest count and the date by which it must be finalized</li>
</ul>

<h3>Quotation reference</h3>
<p>A quotation number, issue date and expiry date. Event pricing depends on supplier availability, so a 14 or 21-day validity period is common. Our guide to <a href="/blog/quotation-validity-period">quotation validity periods</a> explains how to word it.</p>

<h3>Itemized services</h3>
<p>Group services into sections: venue and setup, decor and floral, audio-visual, catering (often quoted separately; see our <a href="/blog/catering-quotation-format">catering quotation format</a>), entertainment, staffing, logistics, and the management fee. Give each line a quantity and a unit (per hour, per person, per item, per day).</p>

<h3>Commercial terms</h3>
<p>Deposit and payment stages, what is refundable, change requests, final guest count deadline, overtime rates if the event runs late, damage responsibility, and force majeure. Our article on <a href="/blog/quotation-terms-and-conditions">terms and conditions for quotations</a> has clauses you can adapt.</p>

<h2>Event management quotation format: worked sample</h2>

<p><strong>Quotation:</strong> EVQ-2026-077 &nbsp; <strong>Issued:</strong> November 12, 2026 &nbsp; <strong>Valid until:</strong> November 26, 2026<br>
<strong>Event:</strong> Product launch evening, 150 guests, 6:00 pm to 10:30 pm, setup from 12:00 pm<br>
<strong>Venue:</strong> client-booked hotel ballroom (venue hire paid directly by client)</p>

<table>
  <thead>
    <tr><th>Section</th><th>Description</th><th>Qty</th><th>Unit price ($)</th><th>Amount ($)</th></tr>
  </thead>
  <tbody>
    <tr><td>Setup</td><td>Stage 16 x 8 ft with skirting and steps</td><td>1</td><td>1,200.00</td><td>1,200.00</td></tr>
    <tr><td>Setup</td><td>Branded backdrop wall, 20 x 8 ft, print and frame</td><td>1</td><td>950.00</td><td>950.00</td></tr>
    <tr><td>Decor</td><td>Cocktail table styling with linen and centerpiece</td><td>20</td><td>45.00</td><td>900.00</td></tr>
    <tr><td>Decor</td><td>Entrance floral arrangement</td><td>2</td><td>275.00</td><td>550.00</td></tr>
    <tr><td>AV</td><td>Sound system, 2 wireless mics, mixer and technician</td><td>1</td><td>1,400.00</td><td>1,400.00</td></tr>
    <tr><td>AV</td><td>LED screen 10 x 6 ft with operator</td><td>1</td><td>1,800.00</td><td>1,800.00</td></tr>
    <tr><td>AV</td><td>Stage and ambient lighting package</td><td>1</td><td>850.00</td><td>850.00</td></tr>
    <tr><td>Entertainment</td><td>DJ, 4 hours</td><td>1</td><td>900.00</td><td>900.00</td></tr>
    <tr><td>Staffing</td><td>Event hosts and registration staff (4 staff x 6 hours)</td><td>24</td><td>35.00</td><td>840.00</td></tr>
    <tr><td>Logistics</td><td>Transport, loading and teardown</td><td>1</td><td>600.00</td><td>600.00</td></tr>
    <tr><td></td><td><strong>Services subtotal</strong></td><td></td><td></td><td><strong>9,990.00</strong></td></tr>
    <tr><td>Fee</td><td>Event management and coordination, 15% of services</td><td></td><td></td><td>1,498.50</td></tr>
    <tr><td></td><td><strong>Total before tax</strong></td><td></td><td></td><td><strong>11,488.50</strong></td></tr>
  </tbody>
</table>

<p>The services add up to 1,200 + 950 + 900 + 550 + 1,400 + 1,800 + 850 + 900 + 840 + 600 = 9,990. The 15% management fee is 9,990 x 0.15 = 1,498.50, giving 11,488.50 before tax. Add tax only where it applies in your location and to the services that are taxable; event services are taxable in many places, but rules differ by state and country.</p>

<h3>Payment schedule</h3>
<table>
  <thead><tr><th>Stage</th><th>Due</th><th>Share</th><th>Amount ($)</th></tr></thead>
  <tbody>
    <tr><td>Booking deposit</td><td>On acceptance</td><td>40%</td><td>4,595.40</td></tr>
    <tr><td>Second payment</td><td>30 days before event</td><td>40%</td><td>4,595.40</td></tr>
    <tr><td>Balance</td><td>7 days before event</td><td>20%</td><td>2,297.70</td></tr>
  </tbody>
</table>

<p>Each stage becomes an invoice. Our <a href="/blog/deposit-invoice">deposit invoice guide</a> shows how to bill the first one so it references this quotation.</p>

<h2>How to price an event quotation</h2>
<ol>
  <li><strong>Gather a brief.</strong> Objectives, audience, guest count, budget range, must-haves and dates.</li>
  <li><strong>Collect supplier quotes</strong> for AV, decor, staging and entertainment, and note their deposit and cancellation terms, because yours must cover them.</li>
  <li><strong>Decide how you will charge.</strong> A percentage fee (as in the sample), a flat planning fee, or a markup on each supplier line. Do not hide a markup and also charge a percentage fee on top without saying so.</li>
  <li><strong>Add contingency.</strong> Many planners add a 5 to 10% contingency line or state that unforeseen costs will be quoted before they are incurred.</li>
  <li><strong>Set the payment schedule</strong> so you are never out of pocket to suppliers.</li>
  <li><strong>Write the change and cancellation terms.</strong> For example: cancellation more than 60 days before the event forfeits the deposit; within 30 days, 80% of the total is payable.</li>
  <li><strong>Send, then follow up</strong> a few days later while the client still has dates available.</li>
</ol>

<h2>Variations by event type and country</h2>

<h3>Weddings</h3>
<p>Wedding quotations are usually package-based (for example "full planning", "partial planning" and "day-of coordination") with optional add-ons. Show what each package includes in hours or visits. Our <a href="/blog/event-planner-invoice-template">event planner invoice template</a> covers how to bill retainers and vendor pass-throughs once booked.</p>

<h3>Corporate conferences</h3>
<p>Corporate clients often need a purchase order number on the quote and the invoice, and their procurement team may compare several bids line by line. Use per-day pricing for multi-day events and list delegate-related items per head.</p>

<h3>UK and VAT</h3>
<p>If you are VAT-registered in the UK, show VAT separately. The standard rate is 20%, according to the <a href="https://www.gov.uk/vat-rates" target="_blank" rel="noopener noreferrer">GOV.UK VAT rates page</a>, so the sample's 11,488.50 (in pounds) would carry 2,297.70 VAT for a total of 13,786.20. If you pass a supplier's cost through, consider whether you are acting as principal or agent, since that affects how VAT is charged; check with an accountant. This is general information, not tax advice.</p>

<h3>India and Pakistan</h3>
<p>Quotations often include venue, catering and decor in one package priced per head (for example a per-plate rate) plus fixed items like stage and lighting. Show the applicable GST or provincial sales tax on services as a separate line.</p>

<h2>Terms worth writing into every event quote</h2>
<p>Event plans change more than almost any other kind of job, so the terms section does a lot of work. These clauses cover most situations:</p>
<ul>
  <li><strong>Final numbers:</strong> "Final guest count to be confirmed 10 days before the event. Per-head items will be invoiced on the confirmed number or the actual attendance, whichever is higher."</li>
  <li><strong>Changes:</strong> "Changes requested after acceptance will be quoted in writing and added to the next payment stage once approved."</li>
  <li><strong>Overtime:</strong> "If the event runs beyond the agreed end time, staff and AV overtime will be charged at the rates shown in Appendix A, billed in 30-minute blocks."</li>
  <li><strong>Cancellation:</strong> a sliding scale, for example deposit forfeited if cancelled more than 60 days ahead, 50% of the total if cancelled 30 to 60 days ahead, and 80% within 30 days. Make sure the scale covers what you owe suppliers who will not refund you.</li>
  <li><strong>Damage and venue rules:</strong> the client is responsible for damage caused by guests, and the plan follows the venue's own rules on load-in times, noise and approved suppliers.</li>
  <li><strong>Third-party suppliers:</strong> whether you contract suppliers yourself or book them on the client's behalf, which affects who the supplier can chase if something goes unpaid.</li>
</ul>
<p>Put the key figures (deposit, cancellation scale, guest count deadline) on the quote itself rather than only in a separate contract. Clients read the quote; they often skim the contract.</p>

<h3>Presenting packages instead of line items</h3>
<p>Some planners prefer to show three options, such as Essential, Standard and Premium, with the items in each. That works well for weddings and private parties. Keep a line-item version for yourself so you know the margin in each package, and list what changes between packages so the client can see the difference at a glance.</p>

<h3>Pass-through costs and the client's own bookings</h3>
<p>In the sample, the client books and pays the venue directly, so venue hire does not appear in the total. Say this in a line above the table. If you pay a supplier on the client's behalf and rebill the cost, list it as a separate pass-through line with any handling fee shown, so the client never feels a markup was hidden inside a decor or AV figure.</p>

<h2>Mistakes that cost event planners money</h2>
<ul>
  <li><strong>No final guest count deadline.</strong> You end up paying for extra covers you cannot bill.</li>
  <li><strong>Deposits smaller than supplier deposits.</strong> Your deposit should at least cover what you must pay out early.</li>
  <li><strong>No overtime rate.</strong> If the event runs past 10:30 pm, the AV crew will charge you; make sure you can charge the client.</li>
  <li><strong>Vague "decor package" lines.</strong> Describe quantities so changes can be priced.</li>
  <li><strong>Forgetting the venue's own rules.</strong> Load-in times, noise limits and mandatory suppliers can change costs.</li>
</ul>

<p>If you are building the business itself, see our guide on <a href="/blog/how-to-start-an-event-planning-business">how to start an event planning business</a>, and if you also bill for venue hire, our <a href="/blog/event-venue-invoice-template">event venue invoice template</a> covers hire periods and damage deposits.</p>

<p>To produce a tidy quote, open our <a href="/invoice-generator">invoice generator</a>, rename the document "Quotation", add each section's lines and the management fee, and download it as a PDF. It is free and there is nothing to sign up for.</p>
`,
  },
  {
    slug: "transport-quotation-format",
    title: "Transport Quotation Format: Freight Rates, Sample and Terms",
    description:
      "Transport quotation format with a filled truck freight sample: route, vehicle, rate per trip or km, loading, tolls, detention, tax and validity terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: [
      "freight-quote-template",
      "transport-invoice-template",
      "trucking-invoice-template",
    ],
    faqs: [
      {
        q: "What is a transport quotation?",
        a: "A transport quotation is a written offer from a transporter, truck owner or logistics company stating the price to move goods from one place to another. It lists the route, vehicle type and capacity, goods description and weight, the freight rate (per trip, per km, per ton or per pallet), extra charges such as loading, tolls and detention, taxes, payment terms and how long the rate is valid.",
      },
      {
        q: "How do you calculate a transport quotation?",
        a: "Start with distance and vehicle running cost: fuel, driver wages and allowances, tolls, maintenance and a share of fixed costs such as insurance and financing. Add a return-trip factor if the truck will come back empty, then add your margin. Many transporters cross-check against market rates per km or per ton for the same lane before sending the quote.",
      },
      {
        q: "What is detention charge in a transport quotation?",
        a: "Detention is a charge for keeping the vehicle waiting beyond the free time allowed for loading or unloading. A quotation might allow 24 hours free at each end and then charge a fixed amount per day or per hour after that. Stating detention in the quotation is important because without it, customers often refuse to pay waiting time later.",
      },
      {
        q: "Is GST charged on transport quotations in India?",
        a: "It depends on who provides the service and who receives it. Goods transport agency services have their own GST rules, including cases where the recipient pays tax under reverse charge, while individual truck owners who do not issue a consignment note are treated differently. Check the current notifications on the CBIC GST portal or with a tax adviser before stating the tax on your quote.",
      },
      {
        q: "How long should a transport quotation be valid?",
        a: "Because fuel prices change often, many transporters keep quotes valid for 7 to 15 days for spot loads, or include a fuel adjustment clause for longer contracts. A monthly or quarterly contract rate can be fixed if it states how it will be revised when diesel prices move beyond a set percentage.",
      },
    ],
    content: `
<p>A transport quotation is a transporter's written price for moving a specific load on a specific route, with the vehicle, rate basis, extra charges and terms spelled out. Shippers use it to compare carriers and to approve freight budgets, so the transport quotation format you use needs to make the rate easy to read and leave no doubt about what is extra. Below you will find the fields to include, a filled-in sample for a full truckload, and the clauses that prevent most freight disputes.</p>

<h2>Key fields in a transport quotation</h2>

<h3>Header</h3>
<ul>
  <li>Transporter name, address, phone and tax or registration numbers</li>
  <li>Quotation number, date and validity date</li>
  <li>Customer name and contact person</li>
</ul>

<h3>Shipment details</h3>
<ul>
  <li><strong>Origin and destination:</strong> full loading and delivery addresses, with distance in km or miles</li>
  <li><strong>Goods:</strong> description, packaging, number of packages, weight and volume, and whether anything is fragile, hazardous or temperature controlled</li>
  <li><strong>Vehicle:</strong> type and capacity, for example 32 ft container truck, 9-ton open body, refrigerated van or 53 ft dry van</li>
  <li><strong>Load type:</strong> full truckload (FTL) or part load (LTL)</li>
  <li><strong>Planned dates:</strong> loading date and expected transit time</li>
</ul>

<h3>Rates and charges</h3>
<p>The basic freight on a stated basis (per trip, per km, per ton, per pallet or per mile), followed by separate lines for loading and unloading labor, tolls, permits, insurance if offered, and conditional charges such as detention and multi-drop fees.</p>

<h3>Terms</h3>
<p>Payment terms, free loading and unloading time, detention rate, liability limits, fuel adjustment, cancellation, and validity. Our <a href="/blog/quotation-validity-period">guide to quotation validity</a> explains why freight quotes usually have short validity.</p>

<h2>Transport quotation format: filled sample</h2>

<p>The sample is a full truckload in India, priced in rupees. The numbers are illustrative.</p>

<p><strong>Quotation No:</strong> TQ/26-27/0142 &nbsp; <strong>Date:</strong> 12 Nov 2026 &nbsp; <strong>Valid till:</strong> 22 Nov 2026<br>
<strong>Route:</strong> Pune (Chakan MIDC) to Bengaluru (Peenya), approx. 840 km<br>
<strong>Goods:</strong> Packed machine parts on 14 pallets, approx. 11.5 tons, non-hazardous<br>
<strong>Vehicle:</strong> 32 ft multi-axle closed container, 15-ton capacity, FTL</p>

<table>
  <thead>
    <tr><th>#</th><th>Description</th><th>Basis</th><th>Qty</th><th>Rate (INR)</th><th>Amount (INR)</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Freight, Pune to Bengaluru, 32 ft container</td><td>Per trip</td><td>1</td><td>58,000</td><td>58,000</td></tr>
    <tr><td>2</td><td>Loading labor at origin</td><td>Per trip</td><td>1</td><td>2,500</td><td>2,500</td></tr>
    <tr><td>3</td><td>Unloading labor at destination</td><td>Per trip</td><td>1</td><td>2,500</td><td>2,500</td></tr>
    <tr><td>4</td><td>Toll charges (as per route estimate)</td><td>Actuals, est.</td><td>1</td><td>6,200</td><td>6,200</td></tr>
    <tr><td></td><td><strong>Total freight and charges</strong></td><td></td><td></td><td></td><td><strong>69,200</strong></td></tr>
    <tr><td></td><td>GST, if applicable (see note)</td><td></td><td></td><td></td><td>As applicable</td></tr>
  </tbody>
</table>

<p><strong>Conditional charges (billed only if they occur):</strong></p>
<ul>
  <li>Detention beyond 24 hours free time at either end: Rs 3,000 per 24 hours or part</li>
  <li>Additional delivery point within Bengaluru city: Rs 2,500 per drop</li>
  <li>Cancellation after vehicle placement: Rs 5,000</li>
</ul>

<p><strong>Freight per km check:</strong> 58,000 / 840 = about Rs 69 per km for the base freight. With all charges, 69,200 / 840 = about Rs 82 per km. Per ton, 69,200 / 11.5 = about Rs 6,017 per ton. Showing one of these unit rates helps the shipper compare quotes that use different bases.</p>

<p><strong>Payment terms:</strong> 80% advance on vehicle placement, balance within 7 days of proof of delivery.<br>
<strong>Documents:</strong> consignment note (LR/bilty) issued at loading; e-way bill to be generated by consignor where required.</p>

<h3>Note on tax</h3>
<p>In India, GST on road transport depends on whether the supplier is a goods transport agency, who the recipient is, and which option the transporter has chosen, and in some cases the recipient pays under reverse charge. Check the current position on the <a href="https://cbic-gst.gov.in/" target="_blank" rel="noopener noreferrer">CBIC GST portal</a> or with your tax adviser rather than copying a rate from another transporter's quote. For goods above the value limit, an e-way bill is also needed; see our <a href="/blog/e-way-bill">e-way bill guide</a>. This is general information, not tax advice.</p>

<h2>How to calculate a transport quote</h2>
<ol>
  <li><strong>Get exact addresses and load details.</strong> Weight and volume decide the vehicle; access restrictions (narrow lanes, city entry timings) can decide it too.</li>
  <li><strong>Work out the trip cost.</strong> Example: 840 km at 4 km per liter is 210 liters of diesel. At Rs 90 per liter that is Rs 18,900. Add driver and helper wages and allowances, tolls, and a per-km share of tyres, maintenance, insurance and EMI.</li>
  <li><strong>Factor the return leg.</strong> If you have no return load, the customer's quote may need to cover part of the empty run.</li>
  <li><strong>Check market rates</strong> on the lane so you are not far above or below.</li>
  <li><strong>List conditional charges</strong> so they are agreed before the trip.</li>
  <li><strong>Set validity and fuel terms</strong> and send the quote as a PDF.</li>
</ol>

<h2>Variations</h2>

<h3>Part load and courier-style quotes</h3>
<p>LTL quotes are usually per kg or per ton with a minimum charge, for example Rs 9 per kg with a 100 kg minimum, plus door pickup and delivery fees. State the chargeable weight rule (actual or volumetric, whichever is higher).</p>

<h3>US trucking</h3>
<p>Carriers and brokers typically quote per mile or as an all-in line-haul rate with a fuel surcharge, plus accessorials such as detention after two free hours, lumper fees and layovers. A shipper-facing quote often becomes a rate confirmation once accepted. For a deeper template focused on freight, see our <a href="/blog/freight-quote-template">freight quote template</a>, and for billing after delivery our <a href="/blog/trucking-invoice-template">trucking invoice template</a>.</p>

<h3>Passenger and vehicle hire</h3>
<p>Bus, coach or car hire quotations usually show a per-day or per-km rate with a minimum km per day, driver allowance, night halt charges, parking and tolls. Make sure "km counted garage to garage" or "point to point" is written down.</p>

<h3>Contract rates</h3>
<p>For regular lanes, quote a rate card valid for a month or quarter with a fuel adjustment clause, for example: rates revised by 1% for every 3% change in diesel price from the base price of Rs 90 per liter.</p>

<h2>Terms to include on every transport quote</h2>
<p>Freight disputes usually come from things nobody wrote down. Add these lines below the price table:</p>
<ul>
  <li><strong>Free time:</strong> "Free loading and unloading time of 24 hours at each end. Detention charged thereafter at the rate above."</li>
  <li><strong>Liability:</strong> "Goods carried at owner's risk. Transit insurance to be arranged by the consignor unless requested and charged separately." If you offer insurance, quote it as a percentage of declared value.</li>
  <li><strong>Overloading and declared weight:</strong> "Rate valid for declared weight up to 15 tons. Any excess or penalties due to incorrect declaration will be charged to the consignor."</li>
  <li><strong>Documents:</strong> who generates the e-way bill or other required documents, and that the vehicle will not move without them.</li>
  <li><strong>Fuel:</strong> for contract rates, the base diesel price and the adjustment formula.</li>
  <li><strong>Payment:</strong> advance percentage, balance due date, and whether proof of delivery must be attached to the invoice.</li>
  <li><strong>Cancellation:</strong> the charge if the shipper cancels after the vehicle is placed.</li>
</ul>

<h3>Showing a comparison-friendly rate</h3>
<p>Shippers compare quotes in different formats: some quote per trip, some per ton, some per km. Adding a line such as "Equivalent to approx. Rs 82 per km or Rs 6,017 per ton, all charges included" saves the shipper the calculation and shows that your figure is all-inclusive. If a competitor's lower rate leaves tolls and loading outside the price, this line makes the difference visible.</p>

<h3>Multi-drop and return loads</h3>
<p>For routes with several delivery points, list each drop with its address and the charge per extra drop. If the shipper can offer a return load, you can quote a combined round-trip rate, usually lower than two one-way trips, but state that the discount applies only if the return load is ready within the agreed time.</p>

<h3>Quoting in Excel</h3>
<p>Many transporters keep a lane sheet in Excel with distance, vehicle type, cost per km and margin for each route, then copy the result into a quotation. If you do this, keep the cost build-up (fuel, driver, tolls, fixed costs) on a separate internal tab and send the customer only the clean quotation as a PDF.</p>

<h2>Common mistakes on transport quotations</h2>
<ul>
  <li><strong>No free time or detention rate.</strong> The single largest source of freight disputes.</li>
  <li><strong>Tolls "extra" with no estimate.</strong> Give an estimate and say whether actuals will be billed.</li>
  <li><strong>Vehicle type not specified.</strong> A 20 ft truck and a 32 ft container are very different prices.</li>
  <li><strong>No liability statement.</strong> State whether goods are carried at owner's risk and whether transit insurance is the customer's responsibility.</li>
  <li><strong>Wrong document names.</strong> Know the difference between a consignment note, waybill and bill of lading; our <a href="/blog/waybill-vs-bill-of-lading">waybill vs bill of lading</a> guide explains each.</li>
</ul>

<h2>After the trip: invoicing</h2>
<p>Once the goods are delivered, bill the accepted freight plus any conditional charges that actually occurred, attaching proof of delivery and toll receipts where you bill actuals. Our <a href="/blog/transport-invoice-template">transport invoice template</a> shows the layout.</p>

<p>Our <a href="/invoice-generator">free invoice generator</a> works for the quotation too: retitle it "Transport Quotation", enter the freight and charge lines, add your terms in the notes, and download a PDF to send the shipper. No registration is required.</p>
`,
  },
  {
    slug: "software-development-quotation-template",
    title: "Software Development Quotation Template: Sample and Scope",
    description:
      "Software development quotation template with a filled sample: scope, milestones, hours by role, fixed price vs time and materials, IP and payment terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "software-development-invoice-template",
      "web-design-quotation-template",
      "quotation-terms-and-conditions",
    ],
    faqs: [
      {
        q: "How do you write a quotation for software development?",
        a: "Summarize the client's goal, define the scope as a list of features or deliverables, break the work into phases or milestones with estimated hours by role, state the pricing model (fixed price or time and materials), list assumptions and exclusions, then set payment milestones, timeline, warranty or support period, IP ownership, change request process and validity. Attach or link a more detailed specification if one exists.",
      },
      {
        q: "Fixed price or time and materials: which should I quote?",
        a: "Quote a fixed price when the scope is clear and stable, such as a defined MVP with agreed screens and features. Use time and materials when requirements are likely to evolve, with a rate per role and an estimated range or a monthly cap. Many developers combine them: a fixed-price discovery phase first, then a fixed or capped quote for the build once the specification is agreed.",
      },
      {
        q: "How much contingency should a software quote include?",
        a: "Many teams add 10 to 25% to their raw estimate, depending on how well the requirements are understood and how many third-party integrations are involved. Rather than hiding it inside every line, you can show it as a separate risk buffer line or build it into a range. Being open about contingency makes it easier to explain later if some of it is used.",
      },
      {
        q: "Should a software quotation mention intellectual property?",
        a: "Yes. State who will own the source code and when, for example ownership transfers to the client on full payment, and note any exceptions such as your reusable libraries, open-source components under their own licenses, and third-party services the client must license directly. Clarifying this in the quote avoids a difficult conversation at handover.",
      },
      {
        q: "What payment schedule is normal for software projects?",
        a: "A common pattern is 20 to 30% upfront, payments tied to milestones such as design approval and beta delivery, and a final 10 to 20% on acceptance or go-live. Monthly billing is typical for time and materials work. Tie each milestone to something the client can check, such as a working demo, so approval is clear.",
      },
    ],
    content: `
<p>Most software projects that go wrong do so on paper first: a quote that said "Mobile app - $20,000" without saying which features, which platforms or what happens when the client asks for one more screen. A good software development quotation template turns the conversation into a scope, a price, a timeline and a change process that both sides sign. This guide covers what to include, a filled sample for a small web application, and how to choose between fixed price and time and materials.</p>

<h2>What goes in a software development quotation</h2>

<h3>1. Header and reference</h3>
<p>Your company details, client details, quotation number, date and validity (30 days is common for software because team availability changes). If the client's procurement team needs it, include their RFQ or reference number.</p>

<h3>2. Project summary</h3>
<p>Two or three sentences in the client's language: the problem, what you will build, and for whom. For example: "A customer portal where wholesale buyers log in, view price lists, place orders and download invoices, connected to the client's existing inventory system."</p>

<h3>3. Scope of work</h3>
<p>List features or user stories, the platforms (web, iOS, Android), and integrations. A scope table with "In scope" and "Out of scope" columns prevents more disputes than any other section.</p>

<h3>4. Estimate by phase and role</h3>
<p>Break the project into phases and show estimated hours by role (project manager, designer, developers, QA). This makes a fixed price defensible and makes a time and materials estimate transparent.</p>

<h3>5. Pricing model, payment schedule and terms</h3>
<p>Fixed price or hourly, milestone payments, change requests, warranty period, hosting and third-party costs, IP ownership, confidentiality and validity. Our <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions guide</a> has wording you can reuse.</p>

<h2>Software development quotation template: filled sample</h2>

<p><strong>Quotation:</strong> SDQ-2026-018 &nbsp; <strong>Date:</strong> November 12, 2026 &nbsp; <strong>Valid until:</strong> December 12, 2026<br>
<strong>Client:</strong> Harbor Wholesale Ltd<br>
<strong>Project:</strong> B2B ordering portal, responsive web app<br>
<strong>Model:</strong> Fixed price based on the scope below</p>

<h3>Scope</h3>
<table>
  <thead><tr><th>In scope</th><th>Out of scope</th></tr></thead>
  <tbody>
    <tr><td>User login, password reset, two user roles (buyer, admin)</td><td>Native mobile apps</td></tr>
    <tr><td>Product catalog with customer-specific price lists</td><td>Payment gateway (orders are on account)</td></tr>
    <tr><td>Cart, order placement, order history</td><td>Data migration beyond one CSV import</td></tr>
    <tr><td>Invoice PDF download from existing system via API</td><td>Changes to the client's inventory system</td></tr>
    <tr><td>Admin panel for users and price lists</td><td>Content writing and translation</td></tr>
  </tbody>
</table>

<h3>Estimate and price</h3>
<table>
  <thead>
    <tr><th>Phase</th><th>Roles</th><th>Hours</th><th>Rate ($/hr)</th><th>Amount ($)</th></tr>
  </thead>
  <tbody>
    <tr><td>Discovery and specification</td><td>PM / analyst</td><td>24</td><td>90</td><td>2,160</td></tr>
    <tr><td>UX and UI design (12 screens)</td><td>Designer</td><td>48</td><td>80</td><td>3,840</td></tr>
    <tr><td>Front-end development</td><td>Developer</td><td>110</td><td>85</td><td>9,350</td></tr>
    <tr><td>Back-end, API and integration</td><td>Developer</td><td>130</td><td>85</td><td>11,050</td></tr>
    <tr><td>Testing and QA</td><td>QA engineer</td><td>40</td><td>60</td><td>2,400</td></tr>
    <tr><td>Deployment and handover</td><td>Developer</td><td>12</td><td>85</td><td>1,020</td></tr>
    <tr><td>Project management</td><td>PM</td><td>30</td><td>90</td><td>2,700</td></tr>
    <tr><td></td><td><strong>Subtotal</strong></td><td><strong>394</strong></td><td></td><td><strong>32,520</strong></td></tr>
    <tr><td></td><td>Risk buffer 10%</td><td></td><td></td><td>3,252</td></tr>
    <tr><td></td><td><strong>Fixed price (excl. tax)</strong></td><td></td><td></td><td><strong>35,772</strong></td></tr>
  </tbody>
</table>

<p>Math check: 24 x 90 = 2,160; 48 x 80 = 3,840; 110 x 85 = 9,350; 130 x 85 = 11,050; 40 x 60 = 2,400; 12 x 85 = 1,020; 30 x 90 = 2,700. The subtotal is 32,520 and 10% contingency adds 3,252, for 35,772. Many firms round this to a clean figure such as $35,750 on the final quote.</p>

<h3>Payment milestones</h3>
<table>
  <thead><tr><th>Milestone</th><th>Acceptance evidence</th><th>Share</th><th>Amount ($)</th></tr></thead>
  <tbody>
    <tr><td>Project start</td><td>Signed quotation</td><td>25%</td><td>8,943</td></tr>
    <tr><td>Design approved</td><td>Client sign-off on clickable prototype</td><td>20%</td><td>7,154.40</td></tr>
    <tr><td>Beta delivered</td><td>All in-scope features on staging</td><td>35%</td><td>12,520.20</td></tr>
    <tr><td>Go-live</td><td>Production launch and handover</td><td>20%</td><td>7,154.40</td></tr>
  </tbody>
</table>
<p>Our guide to <a href="/blog/milestone-payments">milestone payments</a> explains how to word acceptance so that silence after a set number of days counts as approval.</p>

<h3>Key terms in the sample</h3>
<ul>
  <li><strong>Timeline:</strong> 12 weeks from start, assuming client feedback within 3 working days at each review.</li>
  <li><strong>Changes:</strong> requests outside scope are estimated in writing and billed at the rates above once approved. See <a href="/blog/scope-creep-change-order">how to handle scope creep with a change order</a>.</li>
  <li><strong>Warranty:</strong> defects against the agreed specification fixed free for 60 days after go-live.</li>
  <li><strong>Third-party costs:</strong> hosting, domains and paid APIs billed to the client directly.</li>
  <li><strong>IP:</strong> source code ownership transfers on full payment; open-source components remain under their licenses. Our article on the <a href="/blog/intellectual-property-clause">intellectual property clause</a> covers the options.</li>
</ul>

<h2>Fixed price vs time and materials</h2>
<table>
  <thead><tr><th></th><th>Fixed price</th><th>Time and materials</th></tr></thead>
  <tbody>
    <tr><td>Best for</td><td>Clear, stable scope</td><td>Evolving products, ongoing work</td></tr>
    <tr><td>Who carries overrun risk</td><td>Developer</td><td>Client (often with a cap)</td></tr>
    <tr><td>What the quote shows</td><td>Total price, milestones, scope</td><td>Rates per role, estimated range, billing cycle</td></tr>
    <tr><td>Typical billing</td><td>By milestone</td><td>Monthly from timesheets</td></tr>
  </tbody>
</table>
<p>A time and materials version of the sample would show the same phases as an estimate range, for example 360 to 430 hours, billed monthly at the role rates, with a not-to-exceed figure the client must approve before you go beyond it. If you are setting rates for the first time, our article on <a href="/blog/web-developer-hourly-rate">web developer hourly rates</a> gives reference ranges.</p>

<h2>How to prepare the quote</h2>
<ol>
  <li><strong>Run a discovery call</strong> and write down goals, users, must-have features and deadlines.</li>
  <li><strong>Write the scope as features,</strong> each small enough to estimate.</li>
  <li><strong>Estimate in hours per feature and role,</strong> ideally with two people estimating independently.</li>
  <li><strong>Add contingency</strong> based on uncertainty and integration risk.</li>
  <li><strong>Choose the pricing model</strong> and convert hours into price.</li>
  <li><strong>Define milestones with clear acceptance evidence.</strong></li>
  <li><strong>Add terms</strong> for changes, warranty, IP, third-party costs and validity.</li>
  <li><strong>Send it as a PDF</strong> with a short covering email; see <a href="/blog/how-to-send-quotation-by-email">how to send a quotation by email</a>.</li>
</ol>

<h2>Assumptions and client responsibilities</h2>
<p>Every software estimate rests on assumptions. Writing them down turns hidden risk into an agreed list, and if one turns out to be wrong, the change request process has something to point to. Typical assumptions for a project like the sample:</p>
<ul>
  <li>The client's inventory system provides a documented API with test credentials by week 2.</li>
  <li>The client supplies all product data and copy in the agreed CSV format.</li>
  <li>Two rounds of design revisions are included; further rounds are billed hourly.</li>
  <li>The portal supports the latest two versions of major browsers; older browsers are out of scope.</li>
  <li>Expected load is up to 500 active users; higher volumes may need additional performance work.</li>
  <li>The client names one decision-maker who can approve milestones.</li>
</ul>
<p>Client responsibilities belong next to the assumptions: providing access, content, test data and timely feedback. Tie the timeline to them, for example "the 12-week schedule assumes feedback within 3 working days; delays extend the schedule by the same period."</p>

<h3>Support and maintenance after launch</h3>
<p>Separate the free warranty period from paid support. A short table works well: the warranty covers defects against the agreed specification for 60 days; an optional support plan, for example 8 hours a month at a fixed monthly fee, covers small changes, updates and monitoring; anything larger is quoted as a new project. Clients appreciate knowing the cost of ownership before they sign, and it gives you a natural route to ongoing work.</p>

<h3>Discovery-first quotes</h3>
<p>If the requirements are too vague to estimate, quote a paid discovery phase first, for example two weeks for a fixed fee, with a written specification and a fixed or capped build quote as the deliverable. You can credit part of the discovery fee against the build if the client proceeds.</p>

<h2>Tax on software quotes</h2>
<p>Show prices excluding tax and add tax according to where the client is. In the UK, VAT-registered developers add the standard 20% rate listed on the <a href="https://www.gov.uk/vat-rates" target="_blank" rel="noopener noreferrer">GOV.UK VAT rates page</a> for UK business clients; services to overseas business clients are often outside the scope of UK VAT under the place of supply rules. In the US, custom software development services are not taxed in most states, but some states tax certain software and digital products, so check your clients' states. This is general information, not tax advice.</p>

<h2>Common mistakes</h2>
<ul>
  <li><strong>No out-of-scope list.</strong> Anything not excluded tends to be assumed included.</li>
  <li><strong>Milestones without acceptance criteria.</strong> "Phase 2 complete" can be argued for weeks.</li>
  <li><strong>Ignoring client dependencies.</strong> State that delays in feedback, content or API access move the timeline.</li>
  <li><strong>Leaving support undefined.</strong> Separate the free warranty from paid maintenance.</li>
  <li><strong>Quoting a single number for uncertain work.</strong> Use a range or a discovery phase first.</li>
</ul>

<p>When the quote is accepted, our <a href="/blog/software-development-invoice-template">software development invoice template</a> shows how to bill each milestone, and the <a href="/blog/web-design-quotation-template">web design quotation template</a> is a lighter version for website projects.</p>

<p>You can create the quotation in our <a href="/invoice-generator">invoice generator</a> by changing the title to "Quotation", entering each phase as a line, and adding your scope and terms in the notes. It is free, needs no sign-up, and exports straight to PDF.</p>
`,
  },
];
