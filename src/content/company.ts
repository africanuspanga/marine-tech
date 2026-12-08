import type { PhotoName } from "@/lib/photos";
import type { Faq, Feature } from "./types";

export const vision =
  "To be the trusted bridge between Tanzanian agriculture and world markets, known for quality, reliability and fair trade.";

export const mission =
  "To source, store and deliver quality agricultural commodities and dependable logistics, creating value for farmers, buyers and partners at every step.";

export const values: Feature[] = [
  { title: "Integrity", text: "Honest weights, honest prices and honest dealings." },
  { title: "Quality", text: "Every lot checked, graded and stored to protect its value." },
  { title: "Reliability", text: "We deliver what we agree, when we agree it." },
  { title: "Transparency", text: "Clear terms, clear documents and clear communication." },
  { title: "Partnership", text: "Long-term relationships with farmers, buyers and cargo owners." },
  { title: "Sustainability", text: "Fair value for growers and responsible trade." },
];

export const whyUs: Feature[] = [
  {
    title: "On the ground at Mtwara",
    text: "Our own yard near the port and a team on site, so your cargo is never handled from a distance.",
  },
  {
    title: "Documents done right",
    text: "Licensed clearing at Dar es Salaam, Mtwara and Tanga ports. Permits and entries prepared correctly the first time.",
  },
  {
    title: "Fast, clear answers",
    text: "Quick replies on phone and WhatsApp, and regular updates until your cargo sails.",
  },
];

/** The whole business in four steps, used on the homepage. */
export const chainSteps: Feature[] = [
  { title: "Source", text: "We buy crops from farmers and cooperatives, or receive your cargo at our yard." },
  { title: "Store", text: "Clean, dry warehouses for crops and an open yard for coal near Mtwara Port." },
  { title: "Clear", text: "Our licensed team prepares permits, customs entries and shipping documents." },
  { title: "Ship", text: "We coordinate the move to the berth and keep you updated until the vessel sails." },
];

export type Licence = {
  authority: string;
  title: string;
  text: string;
  number: string;
  image: PhotoName;
  alt: string;
};

export const registrations: Licence[] = [
  {
    authority: "Registrar of Companies",
    title: "Certificate of Incorporation",
    text: "Incorporated under the Companies Act, 2002 on 24 November 2017.",
    number: "No. 139551",
    image: "doc-cert-incorporation-clean",
    alt: "Certificate of Incorporation for Marinetech International Ltd",
  },
  {
    authority: "Tanzania Revenue Authority",
    title: "Taxpayer Identification Number",
    text: "Certificate of Registration issued by the TRA tax office in Mtwara.",
    number: "TIN 135-216-208",
    image: "doc-cert-tin",
    alt: "TRA Taxpayer Identification Number certificate",
  },
];

export const licences: Licence[] = [
  {
    authority: "Dar es Salaam City Council",
    title: "Crop trading",
    text: "Buying and selling of crops.",
    number: "BL01396902025-2600056617",
    image: "doc-lic-crops",
    alt: "Business licence for crop trading",
  },
  {
    authority: "BRELA · Dar es Salaam",
    title: "Clearing & forwarding",
    text: "Branch licence. Ilala, Ohio Street.",
    number: "B.L. No. 20000106044",
    image: "doc-lic-cf-dar-clean",
    alt: "Business licence for clearing and forwarding, Dar es Salaam",
  },
  {
    authority: "BRELA · Mtwara",
    title: "Clearing & forwarding",
    text: "Principal licence. Mtwara, Chawi.",
    number: "B.L. No. 20000204635",
    image: "doc-lic-cf-mtwara-clean",
    alt: "Business licence for clearing and forwarding, Mtwara",
  },
];

export const credentials = [
  { label: "Incorporated 2017", detail: "Registrar of Companies · No. 139551" },
  { label: "TRA registered", detail: "TIN 135-216-208" },
  { label: "Clearing & forwarding", detail: "BRELA licence · Mtwara" },
  { label: "Clearing & forwarding", detail: "BRELA licence · Dar es Salaam" },
  { label: "Crop trading", detail: "Dar es Salaam City Council licence" },
];

export const homeFaqs: Faq[] = [
  {
    q: "Do you own trucks or mine coal?",
    a: "No. We don't mine coal and we don't run a truck fleet. Coal owners and their transporters deliver to our yard near Mtwara Port; we store the coal, clear it for export and coordinate loading.",
  },
  {
    q: "Can you clear cargo that isn't yours?",
    a: "Yes. We are a licensed clearing and forwarding agent serving Dar es Salaam, Mtwara and Tanga ports, and we clear all types of cargo for clients: bulk, containers, general cargo, machinery, vehicles and produce, imports and exports.",
  },
  {
    q: "Which ports do you work through?",
    a: "All three of Tanzania's main ports: Dar es Salaam, Mtwara and Tanga. Mtwara for coal and cashew nuts, Dar es Salaam for pigeon peas, chickpeas and soybeans, and all three for general cargo clearing.",
  },
  {
    q: "Which crops can I buy from you?",
    a: "Raw in-shell cashew nuts, pigeon peas, chickpeas and soybeans. Specifications are indicative and agreed for each contract, and every lot can be checked by independent inspection.",
  },
  {
    q: "How can I check your licences?",
    a: "Each licence carries a QR code from the issuing authority, so you can confirm the number, holder and business against the official record. We send copies of any document on request.",
  },
  {
    q: "How do I get a quote?",
    a: "Send your request on WhatsApp to +255 716 349 630, or fill in the quote form and it opens WhatsApp with your details ready to send. Tell us the cargo or commodity, the quantity, the port and your timing.",
  },
];
