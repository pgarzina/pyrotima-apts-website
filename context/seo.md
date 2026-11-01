# SEO

## What's in place

| Item | Where | Notes |
|---|---|---|
| Titles and descriptions | each page, passed to `BaseLayout` | Homepage: "Pyrotima Apartments · Apartments in Zadar Old Town, Croatia". Units: "<Unit> in Zadar Old Town · Pyrotima Apartments"; description from `meta` in `units.ts`. Keep titles under ~60 characters, descriptions under ~160. |
| Canonical URL | `BaseLayout.astro` | Self-referencing, built from `site` in `astro.config.mjs` + the page path (always with trailing `/`). |
| Open Graph / X tags | `BaseLayout.astro` | `og:title`, `og:description`, `og:url`, `og:image` (1200×630), `og:image:alt`, `og:locale` `en_US`, `twitter:card` `summary_large_image` + title/description/image. |
| Sitemap | `src/pages/sitemap.xml.ts` | Homepage, 3 unit pages, privacy, legal notice. Unit pages come from `units.ts` automatically. Add any new page here. |
| robots.txt | `src/pages/robots.txt.ts` | Allow all + sitemap link. Cloudflare adds its own "content signals" comments above it (managed robots.txt). |
| Structured data | `src/data/schema.ts` | Homepage: `LodgingBusiness` with address, phone, email, check-in/out, pets/smoking, amenities, map, `sameAs` listings, and the 3 units in `containsPlace`. Unit pages: `Room` / `Apartment` (occupancy, bedrooms) with `containedInPlace`, plus a `BreadcrumbList`. |
| noindex | `BaseLayout` prop `noindex` | Not used on any page now (the legal pages were noindex while they had placeholders). |
| hreflang | — | Not used: the site is English only. Add if a Croatian version is ever made. |

## Deliberately left out of structured data

- **Ratings / reviews:** Google doesn't allow marking up scores from
  Booking.com or Google reviews on the property's own site (self-serving /
  third-party reviews).
- **Postcode and coordinates:** not stated on the site, so not added.

## Verified

- Schema.org validator: 0 errors on the homepage and all unit pages.
- Google Search Console: sitemap submitted.
- Domain redirects (www, pyrotima.com) are 301 and keep the path.

## Ideas

- Run the homepage through Google's Rich Results Test now and then.
- A Croatian version (with hreflang) could help with local searches.
- A proper 404 page (needs a Cloudflare setting too, see [deployment.md](deployment.md)).
