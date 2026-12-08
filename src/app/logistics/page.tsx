import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/photo";
import { ButtonLink, NumberChip, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CtaBand, MapSection, PageHero } from "@/components/sections";
import { services } from "@/content/logistics";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Logistics in Tanzania",
  description:
    "Clearing and forwarding in Dar es Salaam, Mtwara and Tanga, coal storage and port services at Mtwara, crop warehousing and logistics consultation in Tanzania.",
  path: "/logistics",
});

export default function LogisticsPage() {
  return (
    <>
      <PageHero
        image="port-aerial"
        alt="Aerial view of a busy port with cranes, stacked containers and the open sea"
        eyebrow="Logistics · Dar es Salaam, Mtwara & Tanga"
        title="From the stockpile to the ship's hold."
        lead="Storage, clearing and port coordination for coal, crops and general cargo, handled by one licensed team across Dar es Salaam, Mtwara and Tanga."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Logistics", href: "/logistics" },
        ]}
      >
        <ButtonLink href="/contact" size="lg">
          Get a quote
        </ButtonLink>
        <WhatsAppButton size="lg" message="Hello Marine Tech, I'd like to ask about logistics for " />
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our logistics services"
            title="Four services. One team accountable for all of them."
            text="Take one service, or let us run storage, documents and port work together so nothing falls between two companies."
          />
          <ol className="mt-14 flex flex-col gap-16 md:gap-24">
            {services.map((s, i) => (
              <li key={s.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <Link
                  href={`/logistics/${s.slug}`}
                  className={`reveal group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  aria-label={s.navLabel}
                >
                  <Photo
                    name={s.cardImage}
                    alt={s.cardAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="reveal flex flex-col gap-5">
                  <NumberChip n={i + 1} />
                  <h3 className="text-[1.8rem] leading-[1.12] font-semibold md:text-[2.2rem]">{s.navLabel}</h3>
                  <p className="text-[17px] leading-relaxed">{s.short}</p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f.title} className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                        <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                        {f.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/logistics/${s.slug}`}
                    className="mt-1 inline-flex items-center gap-1.5 self-start py-1.5 text-[15px] font-semibold text-blue hover:text-ink"
                  >
                    Learn more about {s.navLabel.toLowerCase()} <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="bg-mist">
        <MapSection />
      </div>

      <div className="pt-3">
        <CtaBand />
      </div>
    </>
  );
}
