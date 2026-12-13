import { TEMPLATE_COUNT, TEMPLATE_NAME_LIST } from "@/data/templates";
import { SITE } from "@/data/site";

export interface Faq {
  q: string;
  a: string;
}

export const HOME_FAQS: Faq[] = [
  {
    q: "How do I make an invoice for free?",
    a: "Open the free invoice generator, add your business and client details, list what you are charging for with quantities and rates, set tax and a due date, pick a template and click Download PDF. It takes about two minutes and needs no account.",
  },
  {
    q: "What is the correct invoice format?",
    a: "A professional invoice shows the word Invoice and a unique number, the issue and due dates, your details and your client's, an itemised list with quantity, rate and amount, a subtotal with tax shown separately, the total due, and how to pay. Every template here follows that format.",
  },
  {
    q: "Is this invoice generator really free?",
    a: "Yes. You can create and download unlimited invoices at no cost. There is no trial, no watermark on the PDF and no premium tier hidden behind the download button.",
  },
  {
    q: "Do I need to create an account?",
    a: "No signup is required. The generator runs entirely in your browser, so you can start typing straight away and download the finished PDF immediately.",
  },
  {
    q: "Where is my invoice data stored?",
    a: "Your draft, and any document you save to My documents, is stored in your own browser on this device so you can return and continue later. Invoice content is never uploaded to our servers. Clearing your browser data removes it permanently. Analytics and advertising (if you consent) are separate from invoice data. See the Privacy Policy.",
  },
  {
    q: "Can I add my company logo and brand colour?",
    a: "Yes. Upload a logo image and pick any accent colour; both appear in the live preview and in the downloaded PDF.",
  },
  {
    q: "How many invoice templates can I choose from?",
    a: `There are ${TEMPLATE_COUNT} professionally designed templates: ${TEMPLATE_NAME_LIST}. You can switch between them instantly without re-entering data.`,
  },
  {
    q: "Can I add tax, discount and shipping?",
    a: "Yes. Add a discount to any line (a percentage or a fixed amount) and a discount on the whole invoice, set a tax rate and a shipping amount, and every total recalculates as you type.",
  },
  {
    q: "Can I make an invoice on my phone?",
    a: "Yes. The invoice maker is built for phones as well as desktops: switch between Edit and Preview, and download the PDF from the bottom bar. Nothing needs to be installed.",
  },
  {
    q: "Can I create a VAT or GST invoice?",
    a: "Yes. Add your VAT, GST or other tax number, set the tax rate and the tax is shown separately on the invoice. The UK, UAE and Pakistan generators include the right tax ID labels; check your local rules for what a tax invoice must show.",
  },
  {
    q: "Which currencies are supported?",
    a: "You can invoice in USD, EUR, GBP, INR, AUD, CAD, AED and PKR. The chosen symbol is applied everywhere on the invoice, including the downloaded PDF.",
  },
  {
    q: "Can I print the invoice?",
    a: "Yes. Download the PDF and print it from your PDF viewer. The PDF is A4 and print-ready, so it prints exactly as it looks in the preview.",
  },
];

export const CONTACT_FAQS: Faq[] = [
  {
    q: "How quickly do you reply?",
    a: "We answer most messages within one business day, Monday to Friday.",
  },
  {
    q: "Can you help me customise an invoice template?",
    a: "Send us a description of what you need and we will point you to the closest template and the settings to change.",
  },
  {
    q: "Do you offer an API or bulk invoicing?",
    a: "Not yet. Both are on our roadmap alongside the other free business tools we are building.",
  },
  {
    q: "I found a bug. Where do I report it?",
    a: `Use the form on this page: it opens your email app to ${SITE.email}. Include your browser and what you were doing. Bug reports get priority.`,
  },
];