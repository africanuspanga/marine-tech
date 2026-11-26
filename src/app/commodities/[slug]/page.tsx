import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor, CalendarDays, MapPin, Package } from "lucide-react";
import { Photo } from "@/components/photo";
import { ButtonLink, Eyebrow, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CommodityCards, CtaBand, HarvestCalendar, PageHero } from "@/components/sections";
import { commodities, getCommodity } from "@/content/commodities";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return commodities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/commodities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCommodity(slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.name} from Tanzania`, description: c.metaDescription, path: `/commodities/${c.slug}` });
}

export default async function CommodityPage({ params }: PageProps<"/commodities/[slug]">) {
  const { slug } = await params;
  const c = getCommodity(slug);
  if (!c) notFound();

  const others = commodities.filter((x) => x.slug !== c.slug);
  const waMessage = `Hello Marine Tech, I'd like an offer for ${c.name.toLowerCase()}. Quantity: , destination: `;
  const facts = [
    { icon: MapPin, label: "Main origins", value: c.origins.join(", ") },
    { icon: CalendarDays, label: "Main harvest", value: c.season },
    { icon: Package, label: "Packing", value: c.packing },
    { icon: Anchor, label: "Export port", value: c.port },
  ];

  return (
    <>
      <PageHero
        image={c.heroImage}
        alt={c.heroAlt}
        eyebrow={`Commodities · Export via ${c.port}`}
        title={c.name}
        lead={c.lead}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Commodities", href: "/commodities" },
          { label: c.name, href: `/commodities/${c.slug}` },
        ]}
      >
        <ButtonLink href={`/contact?service=Buy%20commodities&commodity=${encodeURIComponent(c.name)}`} size="lg">
          Request an offer
        </ButtonLink>
        <WhatsAppButton size="lg" message={waMessage} />
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-8">
            <div className="reveal flex flex-col gap-5">
              <Eyebrow>Overview</Eyebrow>
              <h2 className="text-[1.9rem] leading-[1.12] font-semibold md:text-[2.4rem]">
                {c.name}
                {c.latin && <span className="font-normal text-muted"> ({c.latin})</span>}
              </h2>
              {c.intro.map((p) => (
                <p key={p} className="text-[17px] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <dl className="reveal grid gap-3 sm:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="flex gap-4 rounded-2xl bg-card p-5">
                  <f.icon className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden />
                  <div>
                    <dt className="text-[13px] text-muted">{f.label}</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="reveal rounded-[var(--radius-card)] bg-ink p-6 text-white md:p-8">
              <h3 className="text-lg font-semibold text-white">Indicative specification</h3>
              <table className="mt-4 w-full text-[15px]">
                <tbody>
                  {c.specs.map((s) => (
                    <tr key={s.label} className="border-t border-white/10">
                      <th scope="row" className="py-3 pr-4 text-left font-normal text-white/70">
                        {s.label}
                      </th>
                      <td className="py-3 text-right font-semibold">{s.value}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-white/10">
                    <th scope="row" className="py-3 pr-4 text-left font-normal text-white/70">
                      Packing
                    </th>
                    <td className="py-3 text-right font-semibold">{c.packing}</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-4 text-[13px] leading-relaxed text-white/55">
                Indicative only. Final quality is confirmed for each lot and can be verified by independent inspection.
              </p>
            </div>
          </div>

          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] lg:sticky lg:top-28 lg:aspect-[4/5] lg:self-start">
            <Photo name={c.secondImage} alt={c.secondAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <HarvestCalendar items={[c]} />
        </div>
      </section>

      <section className="bg-mist py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Also available" title="Our other commodities." />
          <div className="mt-10">
            <CommodityCards items={others} cols={3} />
          </div>
        </div>
      </section>

      <div className="pt-3">
        <CtaBand
          title={`Looking to buy ${c.name.toLowerCase()}?`}
          text="Tell us the quantity, destination port and timing. We'll confirm availability, specification and price."
          image="ship-tugs"
          whatsappMessage={waMessage}
        />
      </div>
    </>
  );
}
