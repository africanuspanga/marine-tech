import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Open to every search engine and AI assistant: the whole site is public company information.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
