import Link from "next/link";
import { ArrowUpRight, ChevronRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Photo } from "@/components/photo";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";
import { ButtonLink, Eyebrow, NumberChip, SectionHeading, WhatsAppButton } from "@/components/ui";
import type { PhotoName } from "@/lib/photos";
import type { Commodity, Faq, Feature, GalleryItem } from "@/content/types";
import { MONTHS } from "@/content/commodities";

/* ------------------------------------------------------------------ */
/* Inner-page hero                                                      */
/* ------------------------------------------------------------------ */

export function PageHero({
  image,
  alt,
  eyebrow,
  title,
  lead,
  caption,
  crumbs,
  children,
}: {
  image: PhotoName;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  caption?: string;
  crumbs?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="px-3 pt-3">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink">
        <Photo name={image} alt={alt} fill priority sizes="100vw" className="-z-20 animate-hero-zoom object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/50 to-ink/35" aria-hidden />
        <div className="container-site flex min-h-[540px] flex-col justify-end pb-12 pt-36 md:min-h-[600px] md:pb-16">
          {crumbs && (
            <nav aria-label="Breadcrumb" className="mb-5 animate-fade-up">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/65">
                {crumbs.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                    <Link href={c.href} className="inline-block py-1.5 hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="animate-fade-up">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-4 max-w-3xl animate-fade-up text-[2.4rem] leading-[1.05] font-semibold text-white [animation-delay:80ms] md:text-[3.6rem]">
            {title}
          </h1>
          {lead && (
            <p className="mt-5 max-w-2xl animate-fade-up text-[17px] leading-relaxed text-white/80 [animation-delay:160ms] md:text-lg">
              {lead}
            </p>
          )}
          {children && (
            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">{children}</div>
          )}
        </div>
        {caption && (
          <p className="absolute bottom-4 right-5 hidden max-w-xs text-right text-xs text-white/60 md:block">{caption}</p>
        )}
      </div>
      {crumbs && <JsonLd data={breadcrumbJsonLd(crumbs)} />}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Numbered step cards (inspired by the reference's 01–04 row)         */
/* ------------------------------------------------------------------ */

export function StepCards({ items }: { items: Feature[] }) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((s, i) => (
        <li
          key={s.title}
          className="reveal group flex flex-col gap-5 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-inset ring-transparent transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(23,20,61,0.35)] hover:ring-line"
        >
          <NumberChip n={i + 1} />
          <div className="mt-auto">
            <h3 className="text-[1.15rem] font-semibold leading-snug">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-body">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Feature list                                                         */
/* ------------------------------------------------------------------ */

export function FeatureGrid({ items }: { items: Feature[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
      {items.map((f) => (
        <li key={f.title} className="reveal flex gap-4 border-t border-line py-6">
          <span className="mt-2 size-2 shrink-0 rounded-full bg-gold" aria-hidden />
          <div>
            <h3 className="text-[1.08rem] font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed">{f.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ accordion (native <details>, no JavaScript)                     */
/* ------------------------------------------------------------------ */

export function FaqList({ items, name = "faq" }: { items: Faq[]; name?: string }) {
  return (
    <div className="flex flex-col gap-3">
      {items.map((f, i) => (
        <details
          key={f.q}
          name={name}
          open={i === 0}
          className="reveal group rounded-2xl bg-card ring-1 ring-inset ring-line/60 transition-colors duration-300 open:bg-ink open:ring-ink"
        >
          <summary className="flex cursor-pointer items-center justify-between gap-6 px-5 py-5 text-[15px] font-semibold text-ink group-open:text-white md:px-6">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-ink transition-colors group-open:bg-gold">
              <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </span>
          </summary>
          <p className="px-5 pb-6 text-[15px] leading-relaxed text-white/75 md:px-6">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Call-to-action band                                                  */
/* ------------------------------------------------------------------ */

export function CtaBand({
  title = "Have cargo heading for Dar es Salaam, Mtwara or Tanga?",
  text = "Tell us what's coming, how much, and when the vessel is due. We'll take it from there.",
  image = "bulk-carrier-sea",
  whatsappMessage,
}: {
  title?: string;
  text?: string;
  image?: PhotoName;
  whatsappMessage?: string;
}) {
  return (
    <section className="px-3 pb-3">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink">
        <Photo name={image} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/30" aria-hidden />
        <div className="container-site grid items-end gap-8 py-16 md:grid-cols-[1.5fr_1fr] md:py-24">
          <div className="reveal">
            <h2 className="max-w-xl text-[2rem] leading-[1.1] font-semibold text-white md:text-[2.75rem]">{title}</h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="reveal flex flex-wrap gap-3 md:justify-end">
            <ButtonLink href="/contact" size="lg">
              Get a quote
            </ButtonLink>
            <WhatsAppButton message={whatsappMessage} size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Image tile link                                                      */
/* ------------------------------------------------------------------ */

export function ImageTile({
  href,
  image,
  alt,
  tag,
  title,
  text,
  sizes,
  className = "",
}: {
  href: string;
  image: PhotoName;
  alt: string;
  tag?: string;
  title: string;
  text: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`reveal group relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-ink p-6 md:min-h-[340px] md:p-7 ${className}`}
    >
      <Photo
        name={image}
        alt={alt}
        fill
        sizes={sizes}
        className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/35 to-transparent" aria-hidden />
      <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-gold group-hover:text-ink group-hover:ring-gold">
        <ArrowUpRight className="size-5" aria-hidden />
      </span>
      {tag && (
        <span className="mb-3 self-start rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-md">
          {tag}
        </span>
      )}
      <h3 className="text-[1.4rem] font-semibold leading-tight text-white md:text-[1.6rem]">{title}</h3>
      <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/75">{text}</p>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Commodity cards                                                      */
/* ------------------------------------------------------------------ */

export function CommodityCards({ items, cols = 4 }: { items: Commodity[]; cols?: 3 | 4 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((c) => (
        <li key={c.slug} className="reveal">
          <Link
            href={`/commodities/${c.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-card transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(23,20,61,0.4)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Photo
                name={c.cardImage}
                alt={c.cardAlt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: c.accent }} aria-hidden />
                <h3 className="text-lg font-semibold">{c.name}</h3>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed">{c.short}</p>
              <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-line pt-4 text-[13px]">
                <div>
                  <dt className="text-muted">Port</dt>
                  <dd className="font-semibold text-ink">{c.port}</dd>
                </div>
                <div>
                  <dt className="text-muted">Harvest</dt>
                  <dd className="font-semibold text-ink">{c.season}</dd>
                </div>
              </dl>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Harvest & shipping calendar                                          */
/* ------------------------------------------------------------------ */

export function HarvestCalendar({ items }: { items: Commodity[] }) {
  return (
    <div className="reveal rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-line md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">Harvest &amp; shipping calendar</h3>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-ink" aria-hidden /> Main harvest
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-ink/25" aria-hidden /> Typical shipping window
          </span>
        </div>
      </div>
      {/* Phones: one compact 12-month strip per commodity, no sideways scrolling. */}
      <ul className="mt-6 flex flex-col gap-5 md:hidden">
        {items.map((c) => {
          const names = (idx: number[]) =>
            MONTHS.filter((_, i) => idx.includes(i)).join(", ");
          return (
            <li key={c.slug} className="border-t border-line pt-4">
              <p className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                <span className="size-2.5 shrink-0 rounded-full" style={{ background: c.accent }} aria-hidden />
                {c.name}
              </p>
              <p className="sr-only">
                Main harvest: {names(c.harvest)}. Typical shipping window: {names(c.shipping)}.
              </p>
              <div className="mt-3 grid grid-cols-12 gap-[3px]" aria-hidden>
                {MONTHS.map((m, i) => {
                  const h = c.harvest.includes(i);
                  const s = c.shipping.includes(i);
                  return (
                    <div key={m} className="flex flex-col items-center gap-1">
                      <span className="h-2 w-full rounded-full" style={{ background: h ? c.accent : "var(--color-mist)" }} />
                      <span
                        className="h-2 w-full rounded-full"
                        style={{ background: s ? `color-mix(in srgb, ${c.accent} 30%, white)` : "var(--color-mist)" }}
                      />
                      <span className="mt-0.5 text-[12px] font-medium text-muted">{m[0]}</span>
                    </div>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[620px] border-separate border-spacing-0 text-[13px]">
          <caption className="sr-only">Indicative harvest and shipping months per commodity</caption>
          <thead>
            <tr>
              <th scope="col" className="w-36 pb-3 text-left font-medium text-muted">
                <span className="sr-only">Commodity</span>
              </th>
              {MONTHS.map((m) => (
                <th key={m} scope="col" className="pb-3 text-center font-medium text-muted">
                  {m}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((c) => (
              <tr key={c.slug}>
                <th scope="row" className="border-t border-line py-3 pr-3 text-left font-semibold text-ink">
                  <span className="flex items-center gap-2">
                    <span className="size-2.5 shrink-0 rounded-full" style={{ background: c.accent }} aria-hidden />
                    {c.name}
                  </span>
                </th>
                {MONTHS.map((m, i) => {
                  const h = c.harvest.includes(i);
                  const s = c.shipping.includes(i);
                  return (
                    <td key={m} className="border-t border-line px-0.5 py-3">
                      <span className="sr-only">{[h && "harvest", s && "shipping"].filter(Boolean).join(", ") || "none"}</span>
                      <span className="flex flex-col gap-1" aria-hidden>
                        <span className="h-2 rounded-full" style={{ background: h ? c.accent : "transparent" }} />
                        <span
                          className="h-2 rounded-full"
                          style={{ background: s ? `color-mix(in srgb, ${c.accent} 30%, white)` : "transparent" }}
                        />
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[13px] text-muted">
        Indicative. Timing varies by season and region; we confirm availability when you order.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Where we work (map)                                                  */
/* ------------------------------------------------------------------ */

export function MapSection() {
  const legend = [
    { color: "#c4841a", label: "Cashew nuts" },
    { color: "#2a9fdc", label: "Pigeon peas" },
    { color: "#dd6788", label: "Chickpeas" },
    { color: "#3d9a5f", label: "Soybeans" },
  ];
  return (
    <section className="py-20 md:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Where we work"
            title="Three ports, and the regions that feed them."
            text="Coal storage and clearing, and cashew exports, go through Mtwara. Pigeon peas, chickpeas, soybeans and general cargo move through Dar es Salaam, and we clear cargo through Tanga too."
          />
          <ul className="reveal grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] sm:grid-cols-4">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2.5">
                <span className="size-3 shrink-0 rounded-full" style={{ background: l.color }} aria-hidden />
                {l.label}
              </li>
            ))}
          </ul>
          <div className="reveal grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-card p-5">
              <p className="text-[13px] font-semibold text-blue">Mtwara Port</p>
              <p className="mt-1 text-[15px] text-ink">Coal storage &amp; clearing, cashew exports, Marinetech Yard</p>
            </div>
            <div className="rounded-2xl bg-card p-5">
              <p className="text-[13px] font-semibold text-blue">Dar es Salaam Port</p>
              <p className="mt-1 text-[15px] text-ink">Head office, pulses, soybeans and cargo clearing</p>
            </div>
            <div className="rounded-2xl bg-card p-5">
              <p className="text-[13px] font-semibold text-blue">Tanga Port</p>
              <p className="mt-1 text-[15px] text-ink">Clearing &amp; forwarding for all types of cargo</p>
            </div>
          </div>
        </div>
        <div className="reveal overflow-hidden rounded-[var(--radius-panel)] bg-mist">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
          <img
            src="/map/tz.svg"
            alt="Map of Tanzania showing growing regions for cashew, pigeon peas, chickpeas and soybeans, and routes to Dar es Salaam, Mtwara and Tanga ports"
            width={1400}
            height={1160}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Photo gallery                                                        */
/* ------------------------------------------------------------------ */

export function Gallery({ items, portrait = false }: { items: GalleryItem[]; portrait?: boolean }) {
  // Five photos: one large feature plus four small. Otherwise an even grid.
  const featured = items.length === 5;
  const cols = featured ? "sm:grid-cols-2 lg:grid-cols-4" : items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  return (
    <ul className={`grid gap-4 ${cols}`}>
      {items.map((g, i) => {
        const big = featured && i === 0;
        return (
        <li key={g.name} className={`reveal ${big ? "sm:col-span-2 lg:row-span-2" : ""}`}>
          <figure className="flex h-full flex-col gap-3">
            <div
              className={`relative overflow-hidden rounded-[var(--radius-card)] bg-mist ${
                big ? "aspect-[4/3] lg:aspect-auto lg:min-h-[460px] lg:flex-1" : portrait ? "aspect-[4/5] sm:aspect-[3/4]" : "aspect-[4/3]"
              }`}
            >
              <Photo
                name={g.name}
                alt={g.alt}
                fill
                sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover"
              />
            </div>
            {g.caption && <figcaption className="text-[13px] leading-snug text-muted">{g.caption}</figcaption>}
          </figure>
        </li>
        );
      })}
    </ul>
  );
}
