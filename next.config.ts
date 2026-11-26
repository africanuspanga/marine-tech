import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Hero video and posters: re-rendered rarely, so let browsers keep them for a day.
      { source: "/video/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  async redirects() {
    // The site lives on www. (Also set "redirect to www" on the domain in Vercel.)
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "marinetech.co.tz" }],
        destination: "https://www.marinetech.co.tz/:path*",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Photos are pre-built by scripts/optimize-images.mjs into public/img.
    // The custom loader only points next/image at those files, so no image is
    // ever optimised on Vercel at request time.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Keep in sync with WIDTHS in scripts/optimize-images.mjs
    deviceSizes: [640, 960, 1280, 1920, 2560],
    imageSizes: [320, 480],
  },
};

export default nextConfig;
