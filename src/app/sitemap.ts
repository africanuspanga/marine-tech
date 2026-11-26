import type { MetadataRoute } from "next";
import { commodities } from "@/content/commodities";
import { services } from "@/content/logistics";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/logistics",
    ...services.map((s) => `/logistics/${s.slug}`),
    "/commodities",
    ...commodities.map((c) => `/commodities/${c.slug}`),
    "/about",
    "/contact",
  ];
  return paths.map((p) => ({
    url: `${site.url}${p === "/" ? "" : p}`,
    lastModified: site.lastUpdated,
    changeFrequency: "yearly",
    priority: p === "/" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
