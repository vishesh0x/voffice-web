# voffice-web

Landing page for Voffice, the private, offline office suite for Android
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
2. The app version and the Play Store link live in the same file. Google Play is the only download, so the site
   links nowhere else for the app.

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
- `src/assets/screens/`: app screens from the app's own screen tests (`-Pshots`), made with 2.5.2; Astro converts them to AVIF/WebP
  at several widths at build time
- `src/components/WhatsNew.astro`: what is new in the latest release (2.5, up to 2.5.4); a compared document is drawn in
  HTML, with the app's own wording
- `src/pages/changelog.astro`: release notes, from `fastlane/metadata/android/en-US/changelogs` and
  `docs/RELEASE_NOTES_*.md` in voffice-android
- `public/og.png`: 1200×630 social card; `public/favicon.svg`, the PNG icons and `src/components/Logo.astro` use the
  folded-V mark from the app's `docs/brand/` (paper tile in light, warm-black tile in dark)

## Design

The site follows the app's "Paper & Ink" look (`DESIGN.md` in the app repo): warm paper `#F7F5F0`, ink
`#1A1917`, one vermilion accent `#C4421A`, hairlines instead of shadows, box-shaped controls, and a muted ink per
file type. Tokens live at the top of `src/styles/global.css`, with a dark set under `prefers-color-scheme`.

Everything is set in Paper Mono, the app's own font (SIL Open Font License, see `src/assets/fonts/`), self-hosted
so the site makes no third-party requests. Motion is kept to the hero's entrance and one moment: the internet
permission being struck out of the manifest in the privacy section. Both respect `prefers-reduced-motion`.
