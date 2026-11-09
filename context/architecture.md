# Architecture

A static Astro site: `npm run build` turns everything in `src/` into plain HTML,
CSS, JS and resized images in `dist/`, which Cloudflare serves as-is.

## Folder map

```
astro.config.mjs        site: 'https://pyrotima.apartments' (used for full URLs)
public/                 copied as-is: favicon.svg, apple-touch-icon.png,
  img/og-*.jpg            social preview images (1200×630)
src/
  assets/               photos, resized by Astro at build time
    room-01..12.jpg       unit photos (first one is the main photo)
    studio-01..19.jpg
    two-bedroom-01..38.jpg
    zadar-*.jpg           Zadar photos (homepage hero + Location row)
    logos/                Google, Booking.com, Expedia, Airbnb logos (SVG)
  data/                 ALL the content lives here, separate from layout
    site.ts               name, address, phone, email, GA ID, homepage text,
                          ratings, listings, nearby places, good to know
    units.ts              the three units: text, facts, amenities, photos,
                          Booking/Airbnb/Rentlio links, max guests, policies
    legal.ts              privacy policy and legal notice text
    schema.ts             structured data (JSON-LD) for search engines
  layouts/
    BaseLayout.astro      <head> (title, description, canonical, social tags),
                          fonts, global CSS, cookie banner. Every page uses it.
  components/
    Header.astro          top bar; floats over the hero on the homepage;
                          full-screen "Menu" on phones
    Footer.astro          name, contact, Privacy / Legal notice / Cookie settings
    Contact.astro         "Questions before you book?" section
    Host.astro            "Meet your host" section (below "Book your stay")
    UnitGallery.astro     unit photo grid + swipe row on phones + lightbox
    RentlioWidget.astro   booking form on unit pages
    HomeBooking.astro     booking form on the homepage (with unit choice)
    Map.astro             click-to-load Google map
    CookieConsent.astro   cookie banner + Google Analytics loader
    LegalPage.astro       frame for the two legal pages (header, tabs, footer)
    TemplateText.astro    highlights [bracketed] placeholders in legal text
    Missing.astro         yellow "missing content" tag
  scripts/
    rentlio-form.ts       shared booking form logic: date format, check-out
                          after check-in, booking_engine_click event
  styles/
    global.css            colour/font tokens, resets, shared classes
                          (.button, .eyebrow, .rentlio-field, .rentlio-button…)
  pages/                  each file = one address
    index.astro           /
    units/[slug].astro    /units/room/ etc. (one template, built 3 times)
    privacy.astro         /privacy/
    legal-notice.astro    /legal-notice/
    sitemap.xml.ts        /sitemap.xml (generated)
    robots.txt.ts         /robots.txt (generated)
context/                these notes (not part of the site)
```

## How the pieces connect

- **Content vs layout:** pages and components read everything from
  `src/data/*.ts`. To change wording, links or numbers, edit the data file,
  not the page.
- **Units:** `src/data/units.ts` is the single source for each unit. The unit
  pages, homepage booking form, "Also listed on" Airbnb rows, sitemap and
  structured data are all generated from it. Order is always
  Two-Bedroom → Studio → Room.
- **Homepage unit cards** use the short card text in `site.ts` (`units`) and
  the first photo of each unit (`room-01`, `studio-01`, `two-bedroom-01`).
- **Head tags:** pages pass `title`, `description`, optional `image`,
  `imageAlt` and `noindex` to `BaseLayout`. Extra head content (the JSON-LD)
  goes in with `slot="head"`.
- **Booking forms:** both form components mark themselves with
  `data-rentlio-form` and import `src/scripts/rentlio-form.ts`, which handles
  dates and analytics for both. See [booking-rentlio.md](booking-rentlio.md).
- **Analytics:** `CookieConsent.astro` defines `window.pyrotimaAnalytics.track()`;
  other scripts call it, and it does nothing without consent.

## Layout conventions

- One breakpoint: **900px** (phone/tablet layout below, desktop above).
- Side spacing uses `--gutter`: `clamp(20px, 5.6vw, 72px)` on the homepage,
  `clamp(20px, 4vw, 40px)` on unit and legal pages.
- Scoped `<style>` in each component; `:global()` only where a component styles
  content passed into it.
- Images go through `astro:assets` (`<Image>`, `<Picture>`, `getImage`), which
  creates resized WebP/AVIF versions at build time. That's why builds take a
  few minutes when photos change (cached after the first build).
- Code comments are written in plain language for a beginner.

## Build output

- `dist/` (ignored by git). Each page is `folder/index.html`, so addresses end
  with `/` (e.g. `/units/room/`). Cloudflare redirects `/units/room` to
  `/units/room/` (307).
- Build passes with no warnings: 6 pages + sitemap + robots.txt.
