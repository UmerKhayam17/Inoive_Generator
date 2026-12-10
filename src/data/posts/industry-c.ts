import type { PostDraft } from "../blog";

export const INDUSTRY_POSTS_C: PostDraft[] = [
  {
    slug: "roofing-invoice-template",
    title: "Roofing Invoice Template: Squares, Tear-Off & Claims",
    description:
      "A free roofing invoice template guide: bill by the square, split materials and labor, handle insurance supplements, deposits and lien waivers, with an example.",
    category: "industry-invoices",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["contractor-invoice-template", "deposit-invoice"],
    faqs: [
      {
        q: "How do roofers price a job on an invoice?",
        a: "Most roofers price by the square, which is 100 square feet of roof surface. Tear-off, underlayment, shingles and installation labor are usually quoted per square, while drip edge and ridge vent are priced per linear foot and items like pipe boots or permits are priced per unit.",
      },
      {
        q: "What is a supplement on a roofing insurance claim?",
        a: "A supplement is a request to the insurer for additional money after the original estimate, usually because hidden damage such as rotten decking was found during tear-off or because code-required items were missed. Document it with photos and quantities, and show it as a separate, clearly labeled line on your final invoice.",
      },
      {
        q: "Can a roofer waive the homeowner's insurance deductible?",
        a: "In several states, no. Texas and Colorado, for example, have laws that prohibit roofing contractors from waiving, rebating or absorbing a homeowner's deductible on an insurance-funded job. Even where it isn't specifically banned, it can be treated as insurance fraud, so bill the full contract price.",
      },
      {
        q: "Should I include a lien waiver with my roofing invoice?",
        a: "Many homeowners, lenders and general contractors ask for one before releasing payment. Send a conditional waiver with the invoice and an unconditional waiver once the payment has cleared. Some states, including California and Texas, require specific statutory waiver forms, so use your state's wording.",
      },
      {
        q: "How much deposit can a roofer ask for?",
        a: "It depends on the state. Some states cap home-improvement deposits at a fixed amount or a percentage of the contract, and others leave it to the contract. Check your state contractor licensing rules, then put the agreed deposit and the remaining payment schedule in writing.",
      },
      {
        q: "When does the insurer release recoverable depreciation on a roof claim?",
        a: "Usually after the work is finished and the insurer sees proof of completion. Most replacement cost policies pay the actual cash value first, then release the withheld depreciation once the final invoice is submitted, sometimes with a certificate of completion or photos. Policies often set a deadline for finishing the work and claiming it, so check the policy wording or ask the adjuster, and send your final invoice promptly so the homeowner can claim.",
      },
      {
        q: "How should I invoice a small roof repair instead of a full replacement?",
        a: "Bill repairs by time and materials or as a flat repair price, not by the square. List the problem found, the work done (for example, replacing 12 shingles and resealing a pipe boot), the materials used, labor hours and any service call or minimum charge. Add photos of the repaired area and note anything you saw but did not fix, such as worn flashing elsewhere, so the homeowner has a record if a leak appears later.",
      },
      {
        q: "Is a roof replacement tax deductible for the property owner?",
        a: "It depends on the property. On a rental or business property, a new roof is usually a capital improvement that is depreciated over several years rather than deducted at once, while a small repair may be deductible as an expense. On a main home, a new roof generally isn't deductible but can add to the home's cost basis. Either way, your itemized invoice is the owner's evidence, so point them to a tax professional or IRS guidance.",
      },
      {
        q: "What can I do if a homeowner keeps the insurance money and doesn't pay my invoice?",
        a: "Follow your contract and your state's lien process. Send a written demand with the invoice, contract and payments received, then consider a mechanic's lien, which usually has strict notice and filing deadlines that vary by state, often counted from your last day of work. Small claims court or a collection attorney are other routes. Because deadlines can be short, check your state's lien law or speak to a construction lawyer as soon as payment is clearly late.",
      },
      {
        q: "Can I charge for a roof inspection or estimate?",
        a: "Yes, if you tell the homeowner before you go out. Many roofers give free estimates for replacements but charge for detailed inspections, leak investigations or reports for a home sale. If you charge, invoice it as its own job with the date, what you inspected and any report delivered. Some roofers credit the inspection fee against the job if the homeowner signs within a set period; if you do, state that rule on the invoice.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A roofing invoice template should list the roof size in squares (one square is 100 square feet), tear-off and disposal, each material with its quantity, installation labor, extras such as decking replacement found during tear-off, permits, the deposit already paid and the balance due. On insurance jobs, also show the claim number and keep any supplement on its own line.</p>

<p>Roofing invoices carry more money than most trade invoices, and they're read by more people: the homeowner, sometimes a spouse, an insurance adjuster, and occasionally a mortgage company that co-signs the claim check. This guide covers what belongs on a roofing invoice template, how to price squares, how to handle supplements and deductibles, and a full worked example. You can build yours in the <a href="/invoice-generator?template=bold">free invoice generator with the Bold template</a>, which gives you a strong header for your company name and license number.</p>

<h2>What should a roofing invoice include?</h2>
<p>Start with the fields any contractor invoice needs (our <a href="/blog/contractor-invoice-template">contractor invoice template guide</a> covers those), then add the details specific to roofing work:</p>
<ul>
<li><strong>Contractor license or registration number</strong>, where your state or city requires one on contracts and invoices.</li>
<li><strong>Job address</strong>, which is often different from the billing address on rental or investment properties.</li>
<li><strong>Roof measurements</strong>: total squares, pitch, number of layers torn off and the measurement source (hand measured or an aerial report).</li>
<li><strong>Material specifications</strong>: shingle manufacturer, product line and color, underlayment type, ice and water shield coverage.</li>
<li><strong>Insurance details</strong> on claim jobs: insurer, claim number and the adjuster's name.</li>
<li><strong>Payments received</strong>: deposit, material draw or insurance checks already endorsed to you.</li>
<li><strong>Warranty terms</strong>: your workmanship warranty and a note that manufacturer warranties are registered separately.</li>
<li><strong>Lien waiver reference</strong>, if you're attaching a conditional waiver with this invoice.</li>
</ul>

<h2>How to price roofing work: squares, linear feet and units</h2>
<p>Roofing has its own units, and using them on the invoice makes it easy for an adjuster or a second-opinion contractor to check your numbers.</p>
<table><thead><tr><th>Item</th><th>Usual unit</th><th>Notes</th></tr></thead><tbody>
<tr><td>Tear-off and disposal</td><td>Per square, per layer</td><td>Second and third layers usually cost extra</td></tr>
<tr><td>Shingles</td><td>Per square</td><td>Include waste; 10–15% is common on hip and cut-up roofs</td></tr>
<tr><td>Underlayment</td><td>Per square</td><td>Synthetic or felt, state which</td></tr>
<tr><td>Ice and water shield</td><td>Per roll or per square</td><td>Eaves, valleys and penetrations; often code-required in cold climates</td></tr>
<tr><td>Drip edge, starter, ridge cap, ridge vent</td><td>Per linear foot</td><td>Measured along eaves, rakes and ridges</td></tr>
<tr><td>Decking (OSB or plywood)</td><td>Per sheet</td><td>Only what is found rotten during tear-off</td></tr>
<tr><td>Pipe boots, vents, flashing kits</td><td>Each</td><td>Count them on the estimate so the final invoice matches</td></tr>
<tr><td>Steep or high roof charge</td><td>Per square</td><td>For pitches that need extra safety setup</td></tr>
<tr><td>Dumpster, permit</td><td>Flat</td><td>Pass the permit through at cost or as a stated fee</td></tr>
</tbody></table>
<p>Separate materials from labor even if you sold the job at one price per square. It makes supplements easier to justify, and in many states it also matters for sales tax, as explained below. An <a href="/blog/itemized-invoice">itemized invoice</a> is also far harder to dispute than a single "Roof replacement: $14,894" line.</p>

<h2>Worked example: a roof replacement invoice</h2>
<p>A 28-square, one-layer asphalt roof on a single-family home. The homeowner paid a $4,000 deposit at signing. During tear-off the crew found six sheets of rotten decking, which were approved by the adjuster as a supplement.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Tear-off and haul-away, 1 layer</td><td>28 sq</td><td>$85.00</td><td>$2,380.00</td></tr>
<tr><td>Architectural shingles, Charcoal (incl. waste)</td><td>31 sq</td><td>$135.00</td><td>$4,185.00</td></tr>
<tr><td>Synthetic underlayment</td><td>28 sq</td><td>$22.00</td><td>$616.00</td></tr>
<tr><td>Ice and water shield, eaves and valleys</td><td>6 rolls</td><td>$95.00</td><td>$570.00</td></tr>
<tr><td>Drip edge, eaves and rakes</td><td>220 lf</td><td>$3.25</td><td>$715.00</td></tr>
<tr><td>Ridge vent</td><td>40 lf</td><td>$9.50</td><td>$380.00</td></tr>
<tr><td>Pipe boots</td><td>3</td><td>$45.00</td><td>$135.00</td></tr>
<tr><td>Installation labor</td><td>28 sq</td><td>$165.00</td><td>$4,620.00</td></tr>
<tr><td>Supplement S-1: replace rotten OSB decking (photos attached)</td><td>6 sheets</td><td>$78.00</td><td>$468.00</td></tr>
<tr><td>Dumpster rental and disposal</td><td>1</td><td>$575.00</td><td>$575.00</td></tr>
<tr><td>Building permit</td><td>1</td><td>$250.00</td><td>$250.00</td></tr>
<tr><td colspan="3"><strong>Contract total</strong></td><td><strong>$14,894.00</strong></td></tr>
<tr><td colspan="3">Less deposit received 2 October 2026</td><td>−$4,000.00</td></tr>
<tr><td colspan="3"><strong>Balance due</strong></td><td><strong>$10,894.00</strong></td></tr>
</tbody></table>
<p>Check the maths: $2,380 + $4,185 + $616 + $570 + $715 + $380 + $135 + $4,620 + $468 + $575 + $250 = $14,894. Subtract the $4,000 deposit and $10,894 remains.</p>

<h3>How the insurance money lines up</h3>
<p>Suppose the insurer approved $14,894 replacement cost value (RCV) including the supplement, with a $1,500 deductible and $3,100 of recoverable depreciation held back. The first check is the actual cash value: $14,894 − $3,100 − $1,500 = $10,294. After the work is done, the insurer usually releases the $3,100 once it receives your final invoice and completion photos. The homeowner pays the $1,500 deductible. Those three amounts add back up to $14,894. Your invoice should show the full contract price, not a figure reduced by the deductible.</p>

<h2>Insurance claims, supplements and deductibles</h2>
<p>Insurance jobs go wrong on paperwork more than on workmanship. A few habits help:</p>
<ul>
<li><strong>Match the adjuster's line items where you can.</strong> If the insurer's estimate lists drip edge in linear feet, invoice it in linear feet.</li>
<li><strong>Keep supplements separate and numbered</strong> (S-1, S-2), each with photos, quantities and the date approved.</li>
<li><strong>Never absorb the deductible.</strong> Texas and Colorado both have statutes that bar roofers from waiving or rebating deductibles, and the <a href="https://www.tdi.texas.gov/consumer/storms/roofing-and-insurance-know-the-law.html" target="_blank" rel="noopener noreferrer">Texas Department of Insurance</a> explains the required contract notice there. Other states treat it as fraud.</li>
<li><strong>Name the payer on the invoice.</strong> The bill goes to the homeowner, who is your customer, even when the insurer funds most of it.</li>
<li><strong>Expect two-party checks.</strong> Claim checks are often payable to the homeowner and the mortgage company, so allow time for endorsement before you mark the balance late.</li>
</ul>

<h2>Deposits and payment schedules for roofing jobs</h2>
<p>Most roofers take a deposit at signing so they can order materials, then bill the balance on completion. Larger commercial or multi-building jobs often use progress billing instead, which our construction invoicing guide covers along with retainage. For residential work, a typical schedule looks like this:</p>
<ol>
<li><strong>Deposit at signing</strong>, invoiced separately. See <a href="/blog/deposit-invoice">how to write a deposit invoice</a>.</li>
<li><strong>Material delivery</strong>, on larger jobs where you want a draw before tear-off.</li>
<li><strong>Completion</strong>, after final inspection and cleanup, for the balance.</li>
<li><strong>Recoverable depreciation</strong>, on insurance jobs, once the insurer releases it.</li>
</ol>
<p>Deposit limits vary by state. Some states cap home-improvement deposits at a fixed dollar amount or a percentage of the contract price, so check your state's contractor or consumer-protection rules before you set your terms.</p>

<h2>Lien waivers: conditional and unconditional</h2>
<p>A lien waiver tells the owner that you (and your suppliers) won't file a mechanic's lien for the amount being paid. Two types matter:</p>
<table><thead><tr><th>Type</th><th>When to send it</th><th>Effect</th></tr></thead><tbody>
<tr><td>Conditional waiver</td><td>With the invoice, before payment</td><td>Takes effect only when the payment clears</td></tr>
<tr><td>Unconditional waiver</td><td>After the funds have cleared</td><td>Effective immediately, so never sign one before you're paid</td></tr>
</tbody></table>
<p>Several states, including California and Texas, prescribe the exact wording of statutory waiver forms, and a homemade version may not be valid there. If your supplier or subcontractors could also lien the property, homeowners may ask for their waivers too.</p>

<h2>Sales tax on roofing invoices</h2>
<p>Roofing sales tax is one of the more confusing areas because states treat contractors differently. In many states, a roofer doing work on real property is treated as the consumer of the materials and pays sales tax when buying them, so no tax appears on the homeowner's invoice. In others, repair work or separately stated materials are taxable to the customer. Rules also differ between new construction and repair. Confirm the treatment with your state revenue department, and if you do need to charge it, our <a href="/tools/sales-tax-calculator">sales tax calculator</a> works out the line. The guide to <a href="/blog/sales-tax-on-invoices-us">US sales tax on invoices</a> explains how to show it.</p>

<h2>Common roofing invoice disputes and how to avoid them</h2>
<ul>
<li><strong>"You charged for more squares than the estimate."</strong> State the waste factor on the estimate and the invoice, and keep the measurement report.</li>
<li><strong>Surprise decking charges.</strong> Put a per-sheet price for replacement decking in the contract so the extra is pre-agreed.</li>
<li><strong>Cleanup complaints.</strong> Nails in the driveway delay payment. Note the magnetic sweep in the completion checklist.</li>
<li><strong>Payment held for the insurer.</strong> Agree in the contract that the balance is due on completion regardless of when the insurer pays depreciation, unless you've agreed otherwise.</li>
</ul>
<p>Painting the fascia or trim after a re-roof? Our <a href="/blog/painting-invoice-template">painting invoice template guide</a> shows how to bill that as a separate scope, and <a href="/blog/late-payment-fees">late payment fees</a> explains how to word terms that you can actually enforce.</p>

<h2>Create your roofing invoice</h2>
<p>Open the <a href="/invoice-generator?template=bold">invoice generator</a>, add your license number and the job address, enter each line in squares, linear feet or units, and subtract the deposit. Download the PDF and attach your photos and conditional waiver before you send it. Drafts save in your browser, so you can come back and add the supplement line once the adjuster signs off.</p>
`,
  },
  {
    slug: "painting-invoice-template",
    title: "Painting Invoice Template: Per Sq Ft, Rooms & Prep",
    description:
      "Use this painting invoice template guide to bill per square foot or per room, show prep, paint and materials, and add change orders, with a worked example.",
    category: "industry-invoices",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["contractor-invoice-template", "itemized-invoice", "deposit-invoice"],
    faqs: [
      {
        q: "How do painters charge on an invoice?",
        a: "The common methods are per square foot of paintable surface, per room, per linear foot for trim, hourly, or a fixed job price. Many painters quote per square foot or per room for walls and ceilings, then add trim, doors and prep as separate lines.",
      },
      {
        q: "Should paint be listed separately on a painting invoice?",
        a: "It's a good idea. Listing paint by product and gallon shows the client what they're getting, makes color or sheen upgrades easy to price, and can matter for sales tax in states that treat materials differently from labor.",
      },
      {
        q: "How do I bill for a change order on a painting job?",
        a: "Write the change down before doing it, with a price, and get the client's approval by signature or email. On the invoice, give it its own numbered line such as CO-1 with a short description, so it's clearly separate from the original quote.",
      },
      {
        q: "How much deposit do painters usually take?",
        a: "Many painters take a deposit to cover paint and materials, often a modest percentage of the job. Some states cap deposits on home-improvement contracts, so check your state's rules before setting the amount.",
      },
      {
        q: "Do painters charge sales tax?",
        a: "It depends on the state. In many states, painting real property is treated as a contractor service and the painter pays tax on paint when buying it, while some states tax certain services or separately stated materials. Confirm with your state revenue department.",
      },
      {
        q: "How do I measure wall square footage for a painting invoice?",
        a: "Measure the perimeter of the room, multiply by the wall height, then subtract large openings if your pricing excludes them. A 12 by 14 foot room with 8 foot walls has 52 feet of perimeter and about 416 square feet of wall area. Ceilings are length times width. Say on the estimate and invoice whether you measure wall area or floor area, and whether openings are deducted, so the client can check your quantities.",
      },
      {
        q: "Do I need to follow lead-safe rules when painting an older home?",
        a: "Often, yes. In the US, the EPA's Renovation, Repair and Painting rule applies to paid work that disturbs 6 square feet or more of painted surface inside, or 20 square feet or more outside, in homes and child-occupied facilities built before 1978. Firms must be certified, use lead-safe practices and give the Renovate Right pamphlet before work starts. Keep those records, and show any extra containment cost as its own line.",
      },
      {
        q: "How should I invoice cabinet painting?",
        a: "Most painters price cabinets per door and per drawer front, with cabinet boxes, end panels and any new hardware as separate lines. Show the prep (degreasing, sanding, priming), the finish product and number of coats, and whether doors were sprayed off site. If you remove and rehang doors, say so. Cabinet finishes take days to cure, so a deposit and a clear completion date on the invoice help avoid disputes about when the balance is due.",
      },
      {
        q: "Should I charge for touch-ups after the job is finished?",
        a: "Touch-ups found during the final walkthrough are normally part of the job and shouldn't be billed. Later visits are different: if the client asks you back months later for scuffs or damage caused by movers or others, invoice it as a new small job, often with a minimum charge. If you offer a workmanship warranty, state its length and what it covers, such as peeling caused by your prep, so everyone knows which return visits are free.",
      },
      {
        q: "How do commercial painting invoices differ from residential ones?",
        a: "Commercial jobs are often billed in progress payments against a schedule of values, sometimes on AIA-style pay applications, with retainage held back until completion. Expect to quote the client's purchase order or job number, provide lien waivers with each payment, carry a certificate of insurance and accept Net 30 or longer terms. Residential jobs are simpler, usually a deposit and a balance due on completion. Agree the billing format in the contract before you start.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A painting invoice template should list each area painted with its pricing basis (square feet, per room or linear feet of trim), number of coats, prep work, paint by product and gallons, supplies, any approved change orders, the deposit paid and the balance due. Show colors and sheen so the client can match the invoice to the work they see.</p>

<p>Painting clients are rarely accountants, but they do walk around the house with your invoice in hand. A clear painting invoice template lets them tick off each room, see why the accent wall cost extra, and pay without a phone call. This guide shows how to structure one, compares per square foot and per room pricing, and walks through a worked example. Build yours in the <a href="/invoice-generator?template=creative">invoice generator using the Creative template</a>, which suits a trade where color and finish are the product.</p>

<h2>What goes on a painting invoice</h2>
<ul>
<li><strong>Your business details</strong> and contractor license number if your state requires one for painting.</li>
<li><strong>Job address</strong> and the client's name exactly as on the estimate.</li>
<li><strong>Estimate or contract reference</strong>, so the invoice links back to what was agreed.</li>
<li><strong>Scope by area</strong>: room or elevation, surfaces (walls, ceilings, trim, doors), number of coats.</li>
<li><strong>Colors and sheen</strong>: manufacturer, color name or code, flat, eggshell, satin or semi-gloss.</li>
<li><strong>Prep</strong>: patching, sanding, caulking, priming, pressure washing for exteriors.</li>
<li><strong>Materials</strong>: paint by gallon, primer, supplies.</li>
<li><strong>Change orders</strong>, numbered and dated.</li>
<li><strong>Deposit received</strong> and balance due, with a real due date.</li>
</ul>
<p>The general fields are covered in how to write an invoice; this guide focuses on what's specific to painting.</p>

<h2>Per square foot vs per room vs hourly pricing</h2>
<table><thead><tr><th>Method</th><th>Best for</th><th>Watch out for</th></tr></thead><tbody>
<tr><td>Per square foot (wall area)</td><td>Most interiors and exteriors; scales with the job</td><td>Say whether you measure wall area or floor area; they differ a lot</td></tr>
<tr><td>Per room</td><td>Standard bedrooms and repaints where clients want simplicity</td><td>Define what a "room" includes (ceiling? trim? closet?)</td></tr>
<tr><td>Per linear foot</td><td>Baseboards, crown molding, fences</td><td>Count doors and windows separately</td></tr>
<tr><td>Hourly</td><td>Touch-ups, repairs, unknown prep</td><td>Clients may want a not-to-exceed cap</td></tr>
<tr><td>Fixed job price</td><td>Experienced painters with reliable estimates</td><td>Change orders become essential</td></tr>
</tbody></table>
<p>Whichever you use, keep it consistent between the estimate and the invoice. If you quoted per room, don't invoice per square foot. The client will try to compare the two and get confused. Our guide on invoices vs estimates explains how the two documents should mirror each other.</p>

<h2>How to show prep work</h2>
<p>Prep is where painting jobs make or lose money, and it's invisible once the paint is dry. Bill it explicitly. Good prep lines are specific: "Patch and sand drywall, approx. 14 nail pops and 2 dents, living room" tells the client far more than "Prep." For exteriors, list scraping, washing, spot priming and caulking separately. If you found peeling lead-era paint and had to follow lead-safe work practices, say so, as that work takes longer and costs more.</p>

<h2>Worked example: interior repaint invoice</h2>
<p>Three rooms repainted, walls priced per square foot of wall area, ceilings per square foot, trim per linear foot. The client paid a $1,300 deposit and approved one change order midway through: a dark accent wall that needed an extra coat.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Living room walls, 2 coats, eggshell "Harbor Fog"</td><td>520 sq ft</td><td>$1.75</td><td>$910.00</td></tr>
<tr><td>Bedroom 1 walls, 2 coats, eggshell</td><td>380 sq ft</td><td>$1.75</td><td>$665.00</td></tr>
<tr><td>Bedroom 2 walls, 2 coats, eggshell</td><td>340 sq ft</td><td>$1.75</td><td>$595.00</td></tr>
<tr><td>Ceilings, 3 rooms, flat white</td><td>460 sq ft</td><td>$1.25</td><td>$575.00</td></tr>
<tr><td>Baseboards and door casings, semi-gloss</td><td>210 lf</td><td>$2.00</td><td>$420.00</td></tr>
<tr><td>Prep: patch, sand and spot-prime drywall</td><td>4 hrs</td><td>$65.00</td><td>$260.00</td></tr>
<tr><td>Wall paint, premium eggshell</td><td>9 gal</td><td>$58.00</td><td>$522.00</td></tr>
<tr><td>Ceiling paint, flat</td><td>3 gal</td><td>$42.00</td><td>$126.00</td></tr>
<tr><td>Supplies: tape, plastic, caulk, patching compound</td><td>1</td><td>$85.00</td><td>$85.00</td></tr>
<tr><td>CO-1 (approved 14 Oct): accent wall, deep navy, extra coat</td><td>1</td><td>$180.00</td><td>$180.00</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$4,338.00</strong></td></tr>
<tr><td colspan="3">Less deposit received</td><td>−$1,300.00</td></tr>
<tr><td colspan="3"><strong>Balance due on completion</strong></td><td><strong>$3,038.00</strong></td></tr>
</tbody></table>
<p>The maths: labor and prep lines total $3,425 ($910 + $665 + $595 + $575 + $420 + $260); materials total $733 ($522 + $126 + $85); add the $180 change order and you get $4,338. Less the deposit, $3,038 is due.</p>

<h2>Exterior painting line items</h2>
<p>Exterior jobs need a different breakdown from interiors, because most of the cost is prep, access and weather time rather than wall area alone. Organize the invoice by elevation (front, rear, left, right) or by surface, and include:</p>
<ul>
<li><strong>Washing</strong>, often a separate line or a subcontracted pressure wash.</li>
<li><strong>Scraping and sanding</strong> of failing paint, with an estimate of the area affected.</li>
<li><strong>Spot priming</strong> of bare wood and stain blocking.</li>
<li><strong>Caulking</strong> of joints, windows and trim, priced per linear foot or as a lump sum.</li>
<li><strong>Body, trim, doors, shutters and railings</strong>, each priced separately because they use different paints and take different time.</li>
<li><strong>Access equipment</strong>: lift or scaffold rental for tall elevations, at cost or as a stated fee.</li>
<li><strong>Carpentry repairs</strong> such as rotten trim replacement, which should always be a change order with its own price.</li>
</ul>
<p>Weather delays are part of exterior work, so don't invoice for them as labor. Do note in the contract how long a rain delay can push the schedule, and if the client asks you to return after the job for a section they decided to add, price the extra trip.</p>

<h2>Change orders: the line that prevents most disputes</h2>
<p>Clients change their minds about color more than anything else. A second color in the same room, a different sheen, or "while you're here, can you do the hallway?" are all change orders. Handle them the same way every time:</p>
<ol>
<li>Write a short description and a price before you start the extra work.</li>
<li>Get approval in writing. A reply to a text or email saying "Yes, go ahead" is better than nothing.</li>
<li>Number it (CO-1, CO-2) and date it.</li>
<li>Show it as a separate line on the invoice with the approval date.</li>
</ol>
<p>If a change reduces the scope, for example the client decides to skip a closet, show it as a negative line rather than quietly lowering another price. That keeps the invoice traceable to the estimate. For the wider picture on documenting extras, see our <a href="/blog/contractor-invoice-template">contractor invoice guide</a>.</p>

<h2>Deposits and payment terms for painters</h2>
<p>A deposit covers your paint purchase and secures the date on your schedule. Issue it as its own invoice (see <a href="/blog/deposit-invoice">deposit invoices</a>) and subtract it on the final invoice, as in the example above. Some states limit how much a home-improvement contractor can collect before work starts, so check before you set a percentage.</p>
<p>For residential work, "due on completion" or "due within 7 days" is common. Commercial clients and property managers often expect Net 30 and may need a PO number. Our guide to <a href="/blog/invoice-payment-terms">invoice payment terms</a> explains the options and what each means for your cash flow.</p>

<h2>Sales tax on painting invoices</h2>
<p>There's no national rule. In many states, painting a building is treated as a real-property service: the painter pays sales tax on paint and supplies at purchase, and the customer's invoice shows no tax. Some states tax specific services, and a few tax materials when they're separately stated. If your state requires you to collect it, calculate it with our <a href="/tools/sales-tax-calculator">sales tax calculator</a> and show it on its own line. Rules change, so confirm with your state's department of revenue.</p>

<h2>Painting invoice mistakes that slow payment</h2>
<ul>
<li><strong>"Labor and materials: $4,338."</strong> One line invites questions. Break it out by room and material.</li>
<li><strong>No color record.</strong> Put color names and codes on the invoice. The client will need them for touch-ups in two years, and they'll keep your invoice for it.</li>
<li><strong>Unapproved extras.</strong> If it isn't in writing, expect to argue about it.</li>
<li><strong>Billing before the walkthrough.</strong> Do a final walkthrough, fix the touch-ups, then send the invoice the same day.</li>
</ul>
<p>Pairing painting with other exterior services? See the pressure washing invoice template for how to bill surface prep as its own job, or the <a href="/blog/roofing-invoice-template">roofing invoice guide</a> if you work alongside a roofer on fascia and trim.</p>

<h2>Make your painting invoice</h2>
<p>Open the <a href="/invoice-generator?template=creative">Creative invoice template in the generator</a>, list each room or elevation with its pricing basis, add paint and supplies, number any change orders, and subtract the deposit. Export the PDF after your final walkthrough and send it while the client is still admiring the finish.</p>
`,
  },
  {
    slug: "salon-invoice-template",
    title: "Salon Invoice Template: Stylists & Booth Rent",
    description:
      "A salon invoice template guide for hair stylists and salon owners: bill services, bridal parties, products and monthly booth rent, with worked examples.",
    category: "industry-invoices",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["deposit-invoice"],
    faqs: [
      {
        q: "What is a booth rent invoice?",
        a: "A booth rent invoice is a bill a salon owner sends to an independent stylist who rents a chair, station or suite. It lists the rental period, the rent amount and any extras the agreement allows, such as product purchases or late fees. The stylist keeps their own clients and income.",
      },
      {
        q: "Do hair stylists need to give clients an invoice?",
        a: "For everyday appointments, a point-of-sale receipt is usually enough. A full invoice is useful for bridal parties, photo shoots, film and theater work, corporate events, or any client who pays later or needs the paperwork for their own records.",
      },
      {
        q: "Is a booth renter an employee or an independent contractor?",
        a: "A true booth renter is generally an independent business that leases space, sets their own prices and hours, and keeps their own clients. If the salon controls how and when the stylist works, the relationship may look like employment, so get advice if you're unsure.",
      },
      {
        q: "Do I charge sales tax on salon services?",
        a: "Most states don't tax hair services, but a few states and localities do tax some personal-care services. Retail products such as shampoo and styling products are usually taxable where the state has a sales tax. Check your state's rules.",
      },
      {
        q: "Who issues a 1099 for booth rent?",
        a: "Generally, a business that pays rent above the reporting threshold in the course of its trade files Form 1099-MISC for the landlord, so a booth renter may need to issue one to the salon owner rather than the other way round. Exceptions apply, for example for payments to corporations, so confirm with a tax professional.",
      },
      {
        q: "Is sales tax charged on booth rent?",
        a: "In most states, renting a booth or chair isn't subject to sales tax, because it's treated as renting space rather than selling goods or taxable services. A few states or cities tax commercial rent or similar license fees, and extras on the booth rent invoice, such as products resold to the renter, may be taxable. Check with your state revenue department before adding tax to a booth rent invoice.",
      },
      {
        q: "What should a booth rental agreement include?",
        a: "At minimum: the station or suite, the rent amount and due date, the rental period, what the rent includes (utilities, laundry, backbar products, Wi-Fi), late fees, the notice needed to end the agreement and any security deposit. It should also confirm that the renter sets their own prices, hours and products and keeps their own clients. Your booth rent invoices should match the agreement line by line, so refer to clause numbers where helpful.",
      },
      {
        q: "Can a booth renter deduct booth rent as a business expense?",
        a: "Generally, yes. A self-employed stylist who rents a booth for their business can usually deduct the rent as an ordinary business expense, alongside products, tools, insurance and education. Keep every booth rent invoice and proof of payment, because they're the evidence for the deduction. This is general information, so confirm with a tax professional, especially if part of your arrangement is commission-based or you also work as an employee.",
      },
      {
        q: "How do I invoice a salon for teaching a class?",
        a: "Bill the salon or academy that hired you, not the attendees, unless you agreed to collect from students directly. List the class name and date, the length or number of attendees, your teaching fee, any kit or product costs and travel. If the host pays you a share of ticket sales instead of a fee, show the calculation. Ask whether they need a W-9 or a PO number before the class so the invoice isn't held up.",
      },
      {
        q: "How should I bill for hair extensions?",
        a: "Many stylists take a deposit at booking that covers the cost of the hair, because it's ordered for that client and often can't be returned. On the final invoice, show the hair as a product line (length, method and quantity) and the installation as a service line, then subtract the deposit. Bill move-ups or maintenance appointments separately, and print your refund policy for custom-ordered hair on the deposit invoice.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A salon invoice template has two common uses. Stylists use it to bill clients for services such as bridal hair, color or event styling, listing each service, products, travel and deposits. Salon owners use it as a booth rent invoice, billing renters for the station, the rental period, any product purchases and agreed fees, with a clear due date.</p>

<p>Most salon appointments end with a card tap and a receipt, so many stylists never think about invoices until a bride books five people or a renter falls behind on rent. That's when a proper salon invoice template saves an awkward conversation. This guide covers both sides: hair stylist invoices for clients and booth rent invoices for salon owners. You can build either in the <a href="/invoice-generator?template=lavender">invoice generator with the Lavender template</a>.</p>

<h2>When a salon or stylist needs an invoice</h2>
<ul>
<li><strong>Bridal and wedding parties</strong>, booked months ahead with a deposit and paid by one person.</li>
<li><strong>Editorial, film, theater and photo shoots</strong>, where a production company pays on terms.</li>
<li><strong>Corporate and event styling</strong>, billed to a business rather than the person in the chair.</li>
<li><strong>Booth or suite rent</strong>, billed weekly or monthly by the salon owner.</li>
<li><strong>Education and classes</strong>, where a stylist teaches at another salon.</li>
<li><strong>Clients paying later</strong>, for example a regular who settles monthly.</li>
</ul>

<h2>What to put on a hair stylist invoice</h2>
<table><thead><tr><th>Field</th><th>Example</th></tr></thead><tbody>
<tr><td>Stylist or salon details</td><td>Business name, address, phone, booking link</td></tr>
<tr><td>Client</td><td>Name of the person paying, not necessarily the person styled</td></tr>
<tr><td>Event or service date</td><td>Saturday 14 November 2026, on location</td></tr>
<tr><td>Services</td><td>Bridal updo, bridesmaid styling, trial, color service</td></tr>
<tr><td>Products</td><td>Retail items sold, separately from services</td></tr>
<tr><td>Travel or early-start fee</td><td>On-location fee, before-7 a.m. start fee</td></tr>
<tr><td>Deposit</td><td>Amount paid at booking and whether it's refundable</td></tr>
<tr><td>Balance and due date</td><td>Balance due on the event day before services begin</td></tr>
</tbody></table>
<p>Keep retail products on separate lines from services. If your state taxes products but not hair services, you need them split anyway, and it makes your sales records cleaner.</p>

<h2>Worked example 1: bridal party invoice</h2>
<p>Hair for a bride and four bridesmaids on location, with a trial a month earlier. The bride paid a 50% deposit at booking.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Bridal trial, 15 October 2026</td><td>1</td><td>$85.00</td><td>$85.00</td></tr>
<tr><td>Bridal hair, wedding day</td><td>1</td><td>$175.00</td><td>$175.00</td></tr>
<tr><td>Bridesmaid styling</td><td>4</td><td>$95.00</td><td>$380.00</td></tr>
<tr><td>On-location travel fee</td><td>1</td><td>$60.00</td><td>$60.00</td></tr>
<tr><td colspan="3"><strong>Total</strong></td><td><strong>$700.00</strong></td></tr>
<tr><td colspan="3">Less deposit paid 2 August 2026</td><td>−$350.00</td></tr>
<tr><td colspan="3"><strong>Balance due 14 November 2026, before services begin</strong></td><td><strong>$350.00</strong></td></tr>
</tbody></table>
<p>The maths: $85 + $175 + $380 + $60 = $700. Half was paid at booking, leaving $350. Gratuity isn't included; if the party wants to tip, it's added at payment. Some stylists instead include a stated service charge for large parties. If you do, call it a service charge, not a tip, and say who receives it.</p>

<h2>What is a booth rent invoice?</h2>
<p>Booth renters (also called chair renters or suite renters) run their own businesses inside a salon. They lease a station, set their own prices and hours, buy their own products and keep their own clients. The salon owner is effectively their landlord, and the booth rent invoice is how the owner bills that rent.</p>
<p>A booth rent invoice should show:</p>
<ul>
<li><strong>Station or suite number</strong> and the rental period (week or month).</li>
<li><strong>Rent amount</strong> as set in the booth rental agreement.</li>
<li><strong>Extras the agreement allows</strong>: backbar or color products bought from the salon, laundry, shared utilities, card processing if the salon handles it.</li>
<li><strong>Late fees</strong>, only if the agreement includes them.</li>
<li><strong>Due date</strong> and how to pay.</li>
</ul>
<p>Because booth rent repeats on the same day every week or month, treat it like any other recurring bill. Our recurring invoices guide and the <a href="/blog/rent-invoice-template">rent invoice template</a> both cover the routine, including how to number repeat invoices.</p>

<h2>Worked example 2: monthly booth rent invoice</h2>
<p>A stylist renting Station 4 for November. They bought color supplies through the salon's distributor account and paid last month's rent late.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Booth rent, Station 4, 1–30 November 2026</td><td>1</td><td>$1,050.00</td><td>$1,050.00</td></tr>
<tr><td>Color supplies purchased via salon account (receipt attached)</td><td>1</td><td>$142.00</td><td>$142.00</td></tr>
<tr><td>Towel laundry service, November</td><td>1</td><td>$40.00</td><td>$40.00</td></tr>
<tr><td>Late fee, October rent (per agreement clause 6)</td><td>1</td><td>$25.00</td><td>$25.00</td></tr>
<tr><td colspan="3"><strong>Total due 1 November 2026</strong></td><td><strong>$1,257.00</strong></td></tr>
</tbody></table>
<p>The maths: $1,050 + $142 + $40 + $25 = $1,257. If the salon resells products at a markup, sales tax may apply to that line depending on the state; the <a href="/tools/sales-tax-calculator">sales tax calculator</a> will work out the amount.</p>

<h2>Booth rent, contractors and 1099s</h2>
<p>Salon owners sometimes treat the booth rent invoice as a formality, but it is also evidence of the relationship. Regular invoices for a fixed rent, paid by the renter from their own business account, support the position that the renter is running an independent business. Paying a renter a share of their service revenue, by contrast, looks more like commission employment.</p>
<p>The booth rental relationship has tax consequences on both sides, so get it right from the start:</p>
<ul>
<li><strong>Classification.</strong> A booth renter who controls their schedule, prices, products and clients is generally an independent business. If the salon sets hours, assigns clients or dictates how services are done, the relationship can start to look like employment, which brings payroll obligations. When in doubt, ask a tax adviser.</li>
<li><strong>Who files the 1099.</strong> Rent paid in the course of a business is reported on Form 1099-MISC by the payer. That usually means the renter may need to issue one to the salon owner, not the reverse, subject to exceptions such as payments to corporations. Legislation passed in 2025 raised the reporting threshold from $600 to $2,000 for payments made from 2026; confirm the current figure on the IRS website.</li>
<li><strong>Commission stylists are different.</strong> A stylist paid a commission on services they perform may be an employee or a contractor depending on the facts. If they are a contractor, they invoice the salon rather than the other way round; see our independent contractor invoice guide.</li>
</ul>
<p>This is general information, not tax advice. Classification and reporting rules depend on your specific facts, so check with a qualified professional.</p>

<h2>Chair rent, suite rent and weekly billing</h2>
<p>Not every rental looks the same, and the invoice should match the arrangement in the agreement:</p>
<table><thead><tr><th>Arrangement</th><th>Typical billing</th><th>What the invoice shows</th></tr></thead><tbody>
<tr><td>Chair or booth rent in an open salon</td><td>Weekly or monthly</td><td>Station number, period, rent, any shared supplies</td></tr>
<tr><td>Private salon suite</td><td>Monthly, often with a security deposit held separately</td><td>Suite number, rent, any utilities or amenities fees</td></tr>
<tr><td>Hybrid (lower rent plus a percentage of retail)</td><td>Monthly</td><td>Base rent plus the retail percentage, with the sales figure it's based on</td></tr>
</tbody></table>
<p>Weekly rent is common for chair rentals, which means four or five invoices a month. Use the same day each week and a predictable numbering pattern, such as <code>ST4-2026-W45</code> for week 45. If the agreement says rent is due in advance, issue the invoice a few days before the week starts. Security deposits on suites are usually best kept off the regular rent invoice and recorded on a separate document, as with residential leases.</p>
<p>Tips and card fees can also cause friction. If the salon processes card payments for renters and passes on processing fees, show those fees as their own line with the period they cover, and pay out renters' tips according to the agreement. Mixing a renter's tips into a rent credit makes everyone's records harder to reconcile.</p>

<h2>Deposits, no-shows and cancellations</h2>
<p>Salons lose real money to no-shows on long appointments. Deposits for color corrections, extensions and bridal work are common for that reason. Invoice the deposit at booking with your cancellation terms printed on it, then deduct it on the final invoice. If the client cancels inside your notice window and you keep the deposit, issue a short final invoice or receipt showing the deposit retained as a cancellation fee, so both sides have a record. The <a href="/blog/deposit-invoice">deposit invoice guide</a> shows the layout.</p>

<h2>Next step</h2>
<p>Whether you're a stylist billing a wedding party or an owner billing three renters, set up the template once. Open the <a href="/invoice-generator?template=lavender">Lavender template in the generator</a>, enter your salon details, add your standard services or booth rent as lines, and save it as a draft for next time. For renters who drift late, read <a href="/blog/late-payment-fees">how to charge late payment fees</a>. If you style weddings regularly, the <a href="/blog/event-planner-invoice-template">event planner invoice guide</a> shows how planners schedule vendor payments, which helps you line up your deposit dates with theirs.</p>
`,
  },
  {
    slug: "event-planner-invoice-template",
    title: "Event Planner Invoice Template: Retainers & Vendors",
    description:
      "An event planner invoice template guide: retainers, milestone payment schedules, vendor pass-through costs, gratuities and overtime, with a full worked example.",
    category: "industry-invoices",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["milestone-payments", "deposit-invoice", "catering-invoice-template"],
    faqs: [
      {
        q: "How do event planners charge clients?",
        a: "The main models are a flat planning fee, a percentage of the total event budget, an hourly rate for partial planning or day-of coordination, or a hybrid. Most planners take a non-refundable retainer at signing and spread the rest over a milestone schedule tied to dates before the event.",
      },
      {
        q: "Should vendor costs go on the event planner's invoice?",
        a: "Only if you actually pay vendors on the client's behalf. Many planners have clients contract and pay vendors directly, which keeps the planner's invoice to their own fees. If you do pay a vendor for the client, list it as a reimbursable at cost, or disclose any markup or handling fee in the contract.",
      },
      {
        q: "What is a typical event planner retainer?",
        a: "Retainers vary, but many planners ask for a meaningful share of the planning fee at signing to secure the date, and it is usually non-refundable because it reserves time you can't sell to someone else. State the amount and refund terms in the contract and on the retainer invoice.",
      },
      {
        q: "Is a service charge the same as a gratuity?",
        a: "No. A gratuity is voluntary and the client decides the amount. A mandatory service charge is set by the business, and the IRS generally does not treat it as a tip. Many states also tax mandatory service charges differently from voluntary tips, so label them accurately.",
      },
      {
        q: "When should the final event planner invoice be paid?",
        a: "Many planners require the final planning payment before the event, often two to four weeks out, so they're not chasing money after the day. A small post-event invoice then covers overtime or reimbursables incurred on the day.",
      },
      {
        q: "How do I invoice a destination wedding or a client in another country?",
        a: "Agree the invoice currency in the contract, show the currency code next to every amount and say who pays transfer and conversion fees. If vendors are paid in a local currency, state the exchange rate used for any reimbursables and the date it applied. Milestone dates may need to move earlier to allow for international transfers. Our free generator supports 8 currencies, so each milestone invoice can be issued in the currency the client agreed to pay.",
      },
      {
        q: "What does a force majeure clause mean for my invoices?",
        a: "A force majeure clause sets out what happens when an event can't go ahead because of something outside anyone's control, such as a natural disaster or government restrictions. It usually decides whether payments already made are kept, refunded or moved to a new date, and your invoices should follow it exactly. Number the clause in your contract, and if you rely on it, cite it in the notes of the credit note or rescheduling invoice.",
      },
      {
        q: "Should I charge for an initial consultation?",
        a: "Many planners offer a short free discovery call, then charge for detailed consultations, design sessions or venue walkthroughs before a contract is signed. If you charge, invoice it as its own service with the date and time spent. A common approach is to credit the consultation fee against the planning package if the client books within a set period. State that rule on the invoice so the credit is clear later.",
      },
      {
        q: "How do I bill for extra meetings or hours beyond my package?",
        a: "Define in the contract how many meetings, site visits and hours of event-day coverage the package includes, and set an hourly rate for anything beyond it. Log the extra time as it happens, tell the client when they're close to the limit, and bill the overage on the next milestone invoice as a separate line with dates and hours. Clients accept extra charges far more easily when they saw them coming.",
      },
      {
        q: "How long should I keep event planning invoices and receipts?",
        a: "In the US, the IRS generally expects you to keep records that support your tax return for at least three years after filing, and longer in some cases, such as six years if income was substantially underreported. Keep every invoice, vendor receipt, contract and reimbursement record together for each event. Outside the US, follow your own tax authority's rules, which often require five or six years.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> An event planner invoice template should show your planning fee and how it's calculated (flat, percentage of budget or hourly), the retainer already paid, which milestone payment this invoice covers, any reimbursable vendor costs paid on the client's behalf, overtime, gratuities you distributed, and the balance with a due date. Keep your fees and pass-through costs in separate sections.</p>

<p>Event planning invoices go wrong in two ways: the client doesn't understand the payment schedule, or the planner's fee gets mixed up with money flowing to the florist, caterer and band. A well-built event planner invoice template keeps those separate. This guide covers fee models, retainers, milestone schedules, vendor pass-through, gratuities and a worked example. Build yours in the <a href="/invoice-generator?template=elegant">invoice generator with the Elegant template</a>, which reads well for weddings and private events.</p>

<h2>Event planner fee models</h2>
<table><thead><tr><th>Model</th><th>How it works</th><th>Best for</th></tr></thead><tbody>
<tr><td>Flat fee</td><td>One planning fee for a defined scope</td><td>Weddings and private events with a clear scope</td></tr>
<tr><td>Percentage of budget</td><td>Fee is a stated percentage of total event spend</td><td>Large corporate events where budget drives workload</td></tr>
<tr><td>Hourly</td><td>Billed against a time log</td><td>Partial planning, consultations, design-only work</td></tr>
<tr><td>Day-of coordination package</td><td>Fixed fee for the final weeks plus the event day</td><td>Couples who planned it themselves</td></tr>
<tr><td>Hybrid</td><td>Base fee plus percentage, or flat fee plus hourly beyond a cap</td><td>Scope that's likely to grow</td></tr>
</tbody></table>
<p>If you charge a percentage of budget, define "budget" in the contract (does it include venue, tax and gratuities?) and invoice against confirmed vendor contracts, not estimates. Otherwise your final invoice becomes a negotiation.</p>

<h2>Retainers and milestone payment schedules</h2>
<p>A planner's work is front-loaded: venue search, vendor sourcing and design happen months before the event. Your payment schedule should reflect that. A common structure is a retainer at signing and then payments tied to dates. Our guide to <a href="/blog/milestone-payments">milestone payments</a> covers the general method, and <a href="/blog/deposit-invoice">deposit invoices</a> explains how to word the first one.</p>
<p>Here's an example schedule for a $9,000 full-planning wedding package:</p>
<table><thead><tr><th>Milestone</th><th>Due</th><th>Share</th><th>Amount</th></tr></thead><tbody>
<tr><td>Retainer, secures the date (non-refundable)</td><td>At signing</td><td>30%</td><td>$2,700.00</td></tr>
<tr><td>Second payment</td><td>120 days before event</td><td>30%</td><td>$2,700.00</td></tr>
<tr><td>Third payment</td><td>30 days before event</td><td>30%</td><td>$2,700.00</td></tr>
<tr><td>Final payment</td><td>7 days after event</td><td>10%</td><td>$900.00</td></tr>
<tr><td colspan="3"><strong>Total planning fee</strong></td><td><strong>$9,000.00</strong></td></tr>
</tbody></table>
<p>Each milestone gets its own invoice, numbered in sequence, showing the full fee, what has been paid so far and what's due now. That way every invoice tells the whole story, and a client who forwards one to a parent paying half doesn't create confusion.</p>

<h2>Vendor pass-through costs: pay direct or reimburse?</h2>
<p>Decide this in the contract, because it changes your invoices completely.</p>
<ul>
<li><strong>Client pays vendors directly.</strong> The most common approach for weddings. Vendors invoice the client; your invoice only covers your fee. You may still track vendor due dates for the client.</li>
<li><strong>Planner pays and is reimbursed.</strong> Common for corporate events and small purchases (signage, welcome bags, rentals). List each item at cost with the receipt attached, under a separate "Reimbursable expenses" heading.</li>
<li><strong>Planner pays with a markup or handling fee.</strong> Acceptable if disclosed. Undisclosed markups on vendor costs are a common source of disputes and damaged reputations.</li>
</ul>
<p>Vendor commissions or referral payments from vendors to you should also be disclosed under your contract terms. Clients find out, and it's a better conversation when it's in writing from the start.</p>

<h2>Gratuities, service charges and sales tax</h2>
<p>Planners often hand out tips to vendor staff on the event day. If the client gives you cash in envelopes, there's nothing to invoice. If you pay tips from your own funds at the client's request, invoice them as a reimbursable with a list of who received what.</p>
<p>Be careful with wording. A voluntary gratuity and a mandatory service charge are different things: the IRS generally treats a mandatory service charge as part of the business's revenue rather than a tip, and many states tax service charges and tips differently for sales tax purposes. Sales tax on event planning fees also varies; some states tax certain event services or bundled packages that include taxable items. Check your state's guidance and use the <a href="/tools/sales-tax-calculator">sales tax calculator</a> if a line is taxable.</p>

<h2>Worked example: final post-event invoice</h2>
<p>The three pre-event milestones above have been paid ($8,100). This final invoice covers the last 10% of the planning fee, two hours of overtime when the reception ran late, two reimbursable purchases and vendor tips the planner distributed on the couple's instructions.</p>
<table><thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>
<tr><td>Full planning package, final milestone (10% of $9,000)</td><td>1</td><td>$900.00</td><td>$900.00</td></tr>
<tr><td>Overtime, reception extended past contracted end time</td><td>2 hrs</td><td>$125.00</td><td>$250.00</td></tr>
<tr><td><em>Reimbursable at cost:</em> welcome bag supplies (receipts attached)</td><td>1</td><td>$340.00</td><td>$340.00</td></tr>
<tr><td><em>Reimbursable at cost:</em> rush printing, ceremony signage</td><td>1</td><td>$185.00</td><td>$185.00</td></tr>
<tr><td><em>Reimbursable at cost:</em> vendor gratuities distributed per client instruction (list attached)</td><td>1</td><td>$600.00</td><td>$600.00</td></tr>
<tr><td colspan="3"><strong>Total due by 21 November 2026</strong></td><td><strong>$2,275.00</strong></td></tr>
</tbody></table>
<p>The maths: fees are $900 + $250 = $1,150; reimbursables are $340 + $185 + $600 = $1,125; together $2,275. Add a note under the table: "Planning fee to date: $9,000.00 of $9,000.00 invoiced; $8,100.00 received." That one line answers the question every client asks.</p>

<h2>What to include on every event planner invoice</h2>
<ul>
<li>Your business name and contact details, and the client's name as on the contract.</li>
<li>Event name, date and venue.</li>
<li>Contract reference and the milestone number ("Payment 3 of 4").</li>
<li>Fee section and a separate reimbursables section.</li>
<li>Payments received to date and the balance remaining on the contract.</li>
<li>Due date, payment methods and your late-payment terms.</li>
<li>Cancellation and postponement terms, or a reference to the contract clause.</li>
</ul>
<p>Our <a href="/blog/invoice-payment-terms">invoice payment terms guide</a> explains how to phrase due dates, and <a href="/blog/late-payment-fees">late payment fees</a> covers what's reasonable to charge if a milestone slips.</p>

<h2>Corporate events and multiple payers</h2>
<p>Corporate clients usually need a PO number on every invoice, may pay only on Net 30 or Net 45 terms, and might require you to register in their supplier system before the first payment. Ask about all of this before you sign, and build the payment lag into your milestone dates. For family events where two sets of parents are splitting the bill, agree in writing who receives which invoice. Issuing two invoices for agreed shares is cleaner than one invoice that two people half-pay.</p>

<h2>Cancellations and postponements</h2>
<p>Events move. A venue floods, a family emergency happens, a corporate budget gets cut. Your contract should already say what happens to the fee in each case, and your invoices should follow it without improvising. Three common scenarios:</p>
<ul>
<li><strong>Postponement to a new date.</strong> Many planners transfer payments already made to the new date and may charge a rescheduling fee if significant work must be redone. Issue a short invoice for the fee and reissue the remaining milestone invoices with new due dates, keeping the original numbers in the description so the history is traceable.</li>
<li><strong>Cancellation by the client.</strong> The retainer is typically kept. Some contracts also make later milestones payable in full if the cancellation comes close to the event, because your time can't be resold. Invoice whatever the contract allows, citing the clause.</li>
<li><strong>Cancellation by you.</strong> If you can't perform, your contract will usually require a refund of some or all payments. Document it with a credit note rather than deleting invoices; our <a href="/blog/credit-note-guide">credit note guide</a> explains how.</li>
</ul>
<p>Write the outcome in the notes of the next invoice or credit note ("Event postponed from 14 Nov 2026 to 8 May 2027 per amendment dated 2 Oct 2026; payments received transferred to new date"). That single line saves hours if the matter is ever disputed.</p>

<h2>Common event planning invoice disputes</h2>
<ul>
<li><strong>Scope creep.</strong> An extra rehearsal dinner or welcome party is a change in scope. Price it as an add-on before you plan it.</li>
<li><strong>Retainer refunds after cancellation.</strong> State plainly that the retainer is non-refundable and why.</li>
<li><strong>Percentage-of-budget surprises.</strong> If the budget grows, so does your fee. Show the calculation on the invoice.</li>
<li><strong>Unreceipted reimbursables.</strong> Attach every receipt; no receipt, no reimbursement request.</li>
</ul>
<p>Working with caterers and stylists? See the <a href="/blog/catering-invoice-template">catering invoice template</a> for per-person pricing and the <a href="/blog/salon-invoice-template">salon invoice guide</a> for how bridal hair teams handle deposits.</p>

<h2>Set up your event planner invoice</h2>
<p>Open the <a href="/invoice-generator?template=elegant">Elegant template in the generator</a>, enter the event details and milestone number, list your fee lines, then add a reimbursables section at cost. Download the PDF and keep a draft saved in your browser so the next milestone invoice takes two minutes.</p>
`,
  },
];
