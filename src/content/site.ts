// Company facts. Everything here comes from the company profile, licences and
// the client's own answers; do not add figures the client has not confirmed.

export const site = {
  name: "Marine Tech International",
  legalName: "Marinetech International Ltd",
  url: "https://www.marinetech.co.tz",
  /** Company-wide line used as the homepage headline. */
  headline: "Moving Tanzania’s trade.",
  tagline: "Source · Store · Ship",
  description:
    "Tanzanian crop exporter and logistics company: cashew, pulses and soybeans, warehousing, coal storage, and clearing & forwarding at Dar es Salaam, Mtwara and Tanga ports.",
  // One number for calls, WhatsApp and every quote request.
  phone: "+255 716 349 630",
  phoneHref: "tel:+255716349630",
  whatsappNumber: "255716349630",
  email: "info@marinetech.co.tz",
  poBox: "P.O. Box 79853, Mtwara",
  founded: "2017",
  /** Shown in the sitemap. Update when the content changes. */
  lastUpdated: "2026-12-13",
  offices: [
    {
      name: "Dar es Salaam office",
      detail: "Ohio Street, Ilala, Dar es Salaam",
      note: "Head office · crops, pulses & cargo",
    },
    {
      name: "Mtwara office",
      detail: "Chawi, Mtwara · P.O. Box 79853",
      note: "Clearing & forwarding · cashew exports",
    },
    {
      name: "Marinetech Yard",
      detail: "Mtwara Port",
      note: "Coal storage facility",
    },
    {
      name: "Dubai office",
      detail: "3006 Mazaya Business Avenue, Jumeirah Lake Towers, Dubai, UAE",
      note: "Marinetech International Limited",
      phone: "+971 4 410 7779",
      phoneHref: "tel:+97144107779",
    },
  ],
  registration: {
    incorporationNo: "139551",
    incorporated: "24 November 2017",
    tin: "135-216-208",
    taxOffice: "TRA Mtwara",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const mailtoLink = `mailto:${site.email}`;

export type NavItem = { label: string; href: string; description?: string };

export const logisticsNav: NavItem[] = [
  {
    label: "Coal Yard & Port Services",
    href: "/logistics/coal-yard-mtwara",
    description: "Storage, clearing and loading coordination at Mtwara Port",
  },
  {
    label: "Clearing & Forwarding",
    href: "/logistics/clearing-forwarding",
    description: "Customs, documents and port work for any cargo",
  },
  {
    label: "Warehousing",
    href: "/logistics/warehousing",
    description: "Clean, dry storage that protects crop quality",
  },
  {
    label: "Consultation",
    href: "/logistics/consultation",
    description: "Advice on routes, permits, sourcing and timing",
  },
];

export const commoditiesNav: NavItem[] = [
  { label: "Cashew Nuts", href: "/commodities/cashew-nuts", description: "In-shell, shipped via Mtwara" },
  { label: "Pigeon Peas", href: "/commodities/pigeon-peas", description: "Clean, whole, export grade" },
  { label: "Chickpeas", href: "/commodities/chickpeas", description: "Desi type, cleaned and graded" },
  { label: "Soybeans", href: "/commodities/soybeans", description: "For feed and oil processors" },
];

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Logistics", href: "/logistics", children: logisticsNav },
  { label: "Commodities", href: "/commodities", children: commoditiesNav },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
