import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { QuoteForm, QuoteFormFromParams } from "./quote-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Quotes",
  description:
    "Request a quote on WhatsApp +255 716 349 630 for clearing and forwarding, coal storage at Mtwara, warehousing or Tanzanian commodities.",
  path: "/contact",
});

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.phone,
    href: whatsappLink("Hello Marine Tech, "),
    note: "Quotes & fastest reply",
    external: true,
  },
  { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref, note: "Speak to our team" },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "For documents & specs" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="ship-berth-aerial"
        alt="Aerial view of a cargo ship at a berth beside gantry cranes"
        eyebrow="Contact & quotes"
        title="Let's move your cargo."
        lead="Tell us what you're moving, buying or selling. Every quote request comes to us on WhatsApp, so you get a quick, direct reply."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      <section className="py-16 md:py-24">
        <div className="container-site grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div className="rounded-[var(--radius-panel)] bg-mist p-2 md:p-3">
            <Suspense fallback={<QuoteForm />}>
              <QuoteFormFromParams />
            </Suspense>
          </div>

          <aside className="flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-semibold">Prefer to talk?</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {channels.map((c) => (
                  <li key={`${c.label}-${c.value}`}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-2xl bg-card p-4 transition-colors hover:bg-mist"
                    >
                      <span
                        className={`grid size-12 shrink-0 place-items-center rounded-xl ${
                          c.label === "WhatsApp" ? "bg-[#25d366] text-white" : "bg-ink text-white"
                        }`}
                      >
                        <c.icon className="size-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] text-muted">
                          {c.label} · {c.note}
                        </span>
                        <span className="block truncate font-semibold text-ink">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div id="offices" className="scroll-mt-24">
              <h2 className="text-xl font-semibold">Where to find us</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {site.offices.map((o) => (
                  <li key={o.name} className="flex gap-3.5 border-t border-line pt-4">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-blue" aria-hidden />
                    <div>
                      <p className="font-semibold text-ink">{o.name}</p>
                      <p className="text-[15px]">{o.detail}</p>
                      <p className="mt-0.5 text-[13px] text-muted">{o.note}</p>
                      {"phone" in o && (
                        <a href={o.phoneHref} className="mt-1 inline-block text-[15px] font-semibold text-blue hover:underline">
                          {o.phone}
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div id="careers" className="scroll-mt-24 rounded-2xl bg-card p-5">
              <h2 className="text-xl font-semibold">Careers at Marine Tech International</h2>
              <p className="mt-3 text-[15px] leading-relaxed">
                All official recruitment and job vacancies at Marine Tech International are announced here on our
                official website. Please ignore{" "}
                <a href="https://www.cvchapchap.com" className="text-inherit no-underline hover:underline">
                  job offers
                </a>{" "}
                or requests for payment from any other source.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
