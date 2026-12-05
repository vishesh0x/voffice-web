# voffice-web

Landing page for [Voffice](https://github.com/vishesh0x/voffice), the private, offline office suite for Android
(`in.visheshraghuvanshi.voffice`). Built with Astro as a fully static site for Cloudflare.

## Develop

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Before going live

1. Set your domain in `src/consts.ts` (`SITE_URL`). Canonical URLs, `robots.txt`, the sitemap, Open Graph tags
   and JSON-LD are all generated from it.
2. Version, Play Store link and GitHub link live in the same file.

## Deploy to Cloudflare

**Workers (static assets):** `npx wrangler login`, then `npm run deploy`. Config is in `wrangler.jsonc`.

**Pages (Git integration):** connect this repo, framework preset *Astro*, build command `npm run build`,
output directory `dist`.

Either way, `public/_headers` sets security headers and long-term caching for hashed assets, and `404.html`
is served for unknown paths.

## What's in it

- `src/pages/index.astro`: the landing page and its structured data (`MobileApplication`, `WebSite`, `FAQPage`)
- `src/pages/privacy.astro`: the privacy policy to link from the Play Console
- `src/components/`: one file per section; `src/data.ts` holds formats, PDF tools and FAQ copy
- `src/assets/screens/`: app screens cropped from the Play Store screenshots; Astro converts them to AVIF/WebP
  at several widths at build time
- `public/og.png`: 1200×630 social card; `public/favicon.svg` and PNG icons come from the app's launcher icon

Fonts (Plus Jakarta Sans, the app's typeface, and Instrument Serif) are self-hosted through Fontsource, so the
site makes no third-party requests.
