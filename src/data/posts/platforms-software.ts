import type { PostDraft } from "../blog";

export const PLATFORM_SOFTWARE_POSTS: PostDraft[] = [
  {
    slug: "how-to-send-paypal-invoice",
    title: "PayPal Invoice: How to Send One and What It Costs",
    description:
      "How to send an invoice on PayPal step by step, what PayPal invoice fees cost in the US, worked fee examples, and when to attach your own PDF invoice.",
    category: "payments",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["stripe-invoicing-guide", "add-payment-link-to-invoice"],
    faqs: [
      {
        q: "Is it free to send an invoice on PayPal?",
        a: "Creating and sending a PayPal invoice costs nothing. PayPal charges a transaction fee only when the customer pays, and the rate depends on how they pay: PayPal balance, card, Pay Later or bank. Check PayPal's fees page for your country because rates differ outside the US.",
      },
      {
        q: "How much does PayPal charge for an invoice payment in the US?",
        a: "At the time of writing, PayPal's US fee page lists 3.49% + $0.49 for invoice payments made with PayPal checkout or Venmo, 2.99% + $0.49 for card payments, 4.99% + $0.49 for Pay Later and 1% capped at $10 for Pay by Bank. International payments add 1.50%. These rates change, so confirm them before you price a job.",
      },
      {
        q: "Can someone pay a PayPal invoice without a PayPal account?",
        a: "Usually yes. The invoice email links to a payment page where the customer can pay with a debit or credit card as a guest, as long as guest checkout is available in their country. They can also log in with a PayPal account if they have one.",
      },
      {
        q: "Should I attach my own invoice PDF to a PayPal invoice?",
        a: "Attach your own PDF when the client's accounts team needs a specific format, a PO number, tax registration numbers or detailed line items that PayPal's form does not show well. The PayPal invoice then acts as the payment link, and your PDF is the formal record.",
      },
      {
        q: "Can I pass PayPal fees on to my client?",
        a: "In many places you can add a separate convenience or processing line, but surcharging rules vary by US state and by card network, and PayPal's own policies also apply. A safer approach is to build your payment costs into your rates or offer a cheaper payment method such as bank transfer.",
      },
      {
        q: "Why is my PayPal invoice payment on hold?",
        a: "PayPal can hold payments for new sellers or accounts with little selling history, and its help pages say these holds generally last up to 21 days. For services, PayPal says funds can be released sooner, for example after the order is marked as completed. Confirming your identity and building a history of successful transactions usually reduces holds. Check the payment details in your account for the release date.",
      },
      {
        q: "Does PayPal return its fee if I refund an invoice payment?",
        a: "Generally, no. PayPal's help pages say there's no fee to issue a refund for goods or services, but the fees you paid when you received the payment are not returned. On a full refund you are therefore out of pocket by the original fee. Check the current fee terms in your account before agreeing to refunds, and factor this into your cancellation terms.",
      },
      {
        q: "Can I send a PayPal invoice in a currency other than US dollars?",
        a: "Yes. PayPal Invoicing lets you bill in many currencies, with PayPal's pages citing more than 20 at the time of writing. If you receive a currency you don't hold, PayPal may convert it and charge a currency conversion fee, and a different fixed fee applies to non-USD payments. Agree the currency with your client first and check PayPal's fee page for your country.",
      },
      {
        q: "How do I withdraw money from PayPal to my bank account?",
        a: "You transfer your PayPal balance to a linked bank account. Standard transfers are free and usually arrive within a few business days, while instant transfers arrive faster for a percentage fee that differs between personal and business accounts. Check the fee shown before you confirm. In your books, record the gross invoice as income and any transfer fee as a separate expense.",
      },
      {
        q: "Can a client pay my invoice as a friends and family payment on PayPal?",
        a: "You shouldn't ask them to. Friends and family payments are meant for personal transfers, and using them for paid work goes against PayPal's rules and leaves the client without purchase protection. A PayPal invoice or goods and services payment carries a fee, but it gives you both an itemized, trackable record of the business transaction. Always bill clients through a business payment.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> To send a PayPal invoice, log in to a PayPal business account, open the invoicing section, add your client's email, enter line items, tax and a due date, then click send. PayPal emails the client a link to pay by PayPal, card or bank. Sending is free; you pay a fee only when the invoice is paid, and US rates currently start at 1% for bank payments.</p>

<p>A PayPal invoice is convenient when your client already uses PayPal or wants to pay by card. It is less convenient when their accounts team wants a formal invoice with your tax ID, PO number and detailed terms. This guide covers how to send an invoice on PayPal, what the fees look like on a real job, and when to pair it with your own PDF built in our <a href="/invoice-generator?template=modern">free invoice generator</a>.</p>

<h2>How to send an invoice on PayPal, step by step</h2>
<p>PayPal moves its menus around from time to time, so the labels below may differ slightly in your account. The steps themselves have stayed the same for years.</p>
<ol>
<li><strong>Use a business account.</strong> Invoicing works best from a PayPal business account. Upgrading a personal account is free, and it keeps business income separate from money friends send you.</li>
<li><strong>Open invoicing.</strong> In the web dashboard, look under the payments or "Pay &amp; Get Paid" menu for Invoices, then choose Create invoice. The PayPal Business mobile app has the same option.</li>
<li><strong>Set up your business details once.</strong> Add your business name, logo, address, phone and any tax ID you want shown. These carry over to every future invoice.</li>
<li><strong>Add the customer.</strong> Enter the client's email address. Add their billing address if they need it on the invoice for their records.</li>
<li><strong>Enter line items.</strong> Describe each service or product, the quantity or hours, and the unit price. Add sales tax per line if you collect it.</li>
<li><strong>Set the invoice number, date and due date.</strong> PayPal suggests the next number automatically; change it if you run your own sequence.</li>
<li><strong>Add notes, terms and attachments.</strong> This is where you can attach a contract, a timesheet or your own invoice PDF.</li>
<li><strong>Choose payment options.</strong> Depending on your account, you may be able to allow partial payments, tips or bank payments.</li>
<li><strong>Preview, then send.</strong> PayPal emails the invoice with a payment button. You can also copy a shareable link and send it through any channel.</li>
</ol>
<p>After you send it, the invoice shows as unpaid until the client pays. You can send reminders from the same screen, record a payment received outside PayPal (for example a paper check), or cancel the invoice if the job changes.</p>

<h2>PayPal invoice fees in the US (2026)</h2>
<p>Sending a PayPal invoice is free. The fee comes out of the payment when the client pays. Here are the US rates for invoice payments listed on <a href="https://www.paypal.com/us/business/paypal-business-fees" target="_blank" rel="noopener noreferrer">PayPal's official business fees page</a>, which was last updated on 1 October 2026 when we checked it.</p>
<table><thead><tr><th>How the client pays</th><th>US fee per invoice payment</th></tr></thead><tbody>
<tr><td>PayPal checkout, Pay with Venmo or guest checkout</td><td>3.49% + $0.49</td></tr>
<tr><td>Credit or debit card, Apple Pay or other wallets</td><td>2.99% + $0.49</td></tr>
<tr><td>PayPal Pay Later</td><td>4.99% + $0.49</td></tr>
<tr><td>Pay by Bank (ACH)</td><td>1%, capped at $10.00</td></tr>
<tr><td>International payment (payer outside the US)</td><td>Add 1.50% to the domestic rate</td></tr>
</tbody></table>
<p>The fixed fee of $0.49 applies to US dollar payments. If you receive another currency, PayPal applies a different fixed fee for that currency, and converting the money adds a currency conversion charge. Fees also vary by country: a seller in the UK, Canada or Australia pays a different schedule from a US seller. Always check the fee page for the country where your PayPal account is registered.</p>

<h2>Worked example: what a $1,000 PayPal invoice actually pays you</h2>
<p>Say you invoice a client $1,000.00 for a website audit. Here is what lands in your PayPal balance depending on how they pay, using the US rates above.</p>
<table><thead><tr><th>Payment method</th><th>Fee calculation</th><th>Fee</th><th>You receive</th></tr></thead><tbody>
<tr><td>Pay by Bank</td><td>1% of $1,000 = $10.00 (at the cap)</td><td>$10.00</td><td>$990.00</td></tr>
<tr><td>Card</td><td>2.99% of $1,000 = $29.90, + $0.49</td><td>$30.39</td><td>$969.61</td></tr>
<tr><td>PayPal balance (US client)</td><td>3.49% of $1,000 = $34.90, + $0.49</td><td>$35.39</td><td>$964.61</td></tr>
<tr><td>PayPal balance (client in Canada)</td><td>(3.49% + 1.50%) of $1,000 = $49.90, + $0.49</td><td>$50.39</td><td>$949.61</td></tr>
<tr><td>Pay Later</td><td>4.99% of $1,000 = $49.90, + $0.49</td><td>$50.39</td><td>$949.61</td></tr>
</tbody></table>
<p>The gap between the cheapest and most expensive option is $40.39 on a single $1,000 invoice. On larger invoices the bank option gets even better because of the $10 cap: a $5,000 invoice paid by bank still costs $10, while the same invoice paid by PayPal balance costs $174.99 (3.49% of $5,000 is $174.50, plus $0.49).</p>
<p>That is why many freelancers put bank transfer details on the same invoice. Our guide to <a href="/blog/ach-vs-wire-transfer">ACH vs wire transfer</a> explains the cheaper bank routes, and bank details on an invoice shows what to print so the client can pay you directly.</p>

<h2>When to attach your own PDF invoice</h2>
<p>PayPal's invoice form covers the basics: your details, the client, line items, tax, a total and a due date. For many small jobs that is all you need. There are good reasons to send a proper invoice PDF alongside it, though:</p>
<ul>
<li><strong>The client has an accounts payable team.</strong> Larger companies often need a PO number, a supplier number, your legal entity name and remittance details in specific places. A PDF you control makes that easy.</li>
<li><strong>You need tax details shown a certain way.</strong> VAT or GST invoices outside the US have required fields, and some clients want your EIN or state tax ID on the face of the invoice. See our <a href="/blog/tax-id-on-invoice">guide to tax IDs on invoices</a>.</li>
<li><strong>You bill detailed hours or milestones.</strong> A timesheet-style breakdown reads better on a full invoice than in a short PayPal line.</li>
<li><strong>You offer more than one payment method.</strong> Your PDF can list PayPal, bank transfer and card, letting the client pick the cheapest one for you.</li>
<li><strong>You want consistent records.</strong> If only some clients pay through PayPal, keeping every invoice in one format and one numbering sequence makes tax time easier.</li>
</ul>
<p>A simple workflow: create the invoice in the <a href="/invoice-generator?template=corporate">invoice generator</a>, download the PDF, then create a PayPal invoice for the same amount with the same invoice number and attach the PDF. Or skip the PayPal invoice entirely and paste a PayPal payment link into your PDF. Our article on <a href="/blog/add-payment-link-to-invoice">adding a payment link to an invoice</a> walks through that option.</p>

<h2>PayPal invoice vs a payment link vs a PayPal.Me request</h2>
<p>PayPal gives you several ways to ask for money, and they are not interchangeable.</p>
<ul>
<li><strong>PayPal invoice:</strong> itemized, numbered, tracked as paid or unpaid, with reminders. Best for client work.</li>
<li><strong>Payment link or button:</strong> a fixed amount or product your customer pays through a link. Useful for repeat products or deposits, and easy to paste into an invoice you made elsewhere.</li>
<li><strong>PayPal.Me link:</strong> a personal link where the payer types an amount. Quick, but there are no line items, and it is easy for payments to come in with the wrong amount or no reference.</li>
</ul>
<p>For business income, an invoice or a payment link tied to an invoice number is far easier to reconcile than loose PayPal.Me payments.</p>

<h2>Tips to get paid faster through PayPal</h2>
<ul>
<li><strong>Use a real due date</strong> such as "Due 15 November 2026", not just "Net 30". Our guide to invoice payment terms explains why.</li>
<li><strong>Schedule reminders.</strong> PayPal can send reminders before and after the due date. Combine that with a short personal email for larger invoices.</li>
<li><strong>Keep invoice numbers consistent.</strong> If you invoice outside PayPal too, use one sequence. The <a href="/tools/invoice-number-generator">invoice number generator</a> can create a format such as INV-2026-041.</li>
<li><strong>Record off-PayPal payments.</strong> If the client pays by bank transfer instead, mark the PayPal invoice as paid so your records match.</li>
<li><strong>Watch for fake PayPal invoices.</strong> Scammers send convincing fake invoices through PayPal itself. If you are on the receiving end, read our guide to <a href="/blog/invoice-scams">invoice scams</a> before paying anything unexpected.</li>
</ul>

<h2>PayPal invoices and taxes</h2>
<p>PayPal may send you a Form 1099-K in the US if your payments for goods and services cross the federal reporting threshold, and some states use lower thresholds. Every dollar of business income is taxable whether or not you receive a form. Our post on the 1099-K threshold explains the current rules. Keep your PayPal fees too: they are a business expense, and you should record the gross invoice amount as income and the fee separately, not just the net deposit.</p>
<p>Rules and rates change, and this is general information rather than tax advice. Confirm your situation with a tax professional.</p>

<h2>Fee structures for personal and business transactions</h2>
<h2>Fee structures for personal and business transactions</h2>
<p>Choosing the right account profile involves understanding how transaction costs apply to incoming and outgoing funds. When sending money through a personal profile for casual reasons, such as splitting a dinner bill with Sarah, transactions funded by a bank account or balance are typically free. However, using a credit card for personal transfers incurs a percentage-based fee paid by the sender.</p><p>Business profiles operate under a completely different pricing model designed for commercial activity. When Sarah runs a small bakery and accepts payments from customers, she does not pay anything to open the account, but she pays a fixed percentage plus a flat fee for every completed sale. Receiving international payments or handling transactions that require currency conversion adds an extra percentage markup to the total cost.</p><p>The table below breaks down the typical fee differences between the two profile types based on standard domestic transactions and commercial sales.</p><table><thead><tr><th>Transaction Type</th><th>Personal Profile Cost</th><th>Business Profile Cost</th></tr></thead><tbody><tr><td>Friends and Family Transfer</td><td>Free via bank or balance</td><td>Not supported for commercial use</td></tr><tr><td>Selling Goods and Services</td><td>Not permitted for regular sales</td><td>Standard percentage plus flat fee per sale</td></tr><tr><td>Currency Conversion</td><td>Applies to cross-border sends</td><td>Applies to cross-border sales and payouts</td></tr></tbody></table><p>For independent contractors and growing companies, factoring these expenses into pricing strategies is essential. You can explore various layout options by checking out a <a href="/invoice-templates/blue">blue invoice template</a> to present clear payment terms to your clients. Reviewing broader financial metrics also helps you track overhead, as outlined in an <a href="/blog/accounts-receivable-guide">accounts receivable guide</a> detailing how to monitor incoming cash flow effectively.</p>

<h2>Account limits on balances and withdrawals</h2>
<p>Transaction caps and balance restrictions dictate how much money you can hold and transfer within a given timeframe. Personal profiles are generally designed for everyday use and casual peer-to-peer exchanges, which means they often feature strict thresholds on monthly receiving volumes and maximum balance amounts until the user completes identity verification steps.</p><p>Business profiles are built to handle higher commercial volumes and remove the standard transaction caps that restrict personal use. Once a merchant completes the required business verification, such as providing tax identification numbers and proof of address, the monthly receiving limits are typically lifted. This allows companies like Sarah's bakery to process hundreds of customer payments daily without hitting unexpected processing halts.</p><p>Withdrawal restrictions also vary significantly between the two account types. Moving funds from a personal profile to a linked bank account is usually free for standard multi-day transfers, with small fees applying to instant transfers. Business profiles offer similar transfer speeds but provide more robust tracking for accounting purposes, which pairs well when you implement a <a href="/blog/three-way-match">three-way match</a> system to reconcile purchase orders, receiving logs, and vendor bills.</p><p>Operational continuity depends heavily on staying within compliance guidelines to avoid temporary account holds. To dive deeper into how different platform tiers stack up against each other, you can read more insights in our <a href="/blog/category/comparisons">comparisons category</a> to find the ideal setup for your daily billing workflows.</p>

<h2>Advantages and drawbacks of personal profiles</h2>
<p>Setting up a personal profile takes only a few minutes with basic contact details. This type of account suits casual sellers, freelancers starting out, or individuals who occasionally sell personal items like a used bicycle or old textbooks. You can link a bank account or debit card quickly without submitting business registration paperwork. When sending requests for money to friends, family, or clients, the process relies on familiar peer-to-peer transfer screens.</p><p>However, running commercial transactions through a personal profile creates significant restrictions. You must display your personal legal name on payment receipts sent to buyers, which limits privacy. If you operate a small freelance design studio under a trade name, clients will still see your personal name on every payment request. Furthermore, personal accounts lack merchant tools like inventory tracking, multi-user access for staff, or direct integration with online store checkouts. Using a personal profile for steady commercial sales can also trigger sudden account reviews or temporary freezes if the platform detects high-volume business activity.</p><ul><li>Quick setup using standard personal identification documents</li><li>Seamless integration with peer-to-peer friend and family transfers</li><li>No option to display a registered business or trading name</li><li>Absence of advanced merchant tools and inventory features</li></ul>

<h2>Benefits and limitations for commercial users</h2>
<p>Switching to a business profile unlocks features designed for companies, registered partnerships, and full-time independent contractors. You can display your company trading name or DBA on all payment requests and receipts, keeping your personal identity private. Business profiles allow you to delegate account access to multiple team members with customized permission levels, which helps when managing bookkeeping or customer support. You also gain access to customizable checkout buttons and automated billing tools that fit smoothly into a commercial website.</p><p>These commercial features come with stricter compliance and operational rules. The identity verification process requires detailed documentation, such as employer identification numbers, articles of incorporation, or proof of business address. Commercial accounts face a higher risk of temporary fund holds or reserves if customer disputes or chargebacks spike unexpectedly. When dealing with client billing and payment tracking, you might also find it helpful to learn more about broader financial workflows detailed in our guide on <a href="/blog/accounts-receivable-aging-report">accounts receivable aging reports</a>.</p><table><thead><tr><th>Feature</th><th>Personal Profile</th><th>Commercial Profile</th></tr></thead><tbody><tr><td>Display Name</td><td>Legal name only</td><td>Business name or DBA</td></tr><tr><td>Team Access</td><td>Single user</td><td>Multi-user permissions</td></tr><tr><td>Verification</td><td>Basic ID check</td><td>Detailed business documents</td></tr></tbody></table>

<h2>Account limits on balances and withdrawals</h2>
<h2>Fee structures for personal and business transactions</h2>
<p>Choosing the right account profile involves understanding how transaction costs apply to incoming and outgoing funds. When sending money through a personal profile for casual reasons, such as splitting a dinner bill with Sarah, transactions funded by a bank account or balance are typically free. However, using a credit card for personal transfers incurs a percentage-based fee paid by the sender.</p><p>Business profiles operate under a completely different pricing model designed for commercial activity. When Sarah runs a small bakery and accepts payments from customers, she does not pay anything to open the account, but she pays a fixed percentage plus a flat fee for every completed sale. Receiving international payments or handling transactions that require currency conversion adds an extra percentage markup to the total cost.</p><p>The table below breaks down the typical fee differences between the two profile types based on standard domestic transactions and commercial sales.</p><table><thead><tr><th>Transaction Type</th><th>Personal Profile Cost</th><th>Business Profile Cost</th></tr></thead><tbody><tr><td>Friends and Family Transfer</td><td>Free via bank or balance</td><td>Not supported for commercial use</td></tr><tr><td>Selling Goods and Services</td><td>Not permitted for regular sales</td><td>Standard percentage plus flat fee per sale</td></tr><tr><td>Currency Conversion</td><td>Applies to cross-border sends</td><td>Applies to cross-border sales and payouts</td></tr></tbody></table><p>For independent contractors and growing companies, factoring these expenses into pricing strategies is essential. You can explore various layout options by checking out a <a href="/invoice-templates/blue">blue invoice template</a> to present clear payment terms to your clients. Reviewing broader financial metrics also helps you track overhead, as outlined in an <a href="/blog/accounts-receivable-guide">accounts receivable guide</a> detailing how to monitor incoming cash flow effectively.</p>

<h2>Account limits on balances and withdrawals</h2>
<p>Transaction caps and balance restrictions dictate how much money you can hold and transfer within a given timeframe. Personal profiles are generally designed for everyday use and casual peer-to-peer exchanges, which means they often feature strict thresholds on monthly receiving volumes and maximum balance amounts until the user completes identity verification steps.</p><p>Business profiles are built to handle higher commercial volumes and remove the standard transaction caps that restrict personal use. Once a merchant completes the required business verification, such as providing tax identification numbers and proof of address, the monthly receiving limits are typically lifted. This allows companies like Sarah's bakery to process hundreds of customer payments daily without hitting unexpected processing halts.</p><p>Withdrawal restrictions also vary significantly between the two account types. Moving funds from a personal profile to a linked bank account is usually free for standard multi-day transfers, with small fees applying to instant transfers. Business profiles offer similar transfer speeds but provide more robust tracking for accounting purposes, which pairs well when you implement a <a href="/blog/three-way-match">three-way match</a> system to reconcile purchase orders, receiving logs, and vendor bills.</p><p>Operational continuity depends heavily on staying within compliance guidelines to avoid temporary account holds. To dive deeper into how different platform tiers stack up against each other, you can read more insights in our <a href="/blog/category/comparisons">comparisons category</a> to find the ideal setup for your daily billing workflows.</p>

<h2>Advantages and drawbacks of personal profiles</h2>
<p>Setting up a personal profile takes only a few minutes with basic contact details. This type of account suits casual sellers, freelancers starting out, or individuals who occasionally sell personal items like a used bicycle or old textbooks. You can link a bank account or debit card quickly without submitting business registration paperwork. When sending requests for money to friends, family, or clients, the process relies on familiar peer-to-peer transfer screens.</p><p>However, running commercial transactions through a personal profile creates significant restrictions. You must display your personal legal name on payment receipts sent to buyers, which limits privacy. If you operate a small freelance design studio under a trade name, clients will still see your personal name on every payment request. Furthermore, personal accounts lack merchant tools like inventory tracking, multi-user access for staff, or direct integration with online store checkouts. Using a personal profile for steady commercial sales can also trigger sudden account reviews or temporary freezes if the platform detects high-volume business activity.</p><ul><li>Quick setup using standard personal identification documents</li><li>Seamless integration with peer-to-peer friend and family transfers</li><li>No option to display a registered business or trading name</li><li>Absence of advanced merchant tools and inventory features</li></ul>

<h2>Benefits and limitations for commercial users</h2>
<p>Switching to a business profile unlocks features designed for companies, registered partnerships, and full-time independent contractors. You can display your company trading name or DBA on all payment requests and receipts, keeping your personal identity private. Business profiles allow you to delegate account access to multiple team members with customized permission levels, which helps when managing bookkeeping or customer support. You also gain access to customizable checkout buttons and automated billing tools that fit smoothly into a commercial website.</p><p>These commercial features come with stricter compliance and operational rules. The identity verification process requires detailed documentation, such as employer identification numbers, articles of incorporation, or proof of business address. Commercial accounts face a higher risk of temporary fund holds or reserves if customer disputes or chargebacks spike unexpectedly. When dealing with client billing and payment tracking, you might also find it helpful to learn more about broader financial workflows detailed in our guide on <a href="/blog/accounts-receivable-aging-report">accounts receivable aging reports</a>.</p><table><thead><tr><th>Feature</th><th>Personal Profile</th><th>Commercial Profile</th></tr></thead><tbody><tr><td>Display Name</td><td>Legal name only</td><td>Business name or DBA</td></tr><tr><td>Team Access</td><td>Single user</td><td>Multi-user permissions</td></tr><tr><td>Verification</td><td>Basic ID check</td><td>Detailed business documents</td></tr></tbody></table>

<h2>Advantages and drawbacks of personal profiles</h2>
<h2>Fee structures for personal and business transactions</h2>
<p>Choosing the right account profile involves understanding how transaction costs apply to incoming and outgoing funds. When sending money through a personal profile for casual reasons, such as splitting a dinner bill with Sarah, transactions funded by a bank account or balance are typically free. However, using a credit card for personal transfers incurs a percentage-based fee paid by the sender.</p><p>Business profiles operate under a completely different pricing model designed for commercial activity. When Sarah runs a small bakery and accepts payments from customers, she does not pay anything to open the account, but she pays a fixed percentage plus a flat fee for every completed sale. Receiving international payments or handling transactions that require currency conversion adds an extra percentage markup to the total cost.</p><p>The table below breaks down the typical fee differences between the two profile types based on standard domestic transactions and commercial sales.</p><table><thead><tr><th>Transaction Type</th><th>Personal Profile Cost</th><th>Business Profile Cost</th></tr></thead><tbody><tr><td>Friends and Family Transfer</td><td>Free via bank or balance</td><td>Not supported for commercial use</td></tr><tr><td>Selling Goods and Services</td><td>Not permitted for regular sales</td><td>Standard percentage plus flat fee per sale</td></tr><tr><td>Currency Conversion</td><td>Applies to cross-border sends</td><td>Applies to cross-border sales and payouts</td></tr></tbody></table><p>For independent contractors and growing companies, factoring these expenses into pricing strategies is essential. You can explore various layout options by checking out a <a href="/invoice-templates/blue">blue invoice template</a> to present clear payment terms to your clients. Reviewing broader financial metrics also helps you track overhead, as outlined in an <a href="/blog/accounts-receivable-guide">accounts receivable guide</a> detailing how to monitor incoming cash flow effectively.</p>

<h2>Account limits on balances and withdrawals</h2>
<p>Transaction caps and balance restrictions dictate how much money you can hold and transfer within a given timeframe. Personal profiles are generally designed for everyday use and casual peer-to-peer exchanges, which means they often feature strict thresholds on monthly receiving volumes and maximum balance amounts until the user completes identity verification steps.</p><p>Business profiles are built to handle higher commercial volumes and remove the standard transaction caps that restrict personal use. Once a merchant completes the required business verification, such as providing tax identification numbers and proof of address, the monthly receiving limits are typically lifted. This allows companies like Sarah's bakery to process hundreds of customer payments daily without hitting unexpected processing halts.</p><p>Withdrawal restrictions also vary significantly between the two account types. Moving funds from a personal profile to a linked bank account is usually free for standard multi-day transfers, with small fees applying to instant transfers. Business profiles offer similar transfer speeds but provide more robust tracking for accounting purposes, which pairs well when you implement a <a href="/blog/three-way-match">three-way match</a> system to reconcile purchase orders, receiving logs, and vendor bills.</p><p>Operational continuity depends heavily on staying within compliance guidelines to avoid temporary account holds. To dive deeper into how different platform tiers stack up against each other, you can read more insights in our <a href="/blog/category/comparisons">comparisons category</a> to find the ideal setup for your daily billing workflows.</p>

<h2>Advantages and drawbacks of personal profiles</h2>
<p>Setting up a personal profile takes only a few minutes with basic contact details. This type of account suits casual sellers, freelancers starting out, or individuals who occasionally sell personal items like a used bicycle or old textbooks. You can link a bank account or debit card quickly without submitting business registration paperwork. When sending requests for money to friends, family, or clients, the process relies on familiar peer-to-peer transfer screens.</p><p>However, running commercial transactions through a personal profile creates significant restrictions. You must display your personal legal name on payment receipts sent to buyers, which limits privacy. If you operate a small freelance design studio under a trade name, clients will still see your personal name on every payment request. Furthermore, personal accounts lack merchant tools like inventory tracking, multi-user access for staff, or direct integration with online store checkouts. Using a personal profile for steady commercial sales can also trigger sudden account reviews or temporary freezes if the platform detects high-volume business activity.</p><ul><li>Quick setup using standard personal identification documents</li><li>Seamless integration with peer-to-peer friend and family transfers</li><li>No option to display a registered business or trading name</li><li>Absence of advanced merchant tools and inventory features</li></ul>

<h2>Benefits and limitations for commercial users</h2>
<p>Switching to a business profile unlocks features designed for companies, registered partnerships, and full-time independent contractors. You can display your company trading name or DBA on all payment requests and receipts, keeping your personal identity private. Business profiles allow you to delegate account access to multiple team members with customized permission levels, which helps when managing bookkeeping or customer support. You also gain access to customizable checkout buttons and automated billing tools that fit smoothly into a commercial website.</p><p>These commercial features come with stricter compliance and operational rules. The identity verification process requires detailed documentation, such as employer identification numbers, articles of incorporation, or proof of business address. Commercial accounts face a higher risk of temporary fund holds or reserves if customer disputes or chargebacks spike unexpectedly. When dealing with client billing and payment tracking, you might also find it helpful to learn more about broader financial workflows detailed in our guide on <a href="/blog/accounts-receivable-aging-report">accounts receivable aging reports</a>.</p><table><thead><tr><th>Feature</th><th>Personal Profile</th><th>Commercial Profile</th></tr></thead><tbody><tr><td>Display Name</td><td>Legal name only</td><td>Business name or DBA</td></tr><tr><td>Team Access</td><td>Single user</td><td>Multi-user permissions</td></tr><tr><td>Verification</td><td>Basic ID check</td><td>Detailed business documents</td></tr></tbody></table>

<h2>Benefits and limitations for commercial users</h2>
<h2>Fee structures for personal and business transactions</h2>
<p>Choosing the right account profile involves understanding how transaction costs apply to incoming and outgoing funds. When sending money through a personal profile for casual reasons, such as splitting a dinner bill with Sarah, transactions funded by a bank account or balance are typically free. However, using a credit card for personal transfers incurs a percentage-based fee paid by the sender.</p><p>Business profiles operate under a completely different pricing model designed for commercial activity. When Sarah runs a small bakery and accepts payments from customers, she does not pay anything to open the account, but she pays a fixed percentage plus a flat fee for every completed sale. Receiving international payments or handling transactions that require currency conversion adds an extra percentage markup to the total cost.</p><p>The table below breaks down the typical fee differences between the two profile types based on standard domestic transactions and commercial sales.</p><table><thead><tr><th>Transaction Type</th><th>Personal Profile Cost</th><th>Business Profile Cost</th></tr></thead><tbody><tr><td>Friends and Family Transfer</td><td>Free via bank or balance</td><td>Not supported for commercial use</td></tr><tr><td>Selling Goods and Services</td><td>Not permitted for regular sales</td><td>Standard percentage plus flat fee per sale</td></tr><tr><td>Currency Conversion</td><td>Applies to cross-border sends</td><td>Applies to cross-border sales and payouts</td></tr></tbody></table><p>For independent contractors and growing companies, factoring these expenses into pricing strategies is essential. You can explore various layout options by checking out a <a href="/invoice-templates/blue">blue invoice template</a> to present clear payment terms to your clients. Reviewing broader financial metrics also helps you track overhead, as outlined in an <a href="/blog/accounts-receivable-guide">accounts receivable guide</a> detailing how to monitor incoming cash flow effectively.</p>

<h2>Account limits on balances and withdrawals</h2>
<p>Transaction caps and balance restrictions dictate how much money you can hold and transfer within a given timeframe. Personal profiles are generally designed for everyday use and casual peer-to-peer exchanges, which means they often feature strict thresholds on monthly receiving volumes and maximum balance amounts until the user completes identity verification steps.</p><p>Business profiles are built to handle higher commercial volumes and remove the standard transaction caps that restrict personal use. Once a merchant completes the required business verification, such as providing tax identification numbers and proof of address, the monthly receiving limits are typically lifted. This allows companies like Sarah's bakery to process hundreds of customer payments daily without hitting unexpected processing halts.</p><p>Withdrawal restrictions also vary significantly between the two account types. Moving funds from a personal profile to a linked bank account is usually free for standard multi-day transfers, with small fees applying to instant transfers. Business profiles offer similar transfer speeds but provide more robust tracking for accounting purposes, which pairs well when you implement a <a href="/blog/three-way-match">three-way match</a> system to reconcile purchase orders, receiving logs, and vendor bills.</p><p>Operational continuity depends heavily on staying within compliance guidelines to avoid temporary account holds. To dive deeper into how different platform tiers stack up against each other, you can read more insights in our <a href="/blog/category/comparisons">comparisons category</a> to find the ideal setup for your daily billing workflows.</p>

<h2>Advantages and drawbacks of personal profiles</h2>
<p>Setting up a personal profile takes only a few minutes with basic contact details. This type of account suits casual sellers, freelancers starting out, or individuals who occasionally sell personal items like a used bicycle or old textbooks. You can link a bank account or debit card quickly without submitting business registration paperwork. When sending requests for money to friends, family, or clients, the process relies on familiar peer-to-peer transfer screens.</p><p>However, running commercial transactions through a personal profile creates significant restrictions. You must display your personal legal name on payment receipts sent to buyers, which limits privacy. If you operate a small freelance design studio under a trade name, clients will still see your personal name on every payment request. Furthermore, personal accounts lack merchant tools like inventory tracking, multi-user access for staff, or direct integration with online store checkouts. Using a personal profile for steady commercial sales can also trigger sudden account reviews or temporary freezes if the platform detects high-volume business activity.</p><ul><li>Quick setup using standard personal identification documents</li><li>Seamless integration with peer-to-peer friend and family transfers</li><li>No option to display a registered business or trading name</li><li>Absence of advanced merchant tools and inventory features</li></ul>

<h2>Benefits and limitations for commercial users</h2>
<p>Switching to a business profile unlocks features designed for companies, registered partnerships, and full-time independent contractors. You can display your company trading name or DBA on all payment requests and receipts, keeping your personal identity private. Business profiles allow you to delegate account access to multiple team members with customized permission levels, which helps when managing bookkeeping or customer support. You also gain access to customizable checkout buttons and automated billing tools that fit smoothly into a commercial website.</p><p>These commercial features come with stricter compliance and operational rules. The identity verification process requires detailed documentation, such as employer identification numbers, articles of incorporation, or proof of business address. Commercial accounts face a higher risk of temporary fund holds or reserves if customer disputes or chargebacks spike unexpectedly. When dealing with client billing and payment tracking, you might also find it helpful to learn more about broader financial workflows detailed in our guide on <a href="/blog/accounts-receivable-aging-report">accounts receivable aging reports</a>.</p><table><thead><tr><th>Feature</th><th>Personal Profile</th><th>Commercial Profile</th></tr></thead><tbody><tr><td>Display Name</td><td>Legal name only</td><td>Business name or DBA</td></tr><tr><td>Team Access</td><td>Single user</td><td>Multi-user permissions</td></tr><tr><td>Verification</td><td>Basic ID check</td><td>Detailed business documents</td></tr></tbody></table>

<h2>Next step</h2>
<p>Before your next PayPal invoice, build a matching PDF in the <a href="/invoice-generator">free invoice generator</a> with your tax ID, terms and both a PayPal link and bank details. Your client can pick how to pay, and you keep a clean, numbered record of every job.</p>
`,
  },
  {
    slug: "stripe-invoicing-guide",
    title: "Stripe Invoice Guide: Pricing, Setup and Alternatives",
    description:
      "How Stripe invoices work, what Stripe Invoicing costs on top of card fees, how the hosted invoice page works, and when a free invoice plus a payment link is enough.",
    category: "payments",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["stripe-fees", "add-payment-link-to-invoice", "how-to-send-paypal-invoice"],
    faqs: [
      {
        q: "How much does Stripe charge for an invoice?",
        a: "Stripe charges a per-invoice fee for Stripe Invoicing, listed at 0.4% of each paid invoice on the Starter plan and 0.5% on Plus at the time of writing, plus normal Stripe payment fees. In the US, standard card processing is 2.9% + 30 cents per successful domestic card charge. Check Stripe's pricing pages for your country before relying on these figures.",
      },
      {
        q: "Can a customer pay a Stripe invoice without a Stripe account?",
        a: "Yes. Customers do not need a Stripe account. They receive an email or link to a Stripe-hosted invoice page and pay there with a card, bank debit or another enabled payment method.",
      },
      {
        q: "Is Stripe Invoicing the same as a Stripe Payment Link?",
        a: "No. A Stripe invoice is a numbered bill for a specific customer with line items, a due date and reminders. A Payment Link is a reusable checkout page for a fixed product or amount. You can add a Payment Link to an invoice you created elsewhere instead of using Stripe Invoicing.",
      },
      {
        q: "Does Stripe Invoicing work for freelancers?",
        a: "It works, but it is built for businesses with developers or many invoices, and the dashboard has a learning curve. A freelancer sending a handful of invoices a month may find a free invoice PDF with a payment link simpler and cheaper.",
      },
      {
        q: "Does Stripe refund its fees if I refund a paid invoice?",
        a: "No. Stripe's help center says processing fees and any currency conversion fees from the original payment are not returned when you refund it, so a full refund still costs you the original fee. Some refunds of bank transfer payments can carry an extra fee as well. Check Stripe's refund documentation for the payment method your client used, and reflect this in your cancellation terms.",
      },
      {
        q: "What happens if a client disputes a Stripe invoice payment?",
        a: "The disputed amount is pulled back while the card issuer reviews it, and Stripe charges a dispute fee. At the time of writing, Stripe's US pricing page lists $15 per dispute, plus a $15 counter fee if you respond manually, which is refunded if you win. Respond in the Dashboard before the deadline with your invoice, contract and proof of delivery, and check Stripe's pricing page for current fees.",
      },
      {
        q: "Can I use Stripe Invoicing if I live in Pakistan?",
        a: "Not directly at the time of writing. Pakistan does not appear on Stripe's list of countries where businesses can open an account, and India is listed only as a preview market. Freelancers in unsupported countries usually invoice with their own PDF and receive payment through a bank wire or a service such as Payoneer. Check Stripe's global availability page, as the list changes.",
      },
      {
        q: "Can Stripe calculate sales tax or VAT on my invoices?",
        a: "Yes, through Stripe Tax, which is an add-on. At the time of writing, Stripe's pricing page lists 0.5% per transaction for no-code use with Invoicing, charged only in places where you are registered to collect tax. Stripe Tax calculates the tax, but you are still responsible for registering, filing and paying it. You can instead add tax rates manually without the Stripe Tax fee.",
      },
      {
        q: "Can I bill a client in another currency with Stripe?",
        a: "Yes. Stripe supports payments in more than 135 currencies. If a payment has to be converted to your payout currency, Stripe's US pricing lists an extra 1% at the time of writing, and international cards carry an additional percentage. Agreeing the currency upfront and quoting your price in it avoids surprises for both sides. Check Stripe's pricing page for your country.",
      },
      {
        q: "Does Stripe charge extra for recurring invoices?",
        a: "Recurring billing runs through Stripe Billing, which has its own fee. At the time of writing, Stripe's US pricing page lists pay-as-you-go Billing at 0.7% of billing volume, separate from the Invoicing fee on one-off invoices, with normal payment processing fees on top. If you only bill a few fixed monthly retainers, a reusable Payment Link pasted into your own invoice may cost less.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> A Stripe invoice is a bill you create in the Stripe Dashboard or API that the customer pays on a Stripe-hosted page by card, bank debit or other methods. Stripe Invoicing adds a fee per paid invoice (0.4% on Starter, 0.5% on Plus at the time of writing) on top of standard payment fees, such as 2.9% + 30¢ for US cards.</p>

<p>Stripe is one of the most capable payment platforms around, and its invoicing product is strong for businesses that bill at volume or need automation. For a freelancer sending a few invoices a month, though, you may get the same result by making a <strong>Stripe invoice</strong> alternative yourself: a PDF from our <a href="/invoice-generator?template=startup">free invoice generator</a> with a Stripe Payment Link on it. This guide explains both routes and what each costs.</p>

<h2>What is a Stripe invoice?</h2>
<p>Stripe Invoicing lets you create invoices from the Stripe Dashboard, from the mobile app, or through the API. Each invoice has a customer, line items, tax, a due date and a unique number. When you finalize it, Stripe can email it to the customer, and every invoice gets a <strong>hosted invoice page</strong>: a secure web page with the invoice details, a downloadable PDF and a pay button.</p>
<p>Stripe then tracks the invoice through its life cycle (draft, open, paid, void or uncollectible), can retry failed card payments, sends reminders, and reconciles bank transfers to the right invoice where that feature is available. Because Stripe is also the payment processor, the money and the invoice live in the same system.</p>

<h2>Stripe Invoicing pricing in 2026</h2>
<p>There are two layers of cost: the invoicing fee and the payment processing fee. Here is what Stripe's official pages showed when we checked in October 2026 (US pricing).</p>
<table><thead><tr><th>Cost</th><th>Rate</th><th>Notes</th></tr></thead><tbody>
<tr><td>Invoicing Starter</td><td>0.4% per paid invoice</td><td>No monthly fee or setup fee</td></tr>
<tr><td>Invoicing Plus</td><td>0.5% per paid invoice</td><td>Adds features such as quotes</td></tr>
<tr><td>Invoicing Custom</td><td>Negotiated</td><td>For large invoice volumes, through sales</td></tr>
<tr><td>US domestic card payment</td><td>2.9% + 30¢</td><td>Standard Stripe Payments pricing</td></tr>
<tr><td>ACH Direct Debit (US)</td><td>0.8%, capped at $5.00</td><td>Slower to settle than cards</td></tr>
<tr><td>International card</td><td>+1.5%</td><td>Added to the base card rate</td></tr>
<tr><td>Currency conversion</td><td>+1%</td><td>When conversion is required</td></tr>
</tbody></table>
<p>Prices come from <a href="https://stripe.com/invoicing/pricing" target="_blank" rel="noopener noreferrer">Stripe's Invoicing pricing page</a> and its main payments pricing page. Stripe updates pricing and offers custom rates to larger businesses, and fees differ outside the US, so check the page for your country.</p>

<h2>Worked example: a $2,500 Stripe invoice</h2>
<p>You invoice a US client $2,500.00 for a two-week development sprint using Stripe Invoicing Starter.</p>
<table><thead><tr><th>Client pays by</th><th>Invoicing fee (0.4%)</th><th>Payment fee</th><th>Total fees</th><th>You receive</th></tr></thead><tbody>
<tr><td>US card</td><td>$10.00</td><td>2.9% of $2,500 = $72.50, + $0.30 = $72.80</td><td>$82.80</td><td>$2,417.20</td></tr>
<tr><td>ACH Direct Debit</td><td>$10.00</td><td>0.8% = $20.00, capped at $5.00</td><td>$15.00</td><td>$2,485.00</td></tr>
</tbody></table>
<p>The invoicing fee is small next to card processing. What moves the total is the payment method, which is why it pays to encourage bank payments on larger invoices. Our guide to accepting credit card payments covers the trade-offs of card fees in more detail.</p>

<h2>How the hosted invoice page works</h2>
<p>The hosted invoice page is the part your customer sees. It shows your business name and branding, the invoice number, the line items and total, the due date and the payment options you have turned on. The customer can download a PDF copy and pay without creating an account.</p>
<p>A few practical points:</p>
<ul>
<li><strong>Payment methods are opt-in.</strong> You choose which methods appear (cards, ACH, wallets and others depending on country). Turning on bank payments can lower your fees.</li>
<li><strong>Branding is limited.</strong> You can set a logo, colors and some text, but the layout is Stripe's. If a client needs a specific invoice format, you may still want your own PDF.</li>
<li><strong>The link stays live.</strong> Customers can return to the same page to see the status or download a receipt once paid.</li>
<li><strong>Automatic reminders and retries</strong> are available, and you can set them in your billing settings.</li>
</ul>

<h2>Setting up a Stripe invoice, step by step</h2>
<ol>
<li>Create and verify a Stripe account. You will need business details, a bank account for payouts and identity verification.</li>
<li>In the Dashboard, open Invoices and choose to create a new invoice.</li>
<li>Pick or create a customer with their email and billing details.</li>
<li>Add line items, either one-off items or saved products and prices.</li>
<li>Add tax. Stripe Tax can calculate it automatically for an additional fee, or you can add tax rates manually.</li>
<li>Set the payment terms, choose payment methods and add a memo or footer.</li>
<li>Finalize and send. Stripe emails the invoice and creates the hosted page.</li>
</ol>
<p>Once sent, a finalized invoice can't be freely edited. To change it, you void it and issue a new one, or issue a credit note, which mirrors normal accounting practice. Our guide on <a href="/blog/how-to-correct-an-invoice">how to correct an invoice</a> explains why.</p>

<h2>When a free invoice generator plus a payment link is enough</h2>
<p>Stripe Payment Links are included in standard Stripe Payments pricing in the US: you pay processing fees when someone pays, but no invoicing percentage. That opens a lighter workflow:</p>
<ol>
<li>Create a Payment Link in Stripe for the amount, or a reusable link where the customer enters an amount if your account supports it.</li>
<li>Build the invoice in our <a href="/invoice-generator?template=minimal">invoice generator</a> with your own layout, tax details and terms.</li>
<li>Paste the Payment Link into the notes or payment section of the invoice, download the PDF and email it.</li>
<li>When Stripe shows the payment, mark the invoice paid in your own records.</li>
</ol>
<p>This route suits you if:</p>
<ul>
<li>You send fewer than a couple of dozen invoices a month.</li>
<li>Your clients want a specific invoice format, PO numbers or tax fields Stripe's layout doesn't show the way they want.</li>
<li>You also accept bank transfer, PayPal or checks, and want one invoice format for everything.</li>
</ul>
<p>Stripe Invoicing is the better choice when you need automatic reminders and card retries, subscriptions, customer portals, reconciliation of many payments, or an API that creates invoices from your app. The step-by-step guide to <a href="/blog/add-payment-link-to-invoice">adding a payment link to an invoice</a> shows exactly where to put the link and how to word it.</p>
<p>One caution: our generator does not process payments or email invoices for you. It creates the PDF in your browser; the payment happens through Stripe (or whichever processor you link), and you send the email yourself.</p>

<h2>Stripe invoice problems people run into</h2>
<p>Most issues with Stripe invoices come from setup rather than the product itself. These are the ones worth checking before you send your first invoice:</p>
<ul>
<li><strong>Payouts held during verification.</strong> New Stripe accounts sometimes see payouts paused until identity or business details are confirmed. Finish verification before the first big invoice goes out.</li>
<li><strong>Tax shown incorrectly.</strong> If you add tax rates manually, make sure each line has the right rate and that the tax is labeled the way your jurisdiction expects. Our guide to <a href="/blog/sales-tax-on-invoices-us">sales tax on US invoices</a> covers what to show.</li>
<li><strong>Wrong invoice numbers.</strong> Stripe generates its own number prefix per account. If you also invoice outside Stripe, decide whether Stripe's sequence or your own is the master, or you will end up with two overlapping series.</li>
<li><strong>Customers paying twice.</strong> A client who receives both a Stripe invoice email and a separate PDF with a payment link can pay both. Send one payment route per invoice, or tell the client clearly which link to use.</li>
<li><strong>Card fees eating into large invoices.</strong> On a $10,000 project, card processing alone is $290.30 at 2.9% + 30¢. Turn on ACH Direct Debit for big invoices; its fee is capped.</li>
</ul>
<p>If you only want a receipt-style record after someone pays through a Payment Link, Stripe also offers post-payment invoices for Payment Links. At the time of writing that cost 0.4% of the transaction, capped at $2.00 per invoice, in the US.</p>

<h2>Stripe vs PayPal vs Square for invoices</h2>
<table><thead><tr><th></th><th>Stripe Invoicing</th><th>PayPal invoicing</th><th>Square Invoices</th></tr></thead><tbody>
<tr><td>Best for</td><td>Online businesses, SaaS, developers</td><td>Clients who already use PayPal</td><td>Local service businesses</td></tr>
<tr><td>Invoicing fee</td><td>0.4% to 0.5% per paid invoice</td><td>None beyond transaction fees</td><td>None on the free plan</td></tr>
<tr><td>US card rate</td><td>2.9% + 30¢</td><td>2.99% + $0.49 on invoices</td><td>3.3% + 30¢ on the free plan</td></tr>
<tr><td>API and automation</td><td>Very strong</td><td>Available</td><td>Available</td></tr>
</tbody></table>
<p>All rates are US rates at the time of writing and can change. See our guides to <a href="/blog/how-to-send-paypal-invoice">sending a PayPal invoice</a> and <a href="/blog/square-invoice-fees">Square invoice fees</a> for the details behind each column.</p>

<h2>Next step</h2>
<p>If you only need a few invoices a month, create one now in the <a href="/invoice-generator">invoice generator</a>, add a Stripe Payment Link and your bank details, and send it. If you outgrow that, Stripe Invoicing will still be there, and your invoice numbering can carry straight over.</p>
`,
  },
  {
    slug: "square-invoice-fees",
    title: "Square Invoice Fees (2026): Free vs Plus, ACH and Cards",
    description:
      "Current Square invoice fees in the US for cards, card on file, ACH and Afterpay on Square Free and Plus, with worked examples and tips to pay less per invoice.",
    category: "payments",
    date: "2026-10-23",
    author: "Invoice Creator Editorial Team",
    related: ["stripe-invoicing-guide", "how-to-send-paypal-invoice"],
    faqs: [
      {
        q: "How much does Square charge per invoice?",
        a: "Square doesn't charge to send an invoice on its free plan. When the customer pays by card online, Square's US help center lists 3.3% + 30 cents on Square Free and 2.9% + 30 cents on Square Plus. ACH bank payments are 1% with a $1 minimum. Check Square's pricing page because these rates change.",
      },
      {
        q: "Is Square Invoices free?",
        a: "Creating and sending invoices on Square's free plan has no monthly cost. You pay processing fees when invoices are paid through Square. Paid plans add features and lower some card rates for a monthly subscription.",
      },
      {
        q: "Does Square charge a fee for ACH invoice payments?",
        a: "Yes. Square's US help center lists ACH bank transfer payments on invoices at 1% with a $1 minimum, and the Plus plan adds a $10 cap per transaction. Square says ACH payments deposited into Square Checking have no fee.",
      },
      {
        q: "Can I pass Square fees on to customers?",
        a: "Surcharging credit cards is regulated by card networks and some US states, and surcharges generally can't be applied to debit cards. Many businesses instead build fees into prices or offer a discount for paying by bank transfer. Check your state's rules and Square's terms first.",
      },
      {
        q: "Is Square cheaper than PayPal for invoices?",
        a: "It depends on how customers pay. For US card payments, Square Free's 3.3% + 30 cents is higher than PayPal's 2.99% + 49 cents on invoices for most amounts, while Square Plus at 2.9% + 30 cents is lower. For bank payments, both charge about 1% with caps that differ by plan.",
      },
      {
        q: "How fast does Square deposit invoice payments?",
        a: "On Square's standard schedule, transfers to your bank are free and funds are usually available as soon as the next business day, or the second business day for payments taken late in the day. Instant and same-day transfers cost extra, listed at 1.95% per transfer on Square's US help center at the time of writing. Check your dashboard, because limits and fees change.",
      },
      {
        q: "Does Square return processing fees when I refund an invoice?",
        a: "No. Since 2023, Square has kept the original processing fee when a US seller issues a full or partial refund, although the refund itself has no extra charge. The refunded amount comes out of your Square balance, or your linked bank account if the balance is too low. Factor this into your cancellation policy, especially on large card-paid invoices.",
      },
      {
        q: "Does Square charge a fee for chargebacks?",
        a: "Square says it doesn't add a separate dispute fee. If a customer disputes a card payment, the amount is held while the dispute is reviewed. If you win, Square releases the funds, including the processing fee; if you lose, the fee isn't returned. Respond quickly with your invoice, signed estimate, photos and messages, since good evidence is your best chance of winning.",
      },
      {
        q: "Can I use Square Invoices outside the United States?",
        a: "Yes, in the countries where Square operates, such as Canada, the UK, Australia, Ireland, France, Spain and Japan, but each country has its own fees and features. The rates in this article are US rates only. Check Square's pricing page for your country before quoting fees to customers, and make sure your invoices show any local tax details your customers need.",
      },
      {
        q: "Can customers pay a Square invoice without a Square account?",
        a: "Yes. Customers receive an email, text or link that opens the invoice in their browser, where they can pay with the methods you've enabled, such as card or bank transfer, without creating an account. Turning on ACH gives them a cheaper option to choose. Make sure the email address or phone number is correct, and check the invoice page yourself before sending it to a new customer.",
      },
    ],
    content: `
<p><strong>Quick answer:</strong> Square invoice fees in the US are 3.3% + 30¢ for card payments on Square Free and 2.9% + 30¢ on Square Plus. Card on file is 3.5% + 15¢, ACH bank transfer is 1% with a $1 minimum (capped at $10 on Plus), and Afterpay is 6% + 30¢. Sending invoices is free; you pay when the customer pays.</p>

<p>Square Invoices is popular with local service businesses because it ties invoicing to the same account as a card reader and point of sale. Before you rely on it, it's worth knowing exactly what each payment method costs. This guide breaks down current <strong>Square invoice fees</strong>, shows the maths on a real invoice, and explains when it makes sense to send your own invoice from our <a href="/invoice-generator?template=classic">free invoice generator</a> with Square as just one payment option.</p>

<h2>Square invoice fees in the US (October 2026)</h2>
<p>These rates come from <a href="https://squareup.com/help/us/en/article/5068" target="_blank" rel="noopener noreferrer">Square's US help center article on processing fees</a>, checked on 23 October 2026.</p>
<table><thead><tr><th>Payment type</th><th>Square Free</th><th>Square Plus</th></tr></thead><tbody>
<tr><td>Card paid online through an invoice</td><td>3.3% + 30¢</td><td>2.9% + 30¢</td></tr>
<tr><td>Card on file or manually entered</td><td>3.5% + 15¢</td><td>3.5% + 15¢</td></tr>
<tr><td>ACH bank transfer via invoice</td><td>1%, $1 minimum</td><td>1%, $1 minimum, $10 cap</td></tr>
<tr><td>ACH paid into Square Checking</td><td>No fee</td><td>No fee</td></tr>
<tr><td>Afterpay</td><td>6% + 30¢</td><td>6% + 30¢</td></tr>
<tr><td>Monthly subscription</td><td>$0</td><td>Paid plan; see Square's pricing page</td></tr>
</tbody></table>
<p>Square applies one rate to "online or invoices" card payments, so an invoice paid by card costs the same as an online checkout payment. Square has revised its plan structure and invoice rates more than once in recent years, so treat this table as a snapshot and check the help center before quoting fees to a client.</p>

<h2>What changed in Square's invoice pricing</h2>
<p>Older guides often quote 2.9% + 30¢ for every Square invoice, and that's no longer the whole story. Today the lower card rate is a feature of the paid plan, while the free plan pays 3.3% + 30¢. ACH pricing has also shifted: the free plan pays 1% with a $1 minimum, while the paid plan gets a $10 cap that makes large bank payments much cheaper.</p>
<p>If you set your prices using an older fee figure, a 0.4 percentage point difference is easy to miss. On $50,000 a year of card-paid invoices, that gap is $200.</p>

<h2>Worked example: an $800 Square invoice</h2>
<p>A handyman invoices $800.00 for a bathroom repair. Here's what he receives depending on how the customer pays.</p>
<table><thead><tr><th>Customer pays by</th><th>Fee calculation</th><th>Fee</th><th>He receives</th></tr></thead><tbody>
<tr><td>ACH (Free or Plus)</td><td>1% of $800</td><td>$8.00</td><td>$792.00</td></tr>
<tr><td>Card online, Square Plus</td><td>2.9% of $800 = $23.20, + $0.30</td><td>$23.50</td><td>$776.50</td></tr>
<tr><td>Card online, Square Free</td><td>3.3% of $800 = $26.40, + $0.30</td><td>$26.70</td><td>$773.30</td></tr>
<tr><td>Card on file</td><td>3.5% of $800 = $28.00, + $0.15</td><td>$28.15</td><td>$771.85</td></tr>
<tr><td>Afterpay</td><td>6% of $800 = $48.00, + $0.30</td><td>$48.30</td><td>$751.70</td></tr>
</tbody></table>
<p>Now take a $4,000 kitchen job. ACH on the free plan costs $40.00 (1%). On Plus, the same payment is capped at $10.00. A card payment on Free would cost $132.30 (3.3% of $4,000 is $132.00, plus $0.30). For larger invoices, steering customers to bank payment saves real money.</p>

<h2>Is Square Plus worth it for invoices?</h2>
<p>Plus lowers the online card rate by 0.4 percentage points and caps ACH at $10. Every $1,000 of card-paid invoices saves you $4.00 on Plus. To find your break-even point on card fees alone, divide the monthly subscription by 0.004. For example, if a plan cost $40 a month, you'd need $10,000 of card-paid invoices a month before the card saving alone covered it.</p>
<p>The ACH cap can change the picture. If you invoice large jobs and customers pay by bank, a single $6,000 ACH payment costs $60 on Free and $10 on Plus. Add up a typical month's ACH payments, compare both totals, and include any Plus features you would actually use, such as extra invoice customization or automation. Square offers trials of paid plans, so you can test it against a real month.</p>

<h2>How to lower your Square invoice fees</h2>
<ul>
<li><strong>Turn on ACH for invoices</strong> and mention it in your invoice note. Many customers will pay by bank if they're asked.</li>
<li><strong>Use Square Checking</strong> if it suits you, since Square says ACH payments deposited there have no fee.</li>
<li><strong>Avoid card-on-file charges</strong> for large one-off jobs; they carry the highest card rate.</li>
<li><strong>Think twice about Afterpay</strong> on low-margin work. At 6% + 30¢, it can cost more than the profit on a small job.</li>
<li><strong>Take deposits.</strong> Splitting a big job into a deposit and a final payment doesn't reduce percentage fees, but it reduces the risk of a large card dispute. See our guide on <a href="/blog/deposit-invoice">deposit invoices</a>.</li>
<li><strong>Offer a bank transfer option outside Square.</strong> Listing your bank details on the invoice gives customers a no-fee route. Our guide to bank details on an invoice shows what to include.</li>
</ul>

<h2>Square vs PayPal vs Stripe on a $1,000 card invoice</h2>
<table><thead><tr><th>Provider (US)</th><th>Card rate on invoices</th><th>Fee on $1,000</th></tr></thead><tbody>
<tr><td>Square Plus</td><td>2.9% + 30¢</td><td>$29.30</td></tr>
<tr><td>PayPal invoicing</td><td>2.99% + $0.49</td><td>$30.39</td></tr>
<tr><td>Stripe Invoicing Starter</td><td>2.9% + 30¢, plus 0.4% invoicing fee</td><td>$33.30</td></tr>
<tr><td>Square Free</td><td>3.3% + 30¢</td><td>$33.30</td></tr>
</tbody></table>
<p>The Stripe figure is $29.30 in card fees plus $4.00 for Stripe Invoicing. The differences are small per invoice. Bigger factors are which payment methods your customers will use and which tools you already have. Our guides to <a href="/blog/stripe-invoicing-guide">Stripe invoices</a> and <a href="/blog/how-to-send-paypal-invoice">PayPal invoices</a> go into each option.</p>

<h2>How to send a Square invoice, step by step</h2>
<ol>
<li>In the Square Dashboard or app, open Invoices and choose to create a new invoice.</li>
<li>Add the customer, or create them with an email address so Square can send the invoice.</li>
<li>Add line items, either from your item library or as custom amounts, and apply sales tax where it's due.</li>
<li>Choose how the customer can pay. Make sure bank transfer (ACH) is switched on if you want the cheaper option to appear.</li>
<li>Set the due date, and decide whether to request a deposit or split the invoice into a payment schedule.</li>
<li>Add a message, terms or attachments such as a signed estimate.</li>
<li>Send it by email or text, or copy the invoice link.</li>
</ol>
<p>Square records the payment against the invoice automatically, and you can set reminders before and after the due date. If a customer pays you some other way, mark the invoice as paid so your reports stay accurate.</p>

<h2>Other costs that affect what you keep</h2>
<p>The processing rate isn't the only thing that reduces your take-home amount. Before you decide Square is the cheapest option, look at:</p>
<ul>
<li><strong>Payout speed.</strong> Standard transfers to your bank are free; instant or same-day transfers carry a fee. Check the current rate in your Square Dashboard before using them routinely.</li>
<li><strong>Disputes.</strong> If a customer disputes a card payment, the money can be held while the dispute is reviewed. Clear invoices, signed estimates and photos of completed work make disputes easier to answer.</li>
<li><strong>Refunds.</strong> Read Square's current refund terms to see how processing fees are treated, so a refunded job doesn't cost more than you expect.</li>
<li><strong>Paid-plan subscription.</strong> If you upgrade for a lower rate, the monthly fee is a cost every month, including slow months.</li>
</ul>
<p>Square's fees are a deductible business expense in most tax systems. Record each invoice at its full amount as income and the fee as an expense, rather than recording only the net deposit.</p>

<h2>When to send your own invoice instead</h2>
<p>Square Invoices is a good fit if you already use Square for in-person payments. A separate invoice makes more sense when:</p>
<ul>
<li>Commercial customers need a PO number, supplier ID, or a specific layout.</li>
<li>You want one invoice format for every job, whether paid by Square, bank transfer or check.</li>
<li>You need line items such as materials, labour hours and sales tax shown in a particular way. The <a href="/tools/sales-tax-calculator">sales tax calculator</a> helps check the figures.</li>
</ul>
<p>In that case, create the invoice in the <a href="/invoice-generator">invoice generator</a>, download the PDF, and add a Square payment link or checkout link for the amount due. Keep in mind our generator produces the PDF only; it doesn't process the payment or email the invoice, so you send it and Square handles the card payment.</p>
<p>Card acceptance rules, including surcharging, are covered in our guide on how to accept credit card payments.</p>

<h2>Next step</h2>
<p>Look at the last three months of your Square deposits and work out how much you paid in fees by method. If most of it came from card payments on large invoices, add ACH and bank details to your next invoice and see how many customers switch.</p>
`,
  },
];
