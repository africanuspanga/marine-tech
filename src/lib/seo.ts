import type { Metadata } from "next";
import { site } from "@/content/site";

const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

/**
 * Page metadata with a canonical URL, Open Graph and Twitter tags.
 * Next.js replaces (not merges) `openGraph` per page, so every page sets the full set here.
 */
export function pageMetadata({
  title,
  socialTitle,
  description,
  path,
}: {
  /** The <title>; the layout adds " | Marine Tech International". */
  title?: string;
  /** Title for link previews, when it should differ from `title`. */
  socialTitle?: string;
  description: string;
  path: string;
}): Metadata {
  const ogTitle = socialTitle ?? (title ? `${title} | ${site.name}` : site.name);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_GB",
      url: path,
      title: ogTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [OG_IMAGE.url] },
  };
}
