import type { PostDraft } from "../blog";

export const INVOICE_BASICS_2026_A_POSTS: PostDraft[] = [
  {
    slug: "duplicate-invoice-copy",
    title: "Duplicate Invoice Copy: Original vs Copy Marking",
    description:
      "Duplicate invoice copy explained: when to mark an invoice original, duplicate or copy, India GST triplicate rule, wording and how to avoid double payment.",
    category: "invoicing-basics",
    date: "2026-11-12",
    author: "Invoice Creator Editorial Team",
    related: ["invoice-numbering-system"],
    faqs: [
      {
        q: "What is a duplicate copy of an invoice?",
        a: "A duplicate copy is a second copy of the same invoice, with the same number, date and amounts, marked so that nobody mistakes it for a new bill. It may be one of the planned copies produced at the time of sale, such as the transporter's or supplier's copy under India's GST rules, or a reprint sent later because the customer lost the original. Either way it must never carry a new invoice number.",
      },
      {
        q: "How do I mark an invoice as a copy?",
        a: "Add a clear label near the title such as \"DUPLICATE\", \"COPY\", \"COPY - NOT AN ORIGINAL\" or \"Reprint of invoice INV-1042 issued 3 March 2026\". Keep everything else identical: number, dates, line items and totals. Many businesses also add the reprint date in the footer so the paper trail shows when the copy was made and who requested it.",
      },
      {
        q: "How many copies of a GST invoice are required in India?",
        a: "Under India's GST invoice rules, an invoice for goods is prepared in triplicate, marked ORIGINAL FOR RECIPIENT, DUPLICATE FOR TRANSPORTER and TRIPLICATE FOR SUPPLIER. An invoice for services is prepared in duplicate, marked ORIGINAL FOR RECIPIENT and DUPLICATE FOR SUPPLIER. Businesses covered by e-invoicing generate the invoice through the IRP, but copy markings on printed versions remain common practice.",
      },
      {
        q: "Can a customer pay a duplicate invoice by mistake?",
        a: "Yes, and it is one of the most common causes of double payment. If a reprint looks identical to the original and arrives separately, an accounts payable clerk may enter it as a new bill. Marking it clearly as a copy, keeping the same invoice number and noting whether it has already been paid all help. Buyers should also run duplicate checks on supplier, number and amount before paying.",
      },
      {
        q: "Is a duplicate invoice valid for claiming tax?",
        a: "Generally the buyer should claim tax using the original tax invoice or the copy designated for them. Where the original is lost, many tax systems allow the supplier to provide a copy clearly marked as such, but the rules differ by country, so check your local tax authority's guidance before relying on a duplicate for a VAT or GST claim.",
      },
    ],
    content: `
<p>A duplicate invoice copy is an exact second copy of an invoice, with the same number, date and amounts, labelled so everyone knows it is not a new bill. You mark copies when your tax rules require several copies of every invoice (India's GST triplicate system is the best-known example) and when you reissue an invoice the customer has lost. The marking, "Original," "Duplicate," "Copy" or "Reprint," is what stops the customer paying twice.</p>

<p>This guide explains when you need original and copy markings, the wording to use, how India's original, duplicate and triplicate rule works, a sample layout, and the mistakes that lead to double payments.</p>

<h2>Two kinds of duplicate invoice</h2>
<table><thead><tr><th>Type</th><th>When it is made</th><th>Typical marking</th><th>Example</th></tr></thead><tbody>
<tr><td>Planned copies</td><td>At the time of sale, as part of the process</td><td>ORIGINAL / DUPLICATE / TRIPLICATE, or Customer copy / Office copy</td><td>Indian GST goods invoice, carbonless invoice book</td></tr>
<tr><td>Reprint or reissue</td><td>Later, because the original was lost or a new contact needs it</td><td>COPY, DUPLICATE, or "Reprint of original issued [date]"</td><td>Client's AP team asks you to resend March's invoice</td></tr>
</tbody></table>
<p>In both cases the rule is the same: <strong>one transaction, one invoice number</strong>. A copy never gets its own number. If it did, it would look like a second sale, distort your records and invite a second payment. Our guide to <a href="/blog/invoice-numbering-system">building an invoice numbering system</a> explains why gaps and duplicates in the sequence cause problems.</p>

<h2>India: original, duplicate and triplicate under GST</h2>
<p>India is where most searches for duplicate invoice copy formats come from, because the GST rules prescribe the copies. According to the <a href="https://cbic-gst.gov.in/gst-invoice-rules.html" target="_blank" rel="noopener noreferrer">CBIC's GST invoice rules</a>:</p>
<ul>
<li><strong>Supply of goods:</strong> the invoice is prepared in triplicate. The original is marked "ORIGINAL FOR RECIPIENT," the duplicate "DUPLICATE FOR TRANSPORTER" and the triplicate "TRIPLICATE FOR SUPPLIER."</li>
<li><strong>Supply of services:</strong> the invoice is prepared in duplicate. The original is marked "ORIGINAL FOR RECIPIENT" and the duplicate "DUPLICATE FOR SUPPLIER."</li>
</ul>
<p>The transporter's copy travels with the goods, alongside the e-way bill where one is required (see our guide to the e-way bill rules and limits). The supplier keeps the triplicate for its records. Businesses above the e-invoicing turnover limit register invoices on the Invoice Registration Portal and print a QR code, but they still commonly print the copy markings on paper versions.</p>
<p>A practical setup: print all three copies at once, each with the same invoice number, and use the marking in the top right corner, so a warehouse clerk can tell at a glance which copy goes in the truck.</p>

<h2>Other countries</h2>
<ul>
<li><strong>Pakistan.</strong> Many businesses use carbon invoice books with customer and office copies. The sales tax invoice number and details must match on both.</li>
<li><strong>UK and EU.</strong> There is no rule requiring multiple copies, but if you resend a VAT invoice, mark it as a copy. Two documents that both look like original VAT invoices for the same supply can cause problems for the customer's VAT reclaim.</li>
<li><strong>United States.</strong> No federal format rule; copies are mainly about stopping double payment and keeping records. The IRS treats invoices as supporting documents for income and expenses, so keep your copy of every invoice you send.</li>
</ul>

<h2>Sample: marking a reprinted invoice</h2>
<p>A client's new accounts assistant cannot find invoice INV-2026-1042 from 3 March and asks you to resend it. The reprint header might look like this:</p>
<table><thead><tr><th>Field</th><th>Original</th><th>Copy you send</th></tr></thead><tbody>
<tr><td>Title</td><td>INVOICE</td><td>INVOICE - COPY</td></tr>
<tr><td>Invoice number</td><td>INV-2026-1042</td><td>INV-2026-1042 (unchanged)</td></tr>
<tr><td>Invoice date</td><td>3 March 2026</td><td>3 March 2026 (unchanged)</td></tr>
<tr><td>Due date</td><td>2 April 2026</td><td>2 April 2026 (unchanged)</td></tr>
<tr><td>Total</td><td>$2,480.00</td><td>$2,480.00 (unchanged)</td></tr>
<tr><td>Footer note</td><td>none</td><td>"Copy reprinted 18 April 2026 at the request of A. Lopez. Not a new invoice. Balance outstanding: $2,480.00."</td></tr>
</tbody></table>
<p>If the invoice has been partly paid, state the balance on the cover email or footer, not by changing the line items. If it has been paid in full, the copy should say so; a "PAID" marking with the payment date works well, as explained in our guide on when to use a paid stamp.</p>

<h2>How to create a duplicate invoice copy step by step</h2>
<ol>
<li><strong>Find the original record.</strong> Use the saved PDF or your invoicing software; do not rebuild it from memory.</li>
<li><strong>Keep every figure identical.</strong> Number, dates, items, tax and totals stay as they were, even if prices have since changed.</li>
<li><strong>Add the marking.</strong> "COPY" or "DUPLICATE" next to the title, plus a reprint date.</li>
<li><strong>State the payment status</strong> in the footer or email: outstanding, part paid, or paid on a given date.</li>
<li><strong>Use a clear email subject,</strong> for example "Copy of invoice INV-2026-1042 (originally sent 3 March)."</li>
<li><strong>Log the request,</strong> so if a second payment arrives you can trace why.</li>
</ol>
<p>If the original was wrong, do not send a corrected "copy." That is a correction, not a duplicate; issue a credit note and a new invoice as explained in <a href="/blog/how-to-correct-an-invoice">how to correct an invoice mistake</a>.</p>

<h2>How duplicates cause double payments</h2>
<p>From the buyer's side, the biggest risk is an unmarked reprint entered as a fresh bill. Typical triggers are the same invoice arriving by post and email, a supplier resending with a new date, or a reprint with a slightly different number format (INV-1042 vs INV1042). Buyers should match on supplier, invoice number and amount before approving; our guide to detecting and preventing duplicate payments sets out the checks. As a supplier, you can help by keeping numbers consistent and always marking copies.</p>

<h2>Carbon books, PDFs and e-invoices</h2>
<p>How you produce copies depends on how you invoice:</p>
<ul>
<li><strong>Carbonless invoice books.</strong> Still common in shops, wholesale markets and trades across South Asia and the Middle East. Each page has a top sheet and one or two carbon copies, pre-printed with labels such as "Customer Copy" and "Office Copy," and pre-numbered so no number can be skipped. Never tear out and discard a spoiled set; mark it "CANCELLED" and keep all copies in the book.</li>
<li><strong>PDF invoices.</strong> There is only one file, but you can produce labelled versions from it: an original sent to the customer and a copy for your records, or a reprint later. Name files consistently, for example INV-2026-1042.pdf and INV-2026-1042-COPY.pdf.</li>
<li><strong>E-invoices.</strong> In systems where invoices are registered with a government portal, the registered record is the authoritative version. Any printout is a representation of it, and the reference or QR code links back to the single original record, which reduces the risk of conflicting copies.</li>
</ul>

<h2>What the customer should do with a copy</h2>
<p>If you receive a duplicate invoice as a buyer, check three things before doing anything: is the invoice number one you already have, is it marked as a copy, and has it already been paid? If the number exists in your system, attach the copy to the existing record rather than entering a new bill. If the supplier has sent an unmarked duplicate with a new number for the same goods, query it before paying. A short reply such as "We already hold invoice 1042 for this order, paid on 28 March; please confirm this new invoice is not a duplicate" saves a refund request later.</p>

<p>Finally, keep your own copy of every invoice for as long as your tax rules require, which is several years in most countries. A reliable archive is what makes it possible to send an accurate duplicate quickly when a client asks, instead of recreating the invoice from memory and risking differences.</p>

<h2>Common mistakes</h2>
<ul>
<li>Giving a reprint a new invoice number or today's date.</li>
<li>Sending an unmarked copy to a different email address at the same client.</li>
<li>"Fixing" an error in the copy instead of issuing a credit note.</li>
<li>Printing Indian GST copies with the wrong marking, such as the original sent with the goods instead of to the recipient.</li>
<li>Not keeping your own copy at all. Run through our invoice checklist to make sure each invoice is saved and complete before it goes out.</li>
</ul>

<p>When you create invoices in our <a href="/invoice-generator">free invoice generator</a>, you can download the PDF as many times as you like and add "COPY" or "DUPLICATE FOR SUPPLIER" to the title for each version. No sign-up is needed.</p>
`,
  },
];
