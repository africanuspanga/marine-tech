import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileCheck2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Photo } from "@/components/photo";
import { HeroVideo } from "@/components/hero-video";
import { JsonLd, faqJsonLd } from "@/components/json-ld";
import { ButtonLink, Eyebrow, SectionHeading, WhatsAppButton } from "@/components/ui";
import { CommodityCards, CtaBand, FaqList, ImageTile, MapSection, StepCards } from "@/components/sections";
import { commodities } from "@/content/commodities";
import { chainSteps, credentials, homeFaqs, whyUs } from "@/content/company";
import { site } from "@/content/site";

const whyIcons = [MapPin, FileCheck2, MessageCircle];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="px-3 pt-3">
        <div className="relative isolate flex min-h-[640px] overflow-hidden rounded-[var(--radius-panel)] bg-ink md:min-h-[740px] lg:h-[calc(100svh-1.5rem)] lg:max-h-[880px]">
          {/* Phones: text sits low over a portrait video, so darken from the bottom. Wider: from the left. */}
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/25 md:bg-linear-to-r md:from-ink/80 md:via-ink/35 md:to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-2/5 bg-linear-to-t from-ink/70 to-transparent md:block" aria-hidden />

          <div className="container-site flex flex-col justify-end gap-10 pb-20 pt-32 md:justify-between md:pb-8 md:pt-40">
            <div className="max-w-3xl">
              <div className="animate-fade-up">
                <Eyebrow tone="light">Tanzanian trade &amp; logistics · Since 2017</Eyebrow>
              </div>
              <h1 className="mt-5 animate-fade-up text-[3rem] leading-[1] font-semibold tracking-[-0.03em] text-white [animation-delay:80ms] sm:text-[3.6rem] md:text-[4.6rem] lg:text-[5.3rem]">
                {site.headline}
              </h1>
              <p className="mt-6 max-w-lg animate-fade-up text-[17px] leading-relaxed text-white/85 [animation-delay:160ms] md:text-lg">
                Crop exports, storage, and clearing &amp; forwarding through Dar es Salaam, Mtwara and Tanga.
              </p>
              <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
                <ButtonLink href="/contact" size="lg">
                  Get a quote
                </ButtonLink>
                <WhatsAppButton size="lg" message="Hello Marine Tech, I'd like a quote for " />
              </div>
            </div>

            <a
              href="#intro"
              aria-label="Scroll to the next section"
              className="hidden size-14 shrink-0 place-items-center rounded-full text-white ring-1 ring-inset ring-white/40 transition-colors hover:bg-white/10 md:grid"
            >
              <ArrowDown className="size-5" />
            </a>
          </div>
          {/* Background video + scene names. After the text in the DOM, behind it on screen. */}
          <HeroVideo />
        </div>
      </section>

      {/* Intro, key facts and the four steps */}
      <section id="intro" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
            <div className="flex flex-col gap-10 md:gap-12">
              <SectionHeading
                eyebrow="Marine Tech International"
                title="Commodities and logistics, handled by one accountable team."
                text="We buy and export Tanzania's cash crops, store produce and coal until it ships, and clear and forward any cargo through Dar es Salaam, Mtwara and Tanga."
              />
              {/* Key facts: a 2x2 grid with dividers, so the figures never run together. */}
              <dl className="reveal grid border-t border-line sm:grid-cols-2">
                {[
                  { k: "100,000", v: "tonnes we ship every year" },
                  { k: "200,000", v: "tonnes we help ship every year" },
                  { k: "3 ports", v: "Dar es Salaam, Mtwara and Tanga" },
                  { k: "2017", v: "Registered in Tanzania" },
                ].map((f) => (
                  <div
                    key={f.k}
                    className="flex items-baseline gap-4 border-b border-line py-4 sm:flex-col sm:gap-2 sm:py-6 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5 sm:[&:nth-child(n+3)]:border-b-0 sm:[&:nth-child(n+3)]:pb-0"
                  >
                    <dt className="order-2 text-[13px] leading-snug text-muted">{f.v}</dt>
                    <dd className="order-1 w-28 shrink-0 font-display text-[1.6rem] leading-none font-semibold tracking-tight text-ink sm:w-auto md:text-[1.9rem] xl:text-[2.1rem]">
                      {f.k}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="reveal flex flex-col gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-panel)] lg:aspect-square">
                <Photo
                  name="cashew-hold-loading"
                  alt="Workers in hi-vis vests stowing a wall of jute bags of cashew nuts inside a ship's hold"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <figcaption className="text-[13px] text-muted">Bagged cashew being stowed in a ship&apos;s hold</figcaption>
            </figure>
          </div>

          <div className="mt-16 md:mt-20">
            <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-xl font-semibold md:text-2xl">Source, store, clear, ship: one team for every step.</h3>
              <Link
                href="/logistics"
                className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-blue hover:text-ink"
              >
                All logistics services <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <StepCards items={chainSteps} />
          </div>
        </div>
      </section>

      {/* Credentials strip (in place of client logos) */}
      <section aria-label="Registration and licences" className="border-y border-line">
        <div className="container-site flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-10">
          <p className="flex shrink-0 items-center gap-2 text-[13px] font-semibold text-ink">
            <ShieldCheck className="size-4.5 text-blue" /> Registered &amp; licensed
          </p>
          <ul className="grid flex-1 grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:flex lg:justify-between">
            {credentials.map((c) => (
              <li key={c.detail} className="flex flex-col">
                <span className="font-display text-[15px] font-bold tracking-tight text-ink">{c.label}</span>
                <span className="text-[12px] text-muted">{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="What we do"
            title="Logistics for cargo owners. Quality crops for buyers."
            text="Use one service or let us handle the whole chain, from the stockpile or the farm to the ship."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            <ImageTile
              className="lg:col-span-7"
              href="/logistics/coal-yard-mtwara"
              image="coal-shiploader"
              alt="A conveyor ship loader pouring coal into a bulk carrier at a port"
              tag="Logistics"
              title="Coal Yard & Port Services"
              text="Storage near Mtwara Port while you wait for the vessel, plus clearing and loading coordination."
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <ImageTile
              className="lg:col-span-5"
              href="/logistics/clearing-forwarding"
              image="docs-desk"
              alt="Shipping documents and a stamped certificate on a desk with port cranes outside"
              tag="Logistics"
              title="Clearing & Forwarding"
              text="Customs, permits and port work for any cargo, in Dar es Salaam, Mtwara and Tanga."
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <ImageTile
              className="lg:col-span-5"
              href="/logistics/warehousing"
              image="warehouse-bags"
              alt="Tall stacks of bagged produce in a warehouse"
              tag="Logistics"
              title="Warehousing"
              text="Clean, dry, well-stacked storage that protects crop quality."
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <ImageTile
              className="lg:col-span-7"
              href="/commodities"
              image="cashew-apple"
              alt="A ripe cashew apple and nut on the tree"
              tag="Commodities"
              title="Crop Sourcing & Export"
              text="Cashew nuts, pigeon peas, chickpeas and soybeans, bought at source, graded and shipped."
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
          <Link
            href="/logistics/consultation"
            className="reveal group mt-4 flex flex-col justify-between gap-3 rounded-[var(--radius-card)] bg-card px-6 py-5 transition-colors hover:bg-mist sm:flex-row sm:items-center"
          >
            <span>
              <span className="font-display text-lg font-semibold text-ink">Consultation</span>
              <span className="ml-0 block text-[15px] sm:ml-3 sm:inline">
                Advice on routes, permits, sourcing and timing before you commit.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-blue group-hover:text-ink">
              Learn more <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="px-3">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-ink">
          <Photo name="mtwara-coal-trucks" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-55" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/40" aria-hidden />
          <div className="container-site grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="flex flex-col gap-8">
              <SectionHeading
                tone="light"
                eyebrow="Why Marinetech"
                title="A team on the ground at the port, not on a phone far away."
                text="We're a Tanzanian company with our own yard at Mtwara, licensed clearing teams across all three ports and direct links to the growing regions."
              />
              <div className="reveal">
                <ButtonLink href="/about" variant="white">
                  About the company
                </ButtonLink>
              </div>
            </div>
            <ul className="flex flex-col gap-4">
              {whyUs.map((w, i) => {
                const Icon = whyIcons[i];
                return (
                  <li
                    key={w.title}
                    className={`reveal flex gap-5 rounded-[var(--radius-card)] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] lg:max-w-md ${
                      i === 1 ? "lg:ml-auto" : i === 2 ? "lg:ml-8" : ""
                    }`}
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold text-ink">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="text-[1.08rem] font-semibold">{w.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed">{w.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Commodities */}
      <section className="py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Commodities"
              title="Tanzanian crops, sourced right and stored right."
              text="We buy from farmers, cooperatives and aggregators in the main growing regions, check every lot, and ship graded, traceable produce."
            />
            <ButtonLink href="/commodities" variant="outline" className="reveal">
              All commodities
            </ButtonLink>
          </div>
          <div className="mt-12">
            <CommodityCards items={commodities} />
          </div>
        </div>
      </section>

      <div className="bg-mist">
        <MapSection />
      </div>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col gap-8">
            <SectionHeading
              eyebrow="Questions"
              title="The questions we hear most."
              text="Something else on your mind? Call or WhatsApp us; we answer quickly."
            />
            <div className="reveal relative hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] lg:block">
              <Photo
                name="coal-shiploader-2"
                alt="A conveyor ship loader filling the hold of a bulk carrier with coal"
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
