# To do

## Legal (most important)

- [ ] Add the **operator's full name** (as on the *rješenje*) to the legal notice
      (`legalDetails` in `src/data/legal.ts`) and to "Who we are" in the privacy
      policy.
- [ ] Add each unit's **category and stars, KLASA and URBROJ** of its
      registration decision to the legal notice (a "Registration" row). If the
      units are on different decisions or owners, list each.
- [ ] Have the privacy policy and legal notice checked by a lawyer or
      accountant (or TZ grada Zadra).
- [ ] When the privacy policy changes, update `privacyUpdated` in `legal.ts`.

## Google Analytics

- [ ] Accept the **Data processing terms** (Admin → Account settings), if not
      done yet; the privacy policy relies on it.
- [ ] Add **custom dimensions** (Admin → Custom definitions, event scope):
      `accommodation_type`, `button_location`, `booking_engine`.
      Optional custom metrics: `guests`, `nights`.
- [ ] Mark `booking_engine_click` as a **key event**.
- [ ] Optional: internal traffic filter for your own visits.
- [ ] After a week or two, check Realtime / reports for page views and
      `booking_engine_click`.

## Search

- [ ] Check Google Search Console after a week or two: pages indexed, any errors.
- [ ] Submit the sitemap in **Bing Webmaster Tools** too, if not done.
- [ ] Run the homepage through Google's **Rich Results Test**.

## Rentlio

- [ ] Find out why the **Two-Bedroom** booking page opens empty without dates
      (likely a same-day booking / cut-off setting). Check availability for late
      Oct – mid Nov and early April, which showed as unavailable.
- [ ] Optional: ask Rentlio whether their booking engine supports Google
      Analytics / Tag Manager, to see completed bookings (needs cross-domain
      tracking and an update to the privacy policy).

## Cloudflare

- [ ] After a deploy, confirm the old `….workers.dev` address no longer loads
      the site. If it does, add a `wrangler.jsonc` with `"workers_dev": false`
      and `"preview_urls": false`.
- [ ] Optional: a designed **404 page** (`src/pages/404.astro` + a
      `not_found_handling` setting in `wrangler.jsonc`).

## Content and design ideas

- [ ] Optional: a **sharper host photo** (`src/assets/host.jpg`; the current one
      is a 180×180 crop of a small 240×320 photo, a bit soft on high-resolution screens; ideally 500px or more).
- [x] A **sharper aerial hero photo** (replaced with a 1536×1024 peninsula shot).
- [ ] Optional: trim the **Two-Bedroom gallery** from 38 photos to about 20.
- [ ] Optional: add Airbnb to the unit pages' "Also on" links (currently
      Booking.com and Expedia there; Airbnb is on the homepage list).
- [ ] Optional: a **Croatian version** of the site (would need hreflang tags).
- [ ] Remake the **social preview images** (`public/img/og-*.jpg`) whenever a
      unit's main photo changes.
- [ ] Optional: replace the README (still Astro's starter text) with a short
      project README pointing to `context/`.

## Housekeeping

- [ ] Optional: add `*.swp` to `.gitignore` so vim swap files never show up.
- [ ] Keep these context notes up to date when something important changes.
