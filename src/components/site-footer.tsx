import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { commoditiesNav, logisticsNav, site, whatsappLink } from "@/content/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="px-3 pb-3">
      <div className="overflow-hidden rounded-[var(--radius-panel)] bg-ink text-white">
        <div className="container-site grid gap-12 py-14 md:py-16 lg:grid-cols-[1.1fr_2fr]">
          <div className="flex flex-col gap-6">
            <Image src="/brand/logo-white-480.png" alt={site.name} width={196} height={40} unoptimized className="h-9 w-auto self-start" />
            <p className="max-w-sm text-[15px] leading-relaxed text-white/70">
              Tanzanian crops for buyers around the world, plus storage and clearing &amp; forwarding through Dar es Salaam,
              Mtwara and Tanga.
            </p>
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-gold">{site.tagline.toUpperCase()}</p>
            <ul className="flex flex-col gap-3 text-[15px]">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-3 py-1.5 text-white/85 hover:text-white">
                  <Phone className="size-4 text-gold" /> Call {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 py-1.5 text-white/85 hover:text-white"
                >
                  <MessageCircle className="size-4 text-gold" /> WhatsApp {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 py-1.5 text-white/85 hover:text-white">
                  <Mail className="size-4 text-gold" /> {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-8">
            <FooterCol title="Logistics" links={logisticsNav.map((l) => ({ label: l.label, href: l.href }))} />
            <FooterCol title="Commodities" links={commoditiesNav.map((l) => ({ label: l.label, href: l.href }))} />
            <FooterCol
              title="Company"
              links={[
                { label: "About us", href: "/about" },
                { label: "Licences", href: "/about#licences" },
                { label: "Get a quote", href: "/contact" },
                { label: "Contact", href: "/contact#offices" },
              ]}
            />
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-semibold text-white">Offices</h3>
              <ul className="mt-4 flex flex-col gap-4">
                {site.offices.map((o) => (
                  <li key={o.name} className="flex gap-2.5 text-[14px] leading-snug">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>
                      <span className="block font-medium text-white/90">{o.name}</span>
                      <span className="text-white/60">{o.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          {/* Extra bottom padding on phones keeps the text clear of the floating WhatsApp button. */}
          <div className="container-site flex flex-col gap-3 pb-24 pt-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between md:pb-6">
            <p>
              © <CurrentYear /> {site.legalName}. Incorporated in Tanzania, No. {site.registration.incorporationNo}.
            </p>
            <p>TIN {site.registration.tin} · Dar es Salaam &amp; Mtwara</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1 text-[14px] text-white/65 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
