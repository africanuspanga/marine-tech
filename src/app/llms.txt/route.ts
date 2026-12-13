// /llms.txt: a plain summary of the company for AI assistants and answer engines
// (https://llmstxt.org). Built from the same content files as the pages, at build time.

import { commodities } from "@/content/commodities";
import { licences, registrations } from "@/content/company";
import { services } from "@/content/logistics";
import { site } from "@/content/site";

export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const body = `# ${site.name}

> ${site.legalName} is a Tanzanian trading and logistics company, incorporated in ${site.registration.incorporated}. It exports Tanzanian cashew nuts, pigeon peas, chickpeas and soybeans, runs crop warehousing and a coal storage yard at Mtwara Port, and provides licensed clearing & forwarding for any cargo through Dar es Salaam, Mtwara and Tanga ports. Slogan: "${site.tagline}".

Contact: phone and WhatsApp ${site.phone} (all quote requests go to this WhatsApp number), email ${site.email}, ${site.poBox}, Tanzania.

Offices:
${site.offices.map((o) => `- ${o.name}: ${o.detail} (${o.note}${"phone" in o ? `, ${o.phone}` : ""})`).join("\n")}

What the company does not do: it does not mine coal and does not run a truck fleet. Coal owners' transporters deliver to Marinetech Yard; Marine Tech stores the coal, clears it for export and coordinates loading.

## Logistics services

${services.map((s) => `- [${s.navLabel}](${u(`/logistics/${s.slug}`)}): ${s.short}`).join("\n")}

## Commodities (export from Tanzania)

${commodities
  .map(
    (c) =>
      `- [${c.name}](${u(`/commodities/${c.slug}`)}): ${c.short} Origins: ${c.origins.join(", ")}. Export port: ${c.port}. Main harvest: ${c.season}. Packing: ${c.packing}. Indicative specification: ${c.specs.map((s) => `${s.label} ${s.value}`).join("; ")}.`,
  )
  .join("\n")}

Specifications are indicative and agreed per contract; every lot can be checked by independent inspection.

## Registration and licences

${[...registrations, ...licences].map((l) => `- ${l.title} (${l.authority}): ${l.number}`).join("\n")}

## Pages

- [Home](${u("/")})
- [Logistics](${u("/logistics")})
- [Commodities](${u("/commodities")})
- [About, registration & licences](${u("/about")})
- [Contact & quotes](${u("/contact")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
