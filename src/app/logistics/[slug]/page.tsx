import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { Photo } from "@/components/photo";
import { ButtonLink, Eyebrow, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CtaBand, FaqList, FeatureGrid, Gallery, ImageTile, PageHero, StepCards } from "@/components/sections";
import { getService, services } from "@/content/logistics";
import { JsonLd, faqJsonLd, serviceJsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/logistics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle ?? s.navLabel, description: s.metaDescription, path: `/logistics/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/logistics/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug);
  const quoteHref = `/contact?service=${encodeURIComponent(s.quoteService)}`;
  const waMessage = `Hello Marine Tech, I'm interested in ${s.navLabel.toLowerCase()}. `;

  return (
    <>
      <PageHero
        image={s.heroImage}
        alt={s.heroAlt}
        eyebrow={s.eyebrow}
        title={s.title}
        lead={s.lead}
        caption={s.heroCaption}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Logistics", href: "/logistics" },
          { label: s.navLabel, href: `/logistics/${s.slug}` },
        ]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Get a quote
        </ButtonLink>
        <WhatsAppButton size="lg" message={waMessage} />
      </PageHero>

      {/* Intro */}
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="reveal flex flex-col gap-5">
            <Eyebrow>Overview</Eyebrow>
            <h2 className="text-[1.5rem] leading-[1.2] font-semibold md:text-[1.85rem]">{s.short}</h2>
            {s.intro.map((p) => (
              <p key={p} className="text-[17px] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)]">
            <Photo name={s.cardImage} alt={s.cardAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* A typical client situation */}
      {s.story && (
        <section className="px-3">
          <div className="rounded-[var(--radius-panel)] bg-mist">
            <div className="container-site grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:items-center">
              <div className="reveal">
                <Eyebrow>{s.story.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-[2rem] leading-[1.1] font-semibold md:text-[2.75rem]">{s.story.title}</h2>
              </div>
              <div className="reveal flex flex-col gap-4 border-l-4 border-gold pl-6 md:pl-8">
                {s.story.text.map((p) => (
                  <p key={p} className="text-[17px] leading-relaxed text-ink/80 md:text-lg">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow={s.navLabel} title={s.featuresTitle} />
          <div className="mt-10">
            <FeatureGrid items={s.features} />
          </div>

          {s.chips && (
            <div className="reveal mt-12 rounded-[var(--radius-card)] bg-card p-6 md:p-8">
              <h3 className="text-lg font-semibold">{s.chips.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {s.chips.items.map((c) => (
                  <li key={c} className="rounded-full bg-white px-4 py-2 text-[14px] font-medium text-ink ring-1 ring-line">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {s.note && (
            <div className="reveal mt-6 flex gap-4 rounded-[var(--radius-card)] p-6 ring-1 ring-line md:p-8">
              <Info className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden />
              <div>
                <h3 className="text-lg font-semibold">{s.note.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed">{s.note.text}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Steps */}
      {s.steps && (
        <section className="pb-20 md:pb-28">
          <div className="container-site">
            <SectionHeading eyebrow="How it works" title={s.steps.title} text={s.steps.intro} />
            <div className="mt-10">
              <StepCards items={s.steps.items} />
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {s.gallery && (
        <section className="pb-20 md:pb-28">
          <div className="container-site">
            <SectionHeading eyebrow="On site" title={s.galleryTitle ?? "Where your stock is kept."} />
            <div className="mt-10">
              <Gallery items={s.gallery} portrait={s.galleryPortrait} />
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {s.faqs && (
        <section className="pb-20 md:pb-28">
          <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.25fr]">
            <SectionHeading eyebrow="Questions" title="Good to know." />
            <FaqList items={s.faqs} name={`faq-${s.slug}`} />
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="bg-mist py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="More logistics" title="Other ways we can help." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <ImageTile
                key={o.slug}
                href={`/logistics/${o.slug}`}
                image={o.cardImage}
                alt={o.cardAlt}
                title={o.navLabel}
                text={o.short}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      <div className="pt-3">
        <CtaBand title={s.ctaTitle} text={s.ctaText} whatsappMessage={waMessage} />
      </div>
      <JsonLd
        data={serviceJsonLd({
          name: s.navLabel,
          description: s.metaDescription,
          path: `/logistics/${s.slug}`,
          areaServed: s.areaServed,
        })}
      />
      {s.faqs && <JsonLd data={faqJsonLd(s.faqs)} />}
    </>
  );
}
