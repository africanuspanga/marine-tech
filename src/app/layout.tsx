import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { JsonLd, siteJsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const defaultTitle = `${site.name} | Crop Exports & Logistics in Tanzania`;

export const metadata: Metadata = {
  ...pageMetadata({ socialTitle: defaultTitle, description: site.description, path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "business",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: "#17143d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        {/* Floating WhatsApp: the icon itself is the button, edge to edge, nothing behind it. */}
        <a
          href={whatsappLink("Hello Marine Tech, I'd like to ask about ")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with us on WhatsApp, ${site.phone}`}
          className="fixed bottom-4 right-4 z-40 block size-14 rounded-full transition-transform duration-200 hover:scale-105 md:bottom-5 md:right-5 md:size-16"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- small static icon */}
          <img src="/brand/whatsapp.png" alt="" width={64} height={64} className="block size-full" />
        </a>
        <JsonLd data={siteJsonLd()} />
      </body>
    </html>
  );
}
