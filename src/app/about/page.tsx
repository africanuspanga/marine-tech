import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { ButtonLink, Eyebrow, NumberChip, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CtaBand, PageHero, StepCards } from "@/components/sections";
import { licences, mission, registrations, values, vision, type Licence } from "@/content/company";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description:
    "Tanzanian trading and logistics company, incorporated in 2017, with offices in Dar es Salaam, Mtwara and Dubai, licensed for crop trading and clearing & forwarding.",
  path: "/about",
});

const companyFacts = [
  { label: "Registered name", value: site.legalName },
  { label: "Legal form", value: "Limited company" },
  { label: "Incorporated", value: site.registration.incorporated },
  { label: "Head office", value: "Dar es Salaam" },
  { label: "Other offices", value: "Mtwara (branch & yard) · Dubai" },
  { label: "Tax office", value: site.registration.taxOffice },
];

const verifySteps = [
  { title: "Scan the QR code", text: "Each licence carries a QR code from the issuing authority." },
  { title: "Check the record", text: "Confirm the licence number, holder and business against the authority's record." },
  { title: "Ask for copies", text: "We send copies of any document on request." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="ship-tugs"
        alt="Tug boats guiding a container ship into port, seen from above"
        eyebrow="About us"
        title="From Tanzanian farms and stockpiles to global markets."
        lead="A Tanzanian trading and logistics company, headquartered in Dar es Salaam, with a branch and coal yard in Mtwara."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal flex flex-col gap-5">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-[1.9rem] leading-[1.12] font-semibold md:text-[2.4rem]">
              One accountable partner, from the farm gate and the stockpile to the port.
            </h2>
            <p className="text-[17px] leading-relaxed">
              Marine Tech International buys and sells cash crops, connecting Tanzanian farmers and aggregators with
              buyers at home and abroad. We trade cashew nuts, pigeon peas, chickpeas and soybeans, and our business is
              built to grow across all cash crops.
            </p>
            <p className="text-[17px] leading-relaxed">
              Alongside trading, we import and export directly, and we clear and forward all types of cargo through Dar es
              Salaam, Mtwara and Tanga. At Mtwara we
              run Marinetech Yard, where coal owners store cargo near the port while they wait for their vessel, and our
              team handles the clearing and the move to the ship.
            </p>
            <p className="font-display text-lg font-semibold text-ink">&ldquo;Source it right, store it right, ship it right.&rdquo;</p>
          </div>
          <dl className="reveal grid content-start gap-px overflow-hidden rounded-[var(--radius-card)] bg-line ring-1 ring-line sm:grid-cols-2">
            {companyFacts.map((f) => (
              <div key={f.label} className="bg-white p-5">
                <dt className="text-[13px] text-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Team photos */}
      <section className="pb-20 md:pb-28">
        <div className="container-site grid gap-4 md:grid-cols-[1.6fr_1fr]">
          <figure className="reveal flex flex-col gap-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] md:aspect-auto md:h-[420px]">
              <Photo
                name="coal-team-yard"
                alt="Five members of the Marinetech team standing in front of coal stockpiles at the yard in Mtwara"
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-[13px] text-muted">Our team at Marinetech Yard, Mtwara</figcaption>
          </figure>
          <figure className="reveal flex flex-col gap-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] md:aspect-auto md:h-[420px]">
              <Photo
                name="warehouse-team"
                alt="Two Marinetech staff holding cashew nuts in front of stacked bags in a warehouse"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="text-[13px] text-muted">Inspecting cashew nuts in store</figcaption>
          </figure>
        </div>
      </section>

      {/* Vision, mission, values */}
      <section className="px-3">
        <div className="rounded-[var(--radius-panel)] bg-mist py-20 md:py-24">
          <div className="container-site">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="reveal rounded-[var(--radius-card)] bg-ink p-8 md:p-10">
                <p className="text-[13px] font-semibold text-gold">Our vision</p>
                <p className="mt-4 font-display text-[1.35rem] leading-snug font-semibold text-white md:text-[1.6rem]">{vision}</p>
              </div>
              <div className="reveal rounded-[var(--radius-card)] bg-white p-8 md:p-10">
                <p className="text-[13px] font-semibold text-blue">Our mission</p>
                <p className="mt-4 font-display text-[1.35rem] leading-snug font-semibold text-ink md:text-[1.6rem]">{mission}</p>
              </div>
            </div>
            <div className="mt-16">
              <SectionHeading eyebrow="Our values" title="How we work with farmers, buyers and cargo owners." />
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {values.map((v, i) => (
                  <li key={v.title} className="reveal flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-6">
                    <NumberChip n={i + 1} />
                    <div>
                      <h3 className="text-[1.1rem] font-semibold">{v.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed">{v.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & licences */}
      <section id="licences" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Registration & licences"
            title="Registered, licensed and easy to verify."
            text="Marinetech International Ltd is incorporated in Tanzania and registered with the Tanzania Revenue Authority. We hold business licences for crop trading and for clearing and forwarding, and serve Dar es Salaam, Mtwara and Tanga ports."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {registrations.map((d) => (
              <DocumentCard key={d.number} doc={d} />
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {licences.map((d) => (
              <DocumentCard key={d.number} doc={d} />
            ))}
          </ul>

          <div className="mt-20">
            <SectionHeading eyebrow="Verify any document" title="Don't take our word for it." />
            <div className="mt-10">
              <StepCards items={verifySteps} />
            </div>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact?service=Document%20copies" variant="ink">
                Request copies
              </ButtonLink>
              <WhatsAppButton variant="outline" message="Hello Marine Tech, please send copies of your licences." />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function DocumentCard({ doc }: { doc: Licence }) {
  return (
    <li className="reveal flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-card ring-1 ring-line/70">
      <div className="relative aspect-[4/3] bg-mist">
        <Photo name={doc.image} alt={doc.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain p-5" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-line bg-white p-5">
        <p className="text-[12px] font-semibold text-blue">{doc.authority}</p>
        <h3 className="text-[1.05rem] font-semibold">{doc.title}</h3>
        <p className="text-[14px] leading-relaxed">{doc.text}</p>
        <p className="mt-auto pt-2 font-mono text-[13px] font-semibold text-ink">{doc.number}</p>
      </div>
    </li>
  );
}
