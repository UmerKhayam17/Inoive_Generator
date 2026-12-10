import type { PostDraft } from "../blog";

export const INVOICE_BASICS_2026_C_POSTS: PostDraft[] = [
  {
    slug: "quotation-validity-period",
    title: "Quotation Validity Period: How Long a Quote Should Last",
    description:
      "How long should a quotation be valid? Typical quotation validity periods by industry, how to word the validity clause, and what to do when a quote expires.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["quotation-format"],
    faqs: [
      {
        q: "How long is a quotation normally valid for?",
        a: "Thirty days is the most common quotation validity period for general goods and services. Businesses with volatile costs such as fuel, metals or freight often use 7 to 14 days, while large projects and formal tenders may use 60 to 90 days because the buyer needs time to approve budgets. The right period is the shortest one that still gives your customer a realistic time to decide.",
      },
      {
        q: "Is a quotation legally binding after it expires?",
        a: "Generally no. A quotation is usually treated as an offer, and once the stated validity period passes, the offer lapses and the customer can no longer accept it at that price. You can still choose to honour it. If there is no stated period, an offer usually lapses after a reasonable time, which is open to argument, so stating an expiry date is safer for both sides.",
      },
      {
        q: "Can I withdraw a quote before the validity period ends?",
        a: "In many legal systems an offer can be withdrawn before it is accepted, even if it mentions a validity period, unless the customer paid for the option to keep it open. There are exceptions. In the US, a merchant's signed written offer that says it will be held open can be irrevocable for the stated time, up to three months, under the Uniform Commercial Code. Get legal advice before withdrawing a quote a client relies on.",
      },
      {
        q: "How do I write a quotation validity clause?",
        a: "State a number of days, when the period starts and the actual expiry date, for example: This quotation is valid for 30 days from the date of issue, until 12 December 2026. Prices are subject to change after this date. If certain items carry a shorter validity, such as freight or materials, name them separately so the customer knows which prices can move.",
      },
      {
        q: "What should I do when a quotation expires?",
        a: "Contact the customer before the expiry date with a short reminder. If they ask for more time after it has expired, either extend the original quote in writing with a new expiry date, or issue a revised quotation with an updated number and prices. Never quietly change prices on an expired quote without reissuing it, because the customer will compare it with the original.",
      },
    ],
    content: `
<p>Most businesses make a quote valid for 30 days. That is long enough for a customer to compare options and get approval, and short enough that your costs are unlikely to move much. The right quotation validity period depends on how fast your costs change and how long your customers take to decide, so a freight forwarder might quote for 7 days while a builder tendering for a school extension might hold prices for 90.</p>
<p>This guide covers typical validity periods by industry, how to word the clause, what the expiry date means legally, and what to do when a customer comes back after the quote has lapsed.</p>

<h2>What is a quotation validity period?</h2>
<p>A quotation validity period is the length of time during which the customer can accept your quote at the prices and terms shown. After the expiry date, you are free to revise the price, decline the work or reissue the same quote. It is usually one line near the bottom of a quotation, alongside payment and delivery terms. If you are building a quote from scratch, our <a href="/blog/quotation-format">quotation format guide</a> shows where it fits.</p>
<p>The validity period protects you from two risks: costs rising before the customer accepts, and your capacity being committed elsewhere when a customer says yes three months later.</p>

<h2>Typical quotation validity periods by industry</h2>
<p>There is no universal rule. These ranges reflect common practice and are a starting point, not a legal standard.</p>
<table>
  <thead><tr><th>Business type</th><th>Typical validity</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>Freight and shipping</td><td>Up to 7 days (sometimes 24&ndash;72 hours for spot rates)</td><td>Carrier rates, fuel surcharges and currency move quickly</td></tr>
    <tr><td>Metals, fuel, electronics components</td><td>7&ndash;14 days</td><td>Commodity and supplier prices change weekly</td></tr>
    <tr><td>Trades (plumbing, electrical, roofing, painting)</td><td>14&ndash;30 days</td><td>Material prices and diary availability</td></tr>
    <tr><td>General product supply and wholesale</td><td>30 days</td><td>Matches typical supplier price-list cycles</td></tr>
    <tr><td>Professional and creative services</td><td>30&ndash;60 days</td><td>Costs are mostly your own time; clients need approval</td></tr>
    <tr><td>Software development and IT projects</td><td>30&ndash;60 days</td><td>Team availability and scope assumptions</td></tr>
    <tr><td>Construction projects and formal tenders</td><td>60&ndash;90 days or as the tender specifies</td><td>Buyer approval cycles; the tender often sets the period</td></tr>
    <tr><td>Events and catering</td><td>14&ndash;30 days, often tied to a booking deposit</td><td>Date availability and food prices</td></tr>
  </tbody>
</table>
<p>For time-sensitive industries, see our freight quote template, which handles short validity and surcharges together.</p>

<h2>How to choose the right validity period</h2>
<p>Ask three questions:</p>
<ol>
  <li><strong>How fast do my costs change?</strong> If your main material rose 8% in the last quarter, a 90-day quote is a gamble.</li>
  <li><strong>How long does this customer need?</strong> A homeowner might decide in a week; a corporate buyer may need two approval meetings and a purchase order.</li>
  <li><strong>How long can I hold capacity?</strong> If accepting means you block out two weeks of a crew's time, you cannot leave that open indefinitely.</li>
</ol>
<h3>Worked example: the cost of an over-long validity period</h3>
<p>A fabricator quotes &pound;12,000 for steel railings, of which &pound;5,000 is steel. The quote is valid for 90 days. Two months later the customer accepts, but steel has risen 12%. The extra cost is 5,000 &times; 12% = &pound;600, which comes straight out of the margin. On a quote with a 20% margin (&pound;2,400), that one clause cost a quarter of the profit. A 30-day validity, or a separate shorter validity on the steel price, would have avoided it.</p>

<h2>How to word a quotation validity clause</h2>
<p>A good clause states the number of days, when the count starts and the actual expiry date. Examples you can adapt:</p>
<ul>
  <li><strong>Standard:</strong> "This quotation is valid for 30 days from the date of issue, until 12 December 2026."</li>
  <li><strong>With price change notice:</strong> "Prices are valid for 30 days from the quotation date. After this date, we may revise prices to reflect changes in material and labour costs."</li>
  <li><strong>Split validity:</strong> "Labour rates are valid for 60 days. Material prices are valid for 14 days due to supplier price changes and will be confirmed at order."</li>
  <li><strong>Subject to availability:</strong> "This quotation is valid for 14 days and is subject to scheduling availability at the time of acceptance."</li>
  <li><strong>Currency:</strong> "Prices in USD are valid for 7 days. Quotations in other currencies are recalculated at acceptance using the exchange rate on that date."</li>
</ul>
<p>Put the expiry date near the total, not only in the small print. Our guide to quotation terms and conditions has the full set of clauses to sit alongside it.</p>

<h2>What the validity period means legally</h2>
<p>In most common-law systems, a quotation with a clear price and scope is treated as an offer. If the customer accepts within the validity period, a contract can be formed on those terms. After it expires, the offer lapses. Where no period is stated, an offer generally lapses after a "reasonable time", which is vague enough to cause disputes, so a fixed date is better.</p>
<p>Stating a validity period does not always prevent you from withdrawing a quote early; in many systems you can withdraw an offer before it is accepted. In the US, however, a merchant's signed written offer to buy or sell goods that states it will be held open cannot be revoked during that time, up to a maximum of three months, under <a href="https://www.law.cornell.edu/ucc/2/2-205" target="_blank" rel="noopener noreferrer">UCC section 2-205 (firm offers)</a>. Rules vary by country and contract type, so treat this as general information rather than legal advice. Note also the distinction between a quote and an estimate, explained in quote vs estimate: an estimate is an approximate figure and usually is not treated as a firm offer.</p>

<h2>What to do before and after a quote expires</h2>
<h3>Before expiry</h3>
<p>Follow up 5&ndash;7 days before the expiry date. A reminder that the price is about to lapse is a polite, genuine reason to get in touch. Our quote follow-up email templates include an "expiring soon" version.</p>
<h3>After expiry</h3>
<p>You have three options:</p>
<ol>
  <li><strong>Extend it.</strong> Email: "We are happy to extend quotation QT-2026-0089 at the same prices until 15 January 2027." Keep this in writing.</li>
  <li><strong>Revise it.</strong> Issue a new quote with revised prices. Use a revision suffix or a new number so there is no confusion; our guide to the <a href="/blog/quotation-number-format">quotation number format</a> shows how.</li>
  <li><strong>Decline.</strong> If you are fully booked, say so and suggest a new start date.</li>
</ol>

<h2>Sample quotation footer with a validity clause</h2>
<p>Here is how the validity period sits alongside the other key terms at the bottom of a quotation:</p>
<table>
  <tbody>
    <tr><td>Quotation number</td><td>QT-2026-0089</td></tr>
    <tr><td>Quotation date</td><td>12 November 2026</td></tr>
    <tr><td>Valid until</td><td>12 December 2026 (30 days)</td></tr>
    <tr><td>Total (excl. VAT)</td><td>&pound;4,250.00</td></tr>
    <tr><td>Deposit on acceptance</td><td>30% (&pound;1,275.00)</td></tr>
    <tr><td>Material prices</td><td>Fixed for 14 days; confirmed at order after 26 November 2026</td></tr>
    <tr><td>How to accept</td><td>Sign and return, or reply by email quoting QT-2026-0089</td></tr>
  </tbody>
</table>
<p>The "Valid until" row is the one customers actually read, so give it a full calendar date rather than relying on a sentence in the small print.</p>

<h2>Validity periods for tenders and large projects</h2>
<p>Public sector and corporate tenders often set the validity period for you, for example "Tenders must remain open for acceptance for 90 days from the closing date." In that case, use the period the tender documents require; a shorter one may make your bid non-compliant. To manage the risk of holding prices that long:</p>
<ul>
  <li>Ask your key suppliers for matching validity on their quotes to you.</li>
  <li>Include a price adjustment clause for specified materials if the tender allows it.</li>
  <li>Build a contingency into rates that are likely to move.</li>
  <li>Track every open tender with its expiry date so you know what capacity you have committed.</li>
</ul>

<h2>Validity for recurring and retainer quotes</h2>
<p>When you quote an ongoing service, such as monthly cleaning or a marketing retainer, the validity period covers the time to accept, not how long the price lasts once the service starts. Make that clear with two separate statements: "This quotation is valid for acceptance until 12 December 2026" and "Rates are fixed for 12 months from the start date and reviewed annually." Customers then know both when to decide and when to expect a price review.</p>

<h2>Common mistakes with quotation validity</h2>
<ul>
  <li><strong>No validity at all.</strong> Customers may try to accept a year-old price.</li>
  <li><strong>"Valid for 30 days" with no start date.</strong> Thirty days from what? Give the end date.</li>
  <li><strong>A validity period longer than your supplier's.</strong> If your supplier holds prices for 14 days, quoting for 60 means you carry the risk.</li>
  <li><strong>Ignoring exchange rates</strong> when quoting in a foreign currency.</li>
  <li><strong>Silently honouring expired quotes</strong> for some customers and not others, which makes pricing inconsistent.</li>
</ul>
<p>When the customer accepts, you can turn the quote into a matching invoice in our <a href="/invoice-generator">free invoice generator</a>, carrying across the line items and quotation number. It needs no sign-up and downloads as a PDF.</p>
`,
  },
];
