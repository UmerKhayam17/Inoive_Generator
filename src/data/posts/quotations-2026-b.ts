import type { PostDraft } from "../blog";

export const QUOTATIONS_2026_B_POSTS: PostDraft[] = [
  {
    slug: "catering-quotation-format",
    title: "Catering Quotation Format",
    description:
      "Catering quotation format with per-head pricing, staffing, equipment hire, deposit terms and a filled sample for a 120-guest wedding, with the math shown.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["catering-invoice-template", "event-management-quotation-format", "deposit-invoice"],
    faqs: [
      {
        q: "How do you write a catering quotation?",
        a: "Start with the event details: date, venue, guest count and service style. Then list the menu with a per-head price, followed by separate lines for staff, equipment hire, delivery and any extras such as a bar or cake cutting. Add tax, the total, the deposit needed to hold the date, the final guest number deadline, cancellation terms and how long the quote is valid.",
      },
      {
        q: "How do caterers price per person?",
        a: "Most caterers calculate the food cost per head for the chosen menu, then multiply it by a factor that covers kitchen labour, overheads and profit. Food is often around a quarter to a third of the per-head price, though this varies widely by menu and region. Staffing, hire equipment and travel are usually priced separately so the client can see what changes when guest numbers or service style change.",
      },
      {
        q: "What deposit should a caterer ask for?",
        a: "A deposit of 25% to 50% to secure the date is common, with the balance due one to two weeks before the event. The deposit should be large enough to cover your costs if the client cancels late, because you will have turned away other bookings. State whether it is refundable, and on what terms, in the quotation and the booking agreement.",
      },
      {
        q: "When should the final guest count be confirmed?",
        a: "Ask for final numbers 7 to 14 days before the event, which gives time to order ingredients and confirm staff. Your quotation should say that you will charge for the confirmed number even if fewer guests attend, and that increases after the deadline are subject to availability. This protects you from buying food for 150 and being paid for 120.",
      },
      {
        q: "Is VAT charged on event catering in the UK?",
        a: "Yes. HMRC guidance says that food and drink supplied as part of a catering contract is standard-rated, and this includes third-party catering for events such as weddings, parties and conferences. If you are VAT-registered, add VAT at the standard rate and show it on the quote. Rules differ elsewhere, so check local sales tax rules if you are outside the UK.",
      },
      {
        q: "Should a catering quote include service charge or gratuity?",
        a: "If you charge one, show it as a separate, clearly labelled line with the percentage and what it covers, such as staff costs. Hidden or vague service charges cause disputes at final invoice. Some caterers build staffing into the per-head price instead. Whichever approach you use, make sure the quote and final invoice treat it the same way.",
      },
    ],
    content: `
<p>A couple planning a 120-guest wedding usually asks three caterers for prices, and the quote that wins is often the one that is easiest to understand. A clear catering quotation format separates food, staff, equipment and delivery, shows the per-head price, and states the deposit and final-numbers deadline up front. This guide walks through each section and gives you a filled-in sample with the arithmetic shown.</p>

<h2>What a catering quotation should cover</h2>
<p>A catering quote is an offer to provide food, drink and service for a specific event at a stated price. Unlike a restaurant bill, it is written weeks or months before the event, when guest numbers and menus may still change. That is why the format matters: it has to be clear enough to compare against other quotes and flexible enough to update as details are confirmed.</p>
<p>If you later convert the quote into a bill, our <a href="/blog/catering-invoice-template">catering invoice template</a> follows the same structure, so the numbers carry across without retyping.</p>

<h2>Sections in a catering quotation format</h2>
<h3>1. Header and quote details</h3>
<ul>
  <li>Your business name, logo, address, phone, email and tax registration number if registered.</li>
  <li>Quotation number, date issued and valid-until date.</li>
  <li>Client name, phone and email.</li>
</ul>
<h3>2. Event details</h3>
<ul>
  <li>Event type, date and timings (arrival, service start, finish).</li>
  <li>Venue name and address, kitchen facilities available and access times.</li>
  <li>Estimated guest numbers, including children and dietary requirements.</li>
  <li>Service style: plated, buffet, family style, canapés only or food stations.</li>
</ul>
<h3>3. Menu and per-head price</h3>
<p>List each course with dishes, then the price per guest. Note vegetarian, vegan, halal or allergy-free options and whether they cost extra.</p>
<h3>4. Staffing</h3>
<p>Show the number of staff, roles, hours and hourly rate. Clients understand staffing costs much better when they can see "6 servers x 8 hours".</p>
<h3>5. Equipment and hire</h3>
<p>Crockery, cutlery, glassware, linen, chafing dishes, tables and any marquee kitchen equipment.</p>
<h3>6. Delivery, set-up and clear-down</h3>
<h3>7. Totals, tax and payment schedule</h3>
<h3>8. Terms</h3>
<p>Final numbers deadline, minimum guest number, cancellation and refund terms, damage to hired items, overtime rates and food safety notes. Our guide to <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> has sample clauses you can adapt.</p>

<h2>Catering quotation sample: 120-guest wedding</h2>
<table>
  <tbody>
    <tr><th>Quotation no.</th><td>CQ-2026-087</td></tr>
    <tr><th>Date / valid until</th><td>12 November 2026 / 12 December 2026</td></tr>
    <tr><th>Client</th><td>Hannah Lewis and Tom Grant</td></tr>
    <tr><th>Event</th><td>Wedding reception, Saturday 13 June 2027, 14:00 to 22:00</td></tr>
    <tr><th>Venue</th><td>Oakfield Barn (prep kitchen available from 10:00)</td></tr>
    <tr><th>Guests</th><td>120 adults (estimate), 8 vegetarian, 2 gluten-free</td></tr>
    <tr><th>Service</th><td>Canapé reception, then three-course plated wedding breakfast</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Three-course plated menu (starter, main, dessert, tea and coffee)</td><td>120 guests</td><td>38.00</td><td>4,560.00</td></tr>
    <tr><td>Canapés, 4 pieces per guest</td><td>480 pieces</td><td>1.75</td><td>840.00</td></tr>
    <tr><td>Servers, 8 hours each</td><td>6 x 8 h</td><td>20.00</td><td>960.00</td></tr>
    <tr><td>Event manager, 8 hours</td><td>8 h</td><td>35.00</td><td>280.00</td></tr>
    <tr><td>Crockery, cutlery and glassware hire</td><td>120 settings</td><td>4.50</td><td>540.00</td></tr>
    <tr><td>Delivery, set-up and clear-down</td><td>1</td><td>150.00</td><td>150.00</td></tr>
    <tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>7,330.00</strong></td></tr>
    <tr><td colspan="3">VAT at 20%</td><td>1,466.00</td></tr>
    <tr><td colspan="3"><strong>Total</strong></td><td><strong>8,796.00</strong></td></tr>
  </tbody>
</table>
<p><strong>Payment schedule:</strong> 25% deposit (2,199.00) to secure the date; balance of 6,597.00 due 14 days before the event, adjusted for final numbers.</p>
<p><strong>Effective cost per guest:</strong> 8,796.00 / 120 = 73.30 including VAT. Showing this figure helps couples compare your quote against a competitor's "per head" price that may exclude staff or hire.</p>

<h2>How to calculate your per-head price</h2>
<p>Take the main menu above. Suppose ingredients for one plated three-course meal cost 11.40. If you aim for food cost to be 30% of the menu price, divide the cost by 0.30: 11.40 / 0.30 = 38.00. The remaining 26.60 per head covers kitchen prep labour, packaging, gas, insurance, overheads and profit. Staff working at the event, hire items and delivery are priced on their own lines.</p>
<p>Not every caterer uses the same target, and premium menus may run lower food cost percentages. The point is to know your number. Our guides to <a href="/blog/cost-plus-pricing">cost-plus pricing</a> and <a href="/blog/markup-vs-margin">markup vs margin</a> explain how to check that the final price actually leaves a profit.</p>

<h2>How to prepare a catering quote, step by step</h2>
<ol>
  <li><strong>Take the enquiry properly.</strong> Get the date, venue, timings, guest count, service style, dietary needs and budget range before you price anything. A short enquiry form saves a lot of back-and-forth.</li>
  <li><strong>Check the venue.</strong> Is there a kitchen, power, water and parking for your van? If not, add equipment such as a mobile oven or generator, and allow more set-up time.</li>
  <li><strong>Cost the menu.</strong> Price each dish per portion from your recipes, then apply your food cost target to set the per-head price.</li>
  <li><strong>Plan the staff.</strong> Work out the ratio you need. Plated service usually needs more servers per guest than a buffet. Multiply staff by hours, including set-up and clear-down, not just service time.</li>
  <li><strong>List hire and consumables.</strong> Plates, cutlery, glassware, linen, napkins, serving equipment and any disposables.</li>
  <li><strong>Add delivery and travel.</strong> Mileage, tolls, parking and any overnight stay for distant events.</li>
  <li><strong>Apply tax and set the payment schedule.</strong> Deposit, balance date and how final-number changes are billed.</li>
  <li><strong>Write the terms and send.</strong> Include menu options so the client can trade up or down without asking for a new quote each time.</li>
</ol>

<h3>Offering menu tiers</h3>
<p>Many caterers include two or three menu tiers on one quotation, for example a buffet at 29.00, a plated menu at 38.00 and a premium plated menu at 46.00 per head. For 120 guests the food lines become 3,480.00, 4,560.00 and 5,520.00. The client chooses without another round of emails, and you avoid being compared on your cheapest option alone. Keep staff and hire lines separate so the client can see that a buffet needs fewer servers.</p>

<h2>Guest numbers, deposits and cancellation</h2>
<p>Most disputes in catering come from changing numbers. Put these rules on the quote, not just in a later contract:</p>
<ul>
  <li><strong>Final numbers:</strong> confirmed in writing 14 days before the event; you charge for the confirmed number even if fewer attend.</li>
  <li><strong>Minimum numbers:</strong> for example, a minimum charge for 80 guests on Saturdays in peak season.</li>
  <li><strong>Deposit:</strong> how much, when it is due and whether it is refundable. Our guide to <a href="/blog/deposit-invoice">deposit invoices</a> shows how to bill it and deduct it from the final invoice.</li>
  <li><strong>Cancellation scale:</strong> for example, deposit retained if cancelled more than 60 days ahead, 50% of total within 60 days, 100% within 14 days.</li>
  <li><strong>Validity:</strong> menu prices held for 30 days; after booking, prices fixed unless the menu or numbers change.</li>
</ul>

<h2>Tax on catering quotes</h2>
<p>Show tax clearly so the client is not surprised. In the UK, HMRC's <a href="https://www.gov.uk/guidance/catering-takeaway-food-and-vat-notice-7091" target="_blank" rel="noopener noreferrer">VAT Notice 709/1 on catering</a> states that food and drink supplied as part of a catering contract is standard-rated, and it lists third-party catering for events such as weddings, parties and conferences as catering. In the US, sales tax on catered food and service charges depends on the state, so check your state's rules. This is general information, not tax advice.</p>

<h2>Catering quotation format in Excel, Word or PDF</h2>
<p>Many caterers keep a master quote in Excel so the per-head maths updates automatically: one cell for guest numbers, and every per-head line multiplies by it. Change 120 to 105 and the menu, canapé and hire lines recalculate at once. Word suits caterers who send more narrative menus with dish descriptions. Whichever you use to draft, send the client a PDF so the figures cannot be edited and the layout holds on a phone.</p>

<h2>Variations by event type</h2>
<table>
  <thead><tr><th>Event</th><th>What changes on the quote</th></tr></thead>
  <tbody>
    <tr><td>Corporate lunch</td><td>Per-head buffet price, delivery window, disposable or reusable packaging, PO number</td></tr>
    <tr><td>Wedding</td><td>Canapés, plated courses, evening food, cake cutting, long staffing hours, large deposit</td></tr>
    <tr><td>Private party at home</td><td>Chef hire, kitchen use, small staff team, travel</td></tr>
    <tr><td>Conference (multi-day)</td><td>Day delegate rate, breaks, dietary tracking per day</td></tr>
    <tr><td>Drop-off platters</td><td>Price per platter, delivery fee, collection of platters</td></tr>
  </tbody>
</table>
<p>If you also coordinate venues, decor or entertainment, our <a href="/blog/event-management-quotation-format">event management quotation format</a> shows how to quote a full event package.</p>

<h2>Common mistakes on catering quotes</h2>
<ul>
  <li><strong>One lump sum.</strong> Clients cannot see what changes if they cut 20 guests, so they negotiate the whole number down.</li>
  <li><strong>No final numbers deadline.</strong> You end up buying for one number and billing for another.</li>
  <li><strong>Forgetting staff overtime.</strong> Weddings often run late. State the overtime rate per staff member per hour.</li>
  <li><strong>Leaving out hire breakage.</strong> Say who pays for lost or broken items.</li>
  <li><strong>No validity date.</strong> Food prices move; see our note on the <a href="/blog/quotation-validity-period">quotation validity period</a>.</li>
  <li><strong>Tax shown inconsistently.</strong> Decide whether prices include or exclude tax and say so.</li>
</ul>

<p>Planning to start or grow a catering company? Our guide on <a href="/blog/how-to-start-a-catering-business">how to start a catering business</a> covers licences, costs and deposit policies in more depth.</p>

<p>When you are ready to send a quote, build it in our <a href="/invoice-generator">free invoice generator</a>: set the title to Quotation, add each menu, staff and hire line, apply tax and download a PDF to email to the client. It takes a few minutes and needs no sign-up.</p>
`,
  },
  {
    slug: "photography-quotation-template",
    title: "Photography Quotation Template",
    description:
      "Photography quotation template for weddings, events and commercial shoots: coverage, editing, usage licence, retainer and three filled samples with totals.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["photography-invoice-template", "photography-pricing-guide", "quotation-terms-and-conditions"],
    faqs: [
      {
        q: "What should a photography quotation include?",
        a: "Include your business details, a quote number and expiry date, the client and shoot details, coverage hours or shoot days, the number of edited images and delivery method and timeline, any prints or albums, travel, the usage licence for commercial work, the total, retainer or deposit, payment schedule, cancellation and rescheduling terms, and a statement about who owns copyright in the images.",
      },
      {
        q: "How do photographers write a quote for a commercial shoot?",
        a: "Break the price into creative fee or day rate, pre-production, post-production such as retouching per image, expenses like studio hire, props or assistants, and a usage licence that states where, how long and in which regions the client may use the images. Separating the licence lets you price fairly for a small website use versus a national advertising campaign.",
      },
      {
        q: "Who owns the copyright in photos taken for a client?",
        a: "In the US, the photographer who creates the images is generally the copyright owner unless the work is a work made for hire or copyright is assigned in writing. Clients usually receive a licence to use the images. Many other countries follow a similar default for commissioned work, but rules vary. State the copyright owner and the licence granted on your quote and contract.",
      },
      {
        q: "How much retainer should a wedding photographer ask for?",
        a: "A retainer of 25% to 50% of the package, or a fixed booking fee, is common. It secures the date and compensates you for turning away other enquiries. State whether it is non-refundable, when the balance is due (often 14 to 30 days before the wedding) and how it is credited against the final invoice.",
      },
      {
        q: "Should I include travel costs in a photography quote?",
        a: "Yes, if the shoot is outside your usual service area. Show travel as a separate line with the basis, such as miles multiplied by a mileage rate, train fares at cost, or a flat destination fee, and note accommodation for early starts or overnight events. Separate lines make it clear the core package price is the same for every client.",
      },
      {
        q: "How long should a photography quote be valid?",
        a: "Fourteen to thirty days is typical. Wedding dates sell quickly, so a short validity period also encourages clients to decide, but do not hold a date without a signed contract and paid retainer. State that the date is only reserved once the booking is confirmed, so two couples cannot both believe they have booked you for the same Saturday.",
      },
    ],
    content: `
<p>A photography quotation template does more than show a price. It defines how many hours you will shoot, how many edited images the client receives, when they arrive, what the client may do with them and what happens if the date moves. Getting those details down in writing before the shoot prevents the two classic disputes in photography: "I thought we would get all the photos" and "We want to use them in an advert now". This guide covers wedding, event and commercial shoots, with three filled samples.</p>

<h2>Sections in a photography quotation template</h2>
<ol>
  <li><strong>Header:</strong> business name, logo, contact details, quotation number, issue date and expiry date.</li>
  <li><strong>Client details:</strong> name, company (for commercial shoots), email and phone.</li>
  <li><strong>Shoot details:</strong> type of shoot, date, start and end times, locations.</li>
  <li><strong>Coverage:</strong> hours or days, number of photographers, assistants.</li>
  <li><strong>Deliverables:</strong> number of edited images (or a range), editing level, gallery or file format, delivery timeline.</li>
  <li><strong>Products:</strong> albums, prints, frames.</li>
  <li><strong>Expenses:</strong> travel, studio hire, props, models, permits.</li>
  <li><strong>Usage licence:</strong> essential for commercial work.</li>
  <li><strong>Totals:</strong> subtotal, tax if registered, total.</li>
  <li><strong>Payment:</strong> retainer, balance due date, accepted methods.</li>
  <li><strong>Terms:</strong> cancellation, rescheduling, weather, image ownership, model releases.</li>
</ol>

<h2>Sample 1: Wedding photography quotation</h2>
<table>
  <tbody>
    <tr><th>Quotation no.</th><td>PQ-2026-031</td></tr>
    <tr><th>Issued / valid until</th><td>12 November 2026 / 26 November 2026</td></tr>
    <tr><th>Client</th><td>Ana Silva and Marcus Reed</td></tr>
    <tr><th>Wedding date</th><td>Saturday 4 September 2027</td></tr>
    <tr><th>Locations</th><td>St Mary's Church (ceremony), Hilltop Manor (reception), 60 miles from studio</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Wedding day coverage, lead photographer, bridal prep to first dance</td><td>8 hours</td><td>Package</td><td>2,400.00</td></tr>
    <tr><td>Second photographer</td><td>6 hours</td><td>75.00</td><td>450.00</td></tr>
    <tr><td>Engagement session, 1 hour, 25 edited images</td><td>1</td><td>350.00</td><td>350.00</td></tr>
    <tr><td>Lay-flat album, 30 pages, 12 x 12 in</td><td>1</td><td>650.00</td><td>650.00</td></tr>
    <tr><td>Travel, round trip</td><td>120 miles</td><td>0.70</td><td>84.00</td></tr>
    <tr><td colspan="3"><strong>Total</strong></td><td><strong>3,934.00</strong></td></tr>
  </tbody>
</table>
<p><strong>Deliverables:</strong> 450 to 600 edited images in an online gallery within 6 weeks, plus a 40-image preview within 7 days.</p>
<p><strong>Payment:</strong> non-refundable booking retainer of 1,000.00 to reserve the date; balance of 2,934.00 due 30 days before the wedding (3,934.00 minus 1,000.00).</p>
<p><strong>Copyright and use:</strong> the photographer retains copyright; the couple receive a personal-use licence to print and share the images. The photographer may use selected images in a portfolio unless the couple opt out in writing.</p>

<h2>Sample 2: Commercial product shoot quotation</h2>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Studio day rate, photographer, up to 8 hours</td><td>1 day</td><td>1,200.00</td><td>1,200.00</td></tr>
    <tr><td>Retouching, white background, colour matched</td><td>25 images</td><td>15.00</td><td>375.00</td></tr>
    <tr><td>Usage licence: brand website and social media, worldwide, 2 years, non-exclusive</td><td>1</td><td>600.00</td><td>600.00</td></tr>
    <tr><td>Props and background paper (at cost, estimated)</td><td>1</td><td>120.00</td><td>120.00</td></tr>
    <tr><td colspan="3"><strong>Total before tax</strong></td><td><strong>2,295.00</strong></td></tr>
  </tbody>
</table>
<p>Pricing the licence separately makes renewals and extensions easy. If the client later wants the same images on packaging or in print advertising, you quote an additional licence instead of renegotiating the whole job.</p>

<h2>Sample 3: Corporate event photography quotation</h2>
<p>Event work is usually billed by the hour or by half and full days, and business clients often need a purchase order number on the quote.</p>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Event coverage, conference day, 08:30 to 13:30</td><td>5 hours</td><td>150.00</td><td>750.00</td></tr>
    <tr><td>Same-day selects, 20 edited images for social media by 17:00</td><td>1</td><td>180.00</td><td>180.00</td></tr>
    <tr><td>Full gallery, 150 to 200 edited images within 5 working days</td><td>Included</td><td></td><td>0.00</td></tr>
    <tr><td>Portable backdrop and lighting for speaker portraits</td><td>1</td><td>120.00</td><td>120.00</td></tr>
    <tr><td colspan="3"><strong>Total before tax</strong></td><td><strong>1,050.00</strong></td></tr>
  </tbody>
</table>
<p>Licence: use on the client's website, social media and internal communications, worldwide, no time limit, non-exclusive. Overtime: 150.00 per hour, billed in half-hour blocks. Payment: invoice on delivery of the gallery, Net 14, quoting the client's PO number.</p>

<h2>How to write a photography quotation, step by step</h2>
<ol>
  <li><strong>Ask the right questions first.</strong> Date, times, locations, number of people, intended use of the images, deadline for delivery and budget.</li>
  <li><strong>Choose a package or build a custom quote.</strong> Packages work for weddings and portraits; commercial work is usually custom.</li>
  <li><strong>Estimate your total hours,</strong> including travel, editing and admin, not just time behind the camera.</li>
  <li><strong>Add products and expenses</strong> at a price that covers cost and handling.</li>
  <li><strong>Define deliverables and licence</strong> in plain language.</li>
  <li><strong>Set the retainer and balance dates,</strong> and state that the date is reserved only once the retainer is paid and the contract signed.</li>
  <li><strong>Send as a PDF with an expiry date,</strong> then follow up after a few days.</li>
</ol>

<h2>Copyright and usage: say it on the quote</h2>
<p>Usage is where commercial photography quotes most often go wrong. In the US, the creator of a work is generally its author and copyright owner unless it is a work made for hire; the US Copyright Office explains the rules in its <a href="https://www.copyright.gov/circs/circ30.pdf" target="_blank" rel="noopener noreferrer">circular on works made for hire</a>. A client who pays for a shoot therefore normally receives a licence, not ownership, unless your contract says otherwise. Define the licence by:</p>
<ul>
  <li><strong>Media:</strong> website, social, print, packaging, outdoor, broadcast.</li>
  <li><strong>Duration:</strong> one year, two years, perpetual.</li>
  <li><strong>Territory:</strong> one country, a region or worldwide.</li>
  <li><strong>Exclusivity:</strong> exclusive or non-exclusive.</li>
</ul>
<p>If people appear in commercial images, you may also need signed model releases; our <a href="/blog/photo-release-form">photo release form guide</a> covers what to include. Copyright rules vary by country, and this is general information, not legal advice.</p>

<h2>How to price a photography quote</h2>
<p>Work out what each hour of shooting really costs. A wedding with 8 hours on the day often involves another 20 to 30 hours of meetings, travel, culling, editing and delivery. If your package is 2,400.00 and the whole job takes 36 hours, you earn about 66.67 per hour before expenses and tax. Knowing that number helps you decide whether a discount request makes sense. For market rates and pricing models, see our <a href="/blog/photography-pricing-guide">photography pricing guide</a>.</p>

<h2>Packages vs a la carte pricing</h2>
<p>Wedding and portrait photographers often present three packages on one quotation, for example 6 hours at 1,900.00, 8 hours with a second shooter at 2,850.00 and 10 hours with a second shooter and album at 3,700.00. Packages make choosing simple and steer most clients to the middle option. Commercial photographers usually quote a la carte, because every brief differs. You can combine the two: a base package plus an add-ons list (extra hour 250.00, additional prints, rush delivery) so clients can tailor the package without a new quote.</p>
<p>Whichever structure you use, keep the line items identical between the quote and the final invoice. If the quote said "8 hours coverage, lead photographer" and the invoice says "Wedding photography", clients reasonably ask what changed.</p>

<h2>Rescheduling, weather and cancellation wording</h2>
<p>Put the key rules on the quote in a sentence or two each, then repeat them in your contract:</p>
<ul>
  <li><strong>Rescheduling:</strong> "One date change is free if requested at least 60 days ahead and the new date is available. The retainer transfers to the new date."</li>
  <li><strong>Weather (outdoor shoots):</strong> "If weather prevents the shoot, we will agree a new date within 30 days at no extra cost."</li>
  <li><strong>Cancellation:</strong> "The retainer is non-refundable. Cancellation within 30 days of the event is charged at 50% of the remaining balance."</li>
  <li><strong>Image delivery:</strong> "Galleries remain online for 12 months. Clients should download and back up their images."</li>
</ul>

<h2>Variations by type of shoot</h2>
<table>
  <thead><tr><th>Shoot type</th><th>Typical pricing basis</th><th>Key quote details</th></tr></thead>
  <tbody>
    <tr><td>Wedding</td><td>Package by hours</td><td>Second shooter, album, retainer, timeline</td></tr>
    <tr><td>Corporate event</td><td>Hourly or half/full day</td><td>Same-day selects, number of images, PO number</td></tr>
    <tr><td>Headshots</td><td>Per person or per session</td><td>Retouched images per person, on-site set-up fee</td></tr>
    <tr><td>Product</td><td>Day rate or per image</td><td>Retouching level, licence, background</td></tr>
    <tr><td>Real estate</td><td>Per property by size</td><td>Turnaround time, drone, floor plans</td></tr>
  </tbody>
</table>

<h2>Common mistakes on photography quotes</h2>
<ul>
  <li><strong>No image count.</strong> "All the good ones" is not a deliverable. Give a range.</li>
  <li><strong>No delivery timeline.</strong> Say when previews and final galleries arrive.</li>
  <li><strong>Missing licence terms</strong> on commercial jobs.</li>
  <li><strong>Holding dates without a retainer.</strong> A quote is not a booking.</li>
  <li><strong>Overtime not priced.</strong> State the hourly rate if coverage runs past the agreed time.</li>
  <li><strong>No cancellation clause.</strong> Our guide to <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a> includes sample wording for cancellations and rescheduling.</li>
</ul>

<h2>From quote to invoice</h2>
<p>Once the client accepts, send the retainer invoice right away, then the balance invoice on the agreed date, using the same line items. Our <a href="/blog/photography-invoice-template">photography invoice template</a> shows how to show the retainer as a payment received. If the quote goes quiet, our <a href="/blog/quote-follow-up-email">quote follow-up email templates</a> will help you check in without sounding pushy.</p>

<p>Create your photography quotation in our <a href="/invoice-generator">free invoice generator</a>: add packages, licence lines and travel, include your terms in the notes and download a polished PDF. No account is needed.</p>
`,
  },
  {
    slug: "web-design-quotation-template",
    title: "Web Design Quotation Template",
    description:
      "Web design quotation template with a filled sample: discovery, design, development, content, SEO setup, milestones, revisions, hosting and maintenance.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["web-design-pricing", "software-development-quotation-template", "web-development-invoice-template"],
    faqs: [
      {
        q: "What should a web design quotation include?",
        a: "Include the project goal, a list of pages or templates, design rounds and revisions, the platform or CMS, functionality such as forms, booking or e-commerce, content responsibility, basic SEO set-up, browser and device testing, hosting and domain notes, a timeline, payment milestones, what is excluded and how extra requests will be priced. Ongoing maintenance should be quoted as a separate monthly option.",
      },
      {
        q: "How do I price a web design project?",
        a: "Estimate the hours for each phase, such as discovery, design, development, content entry, testing and launch, then multiply by your hourly rate and add a buffer for feedback rounds. Many designers present the result as a fixed price per phase rather than hours. Third-party costs like premium themes, plugins, stock images and hosting should be listed separately or passed to the client.",
      },
      {
        q: "How many revisions should a web design quote include?",
        a: "Two rounds of revisions per design stage is common, such as two rounds on the homepage design and two on inner page templates. Define a round as one consolidated set of feedback, and state the hourly rate for additional rounds. Without a limit, design approval can drag on for weeks and eat your margin on a fixed-price project.",
      },
      {
        q: "What payment terms are common for web design?",
        a: "A typical structure is 30% to 50% upfront, a further payment when designs are approved or development is complete, and the balance at launch. Larger projects may bill by monthly milestones. Make launch or transfer of site ownership conditional on final payment, and state what happens if the client delays feedback for several weeks.",
      },
      {
        q: "Should hosting and domain be in the web design quote?",
        a: "List them, but keep them separate from the design fee. Ideally the client registers the domain and hosting in their own name so they keep control. If you resell hosting or manage it, quote it as a recurring annual or monthly charge with what is included, such as backups, updates and SSL. This prevents confusion when renewals come up a year later.",
      },
      {
        q: "Who owns the website after the project?",
        a: "That depends on your contract. Commonly, the client owns the finished site and content once paid in full, while the designer keeps rights to reusable code, frameworks and design tools, and third-party themes and plugins remain under their own licences. State ownership and when it transfers on the quote, and address it fully in your contract.",
      },
    ],
    content: `
<p>"How much for a website?" is impossible to answer without a scope, and that is exactly what a web design quotation template gives you. By breaking the project into discovery, design, development, content and launch, with a page count, revision limit and payment milestones, you give the client a price they can trust and give yourself a clear boundary when new requests appear. Below is a section-by-section guide and a filled sample for an eight-page small business site.</p>

<h2>Why web design quotes go wrong</h2>
<p>Most problems on web projects come from assumptions. The client assumed you would write the copy; you assumed they would. The client assumed a booking system was included; you quoted a contact form. The client assumed unlimited changes; you priced two rounds. A good quotation turns each assumption into a line item or an exclusion. If you are still working out your rates, our <a href="/blog/web-design-pricing">web design pricing guide</a> covers typical project ranges and pricing models.</p>

<h2>Sections in a web design quotation template</h2>
<ol>
  <li><strong>Project summary:</strong> what the site is for and who it serves, in two or three sentences.</li>
  <li><strong>Sitemap and page list:</strong> each page or template, such as Home, About, Services (3), Blog, Contact.</li>
  <li><strong>Design:</strong> number of concepts, templates designed, revision rounds.</li>
  <li><strong>Development:</strong> platform or CMS, responsive build, integrations, forms, e-commerce.</li>
  <li><strong>Content:</strong> who supplies copy and images, migration of existing posts, stock imagery.</li>
  <li><strong>SEO and analytics set-up:</strong> titles, meta descriptions, sitemap, analytics, redirects from old URLs.</li>
  <li><strong>Accessibility and testing:</strong> browsers, devices and accessibility target.</li>
  <li><strong>Launch:</strong> deployment, DNS, SSL, training.</li>
  <li><strong>Timeline and milestones.</strong></li>
  <li><strong>Pricing and payment schedule.</strong></li>
  <li><strong>Optional extras and maintenance.</strong></li>
  <li><strong>Exclusions, change requests and ownership.</strong></li>
</ol>

<h2>Web design quotation sample</h2>
<table>
  <tbody>
    <tr><th>Quotation no.</th><td>WQ-2026-014</td></tr>
    <tr><th>Date / valid until</th><td>12 November 2026 / 12 December 2026</td></tr>
    <tr><th>Client</th><td>Greenleaf Physiotherapy</td></tr>
    <tr><th>Project</th><td>New 8-page website on a CMS, replacing the current site, with online booking link</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Phase / item</th><th>Detail</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Discovery and sitemap</td><td>Kick-off workshop, competitor review, sitemap, content plan</td><td>800.00</td></tr>
    <tr><td>Design</td><td>Homepage plus 2 inner templates, 2 revision rounds each</td><td>2,400.00</td></tr>
    <tr><td>Development</td><td>8 pages x 450.00, responsive, CMS editing</td><td>3,600.00</td></tr>
    <tr><td>Integrations</td><td>Contact form, newsletter sign-up, link to existing booking system</td><td>350.00</td></tr>
    <tr><td>SEO set-up</td><td>Titles, meta descriptions, XML sitemap, analytics, 301 redirects</td><td>400.00</td></tr>
    <tr><td>Content migration</td><td>15 existing blog posts x 20.00</td><td>300.00</td></tr>
    <tr><td>Testing and launch</td><td>Browser and device testing, accessibility checks, go-live, 1-hour training</td><td>450.00</td></tr>
    <tr><td colspan="2"><strong>Project total (excluding tax)</strong></td><td><strong>8,300.00</strong></td></tr>
  </tbody>
</table>
<p><strong>Payment schedule:</strong> 40% on acceptance (3,320.00), 40% on design approval (3,320.00), 20% at launch (1,660.00). Check: 3,320 + 3,320 + 1,660 = 8,300.00.</p>
<p><strong>Optional:</strong> care plan at 120.00 per month covering CMS and plugin updates, daily backups, uptime monitoring and up to 1 hour of small edits.</p>
<p><strong>Timeline:</strong> 8 weeks from deposit, assuming feedback within 5 working days at each stage.</p>
<p><strong>Exclusions:</strong> copywriting, photography, paid plugins and themes (passed through at cost), domain and hosting fees, e-commerce, ongoing SEO or advertising.</p>

<h2>How the numbers were built</h2>
<p>Each phase price comes from estimated hours. Suppose your rate is 75.00 per hour. Development of 8 pages at 6 hours each is 48 hours, or 3,600.00, which is where the 450.00 per page figure comes from. Design at 32 hours is 2,400.00. Presenting phases rather than raw hours keeps the client focused on outcomes, while you keep the hour estimate in your own notes to check profitability at the end. Our guide on <a href="/blog/fixed-price-vs-time-and-materials">fixed price vs time and materials</a> explains when each approach suits a project.</p>

<h2>Quoting a maintenance or care plan</h2>
<p>A website needs updates after launch, and a monthly plan turns a one-off project into recurring income. Quote it as a separate option so the client can say yes to the build without committing to the plan. A tiered layout works well:</p>
<table>
  <thead><tr><th>Plan</th><th>Monthly fee</th><th>Includes</th></tr></thead>
  <tbody>
    <tr><td>Essential</td><td>60.00</td><td>CMS and plugin updates, weekly backups, uptime monitoring</td></tr>
    <tr><td>Standard</td><td>120.00</td><td>Essential plus daily backups and up to 1 hour of edits per month</td></tr>
    <tr><td>Growth</td><td>280.00</td><td>Standard plus 3 hours of edits or new content, monthly analytics report</td></tr>
  </tbody>
</table>
<p>State whether unused hours roll over (usually not), the response time for urgent fixes and the notice period to cancel. Over a year, the Standard plan is 12 x 120.00 = 1,440.00, which is worth showing because it helps the client compare it against paying hourly for ad-hoc fixes.</p>

<h2>How to write a web design quotation, step by step</h2>
<ol>
  <li><strong>Hold a discovery call.</strong> Ask about goals, audience, must-have features, examples they like, content readiness, deadline and budget.</li>
  <li><strong>Draft a sitemap.</strong> The page list drives most of the price, so agree it before quoting.</li>
  <li><strong>Estimate hours per phase</strong> and add a buffer of 10% to 20% for communication and feedback.</li>
  <li><strong>List third-party costs</strong> such as themes, plugins, fonts and stock images.</li>
  <li><strong>Set milestones and payment stages</strong> linked to deliverables the client can see.</li>
  <li><strong>Write exclusions and change-request rules.</strong></li>
  <li><strong>Send the quote with an expiry date,</strong> then follow up within a week.</li>
</ol>

<h2>Revisions and change requests</h2>
<p>Define a revision round as one consolidated list of feedback from the client. Then add a change-request rule such as: "Requests outside the agreed sitemap or functionality will be quoted separately before work starts, at 75.00 per hour." When the client asks for a new members area halfway through, you send a short change order rather than absorbing the work. Our article on <a href="/blog/scope-creep-change-order">scope creep and change orders</a> shows the wording.</p>

<h2>Accessibility and testing</h2>
<p>State the accessibility standard you build to, so expectations are clear. Many designers reference the W3C's <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer">Web Content Accessibility Guidelines (WCAG)</a> and aim for level AA on templates they build, while noting that content the client adds later must also follow the guidelines. List the browsers and devices you will test on, such as current versions of the major desktop and mobile browsers.</p>

<h2>Variations of the template</h2>
<table>
  <thead><tr><th>Project type</th><th>Extra lines to add</th></tr></thead>
  <tbody>
    <tr><td>E-commerce store</td><td>Product set-up per product, payment gateway, shipping rules, tax set-up</td></tr>
    <tr><td>Landing page</td><td>Single design, A/B variant, form integration, tracking pixels</td></tr>
    <tr><td>Redesign</td><td>Content audit, URL mapping, redirects, migration</td></tr>
    <tr><td>Custom web app</td><td>Requirements, database, user roles, API work; see our <a href="/blog/software-development-quotation-template">software development quotation template</a></td></tr>
    <tr><td>Ongoing marketing</td><td>Monthly SEO, content or ads retainer; see our <a href="/blog/digital-marketing-quotation-format">digital marketing quotation format</a></td></tr>
  </tbody>
</table>

<h2>Presenting options: good, better, best</h2>
<p>Clients often have a budget but do not say it. Offering three versions of the project in one web design quotation lets them choose without awkward negotiation:</p>
<table>
  <thead><tr><th>Option</th><th>What changes</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Starter</td><td>5 pages on a premium theme, 1 design round, no blog migration</td><td>4,200.00</td></tr>
    <tr><td>Recommended</td><td>The 8-page custom design quoted above</td><td>8,300.00</td></tr>
    <tr><td>Extended</td><td>Recommended plus booking system integration, 3 landing pages and a copywriting allowance</td><td>12,600.00</td></tr>
  </tbody>
</table>
<p>Each option should be a complete, deliverable project in its own right, not a deliberately weak decoy. The Starter option above still launches a working site; it simply uses a ready-made theme, fewer pages and less custom design time, which is why it costs roughly half as much. If a client chooses it, note in the quote that upgrading later (for example, adding the blog migration) will be priced at the rates shown, so there are no surprises when they come back in six months asking for more.</p>
<p>Describe each option by outcome, not just by features, and make the recommended option the one you would choose for them. Clients rarely pick the cheapest when the differences are explained, and when they do, you have still won a project that fits their budget.</p>

<h2>Common mistakes on web design quotes</h2>
<ul>
  <li><strong>No page list.</strong> "A 5 to 10 page website" invites a 15-page site.</li>
  <li><strong>Content responsibility not stated.</strong> Missing copy is the most common reason sites launch late.</li>
  <li><strong>Unlimited revisions.</strong> Cap them and price extras.</li>
  <li><strong>No feedback deadline.</strong> Say what happens if the client goes silent for a month; for example, the project is paused and the next milestone invoice is issued.</li>
  <li><strong>Hosting bundled invisibly.</strong> Renewals become arguments a year later.</li>
  <li><strong>Ownership left vague.</strong> State when the site transfers and what stays yours.</li>
</ul>

<h2>After the client accepts</h2>
<p>Send the deposit invoice the same day and schedule the kick-off. Bill each milestone with a reference to the quote number so the client's accounts team can match it. Our <a href="/blog/web-development-invoice-template">web development invoice template</a> shows milestone and hourly invoice layouts, and our <a href="/blog/freelance-contract-template">freelance contract template</a> covers the clauses that should sit behind the quote.</p>

<p>You can put this quotation together in our <a href="/invoice-generator">free invoice generator</a>: list each phase as a line item, add your payment schedule and exclusions in the notes, and download a PDF to send. It is free and works without registration.</p>
`,
  },
  {
    slug: "construction-quotation-format",
    title: "Construction Quotation Format",
    description:
      "Construction quotation format for contractors: required fields, an itemised bathroom refit sample with totals, payment stages, exclusions and variations.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    jurisdiction: "General",
    related: ["bill-of-quantities-format", "bid-proposal-template", "construction-invoice-guide"],
    faqs: [
      {
        q: "What is a construction quotation?",
        a: "A construction quotation is a contractor's written price for a defined scope of building work, such as an extension, refit or repair. It lists the work, materials, labour and other costs, the total with tax, the payment stages, the timeline and the terms. Once accepted, it usually binds the contractor to the price for the described work, with changes handled through written variations.",
      },
      {
        q: "How do I write a quotation for construction work?",
        a: "Visit the site, measure and note existing conditions, then list the work in the order it will happen. Price each item from materials plus waste, labour hours and any subcontractor costs, then add site costs, overhead and profit. Write clear inclusions and exclusions, set staged payments linked to progress, add a validity period and include an acceptance signature block.",
      },
      {
        q: "Should a construction quote be itemised?",
        a: "Itemising is strongly recommended. A breakdown shows the client what they are paying for, makes your quote easier to compare fairly with others and gives a basis for valuing changes. You can still present a single fixed total. Some contractors itemise by stage rather than by every material to avoid clients cherry-picking items, which is a reasonable middle ground.",
      },
      {
        q: "What payment schedule is normal for construction work?",
        a: "A deposit to book the job and order materials, then stage payments tied to clear milestones, such as first fix complete, plastering complete and practical completion. Avoid asking for the full cost up front; consumer guidance warns homeowners against it, and some places limit deposit sizes. For commercial work, monthly progress billing with retainage is common.",
      },
      {
        q: "How long is a construction quote valid?",
        a: "Thirty days is common for small works, with some contractors using 14 days when material prices are volatile. Larger projects may hold prices for 60 to 90 days. State the validity period clearly and note that start dates are subject to availability at the time of acceptance, so a client accepting late does not assume the original start date still stands.",
      },
      {
        q: "What is a provisional sum in a construction quote?",
        a: "A provisional sum is an allowance for work or items that cannot be priced accurately yet, such as repairs behind a wall or fittings the client has not chosen. The final cost is adjusted up or down once known. Label provisional sums clearly and explain how they will be reconciled, so the client understands that part of the total may change.",
      },
    ],
    content: `
<p>A construction quotation format gives the homeowner or business client a fixed price for clearly described building work, broken down so they can see where the money goes. The format below works for refits, extensions, repairs and small commercial jobs: header and client details, scope, itemised pricing, provisional sums, exclusions, payment stages, timeline and acceptance. We also include a filled-in bathroom refit sample with every total checked.</p>

<h2>Quote, estimate or bid?</h2>
<p>An estimate is a best guess that may change; a quotation is a firm price for a defined scope. A bid is usually a quotation submitted in competition against tender documents. If the client asks for a "rough idea", label it clearly as an estimate. If you are pricing from plans for a formal tender, a <a href="/blog/bid-proposal-template">bid proposal template</a> is more suitable. Our article on <a href="/blog/quote-vs-estimate">quote vs estimate</a> explains the differences in detail.</p>

<h2>Required fields in a construction quotation format</h2>
<h3>Header</h3>
<ul>
  <li>Business name, logo, address, phone, email, licence or registration number where your trade or location requires one, and tax number if registered.</li>
  <li>Quotation number, date and valid-until date. A consistent <a href="/blog/quotation-number-format">quotation number format</a> makes jobs easy to track.</li>
</ul>
<h3>Client and site</h3>
<ul>
  <li>Client name, contact details, site address (if different), and site visit date.</li>
</ul>
<h3>Scope of work</h3>
<ul>
  <li>Plain-language description of each stage, with sizes and specifications.</li>
  <li>Who supplies which materials and fixtures.</li>
</ul>
<h3>Pricing</h3>
<ul>
  <li>Item, quantity, unit, rate, amount; or stage totals.</li>
  <li>Provisional sums and prime cost allowances, clearly labelled.</li>
  <li>Subtotal, tax and total.</li>
</ul>
<h3>Terms</h3>
<ul>
  <li>Payment stages, start date and duration, exclusions, variations procedure, warranty, insurance, waste disposal and site rules.</li>
  <li>Acceptance block with signature and date.</li>
</ul>

<h2>Construction quotation sample: bathroom refit</h2>
<table>
  <tbody>
    <tr><th>Quotation no.</th><td>Q-2026-063</td></tr>
    <tr><th>Date / valid until</th><td>12 November 2026 / 12 December 2026</td></tr>
    <tr><th>Client</th><td>Mr and Mrs Okafor, 27 Beech Avenue</td></tr>
    <tr><th>Job</th><td>Full refit of first-floor bathroom, 2.4 x 2.1 m</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Strip out existing suite, tiles and flooring; protect stairs and landing</td><td>1 lot</td><td>650.00</td><td>650.00</td></tr>
    <tr><td>Plumbing first and second fix, relocate WC waste</td><td>1 lot</td><td>1,100.00</td><td>1,100.00</td></tr>
    <tr><td>Electrical: extractor fan, 4 downlights, shaver point</td><td>1 lot</td><td>480.00</td><td>480.00</td></tr>
    <tr><td>Plaster ceiling and make good walls</td><td>1 lot</td><td>380.00</td><td>380.00</td></tr>
    <tr><td>Supply wall and floor tiles (22 m2 plus 10% waste, 25 m2)</td><td>25 m2</td><td>32.00</td><td>800.00</td></tr>
    <tr><td>Tiling labour, walls and floor, including adhesive and grout</td><td>22 m2</td><td>55.00</td><td>1,210.00</td></tr>
    <tr><td>Fit sanitaryware, vanity unit and shower screen</td><td>1 lot</td><td>520.00</td><td>520.00</td></tr>
    <tr><td>Sanitaryware allowance (PC sum, client to choose)</td><td>1</td><td>1,800.00</td><td>1,800.00</td></tr>
    <tr><td>Skip hire and waste disposal</td><td>1</td><td>260.00</td><td>260.00</td></tr>
    <tr><td colspan="3"><strong>Subtotal</strong></td><td><strong>7,200.00</strong></td></tr>
    <tr><td colspan="3">Tax at 20%</td><td>1,440.00</td></tr>
    <tr><td colspan="3"><strong>Total</strong></td><td><strong>8,640.00</strong></td></tr>
  </tbody>
</table>
<p><strong>Tile quantity check:</strong> walls and floor measure 22 m2. Adding 10% for cuts and breakage gives 24.2 m2, rounded up to 25 m2 because tiles are sold in whole boxes. That is why the supply line and the labour line show different quantities.</p>
<p><strong>Payment stages:</strong> 25% deposit on acceptance (2,160.00) to order materials; 50% when first fix plumbing and electrics are complete (4,320.00); 25% on completion (2,160.00). Total 8,640.00.</p>
<p><strong>PC sum:</strong> if the client's chosen sanitaryware costs 2,100.00, the difference of 300.00 plus tax is added on the final invoice; if it costs less, the difference is credited.</p>
<p><strong>Exclusions:</strong> repairs to joists or subfloor found after strip-out (priced as a variation), decoration outside the bathroom, building control fees if required.</p>
<p><strong>Timeline:</strong> 10 working days, start date to be agreed on acceptance.</p>

<h2>How to price each line</h2>
<p>For each item, add materials (with waste), labour hours at your loaded rate, any subcontractor price and a share of overhead, then your profit. Take the tiling labour: 22 m2 at roughly 2.5 m2 per hour is about 9 hours of tiling, plus preparation, cutting, grouting and cleaning, call it 18 hours. At 45.00 per hour that is 810.00; adding adhesive, grout, trims and sealant (roughly 150.00), overhead and profit brings it to 1,210.00, or 55.00 per m2. Our <a href="/blog/labor-and-materials-invoice">labor and materials invoice guide</a> shows how to present materials and markup, and our guide to <a href="/blog/job-costing">job costing</a> helps you check after the job whether your rates held up.</p>
<p>For larger projects with many trades, pricing against a <a href="/blog/bill-of-quantities-format">bill of quantities format</a> keeps every item measured the same way.</p>

<h2>How to write a construction quotation, step by step</h2>
<ol>
  <li><strong>Visit the site.</strong> Measure, photograph and note access, parking, existing services and anything that looks like hidden trouble, such as damp or soft floors.</li>
  <li><strong>Agree the scope with the client.</strong> Confirm which fittings they will choose, what stays and what goes, and whether they want you to handle permits.</li>
  <li><strong>Take off quantities.</strong> Areas for tiling and plastering, lengths for skirting and pipework, counts for fittings.</li>
  <li><strong>Get prices from suppliers and subcontractors</strong> in writing, with their lead times.</li>
  <li><strong>Price labour</strong> from realistic hours, not best-case days.</li>
  <li><strong>Add site costs, overhead and profit,</strong> then check the total against similar past jobs.</li>
  <li><strong>Write the scope, exclusions and payment stages</strong> in plain language.</li>
  <li><strong>Send the quote as a PDF</strong> with a validity date and signature block, and follow up a few days later.</li>
</ol>

<h3>Writing scope that cannot be misread</h3>
<p>Compare "Tile bathroom" with "Supply and fix 300 x 600 mm porcelain tiles to all walls full height and to the floor, including adhesive, grout, trims and silicone; client to approve tile sample before ordering". The second version tells the client what they get, tells your tiler what to do and tells everyone what is extra. Write every line of scope that way: action (supply, fix, remove), item, size or specification, location and what is included.</p>

<h2>Consumer expectations for home improvement quotes</h2>
<p>Homeowners are often advised what to look for in a quote. The US Federal Trade Commission's guidance on <a href="https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam" target="_blank" rel="noopener noreferrer">avoiding home improvement scams</a> says a written estimate should describe the work, materials, completion date and price, advises against paying the full cost up front and notes that some states limit how large a down payment can be. It also says that contracts signed at the customer's home or away from the seller's place of business should include notice of a three-business-day right to cancel. A quote that already meets these points builds trust. Local rules vary, so this is general information, not legal advice.</p>

<h2>Handling variations after the quote is accepted</h2>
<p>Once the walls are open, surprises appear. Suppose the strip-out reveals two rotten floor joists. Stop, photograph the problem, and send the client a short written variation before doing the work:</p>
<table>
  <thead><tr><th>Variation V1</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Sister two damaged joists with new C24 timber, 2.4 m each, including fixings</td><td>290.00</td></tr>
    <tr><td>Labour, 4 hours at 45.00</td><td>180.00</td></tr>
    <tr><td>Tax at 20%</td><td>94.00</td></tr>
    <tr><td><strong>Variation total</strong></td><td><strong>564.00</strong></td></tr>
  </tbody>
</table>
<p>Get the client's written approval, by email or a signature, then add the variation to the next stage invoice as a separate line. The revised contract sum becomes 8,640.00 + 564.00 = 9,204.00. Keeping variations numbered and approved in writing is the single most effective way to avoid end-of-job disputes. If the client declines a variation, record that in writing too, so it is clear the issue was raised and the decision was theirs.</p>

<h2>Variations for different construction jobs</h2>
<table>
  <thead><tr><th>Job</th><th>Format tips</th></tr></thead>
  <tbody>
    <tr><td>Small repair</td><td>Single lot price, call-out fee, materials at cost, short validity</td></tr>
    <tr><td>Kitchen or bathroom refit</td><td>Stage pricing, PC sums for fittings, strip-out and disposal lines</td></tr>
    <tr><td>Extension</td><td>Stage payments by foundations, shell, roof, first fix, finishes; provisional sums for groundworks</td></tr>
    <tr><td>Commercial fit-out</td><td>Schedule of values, monthly progress billing, retainage</td></tr>
    <tr><td>Subcontract package</td><td>Reference main contractor's drawings, attendance, programme dates</td></tr>
  </tbody>
</table>

<h2>Common mistakes on construction quotes</h2>
<ul>
  <li><strong>No exclusions.</strong> Hidden rot, asbestos or structural repairs must be named as excluded or provisional.</li>
  <li><strong>Large up-front payments.</strong> Tie payments to visible progress.</li>
  <li><strong>No variations clause.</strong> State that extra work will be priced in writing before it starts; see our guide to <a href="/blog/scope-creep-change-order">change orders</a>.</li>
  <li><strong>Forgetting waste and protection.</strong> Skips, dust sheets and floor protection cost money.</li>
  <li><strong>Unclear tax.</strong> State whether figures include or exclude tax.</li>
  <li><strong>No acceptance signature.</strong> A signed quote is your best evidence of what was agreed.</li>
</ul>

<h2>From quote to stage invoices</h2>
<p>Each payment stage becomes an invoice that references the quotation number and states the stage reached. On commercial jobs, follow the approach in our <a href="/blog/construction-invoice-guide">construction invoice guide</a> for progress claims and retainage.</p>

<p>Our <a href="/invoice-generator">free invoice generator</a> lets you build the quotation and each stage invoice with your logo, line items and tax, and download them as PDFs. There is nothing to sign up for, so you can price a job on site and send it the same day.</p>
`,
  },
  {
    slug: "interior-design-quotation-format",
    title: "Interior Design Quotation Format",
    description:
      "Interior design quotation format with design fee options, FF&E procurement, markups, installation, payment stages and a filled sample with every total shown.",
    category: "industry-invoices",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["interior-design-fees", "interior-design-invoice-template", "construction-quotation-format"],
    faqs: [
      {
        q: "What should an interior design quotation include?",
        a: "Include the rooms and scope, the design phases (concept, design development, procurement, installation), the design fee and how it is calculated, how furniture and fixtures will be priced and paid for, any markup or procurement fee, installation or styling charges, revisions included, timeline, payment stages, exclusions such as building work, and terms for cancellations, returns and delivery delays.",
      },
      {
        q: "How do interior designers charge in a quote?",
        a: "Common methods are a flat design fee, an hourly rate with an estimate of hours, a percentage of the project or furnishings budget, a fee per square foot or metre, or a combination. Many designers charge a fixed design fee and then add a markup or procurement fee on furniture they buy for the client. The quote should state which method applies and how it is calculated.",
      },
      {
        q: "Should interior designers disclose markups on furniture?",
        a: "Being transparent is good practice and avoids disputes. Some designers pass on trade discounts and charge a stated procurement fee, while others sell at retail price and keep the difference. Either can work, but the quote should explain the approach clearly so the client knows whether listed prices are trade cost plus a fee or a retail price.",
      },
      {
        q: "When should clients pay for furniture and fixtures?",
        a: "Most designers ask for full payment for furniture and fixtures before placing orders, because many custom or made-to-order items are non-refundable. The design fee is usually split into stages. Your quotation should say that orders are placed only after payment clears and that delivery dates depend on suppliers, so the client is not surprised by lead times.",
      },
      {
        q: "How many design revisions should be included?",
        a: "One or two rounds of revisions on the concept and on the final design are typical. Define what a revision round means, such as one consolidated set of comments, and state your hourly rate for further changes. A cap protects your time on fixed-fee projects and encourages the client to give clear, combined feedback.",
      },
      {
        q: "Does an interior design quote include building work?",
        a: "Usually not. Designers often specify finishes, lighting and joinery, but construction, electrical and plumbing work is quoted by licensed contractors. Your quotation should say whether you will coordinate contractors and whether that coordination is billed hourly or as a project management fee, and that contractor costs are paid separately unless agreed otherwise.",
      },
    ],
    content: `
<p>An interior design project has two very different kinds of cost: your design time and the furniture, fixtures and equipment (FF&E) you specify or buy. A clear interior design quotation format keeps them apart, shows exactly how each is calculated, and sets payment stages that protect you before you place a single order. This guide explains each section and includes a filled-in quote for a living and dining room project.</p>

<h2>Why the format matters in interior design</h2>
<p>Clients often find design pricing confusing because it can be hourly, flat, a percentage or a mix, and furniture may be sold at trade price plus a fee or at retail. When the quote leaves those questions open, clients start comparing your furniture prices against online retailers or question invoices months later. Spelling out the method on the quote avoids that. For an overview of typical fee levels and pricing models, see our guide to <a href="/blog/interior-design-fees">interior designer fees</a>.</p>

<h2>Sections in an interior design quotation format</h2>
<ol>
  <li><strong>Header:</strong> studio name, logo, contact details, quotation number, date and expiry.</li>
  <li><strong>Client and property:</strong> name, address, rooms included, approximate floor area.</li>
  <li><strong>Project brief:</strong> two or three sentences on the goal, style and budget range.</li>
  <li><strong>Scope by phase:</strong> concept, design development, procurement, installation and styling.</li>
  <li><strong>Deliverables:</strong> mood boards, floor plans, 3D visuals, lighting plan, specification schedule.</li>
  <li><strong>Design fee:</strong> amount and method.</li>
  <li><strong>FF&E:</strong> item list or budget, pricing method, procurement fee or markup.</li>
  <li><strong>Installation and styling:</strong> days, delivery coordination, receiving and inspecting goods.</li>
  <li><strong>Payment stages.</strong></li>
  <li><strong>Exclusions and terms:</strong> building work, contractor fees, returns, delays, damage in transit, revisions.</li>
</ol>

<h2>Choosing the design fee method</h2>
<table>
  <thead><tr><th>Method</th><th>How it appears on the quote</th><th>Works well for</th></tr></thead>
  <tbody>
    <tr><td>Flat fee</td><td>Design fee for living and dining room: 3,500.00</td><td>Well-defined room projects</td></tr>
    <tr><td>Hourly with estimate</td><td>95.00 per hour, estimated 35 to 40 hours (3,325.00 to 3,800.00)</td><td>Consultations, open-ended projects</td></tr>
    <tr><td>Percentage</td><td>15% of total FF&E and construction budget</td><td>Large renovations</td></tr>
    <tr><td>Per area</td><td>Rate per sq ft or m2 of designed space</td><td>Commercial and whole-home projects</td></tr>
  </tbody>
</table>
<p>Whichever you choose, add a line for extra work: "Additional design time beyond the agreed scope is billed at 95.00 per hour."</p>

<h2>Interior design quotation sample</h2>
<table>
  <tbody>
    <tr><th>Quotation no.</th><td>IDQ-2026-022</td></tr>
    <tr><th>Date / valid until</th><td>12 November 2026 / 12 December 2026</td></tr>
    <tr><th>Client</th><td>Sophie and James Carter, 9 Willow Crescent</td></tr>
    <tr><th>Scope</th><td>Living room and dining room, approx. 45 m2. Full design, furniture procurement and installation day.</td></tr>
  </tbody>
</table>
<h3>Design fee</h3>
<table>
  <thead><tr><th>Phase</th><th>Deliverables</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Concept</td><td>Brief meeting, measured survey, 2 mood boards, 1 revision round</td><td>1,000.00</td></tr>
    <tr><td>Design development</td><td>Furniture layout, lighting plan, 3D visuals of both rooms, specification schedule, 1 revision round</td><td>2,500.00</td></tr>
    <tr><td colspan="2"><strong>Design fee total</strong></td><td><strong>3,500.00</strong></td></tr>
  </tbody>
</table>
<h3>FF&E (trade cost, estimated)</h3>
<table>
  <thead><tr><th>Item</th><th>Qty</th><th>Unit cost</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>Three-seat sofa, performance fabric</td><td>1</td><td>2,800.00</td><td>2,800.00</td></tr>
    <tr><td>Dining table, oak, 200 cm</td><td>1</td><td>1,600.00</td><td>1,600.00</td></tr>
    <tr><td>Dining chairs, upholstered</td><td>6</td><td>240.00</td><td>1,440.00</td></tr>
    <tr><td>Wool rug, 200 x 300 cm</td><td>1</td><td>900.00</td><td>900.00</td></tr>
    <tr><td>Pendant and floor lamps</td><td>1 lot</td><td>650.00</td><td>650.00</td></tr>
    <tr><td colspan="3"><strong>FF&E subtotal at trade cost</strong></td><td><strong>7,390.00</strong></td></tr>
    <tr><td colspan="3">Procurement fee, 15% of trade cost (7,390.00 x 0.15)</td><td>1,108.50</td></tr>
  </tbody>
</table>
<h3>Installation</h3>
<table>
  <tbody>
    <tr><td>Delivery coordination, installation and styling day</td><td>450.00</td></tr>
  </tbody>
</table>
<p><strong>Project total (excluding tax):</strong> 3,500.00 + 7,390.00 + 1,108.50 + 450.00 = <strong>12,448.50</strong></p>
<h3>Payment stages</h3>
<table>
  <thead><tr><th>Stage</th><th>Due</th><th>Amount</th></tr></thead>
  <tbody>
    <tr><td>50% of design fee</td><td>On acceptance</td><td>1,750.00</td></tr>
    <tr><td>FF&E plus procurement fee</td><td>Before orders are placed</td><td>8,498.50</td></tr>
    <tr><td>Remaining design fee plus installation</td><td>On installation day</td><td>2,200.00</td></tr>
    <tr><td colspan="2"><strong>Total</strong></td><td><strong>12,448.50</strong></td></tr>
  </tbody>
</table>
<p>Delivery charges from suppliers and any tax are added at cost when orders are confirmed. FF&E prices are estimates and will be confirmed on a separate purchase approval before ordering.</p>

<h2>Handling FF&E pricing honestly</h2>
<p>There are two common approaches. In the sample, the designer shows trade cost and adds a transparent 15% procurement fee. The alternative is to charge clients the retail price and keep the trade discount as income. Both are used across the industry; what matters is that the client knows which one applies. A short line on the quote, such as "Furniture is supplied at trade cost plus a 15% procurement fee", prevents uncomfortable conversations later. Our <a href="/blog/markup-vs-margin">markup vs margin guide</a> helps you check what a 15% fee means for your income compared with a retail model.</p>
<p>Add rules for orders too: payment before ordering, custom items non-returnable, lead times set by suppliers, and inspection on delivery. These terms fit naturally into the clauses covered in our article on <a href="/blog/quotation-terms-and-conditions">quotation terms and conditions</a>.</p>

<h3>Sample terms you can adapt</h3>
<ul>
  <li><strong>Orders:</strong> "Furniture and fixtures are ordered only after the FF&E payment has cleared. Prices are confirmed at the time of order and may differ from the estimates in this quotation."</li>
  <li><strong>Returns:</strong> "Custom, made-to-order and sale items cannot be cancelled or returned once ordered. Returns of stock items are subject to the supplier's policy and any restocking fees."</li>
  <li><strong>Delays:</strong> "Delivery dates are set by suppliers. The studio will track orders and keep the client informed but is not responsible for supplier delays."</li>
  <li><strong>Revisions:</strong> "Each design phase includes one round of revisions. Further changes are billed at 95.00 per hour."</li>
  <li><strong>Cancellation:</strong> "Design fees for completed phases are non-refundable. If the project is cancelled mid-phase, time spent is billed at the hourly rate up to the phase fee."</li>
</ul>

<h2>How to write an interior design quotation, step by step</h2>
<ol>
  <li><strong>Hold a consultation.</strong> Understand how the client uses the space, their style, timeline and realistic budget for both design and furnishings.</li>
  <li><strong>Measure and photograph</strong> the rooms, noting windows, radiators, sockets and anything fixed.</li>
  <li><strong>Define the scope by phase</strong> so the client can see what they receive at each stage.</li>
  <li><strong>Estimate your hours</strong> for each phase, even if you charge a flat fee, so you know the fee covers your time.</li>
  <li><strong>Set an FF&E budget or list</strong> and state how it will be priced.</li>
  <li><strong>Choose the payment stages</strong> so you are never funding orders yourself.</li>
  <li><strong>Add terms, an expiry date and an acceptance block,</strong> then send as a PDF.</li>
</ol>

<h2>When building work is involved</h2>
<p>If the project needs new lighting circuits, joinery or flooring, the contractor usually prices that work separately. Ask contractors for an itemised <a href="/blog/construction-quotation-format">construction quotation</a> so you can check it against your specification, and state on your own quote whether coordinating them is included or billed hourly.</p>

<h2>Interior design quotation format in Word, Excel or PDF</h2>
<p>Many designers draft the fee section in Word or a design tool so it can carry their branding and mood-board images, and keep the FF&E schedule in a spreadsheet with columns for item, supplier, finish, dimensions, quantity, trade cost, fee and client price. The spreadsheet makes it easy to update prices when a client swaps a sofa or a supplier changes a price. When you send the quote, combine both into one PDF so the client sees a single document with a single total, and keep the spreadsheet as your working file for procurement.</p>
<p>For larger projects, add a short budget summary at the top: design fees, FF&E, installation and an allowance for contractor work, each as a single figure. Clients read that first, and it frames the detailed pages that follow. If the client's stated budget is lower than your total, the summary is also the easiest place to show where savings could come from, such as reusing existing furniture or phasing the dining room into a later stage.</p>

<h2>Variations by project type</h2>
<ul>
  <li><strong>Consultation only:</strong> fixed fee for a 2-hour visit and written recommendations.</li>
  <li><strong>E-design:</strong> per-room fee, mood board, layout and shopping list; client buys the items.</li>
  <li><strong>Full-service residential:</strong> phased design fee, FF&E procurement, installation, contractor coordination.</li>
  <li><strong>Commercial (office, hospitality):</strong> fee per area or percentage, compliance with brand standards, larger FF&E schedules, longer payment terms.</li>
  <li><strong>Home staging:</strong> design time plus monthly furniture rental and removal fee.</li>
</ul>

<h2>Common mistakes on interior design quotes</h2>
<ul>
  <li><strong>Mixing design fee and furniture in one number.</strong> Clients cannot see your value or compare prices fairly.</li>
  <li><strong>Ordering before payment.</strong> Custom sofas and made-to-measure curtains are rarely refundable.</li>
  <li><strong>Unlimited revisions.</strong> Cap rounds and price extra time.</li>
  <li><strong>No lead-time disclaimer.</strong> Supplier delays should not count as your breach.</li>
  <li><strong>Unclear tax treatment.</strong> State whether furniture prices and fees exclude sales tax or VAT.</li>
  <li><strong>No expiry date.</strong> Supplier prices change; see our guide to the <a href="/blog/quotation-validity-period">quotation validity period</a>.</li>
</ul>

<h2>Turning the quote into invoices</h2>
<p>Bill each payment stage with a reference to the quotation number and the phase completed. Our <a href="/blog/interior-design-invoice-template">interior design invoice template</a> shows how to list design fees, FF&E and markups on one invoice or on separate invoices.</p>

<p>You can create this interior design quotation in our <a href="/invoice-generator">free invoice generator</a>, adding your design phases, furniture lines and procurement fee, then download it as a PDF to share with your client. No sign-up is required.</p>
`,
  },
];
