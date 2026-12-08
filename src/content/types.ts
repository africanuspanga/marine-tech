import type { PhotoName } from "@/lib/photos";

export type Feature = { title: string; text: string };
export type Faq = { q: string; a: string };
export type GalleryItem = { name: PhotoName; alt: string; caption?: string };

export type Service = {
  slug: string;
  title: string;
  eyebrow: string;
  navLabel: string;
  /** <title> when it should say more than the nav label (keywords people search for). */
  seoTitle?: string;
  /** Where the service is offered, for structured data. */
  areaServed: string[];
  short: string;
  metaDescription: string;
  heroImage: PhotoName;
  heroAlt: string;
  heroCaption?: string;
  cardImage: PhotoName;
  cardAlt: string;
  lead: string;
  intro: string[];
  story?: { eyebrow: string; title: string; text: string[] };
  featuresTitle: string;
  features: Feature[];
  steps?: { title: string; intro?: string; items: Feature[] };
  chips?: { title: string; items: string[] };
  note?: { title: string; text: string };
  gallery?: GalleryItem[];
  galleryTitle?: string;
  /** Tall phone photos: show the gallery as portrait tiles instead of 4:3. */
  galleryPortrait?: boolean;
  faqs?: Faq[];
  ctaTitle: string;
  ctaText: string;
  quoteService: string;
};

export type Spec = { label: string; value: string };

export type Commodity = {
  slug: string;
  name: string;
  latin?: string;
  short: string;
  metaDescription: string;
  heroImage: PhotoName;
  heroAlt: string;
  cardImage: PhotoName;
  cardAlt: string;
  secondImage: PhotoName;
  secondAlt: string;
  lead: string;
  intro: string[];
  origins: string[];
  port: string;
  season: string;
  packing: string;
  specs: Spec[];
  /** Month indexes, 0 = January. Indicative, from the company profile. */
  harvest: number[];
  shipping: number[];
  accent: string;
};
