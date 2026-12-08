import type { Metadata } from "next";
import { ButtonLink, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CommodityCards, CtaBand, HarvestCalendar, MapSection, PageHero, StepCards } from "@/components/sections";
import { commodities } from "@/content/commodities";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tanzanian Commodities for Export",
  description:
    "Buy Tanzanian cashew nuts, pigeon peas, chickpeas and soybeans, sourced from the main growing regions, graded and shipped via Mtwara and Dar es Salaam.",
  path: "/commodities",
});

const howWeWork = [
  { title: "Source", text: "We buy from farmers, cooperatives and aggregators in the main growing regions." },
  { title: "Inspect & grade", text: "We check moisture and quality, and record each lot." },
  { title: "Aggregate & store", text: "We dry, bag and stack produce in secure warehouses." },
  { title: "Document & clear", text: "We prepare permits, certificates and customs entries." },
  { title: "Haul to port", text: "Produce goes to port and we supervise container stuffing." },
  { title: "Ship to buyer", text: "We book sea freight and keep you updated until arrival." },
];

export default function CommoditiesPage() {
  return (
    <>
      <PageHero
        image="cashew-tree"
        alt="Cashew apples ripening on a tree under a blue sky"
        eyebrow="Commodities"
        title="Tanzanian crops for buyers around the world."
        lead="We trade four commodities in strong global demand: cashew nuts, pigeon peas, chickpeas and soybeans. Our business is built to grow across all cash crops."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Commodities", href: "/commodities" },
        ]}
      >
        <ButtonLink href="/contact?service=Buy%20commodities" size="lg">
          Request an offer
        </ButtonLink>
        <WhatsAppButton size="lg" message="Hello Marine Tech, I'd like an offer for " />
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we trade"
            title="Graded, traceable produce, shipped through Tanzania's ports."
            text="Specifications are indicative and agreed for each contract. Final quality is confirmed for each lot and can be verified by independent inspection."
          />
          <div className="mt-12">
            <CommodityCards items={commodities} />
          </div>
          <div className="mt-6">
            <HarvestCalendar items={commodities} />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="How we work"
            title="Source it right, store it right, ship it right."
            text="Every lot goes through the same six steps from the farm gate to the vessel."
          />
          <div className="mt-10">
            <StepCards items={howWeWork} />
          </div>
        </div>
      </section>

      {/* Buyers and sellers */}
      <section className="pb-20 md:pb-28">
        <div className="container-site grid gap-4 md:grid-cols-2">
          <div className="reveal flex flex-col gap-4 rounded-[var(--radius-panel)] bg-ink p-8 md:p-10">
            <p className="text-[13px] font-semibold text-gold">For buyers</p>
            <h3 className="text-[1.6rem] leading-tight font-semibold text-white">Looking to buy from Tanzania?</h3>
            <p className="text-[15px] leading-relaxed text-white/75">
              Tell us the commodity, quantity, destination port and timing. We&apos;ll confirm availability, quality and
              price.
            </p>
            <div className="mt-2">
              <ButtonLink href="/contact?service=Buy%20commodities">Request an offer</ButtonLink>
            </div>
          </div>
          <div className="reveal flex flex-col gap-4 rounded-[var(--radius-panel)] bg-gold-soft p-8 md:p-10">
            <p className="text-[13px] font-semibold text-gold-deep">For farmers &amp; aggregators</p>
            <h3 className="text-[1.6rem] leading-tight font-semibold">Have crops to sell?</h3>
            <p className="text-[15px] leading-relaxed">
              We buy at fair prices, with quality checks at the point of purchase. Tell us what you have, where, and how
              much.
            </p>
            <div className="mt-2">
              <WhatsAppButton variant="ink" message="Hello Marine Tech, I have crops to sell: ">
                Sell to us on WhatsApp
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-mist">
        <MapSection />
      </div>

      <div className="pt-3">
        <CtaBand
          title="Ready to place an order?"
          text="Send us your requirements and we'll come back with availability, specifications and a price."
          image="ship-tugs"
          whatsappMessage="Hello Marine Tech, I'd like an offer for "
        />
      </div>
    </>
  );
}
