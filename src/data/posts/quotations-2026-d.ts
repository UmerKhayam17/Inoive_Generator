import type { PostDraft } from "../blog";

export const QUOTATIONS_2026_D_POSTS: PostDraft[] = [
  {
    slug: "landscaping-estimate-template",
    title: "Landscaping Estimate Template: Line Items, Math and Sample",
    description:
      "Landscaping estimate template for installs and maintenance: measuring beds and sod, material quantities, labor, a filled sample, seasonal terms and validity.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "bill-of-quantities-format",
      "landscaping-invoice-template",
      "rate-card-template",
    ],
    faqs: [
      {
        q: "What should a landscaping estimate include?",
        a: "Include your business details, the client and property address, an estimate number and date, a description of each area of work, quantities with units such as square feet of sod or cubic yards of mulch, plant lists with sizes, labor, equipment, delivery and disposal, the total, the validity date, a deposit and payment schedule, a plant warranty statement and any exclusions such as irrigation changes or permits.",
      },
      {
        q: "How do I calculate mulch for a landscaping estimate?",
        a: "Multiply the bed area in square feet by the depth in inches, then divide by 324 to get cubic yards, because one cubic yard covers 324 square feet at one inch deep. For example, 600 square feet of beds at 3 inches deep is 600 x 3 / 324 = 5.56 cubic yards, so you would order 6 cubic yards and price the material, delivery and spreading labor on that quantity.",
      },
      {
        q: "Should I charge for a landscaping estimate?",
        a: "Many landscapers give free estimates for maintenance and small installs, and charge a design or consultation fee for larger projects that need a drawn plan. If you charge, say so before the visit and offer to credit the fee against the job if the client goes ahead. This filters out casual enquiries while keeping your estimate competitive for serious clients.",
      },
      {
        q: "How do I price lawn maintenance on an estimate?",
        a: "Price per visit based on the time your crew spends on site plus travel, then show the number of visits in the season and the monthly or seasonal total. For example, 30 weekly mows at $55 per visit is $1,650 for the season. Some clients prefer the seasonal total split into equal monthly payments, which smooths cash flow for both sides.",
      },
      {
        q: "Do I need to call 811 before landscaping work in the US?",
        a: "Yes. Federal pipeline safety guidance and state damage-prevention laws require anyone digging, including landscapers planting trees or installing edging, posts or irrigation, to contact 811 so underground utilities can be marked first. The service is free. Note on your estimate that utility locates will be requested before digging and that the start date allows time for marking.",
      },
    ],
    content: `
<p>A <strong>landscaping estimate template</strong> is the document that turns a site walk into a priced plan: what you will remove, what you will install, how much material it takes and what the client pays. Because landscaping mixes labor, bulk materials, plants and equipment, a clear estimate shows quantities and units on every line, so the client can see why 6 cubic yards of mulch costs what it does.</p>

<p>This guide covers measuring and material math, the line items for installs and maintenance, a filled-in sample for a front-yard refresh, and the seasonal and warranty terms that keep landscaping jobs profitable.</p>

<h2>Types of landscaping estimates</h2>
<ul>
<li><strong>Maintenance estimates:</strong> recurring mowing, edging, trimming, leaf cleanup and seasonal visits, priced per visit or per season. Our guide on <a href="/blog/how-much-to-charge-for-lawn-mowing">how much to charge for lawn mowing</a> helps set the per-visit rate.</li>
<li><strong>Install or enhancement estimates:</strong> new beds, sod, planting, mulch, stone, edging and lighting.</li>
<li><strong>Hardscape estimates:</strong> patios, retaining walls and paths, where quantities are large enough that a <a href="/blog/bill-of-quantities-format">bill of quantities</a> becomes useful.</li>
<li><strong>Irrigation estimates:</strong> zones, heads and controllers, often handled as a separate document; see the <a href="/blog/sprinkler-irrigation-invoice-template">irrigation invoice template</a> for typical line items.</li>
</ul>

<h2>Measuring and material math</h2>
<p>Accurate quantities are what separate a profitable landscaping estimate from a guess. These are the conversions most jobs need:</p>
<table>
<thead><tr><th>Material</th><th>Formula</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Mulch, soil, compost</td><td>Area (sq ft) x depth (in) / 324 = cubic yards</td><td>600 sq ft x 3 in / 324 = 5.56, order 6 yd</td></tr>
<tr><td>Gravel / decorative stone</td><td>Cubic yards x approx. 1.4 = tons (check supplier density)</td><td>4 yd x 1.4 = 5.6 tons</td></tr>
<tr><td>Sod</td><td>Area + 5-10% waste, in sq ft or pallets</td><td>1,000 sq ft + 5% = 1,050 sq ft</td></tr>
<tr><td>Edging</td><td>Bed perimeter in linear ft</td><td>140 lin ft</td></tr>
<tr><td>Plants</td><td>Count by size (1 gal, 3 gal, 15 gal, B&amp;B)</td><td>12 x 3 gal shrubs</td></tr>
</tbody>
</table>
<p>The 324 figure comes from 27 cubic feet in a cubic yard multiplied by 12 inches per foot. Gravel weight varies by stone type, so use your supplier's conversion.</p>

<h2>Landscaping estimate fields</h2>
<ol>
<li><strong>Header:</strong> business name, licence or pesticide applicator number where required, insurance, contact details.</li>
<li><strong>Estimate number, date and valid-until date.</strong></li>
<li><strong>Client and property:</strong> name, address, gate or pet notes.</li>
<li><strong>Scope by area:</strong> front beds, back lawn, side path, each with its own lines.</li>
<li><strong>Line items:</strong> description, quantity, unit, unit price, amount.</li>
<li><strong>Labor and equipment:</strong> crew hours, machine hire (skid steer, sod cutter, auger).</li>
<li><strong>Delivery and disposal:</strong> material delivery fees and green waste or soil removal.</li>
<li><strong>Totals:</strong> subtotal, tax where applicable, total.</li>
<li><strong>Schedule, deposit, payment and warranty terms.</strong></li>
<li><strong>Acceptance signature.</strong></li>
</ol>

<h2>Landscaping estimate sample</h2>
<table>
<thead><tr><th colspan="5">GreenLeaf Landscapes - Estimate LS-0926 | 12 Nov 2026 | Valid until 12 Dec 2026</th></tr></thead>
<tbody>
<tr><td colspan="5"><strong>Client:</strong> Priya and Tom Walsh | <strong>Property:</strong> 17 Maple Row | <strong>Scope:</strong> front yard refresh</td></tr>
<tr><th>Description</th><th>Qty</th><th>Unit</th><th>Unit price</th><th>Amount</th></tr>
<tr><td>Remove existing turf and haul away</td><td>1,000</td><td>sq ft</td><td>$0.60</td><td>$600.00</td></tr>
<tr><td>Grade and amend soil, 2 in compost</td><td>6</td><td>cu yd</td><td>$65.00</td><td>$390.00</td></tr>
<tr><td>Install new sod (incl. 5% waste)</td><td>1,050</td><td>sq ft</td><td>$1.20</td><td>$1,260.00</td></tr>
<tr><td>Steel edging, installed</td><td>140</td><td>lin ft</td><td>$6.50</td><td>$910.00</td></tr>
<tr><td>Shrubs, 3 gal, planted</td><td>12</td><td>each</td><td>$42.00</td><td>$504.00</td></tr>
<tr><td>Hardwood mulch, 3 in deep, spread</td><td>6</td><td>cu yd</td><td>$78.00</td><td>$468.00</td></tr>
<tr><td>Material delivery</td><td>2</td><td>loads</td><td>$75.00</td><td>$150.00</td></tr>
<tr><td colspan="4"><strong>Subtotal</strong></td><td>$4,282.00</td></tr>
<tr><td colspan="4">Sales tax on materials (where applicable)</td><td>-</td></tr>
<tr><td colspan="4"><strong>Total</strong></td><td><strong>$4,282.00</strong></td></tr>
<tr><td colspan="5"><strong>Schedule:</strong> 3 days, weather permitting. <strong>Deposit:</strong> 40% ($1,712.80) to order materials; balance on completion. <strong>Plant warranty:</strong> shrubs replaced once within 12 months if they fail despite proper watering.</td></tr>
</tbody>
</table>
<p>Math check: 600 + 390 + 1,260 + 910 + 504 + 468 + 150 = 4,282. Forty percent is 1,712.80. Whether materials, labor or both are taxed depends on your state or country, so show tax on its own line once you know the rule. Collect the deposit with a separate <a href="/blog/deposit-invoice">deposit invoice</a> so it is recorded correctly.</p>

<h2>Maintenance estimate format</h2>
<p>Maintenance clients want a predictable price. Show the per-visit price, visit count and the total:</p>
<table>
<thead><tr><th>Service</th><th>Frequency</th><th>Visits</th><th>Per visit</th><th>Season total</th></tr></thead>
<tbody>
<tr><td>Mow, edge, blow</td><td>Weekly, Apr-Oct</td><td>30</td><td>$55.00</td><td>$1,650.00</td></tr>
<tr><td>Bed weeding</td><td>Every 2 weeks</td><td>15</td><td>$40.00</td><td>$600.00</td></tr>
<tr><td>Spring and fall cleanup</td><td>Twice</td><td>2</td><td>$275.00</td><td>$550.00</td></tr>
<tr><td colspan="4"><strong>Season total</strong> (or 7 monthly payments of $400.00)</td><td><strong>$2,800.00</strong></td></tr>
</tbody>
</table>
<p>1,650 + 600 + 550 = 2,800, and 2,800 / 7 = 400. Publishing your standard visit prices on a <a href="/blog/rate-card-template">rate card</a> makes these estimates faster to build and easier for clients to compare.</p>

<h2>Utility locates before digging</h2>
<p>Planting trees, setting posts, installing edging or trenching for irrigation all involve digging. In the US, the Pipeline and Hazardous Materials Safety Administration explains that everyone from homeowners to contractors is required by law to contact 811 to have underground utilities marked before digging; see <a href="https://primis.phmsa.dot.gov/stakeholder-comms/damageprevention/" target="_blank" rel="noopener noreferrer">PHMSA's damage prevention guidance</a>. Add a line to your estimate stating that locates will be requested and that the start date allows time for marking. Private lines, such as sprinkler pipes and garden lighting, are not marked by 811, so ask the client to point them out. This is general information, not legal advice.</p>

<h2>Terms for landscaping estimates</h2>
<ul>
<li><strong>Validity:</strong> nursery and bulk material prices change by season; a 30-day validity is common. See <a href="/blog/quotation-validity-period">how long a quote should stay valid</a>.</li>
<li><strong>Weather:</strong> schedule dates move for rain, frozen ground or extreme heat.</li>
<li><strong>Plant warranty:</strong> conditions (client waters as instructed), duration and what is replaced.</li>
<li><strong>Hidden obstacles:</strong> rock, roots or buried debris found during excavation are priced as extra work.</li>
<li><strong>Substitutions:</strong> plants of equal size and type may be substituted if unavailable.</li>
<li><strong>Access:</strong> gates wide enough for equipment; damage to lawns from machine access.</li>
</ul>

<h2>Hardscape estimate example: a paver patio</h2>
<p>Hardscape jobs have more layers than planting work, and each layer should be a line on the estimate. For a 12 x 16 ft paver patio (192 sq ft):</p>
<ul>
<li><strong>Excavation:</strong> remove about 7 inches of soil (4 in base, 1 in sand, plus the paver thickness). 192 sq ft x 7 in / 324 = 4.15 cubic yards, rounded to 4.5 yd of spoil to haul away.</li>
<li><strong>Compacted gravel base, 4 in:</strong> 192 x 4 / 324 = 2.37 yd, order 2.5 yd plus compaction allowance.</li>
<li><strong>Bedding sand, 1 in:</strong> 192 x 1 / 324 = 0.59 yd, order 0.75 yd.</li>
<li><strong>Pavers:</strong> 192 sq ft + 5-10% for cuts, so about 205 sq ft.</li>
<li><strong>Edge restraint:</strong> perimeter 2 x (12 + 16) = 56 linear ft.</li>
<li><strong>Polymeric joint sand,</strong> by bag, per manufacturer coverage.</li>
<li><strong>Equipment:</strong> plate compactor and saw rental, or your own equipment charge.</li>
<li><strong>Labor:</strong> crew days for excavation, base, laying and finishing.</li>
</ul>
<p>Showing the layers explains why a patio costs more per square foot than sod, and it gives you a clear basis for extra charges if you hit rock or poor soil that needs a deeper base. State the paver product and colour, the pattern, and the slope you will build in for drainage (away from the house).</p>

<h2>Pricing design work and phased projects</h2>
<p>Larger installs often start with a design. Quote the design as its own line, such as a site plan with a planting list for a flat fee, and say whether the fee is credited if the client hires you to build it. For big projects, split the estimate into phases (front yard this autumn, back patio next spring) with separate totals. Clients approve phase one more readily, and you lock in the relationship for the rest.</p>

<h2>Common landscaping estimate mistakes</h2>
<ul>
<li>Pricing mulch "per bed" without depth, so a 2 inch versus 4 inch expectation becomes a dispute.</li>
<li>Forgetting disposal of removed turf and soil, which can be a large cost.</li>
<li>Leaving out delivery charges for bulk materials.</li>
<li>No plant warranty conditions, so failures from under-watering become your cost.</li>
<li>One lump sum for a multi-area job. Split by area so the client can phase the work.</li>
</ul>

<h2>From estimate to invoice</h2>
<p>When the job is done, the approved estimate lines become your <a href="/blog/landscaping-invoice-template">landscaping invoice</a>, less the deposit. For maintenance contracts, send the same lines each month with the visit dates.</p>
<p>Our <a href="/invoice-generator">invoice generator</a> lets you enter quantities and units like cubic yards and square feet, title the document Estimate and download it as a PDF. It is free, with no account or sign-up.</p>
`,
  },
  {
    slug: "plumbing-estimate-template",
    title: "Plumbing Estimate Template: Labor, Parts and Sample",
    description:
      "A plumbing estimate template for repairs and installs: flat-rate vs time and materials, parts lines, a water heater sample with math, permits and key terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "job-sheet-template",
      "plumbing-invoice-template",
      "quotation-terms-and-conditions",
    ],
    faqs: [
      {
        q: "What should a plumbing estimate include?",
        a: "A plumbing estimate should include your business and licence details, the customer and job address, an estimate number and date, a description of the problem found, the proposed repair or installation, parts with quantities and prices, labor hours or a flat-rate price, permit and inspection fees, disposal, tax, total, validity, payment terms, any warranty, and a note on what happens if hidden problems are found once walls or floors are opened.",
      },
      {
        q: "Should plumbers give flat-rate or hourly estimates?",
        a: "Both are used. Flat-rate pricing gives a fixed price per task, such as replacing a toilet fill valve, which customers find easy to approve. Time and materials pricing bills actual hours and parts, which suits jobs where the cause is unknown, such as tracing a leak. Many plumbers use flat rates for common repairs and time and materials with a not-to-exceed figure for diagnostic or remodel work.",
      },
      {
        q: "Do plumbers charge for estimates?",
        a: "Many plumbers charge a service call or diagnostic fee to come out, inspect the problem and give an estimate, and some credit that fee against the repair if the customer goes ahead. For larger planned projects like bathroom remodels or repiping, estimates are often free. State clearly before the visit whether there is a fee and whether it is credited.",
      },
      {
        q: "How long is a plumbing estimate valid?",
        a: "Thirty days is typical for planned work, and shorter for urgent repairs where parts prices and the condition of the system can change. State the expiry date on the estimate, and note that the price assumes the conditions described; if a leak worsens or more damage appears, the estimate may need revising.",
      },
      {
        q: "Does a plumbing estimate need to mention permits?",
        a: "If the work requires a permit, yes. Water heater replacements, new fixtures, gas line work and repiping commonly need permits in many US jurisdictions, though rules vary locally. List the permit fee as its own line, state who applies for it, and note that the job will be inspected. Customers sometimes ask to skip permits, but doing so can create problems for insurance and resale.",
      },
    ],
    content: `
<p>A leaking water heater, a slow drain in a basement, a kitchen remodel that needs new supply lines: each one starts with a <strong>plumbing estimate template</strong> that tells the customer what is wrong, what you propose and what it costs. The best plumbing estimates separate labor from parts, name the fixtures, flag permits and explain what happens if you open a wall and find more damage.</p>

<p>This guide covers the two main pricing methods, the fields a plumbing estimate should carry, a worked water heater replacement sample, and the terms that protect you on jobs where the full picture only appears once work starts.</p>

<h2>Plumbing estimate vs quote</h2>
<p>An estimate is your best calculation of the likely cost; a quote is a firm price. In plumbing the distinction matters, because so much of the system is hidden. A common approach is to quote fixed prices for clear-cut tasks and estimate the rest with a cap. If customers are confused by the terms, our explainer on <a href="/blog/quote-vs-estimate">quotes versus estimates</a> is a useful link to send them.</p>

<h2>Flat-rate vs time and materials</h2>
<table>
<thead><tr><th></th><th>Flat-rate</th><th>Time and materials</th></tr></thead>
<tbody>
<tr><td>How it works</td><td>Fixed price per task from a price book</td><td>Hours x rate, plus parts at cost or with markup</td></tr>
<tr><td>Best for</td><td>Common repairs: faucets, toilets, water heaters, disposals</td><td>Leak tracing, remodels, old or unknown systems</td></tr>
<tr><td>Customer sees</td><td>One price before work starts</td><td>An estimate range, ideally with a not-to-exceed cap</td></tr>
<tr><td>Risk sits with</td><td>The plumber</td><td>The customer</td></tr>
</tbody>
</table>
<p>For a full breakdown of how labor and parts appear on the bill afterwards, see our guide to the <a href="/blog/labor-and-materials-invoice">labor and materials invoice</a>.</p>

<h2>Plumbing estimate fields</h2>
<ul>
<li><strong>Business details:</strong> name, licence number (required on paperwork in many states), insurance, phone.</li>
<li><strong>Estimate number, date, valid-until date.</strong></li>
<li><strong>Customer and job address,</strong> plus property type (house, condo, commercial).</li>
<li><strong>Problem found:</strong> a plain-language diagnosis, for example "40 gal gas water heater leaking from tank base; tank corroded, not repairable."</li>
<li><strong>Proposed work:</strong> the steps you will take.</li>
<li><strong>Parts:</strong> make or type, size and quantity.</li>
<li><strong>Labor:</strong> flat price per task, or hours and rate.</li>
<li><strong>Permits, inspection, disposal.</strong></li>
<li><strong>Options:</strong> good, better, best, if relevant.</li>
<li><strong>Totals, tax, deposit, terms, warranty, signature.</strong></li>
</ul>
<p>On the day of the visit, technicians often capture the findings on a <a href="/blog/job-sheet-template">job sheet</a> and convert them into the estimate back at the van or office.</p>

<h2>Plumbing estimate sample: water heater replacement</h2>
<table>
<thead><tr><th colspan="4">ClearFlow Plumbing - Estimate PL-3318 | 12 Nov 2026 | Valid until 12 Dec 2026</th></tr></thead>
<tbody>
<tr><td colspan="4"><strong>Customer:</strong> Jordan Ellis | <strong>Site:</strong> 5 Cedar Street, single-family home | <strong>Finding:</strong> 40 gal gas water heater leaking from tank, approx. 13 years old, not repairable</td></tr>
<tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
<tr><td>40 gal natural gas water heater, standard efficiency</td><td>1</td><td>$1,150.00</td><td>$1,150.00</td></tr>
<tr><td>Expansion tank, 2 gal, with fittings</td><td>1</td><td>$95.00</td><td>$95.00</td></tr>
<tr><td>Gas flex connector, shutoff valve, water connectors, T&amp;P discharge pipe</td><td>1 set</td><td>$120.00</td><td>$120.00</td></tr>
<tr><td>Labor: drain and remove old unit, install and connect new unit, test for gas leaks, check venting and set temperature</td><td>4 hrs</td><td>$125.00</td><td>$500.00</td></tr>
<tr><td>Haul away and dispose of old water heater</td><td>1</td><td>$60.00</td><td>$60.00</td></tr>
<tr><td>Permit and inspection (as charged by the city)</td><td>1</td><td>$85.00</td><td>$85.00</td></tr>
<tr><td colspan="3"><strong>Subtotal</strong></td><td>$2,010.00</td></tr>
<tr><td colspan="3">Sales tax on parts at 7% (example rate; apply your local rate)</td><td>$95.55</td></tr>
<tr><td colspan="3"><strong>Total estimate</strong></td><td><strong>$2,105.55</strong></td></tr>
<tr><td colspan="4"><strong>Warranty:</strong> manufacturer's tank warranty, plus 1 year on our labor. <strong>Payment:</strong> due on completion.</td></tr>
</tbody>
</table>
<p>Math check: parts = 1,150 + 95 + 120 = 1,365. Tax at 7% on parts only = 95.55. Subtotal = 1,365 + 500 + 60 + 85 = 2,010. Total = 2,010 + 95.55 = 2,105.55. Whether tax applies to parts only, to the whole job, or not at all depends on the state; the example shows parts-only taxation simply to illustrate how to present it.</p>

<h3>Offering options</h3>
<p>Plumbers often add an option table below the main estimate: Option A, standard tank as above; Option B, high-efficiency tank with a longer warranty; Option C, tankless unit with venting and gas line upgrades. Each option has its own total. Customers who would reject a single high price often choose a middle option.</p>

<h2>Lead-free materials on drinking water lines</h2>
<p>In the US, pipes, fittings and fixtures used in new installations and repairs on drinking water systems must meet the Safe Drinking Water Act's "lead free" definition, which limits lead to a weighted average of 0.25% on wetted surfaces and 0.2% for solder and flux, according to the <a href="https://www.epa.gov/sdwa/use-lead-free-pipes-fittings-fixtures-solder-and-flux-drinking-water" target="_blank" rel="noopener noreferrer">EPA's lead-free guidance</a>. Listing certified products on your estimate reassures customers in older homes. This is general information, not legal advice.</p>

<h2>Drain and sewer line estimates</h2>
<p>Drain work is where estimates most often change mid-job, so structure them in stages:</p>
<ol>
<li><strong>Stage 1, clear the blockage:</strong> flat price for cabling or jetting from an accessible cleanout, for example $225.</li>
<li><strong>Stage 2, camera inspection:</strong> flat price, for example $195, with a recording or screenshots for the customer.</li>
<li><strong>Stage 3, repair:</strong> priced only after the camera shows the problem: spot repair, lining or replacement, with the length in feet and the depth.</li>
</ol>
<p>Writing it this way avoids a single large guess and lets the customer approve each step. If there is no cleanout, add a line to install one, because access is often the hidden cost.</p>

<h2>Remodel and rough-in estimates</h2>
<p>For bathroom and kitchen remodels, plumbers usually quote rough-in and finish separately, matching how the general contractor schedules the job:</p>
<table>
<thead><tr><th>Stage</th><th>Typical lines</th></tr></thead>
<tbody>
<tr><td>Demolition and cap-off</td><td>Disconnect and cap existing supply and drain lines</td></tr>
<tr><td>Rough-in</td><td>New supply lines (PEX or copper, by fixture), drain and vent piping, valves, shower valve body, pressure test, rough inspection</td></tr>
<tr><td>Finish (trim-out)</td><td>Set toilet, install vanity faucet and drain, shower trim, test, final inspection</td></tr>
</tbody>
</table>
<p>Price rough-in per fixture (for example $650 per fixture location) or per stage, and state who supplies the fixtures. Bill each stage when it passes inspection, which ties payment to clear milestones.</p>

<h2>Diagnostic and service call charges</h2>
<p>If you charge to come out and diagnose, put it on the estimate as its own line and say whether it is credited against the repair. Our guide to the <a href="/blog/service-call-fee">service call fee</a> covers how to set and explain it. Example: "Diagnostic visit $89, credited in full if repair is approved today."</p>

<h2>Terms for plumbing estimates</h2>
<ul>
<li><strong>Concealed conditions:</strong> "If corroded pipe, rot or code violations are found once walls or floors are opened, we will stop and provide a revised estimate before continuing."</li>
<li><strong>Access and restoration:</strong> say whether drywall patching, tiling and painting are included. Usually they are not.</li>
<li><strong>Customer-supplied fixtures:</strong> labor-only warranty when the customer buys the fixture.</li>
<li><strong>Not-to-exceed:</strong> for time and materials work, a cap the job will not exceed without written approval.</li>
<li><strong>Emergency and after-hours rates.</strong></li>
</ul>
<p>Adapt a full set of clauses from our <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> guide.</p>

<h2>Common mistakes</h2>
<ul>
<li>One line reading "replace water heater - $2,100" with no parts list, which makes price shopping against you easy.</li>
<li>Leaving out permits and disposal, then adding them to the invoice.</li>
<li>No statement on concealed conditions.</li>
<li>Not recording the model or size installed, which matters for warranty claims later.</li>
<li>Waiting days to send the estimate. Send it from the job site; see <a href="/blog/how-to-send-quotation-by-email">how to send a quotation by email</a>.</li>
</ul>

<h2>How to present the estimate on site</h2>
<p>Plumbing estimates are often approved at the kitchen table, so the way you present them matters as much as the numbers. Show the customer the problem first, with a photo of the corroded tank or the camera footage of the root intrusion. Then walk through the estimate top to bottom: finding, proposed work, parts, labor, permit, total. If you offer options, start with the one you recommend and explain in a sentence why. Leave the customer a PDF copy, whether or not they sign, with the expiry date clearly visible. When they want time to think, agree a day you will call back. Customers who are shown the evidence, given a clear written price and left a copy tend to approve faster and dispute less afterwards, because nothing on the final invoice is new to them.</p>
<p>For emergency work, such as a burst pipe at night, there may be no time for a full estimate. Get written approval of at least the emergency call-out rate and the first hour, make the leak safe, then write a proper estimate for the permanent repair the next day.</p>

<h2>After the job</h2>
<p>Turn the approved estimate into a <a href="/blog/plumbing-invoice-template">plumbing invoice</a> with the same lines, adding the model and serial number of anything installed. You can create the estimate and the invoice in our <a href="/invoice-generator">free invoice generator</a>, list parts and labor as separate lines, and download a PDF to email or print, without signing up.</p>
`,
  },
  {
    slug: "electrical-estimate-template",
    title: "Electrical Estimate Template: Materials, Labor and Sample",
    description:
      "Electrical estimate template for service upgrades and rewiring: per-device and per-hour pricing, a 200A panel sample with math, permits, code and terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: [
      "bill-of-quantities-format",
      "electrician-invoice-template",
      "solar-panel-quotation-format",
    ],
    faqs: [
      {
        q: "What should an electrical estimate include?",
        a: "An electrical estimate should include your business details and electrical licence number, the customer and job address, an estimate number and validity date, the scope of work, a list of materials with quantities, labor in hours or per device, permit and inspection fees, utility coordination if needed, disposal, tax, total, a payment schedule, warranty terms, and exclusions such as drywall repair or upgrades required by inspection.",
      },
      {
        q: "How do electricians price estimates?",
        a: "Most use one of three methods: per-device or per-opening pricing (a fixed price per outlet, switch or fixture), time and materials (estimated hours multiplied by a labor rate plus materials with markup), or a flat price for a defined job such as a panel upgrade. Larger projects are often built from a takeoff of every device and length of cable, then converted to labor hours using production rates.",
      },
      {
        q: "Should an electrical estimate list the electrical code?",
        a: "It is good practice to state that work will be done to the electrical code adopted in the job's jurisdiction and inspected where required. In the US that is usually a version of NFPA 70, the National Electrical Code, as adopted and amended locally. You do not need to cite sections, but saying that inspection-required changes are extra protects you if an inspector asks for upgrades.",
      },
      {
        q: "Do electricians charge for estimates?",
        a: "Practice varies. Many electricians give free estimates for planned projects like panel upgrades, EV charger installs and renovations, and charge a service call or diagnostic fee for troubleshooting faults. If you charge, tell the customer before the visit and state on the estimate whether the fee is credited if they approve the work.",
      },
      {
        q: "What is a not-to-exceed electrical estimate?",
        a: "A not-to-exceed estimate is a time and materials estimate with a ceiling. You bill actual hours and materials, but the total will not exceed the stated figure without the customer's written approval. It suits troubleshooting and older homes where hidden wiring problems are likely, giving the customer a worst-case figure while protecting you from underpricing.",
      },
    ],
    content: `
<p>Electrical customers rarely know what a load calculation or an AFCI breaker is, but they can read a clear list of what you will install and what it costs. An <strong>electrical estimate template</strong> provides that list: the scope, every major material, labor, permits and the terms that cover what an inspector or an opened wall might reveal. Done well, it also shows the customer you are licensed and working to code.</p>

<p>This guide explains how electricians price work, the fields to include, a filled-in sample for a 200-amp service upgrade, and variations for EV chargers, rewiring and commercial projects.</p>

<h2>Three ways to price electrical work</h2>
<ol>
<li><strong>Per device or per opening:</strong> a fixed price per receptacle, switch, light fixture or circuit. Fast to estimate and easy for customers to adjust ("drop two pot lights").</li>
<li><strong>Time and materials:</strong> estimated hours x rate, plus materials. Best for troubleshooting and old wiring, ideally with a not-to-exceed cap.</li>
<li><strong>Flat job price:</strong> one price for a defined job such as a panel change or EV charger install, built internally from labor and materials.</li>
</ol>
<p>Commercial and new-build work is usually priced from a takeoff of every device, cable run and conduit length, sometimes laid out as a formal <a href="/blog/bill-of-quantities-format">bill of quantities</a>.</p>

<h2>Electrical estimate fields</h2>
<table>
<thead><tr><th>Field</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Business and licence</td><td>Bright Line Electric, licence no. as issued by your state</td></tr>
<tr><td>Estimate number</td><td>EL-26-0219 (see <a href="/blog/quotation-number-format">quotation number formats</a>)</td></tr>
<tr><td>Dates</td><td>Issued 12 Nov 2026, valid until 12 Dec 2026</td></tr>
<tr><td>Customer and site</td><td>Name, address, year built, occupied</td></tr>
<tr><td>Existing conditions</td><td>100A panel, original, no spare spaces</td></tr>
<tr><td>Scope</td><td>Upgrade to 200A service, new panel, grounding and bonding</td></tr>
<tr><td>Materials</td><td>Panel, main breaker, meter base, SE cable, ground rods</td></tr>
<tr><td>Labor</td><td>Hours or flat price</td></tr>
<tr><td>Permit, inspection, utility</td><td>Permit fee, utility disconnect / reconnect coordination</td></tr>
<tr><td>Exclusions</td><td>Drywall, painting, utility-side charges</td></tr>
<tr><td>Terms</td><td>Deposit, payment, warranty, change orders</td></tr>
</tbody>
</table>

<h2>Electrical estimate sample: 200A service upgrade</h2>
<table>
<thead><tr><th colspan="4">Bright Line Electric - Estimate EL-26-0219 | 12 Nov 2026 | Valid until 12 Dec 2026</th></tr></thead>
<tbody>
<tr><td colspan="4"><strong>Customer:</strong> Sam Ortiz | <strong>Site:</strong> 63 Pine Ridge Rd (built 1978) | <strong>Existing:</strong> 100A panel, full, adding EV charger and heat pump planned</td></tr>
<tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
<tr><td>200A main breaker panel, 40 spaces</td><td>1</td><td>$420.00</td><td>$420.00</td></tr>
<tr><td>Meter base, 200A, utility-approved</td><td>1</td><td>$185.00</td><td>$185.00</td></tr>
<tr><td>Service entrance cable, mast and fittings</td><td>1 set</td><td>$310.00</td><td>$310.00</td></tr>
<tr><td>Grounding electrode system (rods, clamps, conductor) and water/gas bonding</td><td>1 set</td><td>$140.00</td><td>$140.00</td></tr>
<tr><td>Branch breakers, transfer of existing circuits (AFCI/GFCI where required)</td><td>16</td><td>$32.00</td><td>$512.00</td></tr>
<tr><td>Labor: remove old panel and meter base, install new service, transfer and label circuits</td><td>12 hrs</td><td>$110.00</td><td>$1,320.00</td></tr>
<tr><td>Permit and inspection (as charged)</td><td>1</td><td>$175.00</td><td>$175.00</td></tr>
<tr><td>Utility coordination and disposal</td><td>1</td><td>$90.00</td><td>$90.00</td></tr>
<tr><td colspan="3"><strong>Total estimate</strong></td><td><strong>$3,152.00</strong></td></tr>
<tr><td colspan="4"><strong>Payment:</strong> 35% ($1,103.20) to order materials and pull permit; balance after passed inspection. <strong>Excluded:</strong> utility-side fees, drywall or siding repair, upgrades required by inspector beyond listed scope (priced by change order).</td></tr>
</tbody>
</table>
<p>Math check: 420 + 185 + 310 + 140 + 512 + 1,320 + 175 + 90 = 3,152. Thirty-five percent is 1,103.20. Sales tax treatment of electrical materials and labor varies by state; add it as a separate line where required.</p>
<p>Notice that the estimate records why the upgrade is needed (planned EV charger and heat pump). That context helps the customer understand the price and gives you a basis for later work on the same property.</p>

<h2>Variations by job type</h2>
<h3>EV charger installation</h3>
<p>List the charger (customer-supplied or yours), circuit size, breaker, wire run length in feet, conduit, any load management device, permit and labor. If the panel lacks capacity, show the upgrade as a separate option rather than burying it.</p>
<h3>Rewiring and renovations</h3>
<p>Price per opening for new devices, plus a line for fishing wire through finished walls. State clearly that patching is excluded or priced separately.</p>
<h3>Solar and security systems</h3>
<p>Electricians often quote the electrical side of other systems. For full system pricing see our guides to the <a href="/blog/solar-panel-quotation-format">solar panel quotation format</a> and the <a href="/blog/cctv-installation-quotation-format">CCTV installation quotation format</a>.</p>
<h3>Commercial work</h3>
<p>Add drawings and specification references, a schedule of values for progress billing, retainage terms and a list of assumptions (working hours, shutdown windows, who provides lifts). Our <a href="/blog/construction-invoice-guide">construction invoicing guide</a> explains how those estimates turn into progress invoices.</p>

<h2>Per-device price list example</h2>
<p>For renovations and add-on work, a per-device price list makes estimating fast and transparent. Build each price from your average labor time, materials and margin, then reuse it. An example for a finished-wall home:</p>
<table>
<thead><tr><th>Item</th><th>Unit</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Add receptacle on existing circuit</td><td>Each</td><td>$165</td></tr>
<tr><td>Replace receptacle with GFCI</td><td>Each</td><td>$95</td></tr>
<tr><td>Recessed LED downlight, new</td><td>Each</td><td>$185</td></tr>
<tr><td>Install customer-supplied ceiling fan on existing box</td><td>Each</td><td>$150</td></tr>
<tr><td>New 20A dedicated circuit, up to 50 ft</td><td>Each</td><td>$425</td></tr>
<tr><td>Additional wire run beyond 50 ft</td><td>Per ft</td><td>$4.50</td></tr>
</tbody>
</table>
<p>An estimate for a kitchen refresh might then read: 6 downlights x $185 = $1,110; 4 GFCI replacements x $95 = $380; one dedicated microwave circuit $425; total $1,915 plus permit. The customer can remove two lights and immediately see the new total, which shortens approval.</p>

<h2>Building labor from a takeoff</h2>
<p>For bigger jobs, count every device, fixture, panel and run from the drawings, then multiply each by a labor unit (hours per item) from your own records. Add up the hours, apply your crew rate, add materials at cost plus markup, then add overhead items: supervision, lifts, permits, waste and small tools. For example, 120 labor hours at a blended $95 per hour is $11,400 in labor; with $8,200 of materials at 15% markup ($9,430), the subtotal is $20,830 before permits and overhead. Keep the takeoff sheet with the estimate so you can price change orders on the same basis.</p>

<h2>Code, permits and inspection</h2>
<p>In the US, electrical work is generally governed by the edition of <a href="https://www.nfpa.org/codes-and-standards/nfpa-70-development/70" target="_blank" rel="noopener noreferrer">NFPA 70, the National Electrical Code</a>, that your state or city has adopted, often with local amendments. Editions are revised every three years and adoption dates differ by jurisdiction. Your estimate does not need to quote code sections, but it should state that work will be performed to the applicable code, permitted where required and subject to inspection. This is general information, not legal advice.</p>

<h2>Terms for electrical estimates</h2>
<ul>
<li><strong>Inspection-required changes:</strong> additional work requested by the inspector outside the listed scope is billed by change order.</li>
<li><strong>Concealed conditions:</strong> damaged or undersized wiring, aluminum branch wiring or unpermitted work found during the job will be reported and priced before correction.</li>
<li><strong>Utility work:</strong> who arranges disconnect and reconnect, and that utility fees are separate.</li>
<li><strong>Customer-supplied equipment:</strong> labor warranty only.</li>
<li><strong>Change orders:</strong> any added device or circuit is written up and approved first; see our guide on <a href="/blog/scope-creep-change-order">controlling scope creep with change orders</a>.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Not recording the existing panel size and condition, which explains the price.</li>
<li>Forgetting permit lead times in the schedule.</li>
<li>Bundling materials and labor into one number, which hides your value and invites haggling.</li>
<li>Omitting utility-side costs, then surprising the customer.</li>
<li>No expiry date while copper and equipment prices move.</li>
</ul>

<h2>Time and materials with a not-to-exceed cap</h2>
<p>Troubleshooting a tripping breaker or a dead circuit in an older house is hard to price in advance. A not-to-exceed estimate solves this: you bill actual time and materials, but you state a ceiling the customer will not pay above without written approval. For example: "Diagnose and repair loss of power to two bedroom circuits. Billed at $110 per hour plus materials. Not to exceed $650 without further approval. Minimum charge 1 hour." Record start and finish times on the work order and attach them to the invoice. If you reach 80% of the cap without finding the fault, call the customer, explain what you have ruled out and agree the next step. This approach keeps the job moving without either side taking an open-ended risk, and it gives the customer a firm worst case.</p>

<h2>From estimate to invoice</h2>
<p>When the work passes inspection, carry the approved lines into your <a href="/blog/electrician-invoice-template">electrician invoice</a>, subtract the deposit and add any approved change orders as separate lines. You can build both in our <a href="/invoice-generator">invoice generator</a>: add your licence number in the header, list materials and labor, and download a PDF for free with no sign-up.</p>
`,
  },
  {
    slug: "hvac-estimate-template",
    title: "HVAC Estimate Template: Equipment, Labor and Sample",
    description:
      "HVAC estimate template for replacements, repairs and maintenance: load sizing, equipment and labor lines, a heat pump sample with math, tax credits and terms.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "United States",
    related: [
      "amc-invoice-format",
      "hvac-invoice-template",
      "service-report-template",
    ],
    faqs: [
      {
        q: "What should be included in an HVAC estimate?",
        a: "An HVAC estimate should include your business and licence details, customer and site address, estimate number and validity date, the existing equipment and its condition, the recommended equipment with brand-neutral model details, capacity and efficiency ratings, line items for equipment, line set, pad, thermostat, electrical and ductwork changes, refrigerant, permit, removal and disposal, labor, total, warranty, financing or payment terms and exclusions.",
      },
      {
        q: "How do I size equipment for an HVAC estimate?",
        a: "Base sizing on a load calculation rather than the size of the old unit. In the US, the ACCA Manual J method is widely used to calculate heating and cooling loads from the home's size, insulation, windows, orientation and climate. Note on the estimate that sizing is based on a load calculation, and keep the calculation on file in case the customer or inspector asks.",
      },
      {
        q: "Can customers still claim a federal tax credit for a heat pump?",
        a: "Not for new installations in 2026. The IRS states that the Energy Efficient Home Improvement Credit under section 25C is not allowed for property placed in service after December 31, 2025, following the 2025 tax law changes. Equipment installed and placed in service in 2025 may still be claimed on a 2025 return. Check state or utility rebates, which are separate, and avoid promising any credit on your estimate.",
      },
      {
        q: "Should HVAC estimates offer multiple options?",
        a: "Yes, many contractors present good, better and best options with different efficiency levels, warranties and features, each with its own total. Options help customers choose based on budget and running costs, and they reduce the chance the customer goes elsewhere to compare. Keep the scope identical across options apart from the equipment, so the comparison is fair.",
      },
      {
        q: "How long should an HVAC estimate be valid?",
        a: "Thirty days is common, but equipment prices and availability can change, especially around refrigerant transitions and peak seasons. State the expiry date and that pricing depends on equipment availability at the time of order. For emergency replacements in extreme weather, a shorter validity of 7 to 14 days is reasonable.",
      },
    ],
    content: `
<p>When an air conditioner dies in July or a furnace fails in January, the customer will often decide on a replacement within a day. An <strong>HVAC estimate template</strong> that clearly shows the recommended equipment, why it is the right size, every installation line and the total gives them the confidence to sign quickly. It also protects you, because the scope is written down before you order a $5,000 unit.</p>

<p>This guide covers the fields an HVAC estimate needs, how to present good-better-best options, a worked heat pump replacement sample, repair and maintenance variations, and the 2026 position on federal tax credits.</p>

<h2>Types of HVAC estimates</h2>
<ul>
<li><strong>Replacement estimates:</strong> new furnace, air conditioner, heat pump or mini-split, usually with options.</li>
<li><strong>Repair estimates:</strong> diagnosis plus parts and labor, often flat-rate from a price book.</li>
<li><strong>Maintenance agreements:</strong> annual or semi-annual tune-ups priced per year. Billing these is covered in the <a href="/blog/amc-invoice-format">AMC invoice format</a> guide.</li>
<li><strong>Ductwork and new construction:</strong> priced from a design and a takeoff of duct runs and registers.</li>
</ul>

<h2>HVAC estimate fields</h2>
<table>
<thead><tr><th>Section</th><th>What to include</th></tr></thead>
<tbody>
<tr><td>Header</td><td>Business name, licence, insurance, contact, estimate number, dates</td></tr>
<tr><td>Customer and site</td><td>Name, address, home size, number of floors</td></tr>
<tr><td>Existing system</td><td>Type, age, capacity, condition, reason for replacement</td></tr>
<tr><td>Sizing basis</td><td>Load calculation reference (for example Manual J)</td></tr>
<tr><td>Recommended equipment</td><td>Type, capacity (tons or BTU/h), efficiency ratings (SEER2, HSPF2, AFUE), refrigerant</td></tr>
<tr><td>Installation items</td><td>Line set, pad, disconnect, whip, condensate, thermostat, duct transitions, filter rack</td></tr>
<tr><td>Permit, removal, disposal</td><td>Including refrigerant recovery from the old unit</td></tr>
<tr><td>Labor</td><td>Flat install price or crew hours</td></tr>
<tr><td>Warranty</td><td>Manufacturer parts warranty (and registration condition), your labor warranty</td></tr>
<tr><td>Terms</td><td>Deposit, payment, financing, validity, exclusions</td></tr>
</tbody>
</table>

<h2>HVAC estimate sample: heat pump replacement</h2>
<table>
<thead><tr><th colspan="4">Comfort Air Services - Estimate HV-2026-774 | 12 Nov 2026 | Valid until 12 Dec 2026</th></tr></thead>
<tbody>
<tr><td colspan="4"><strong>Customer:</strong> Lena Brooks | <strong>Site:</strong> 41 Willow Bend, 1,800 sq ft, 2 floors | <strong>Existing:</strong> 15-year-old 3-ton split AC with gas furnace; AC compressor failed | <strong>Sizing:</strong> Manual J load calculation, 2.5-ton cooling recommended</td></tr>
<tr><th>Description</th><th>Qty</th><th>Unit price</th><th>Amount</th></tr>
<tr><td>2.5-ton split heat pump outdoor unit, SEER2-rated (dual fuel with existing furnace)</td><td>1</td><td>$3,650.00</td><td>$3,650.00</td></tr>
<tr><td>Matching evaporator coil</td><td>1</td><td>$980.00</td><td>$980.00</td></tr>
<tr><td>Line set replacement, 30 ft, insulated</td><td>1</td><td>$340.00</td><td>$340.00</td></tr>
<tr><td>Equipment pad, disconnect and electrical whip</td><td>1</td><td>$260.00</td><td>$260.00</td></tr>
<tr><td>Programmable thermostat for dual fuel control</td><td>1</td><td>$210.00</td><td>$210.00</td></tr>
<tr><td>Refrigerant recovery and disposal of old condenser and coil</td><td>1</td><td>$175.00</td><td>$175.00</td></tr>
<tr><td>Installation labor, start-up, charge verification and commissioning</td><td>1</td><td>$1,850.00</td><td>$1,850.00</td></tr>
<tr><td>Permit (as charged)</td><td>1</td><td>$150.00</td><td>$150.00</td></tr>
<tr><td colspan="3"><strong>Total estimate</strong></td><td><strong>$7,615.00</strong></td></tr>
<tr><td colspan="4"><strong>Warranty:</strong> manufacturer parts warranty subject to registration; 2-year labor warranty. <strong>Payment:</strong> 25% deposit ($1,903.75) to order equipment, balance on completion.</td></tr>
</tbody>
</table>
<p>Math check: 3,650 + 980 + 340 + 260 + 210 + 175 + 1,850 + 150 = 7,615. A quarter of 7,615 is 1,903.75. Sales tax rules for HVAC equipment and installation vary by state, and some states treat the installed system as part of the property; check your state's rule or see our overview of <a href="/blog/sales-tax-on-services-by-state">sales tax on services by state</a>.</p>

<h2>Good, better, best options</h2>
<p>Below the main estimate, a short options table lets the customer compare without a second visit:</p>
<table>
<thead><tr><th>Option</th><th>Equipment</th><th>Labor warranty</th><th>Total</th></tr></thead>
<tbody>
<tr><td>Good</td><td>Replace AC only, 2.5-ton, standard efficiency</td><td>1 year</td><td>$6,240.00</td></tr>
<tr><td>Better</td><td>2.5-ton heat pump, dual fuel (as above)</td><td>2 years</td><td>$7,615.00</td></tr>
<tr><td>Best</td><td>2.5-ton variable-speed heat pump, higher efficiency, smart thermostat</td><td>5 years</td><td>$9,880.00</td></tr>
</tbody>
</table>
<p>Keep the installation scope the same across options so the difference is purely equipment and warranty.</p>

<h2>Repair estimate format</h2>
<p>For repairs, record the diagnosis first, then the fix. Example: "Diagnostic: capacitor failed (tested 22 uF vs 45 uF rated). Replace dual run capacitor, flat rate $245, includes part and labor." If you use flat-rate pricing, list the task price; if you work time and materials, show hours and parts. Whether to use one or the other is discussed in <a href="/blog/fixed-price-vs-time-and-materials">fixed price versus time and materials</a>. After the visit, give the customer a <a href="/blog/service-report-template">service report</a> recording readings, work done and recommendations.</p>

<h2>Tax credits and rebates in 2026</h2>
<p>Many older estimate templates still mention a federal heat pump tax credit. According to the <a href="https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit" target="_blank" rel="noopener noreferrer">IRS Energy Efficient Home Improvement Credit page</a>, the section 25C credit is not allowed for property placed in service after December 31, 2025. Remove any federal credit language from 2026 estimates. State, local and utility rebates may still exist and have their own rules, so if you mention one, name the program and state that eligibility is the customer's responsibility to confirm. This is general information, not tax advice.</p>

<h2>Refrigerant and technical notes</h2>
<ul>
<li>State the refrigerant type of the new equipment. The US has been transitioning residential equipment to lower-GWP refrigerants, and a mismatch between an old line set or coil and a new refrigerant affects scope and price.</li>
<li>Note that refrigerant recovery from the old unit will be done by certified technicians, as federal rules require.</li>
<li>Record electrical requirements: if the new unit needs a different breaker size, include the change or exclude it explicitly.</li>
</ul>

<h2>Terms for HVAC estimates</h2>
<ul>
<li><strong>Equipment availability:</strong> substitutions of equal or better rating may be made with the customer's approval.</li>
<li><strong>Ductwork:</strong> existing ducts are reused as-is unless listed; leakage or sizing problems found are quoted separately.</li>
<li><strong>Electrical:</strong> panel upgrades are excluded unless listed.</li>
<li><strong>Warranty registration:</strong> who registers the equipment and by when.</li>
<li><strong>Validity:</strong> state an expiry date, then follow up. Our <a href="/blog/quote-follow-up-email">quote follow-up email templates</a> are useful for replacement quotes that the customer is still considering.</li>
</ul>

<h2>Maintenance agreement estimate</h2>
<p>Maintenance plans are often sold right after an install or a repair. Present them as a short estimate of their own:</p>
<table>
<thead><tr><th>Item</th><th>Frequency</th><th>Price</th></tr></thead>
<tbody>
<tr><td>Cooling tune-up (coil check, electrical test, refrigerant readings, condensate drain)</td><td>Spring</td><td>Included</td></tr>
<tr><td>Heating tune-up (burner, heat exchanger visual, safety controls, airflow)</td><td>Autumn</td><td>Included</td></tr>
<tr><td>Priority scheduling and 10% off repairs</td><td>All year</td><td>Included</td></tr>
<tr><td colspan="2"><strong>Annual plan fee</strong> (or $16.50 per month)</td><td><strong>$198.00</strong></td></tr>
</tbody>
</table>
<p>$16.50 x 12 = $198. List exactly what each visit includes and what is excluded (filters, parts, refrigerant top-ups), so the plan does not become an open-ended repair promise.</p>

<h2>Explaining efficiency ratings to customers</h2>
<p>Ratings on an estimate mean little unless you explain them in one line each. SEER2 measures cooling efficiency over a season, HSPF2 measures heat pump heating efficiency, and AFUE is the share of fuel a furnace turns into heat (a 96% AFUE furnace wastes about 4%). The 2 in SEER2 and HSPF2 refers to the updated test procedure used in the US since 2023. If you show annual running-cost comparisons between options, state the assumptions (energy price, hours of use) so they are not taken as a guarantee.</p>

<h2>Common HVAC estimate mistakes</h2>
<ul>
<li>Sizing by matching the old unit instead of a load calculation.</li>
<li>Leaving out the line set, pad or thermostat, then adding them on the day.</li>
<li>Promising tax credits that have ended.</li>
<li>No refrigerant information, so compatibility issues show up at install.</li>
<li>Taking the deposit informally. Issue a proper <a href="/blog/deposit-invoice">deposit invoice</a> when you order equipment.</li>
</ul>

<h2>Presenting a replacement estimate</h2>
<p>Replacement decisions are expensive and often urgent, so structure the conversation around the estimate. Start with the existing system: its age, the failed part and the cost to repair it, so the customer can weigh repair against replacement. A common rule of thumb in the trade is to compare the repair cost against the age of the unit and the price of a new one, but present the numbers and let the customer decide. Then explain the load calculation result in plain terms ("your home needs about 2.5 tons, not the 3 tons you have now, which is why the old unit cycled on and off"). Walk through the options table, point out the warranty differences, and leave a PDF with the expiry date. If financing is available, show the cash price as well, and keep finance terms on a separate document from the lender.</p>

<h2>From estimate to invoice</h2>
<p>After commissioning, the approved lines become your <a href="/blog/hvac-invoice-template">HVAC invoice</a>, with model and serial numbers added and the deposit deducted. You can build the estimate in our <a href="/invoice-generator">invoice generator</a>, add your option table as line items, and download it as a PDF, all free and without creating an account.</p>
`,
  },
  {
    slug: "auto-repair-estimate-template",
    title: "Auto Repair Estimate Template: Parts, Labor and Sample",
    description:
      "Auto repair estimate template with vehicle details, labor hours, part types, shop supplies, a brake job sample with math, customer approval and state rules.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "United States",
    related: [
      "auto-parts-invoice-template",
      "auto-repair-invoice-template",
      "job-sheet-template",
    ],
    faqs: [
      {
        q: "What should an auto repair estimate include?",
        a: "Include the shop's name, address and any state registration number, the customer's name and contact, vehicle year, make, model, VIN, licence plate and odometer reading, the customer's complaint, the diagnosis, each repair with parts and labor listed separately, part type (new, used, rebuilt, aftermarket or OEM), shop supplies, tax, total, validity, and a signature line authorizing the work.",
      },
      {
        q: "Is a written estimate required for car repairs?",
        a: "In some states, yes. California, for example, requires auto repair shops to give a written estimate before starting work and prohibits charging more than the estimate without the customer's permission. Other states have similar rules, sometimes above a dollar threshold. Even where it is not required, a signed written estimate is the best protection for both the shop and the customer.",
      },
      {
        q: "How is labor calculated on an auto repair estimate?",
        a: "Most shops multiply a published or standard labor time for the job by their hourly labor rate. For example, if front brake pads and rotors are rated at 1.5 hours and the shop rate is $140 per hour, labor is $210. The time may differ from the actual time spent, but it gives a consistent price that customers can compare between shops.",
      },
      {
        q: "What happens if the repair costs more than the estimate?",
        a: "The shop should stop, contact the customer, explain the additional work and its cost, and get approval before continuing. Record the approval on the estimate or repair order with the date, time, method (phone, text or in person), the name of the person who approved it and the new total. Many state rules require this step before additional charges can be billed.",
      },
      {
        q: "Can a shop charge for a diagnosis or estimate?",
        a: "Yes, shops commonly charge a diagnostic fee, especially for electrical faults, check engine lights and drivability problems that need testing time. The fee should be disclosed before the work, written on the estimate and, if the shop credits it toward the repair, that should be stated too. If teardown is needed to estimate, the cost of teardown and reassembly should also be disclosed.",
      },
    ],
    content: `
<p>A customer drops off a car with a grinding noise from the front wheels. Before a technician touches a bolt, the shop needs an <strong>auto repair estimate template</strong> filled in with the vehicle details, what was found, what will be replaced, the parts and labor cost and the customer's signature. In several states that written estimate is a legal requirement, and everywhere it is the document that stops "I never agreed to that" at pickup.</p>

<p>This guide covers the fields an auto repair estimate needs, how labor and parts are priced, a filled-in brake job sample, how to handle additional work found mid-repair, and the state rules shops should know about.</p>

<h2>What an auto repair estimate is</h2>
<p>An auto repair estimate is a written statement of the repairs a shop proposes and their expected cost, given to the customer for approval before work starts. Once signed, it becomes the authorization for the repair order. The final document, the invoice, must then match what was approved plus any additional work the customer agreed to. The <a href="/blog/auto-repair-invoice-template">auto repair invoice template</a> shows that final step.</p>

<h2>Auto repair estimate fields</h2>
<table>
<thead><tr><th>Section</th><th>Fields</th></tr></thead>
<tbody>
<tr><td>Shop</td><td>Name, address, phone, state registration or licence number where required</td></tr>
<tr><td>Estimate</td><td>Estimate / RO number, date, time, service advisor, valid until</td></tr>
<tr><td>Customer</td><td>Name, phone, email, preferred contact method for approvals</td></tr>
<tr><td>Vehicle</td><td>Year, make, model, engine, VIN, plate, odometer in</td></tr>
<tr><td>Concern</td><td>Customer's description in their words</td></tr>
<tr><td>Diagnosis</td><td>What was found, with measurements where useful</td></tr>
<tr><td>Repairs</td><td>Each job with labor and parts as separate lines</td></tr>
<tr><td>Parts detail</td><td>Part description, quantity, price, type (new OEM, aftermarket, used, rebuilt)</td></tr>
<tr><td>Fees</td><td>Diagnostic, shop supplies, hazardous waste disposal</td></tr>
<tr><td>Totals</td><td>Parts, labor, fees, tax, total</td></tr>
<tr><td>Authorization</td><td>Signature, date, return-of-replaced-parts choice</td></tr>
</tbody>
</table>
<p>At the counter, many shops record the concern and initial inspection on a <a href="/blog/job-sheet-template">job sheet</a>, then build the estimate from it once the technician has diagnosed the car.</p>

<h2>How labor and parts are priced</h2>
<h3>Labor</h3>
<p>Shops usually charge labor using a standard time for each operation multiplied by the shop's hourly rate. If a job is rated at 1.5 hours and the rate is $140, labor is 1.5 x 140 = $210, whether the technician takes 1.2 or 1.8 hours. Write the hours and the rate on the estimate so customers can see the basis.</p>
<h3>Parts</h3>
<p>List each part with its quantity and price, and say what kind of part it is. Customers care about the difference between original-equipment, aftermarket, used and rebuilt parts, and some state rules require shops to disclose it. Clear descriptions matter; our guide on <a href="/blog/invoice-line-item-descriptions">writing line item descriptions</a> applies directly. Shops that also sell parts over the counter use a separate <a href="/blog/auto-parts-invoice-template">auto parts invoice</a>.</p>
<h3>Fees</h3>
<p>Shop supplies (cleaners, rags, small hardware) are often a percentage of labor with a cap, and hazardous waste or tyre disposal fees may apply. State them as separate lines so they are not a surprise.</p>

<h2>Auto repair estimate sample: front brakes</h2>
<table>
<thead><tr><th colspan="5">Main Street Auto Care - Estimate RO-58213 | 12 Nov 2026, 9:40 am | Valid 30 days</th></tr></thead>
<tbody>
<tr><td colspan="5"><strong>Customer:</strong> Chris Navarro, preferred contact: text | <strong>Vehicle:</strong> 2019 compact sedan, 2.0L, VIN on file, odometer 68,412</td></tr>
<tr><td colspan="5"><strong>Concern:</strong> grinding noise when braking. <strong>Diagnosis:</strong> front pads worn to 2 mm, rotors scored below minimum thickness; rear pads 6 mm, OK.</td></tr>
<tr><th>Description</th><th>Type</th><th>Qty / hrs</th><th>Unit price</th><th>Amount</th></tr>
<tr><td>Labor: replace front brake pads and rotors, clean and lubricate slides</td><td>Labor</td><td>1.5 hrs</td><td>$140.00</td><td>$210.00</td></tr>
<tr><td>Front brake pad set, ceramic</td><td>New, aftermarket</td><td>1</td><td>$68.00</td><td>$68.00</td></tr>
<tr><td>Front brake rotors</td><td>New, aftermarket</td><td>2</td><td>$74.00</td><td>$148.00</td></tr>
<tr><td>Brake fluid top-off and hardware kit</td><td>New</td><td>1</td><td>$22.00</td><td>$22.00</td></tr>
<tr><td>Shop supplies (8% of labor, max $35)</td><td>Fee</td><td>1</td><td>$16.80</td><td>$16.80</td></tr>
<tr><td colspan="4">Parts subtotal</td><td>$238.00</td></tr>
<tr><td colspan="4">Labor and supplies subtotal</td><td>$226.80</td></tr>
<tr><td colspan="4">Sales tax on parts at 8% (example rate)</td><td>$19.04</td></tr>
<tr><td colspan="4"><strong>Estimated total</strong></td><td><strong>$483.84</strong></td></tr>
<tr><td colspan="5">Diagnostic fee $0 (included with approved brake repair). Replaced parts: [ ] return to me [ ] dispose. <strong>Customer authorization:</strong> ____________ Date ______</td></tr>
</tbody>
</table>
<p>Math check: parts = 68 + 148 + 22 = 238. Shop supplies = 8% of 210 = 16.80, below the $35 cap. Labor and supplies = 210 + 16.80 = 226.80. Tax at 8% on parts = 19.04. Total = 238 + 226.80 + 19.04 = 483.84. Some states tax labor and supplies on vehicle repairs too; check the rule in your state, and see our guide to <a href="/blog/sales-tax-on-invoices-us">showing sales tax on US invoices</a>.</p>

<h2>Diagnostic and teardown estimates</h2>
<p>Some faults cannot be priced until the shop has tested or partly disassembled the vehicle: an intermittent electrical problem, an engine noise, a transmission that slips. In those cases, write a first estimate for the diagnosis itself:</p>
<ul>
<li><strong>Diagnostic time:</strong> for example 1.0 hr at $140 = $140, to scan codes, road test and perform pinpoint tests.</li>
<li><strong>Teardown and reassembly,</strong> if needed to inspect internal parts, with its own price, and a note on whether reassembly is included if the customer declines the repair.</li>
<li><strong>What the customer will receive:</strong> a findings summary and a repair estimate before any repair work starts.</li>
</ul>
<p>Customers accept diagnostic charges far more readily when they know the amount in advance and what they get for it.</p>

<h2>Urgent, recommended and monitor items</h2>
<p>Inspections often turn up more than the customer came in for. Instead of one long list, group findings on the estimate by priority:</p>
<table>
<thead><tr><th>Priority</th><th>Example</th><th>Estimate</th></tr></thead>
<tbody>
<tr><td>Safety, repair now</td><td>Front pads at 2 mm, rotors below minimum</td><td>$483.84</td></tr>
<tr><td>Recommended soon</td><td>Coolant due by mileage interval</td><td>$149.00</td></tr>
<tr><td>Monitor</td><td>Rear pads at 6 mm; recheck at next service</td><td>No charge</td></tr>
</tbody>
</table>
<p>Ask the customer to approve or decline each group, and record declined safety items on the estimate. That record protects the shop if a declined item later fails.</p>

<h2>Additional work found during the repair</h2>
<p>Suppose the technician finds a leaking front caliper while replacing the pads. The right process is:</p>
<ol>
<li>Stop work on the new item.</li>
<li>Contact the customer, explain the finding and price it: caliper $96 + 0.5 hrs labor $70 + tax on part.</li>
<li>Record approval on the estimate: date, time, method, name of the person approving, and the revised total.</li>
<li>Only then continue.</li>
</ol>
<p>Writing this down protects the shop if the customer disputes the bill, and in some states it is required before additional charges can be made.</p>

<h2>State rules on written estimates</h2>
<p>Several states regulate auto repair estimates. In California, for example, the <a href="https://dcba.lacounty.gov/portfolio/car-repairs/" target="_blank" rel="noopener noreferrer">Los Angeles County Department of Consumer and Business Affairs</a> explains that shops must give a written estimate before starting repairs and cannot charge more than the estimate without the customer's permission, and that repair shops must be registered with the Bureau of Automotive Repair. Other states have their own rules, some with dollar thresholds or a requirement to offer replaced parts back. Check the consumer protection agency in your state. This is general information, not legal advice.</p>

<h2>Variations for other auto businesses</h2>
<ul>
<li><strong>Mobile mechanics:</strong> add a call-out or travel fee line and note any work that cannot be done roadside. See the <a href="/blog/mobile-mechanic-invoice-template">mobile mechanic invoice template</a>.</li>
<li><strong>Tyre shops:</strong> list tyre size, load and speed rating, mounting, balancing, valve stems, disposal and alignment. The <a href="/blog/tyre-shop-invoice-template">tyre shop invoice template</a> shows the typical lines.</li>
<li><strong>Body shops:</strong> estimates are often prepared for insurers, with panel-by-panel labor (body, refinish, mechanical) and paint materials. Keep the customer's authorization separate from the insurer's approval.</li>
</ul>

<h2>Common mistakes</h2>
<ul>
<li>Not recording the odometer and VIN, which matter for warranty and disputes.</li>
<li>Combining parts and labor into one price per job.</li>
<li>Starting additional work on verbal approval with nothing written down.</li>
<li>Not stating the part type, then arguing about aftermarket versus original parts at pickup.</li>
<li>No authorization signature on the estimate.</li>
</ul>

<h2>Create your estimate</h2>
<p>You can create an auto repair estimate in our <a href="/invoice-generator">invoice generator</a>: rename the document to Estimate, put vehicle details and the diagnosis in the notes, list labor and parts as separate lines, and download a PDF for the customer to sign. It is free, and you do not need to register. When the car is ready, reuse the same lines as the final invoice.</p>
`,
  },
];
