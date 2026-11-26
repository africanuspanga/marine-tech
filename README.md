# Marine Tech International website

Next.js 16 (App Router, TypeScript, Tailwind CSS 4), deployed on Vercel. Every page is pre-rendered.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
pnpm lint
```

## Where things live

| What | File |
| --- | --- |
| Company facts, headline, phone/WhatsApp, email, offices, navigation | `src/content/site.ts` |
| Logistics services (coal yard, clearing, warehousing, consultation) | `src/content/logistics.ts` |
| Commodities, specs and harvest calendar | `src/content/commodities.ts` |
| Vision, values, licences, homepage FAQs | `src/content/company.ts` |
| Brand colours, fonts, spacing | `src/app/globals.css` (`@theme`) |
| Shared sections (hero, tiles, FAQ, CTA, map, calendar) | `src/components/sections.tsx` |
| Quote form (sends to WhatsApp) | `src/app/contact/` |
| Hero video (component / build script) | `src/components/hero-video.tsx`, `scripts/hero-video.py` |
| SEO helpers, structured data | `src/lib/seo.ts`, `src/components/json-ld.tsx` |
| Map of Tanzania | `public/map/tz.svg` |

There is no CMS. To change text, edit the files in `src/content/` and redeploy.

## Images (no Vercel image optimisation)

Photos are optimised **before** the build, never at request time:

1. Put the original photo in `assets/photos/<name>.jpg|png`.
2. Run `pnpm images`. It writes `public/img/<name>-<width>.webp` (320 to 2560 px) and updates `src/lib/photos.generated.json`.
3. Use it with `<Photo name="<name>" alt="…" />`.

`next/image` uses a custom loader (`src/lib/image-loader.ts`) that only points at those files.
`assets/` is git-ignored (64 MB of originals); commit `public/img`.

Photo sources: company photos (Mtwara port, yard, team, warehouse); Unsplash (ships, containers, cashew,
chickpeas); Wikimedia Commons (soybeans); AI-generated in Magnific (coal yard aerials, ship loader,
documents desk; originals in `../ai-images/`).

## Hero video

The homepage background is a 15-second loop built from the company photos by `scripts/hero-video.py`
(needs Python 3 with Pillow + numpy, and ffmpeg). It reads the originals from the company folder and writes
`public/video/hero-landscape.mp4` (1920×1080), `hero-portrait.mp4` (1080×1920, phones) and poster frames.
The scene names in `src/components/hero-video.tsx` must follow the same order and timing as `SHOTS` in the script.

```bash
python3 -I scripts/hero-video.py
```

## Quotes go to WhatsApp

There is no email backend. The quote form on `/contact` opens WhatsApp with the request filled in, addressed
to the company number in `src/content/site.ts` (`whatsappNumber`). Change the number there and every button,
link and the form follow.

## SEO and AI search

- Domain: `https://www.marinetech.co.tz` (`site.url`). The bare domain redirects to www.
- Every page sets its title, description, canonical URL and link-preview tags through `src/lib/seo.ts`.
- Structured data (schema.org JSON-LD): organisation + website on every page, breadcrumbs on inner pages,
  services on logistics pages, FAQs where a page shows them (`src/components/json-ld.tsx`).
- `/sitemap.xml`, `/robots.txt` (open to all search engines and AI crawlers), `/manifest.webmanifest`,
  and `/llms.txt`, a plain-text company summary for AI assistants, generated from `src/content`.
- When content changes, update `site.lastUpdated` so the sitemap tells search engines.

## Deploy

Push to a Git repo and import it in Vercel, or run `vercel` from this folder. Then add both
`www.marinetech.co.tz` (primary) and `marinetech.co.tz` (redirect to www) to the Vercel project.

DNS is at the current host (wazohost). Change only the website records and **keep the MX and TXT records**
(company email runs on Google Workspace, and the TXT holds the Google site verification). Use the exact
values Vercel shows on the project's Domains page; they look like this:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |
