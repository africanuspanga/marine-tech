// Structured data (schema.org JSON-LD) for search engines and AI assistants.
// Only facts from src/content: nothing here may claim more than the visible page.

import { commodities } from "@/content/commodities";
import { services } from "@/content/logistics";
import { site } from "@/content/site";
import type { Faq } from "@/content/types";

export const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        legalName: site.legalName,
        alternateName: ["Marinetech", "Marinetech International", "Marine Tech"],
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/brand/logo-color.png`, width: 1960, height: 400 },
        image: `${site.url}/og.jpg`,
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        telephone: site.phone,
        foundingDate: "2017-11-24",
        taxID: site.registration.tin,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Certificate of Incorporation No. (Tanzania)",
          value: site.registration.incorporationNo,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ohio Street, Ilala",
          addressLocality: "Dar es Salaam",
          addressCountry: "TZ",
        },
        location: [
          {
            "@type": "Place",
            name: "Dar es Salaam office (head office)",
            address: { "@type": "PostalAddress", streetAddress: "Ohio Street, Ilala", addressLocality: "Dar es Salaam", addressCountry: "TZ" },
          },
          {
            "@type": "Place",
            name: "Mtwara office",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Chawi",
              postOfficeBoxNumber: "79853",
              addressLocality: "Mtwara",
              addressCountry: "TZ",
            },
          },
          {
            "@type": "Place",
            name: "Marinetech Yard (coal storage)",
            address: { "@type": "PostalAddress", streetAddress: "Mtwara Port", addressLocality: "Mtwara", addressCountry: "TZ" },
          },
          {
            "@type": "Place",
            name: "Dubai office (Marinetech International Limited)",
            telephone: "+971 4 410 7779",
            address: {
              "@type": "PostalAddress",
              streetAddress: "3006 Mazaya Business Avenue, Jumeirah Lake Towers",
              addressLocality: "Dubai",
              addressCountry: "AE",
            },
          },
        ],
        areaServed: [{ "@type": "Country", name: "Tanzania" }, "Worldwide"],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            description: "Quotes and enquiries by phone or WhatsApp",
            telephone: site.phone,
            email: site.email,
            areaServed: "Worldwide",
            availableLanguage: ["English", "Swahili"],
          },
        ],
        knowsAbout: [
          "Clearing and forwarding in Tanzania",
          "Customs clearance at Dar es Salaam, Mtwara and Tanga ports",
          "Coal storage at Mtwara Port",
          "Agricultural commodity export",
          ...commodities.map((c) => c.name),
          "Crop warehousing",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Logistics services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.navLabel, url: abs(`/logistics/${s.slug}`) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbJsonLd(crumbs: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(s: { name: string; description: string; path: string; areaServed: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": ORG_ID },
    areaServed: s.areaServed.map((name) => ({ "@type": "Place", name })),
  };
}
