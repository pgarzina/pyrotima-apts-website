# Content guide: how to change things

Run `npm run dev` and keep http://localhost:4321 open; most changes show as
soon as you save. Commit and push when happy.

## Text

| What | Where |
|---|---|
| Phone, email, address, Maps link | `src/data/site.ts` → `site` (one change updates every page, the footer, legal pages and structured data) |
| Homepage unit cards (short text) | `src/data/site.ts` → `units` |
| Homepage hero, section headings, intro text | `src/pages/index.astro` |
| Guest ratings cards | `src/data/site.ts` → `ratings` |
| "Also listed on" (Expedia, Airbnb) | `src/data/site.ts` → `listings` (Airbnb rows come from `units.ts`) |
| Nearby places and distances | `src/data/site.ts` → `nearby` |
| Homepage "Good to know" | `src/data/site.ts` → `goodToKnow` |
| "Meet your host" (name, facts, photo, direct phone and email) | `src/data/site.ts` → `host` |
| Unit page text, facts, amenities | `src/data/units.ts` → that unit |
| Unit page "Good to know" (same on every unit) | `src/data/units.ts` → `unitPolicies` |
| Unit page search description | `src/data/units.ts` → `meta` |
| Page titles | `index.astro` (homepage), `units/[slug].astro` (unit pages), `privacy.astro`, `legal-notice.astro` |
| Privacy policy, legal notice | `src/data/legal.ts` (update `privacyUpdated` when you change the policy) |

If a value is unknown, set it to `null` where the type allows it (phone, email):
the page shows a yellow "missing" tag. In legal text, write `[like this]` and it
shows highlighted in yellow.

## Photos

### Unit photos
- Files: `src/assets/<unit>-NN.jpg` (e.g. `studio-07.jpg`). The **first** photo
  of each unit is the main one (gallery, homepage card, social preview).
- Listed with alt text in `src/data/units.ts` → `photos`, using the `photo()`
  helper. The order in that list is the order on the page.
- Prepare new photos at about **2000px on the long side, JPEG quality ~82**.
  `context/tools/photos.py` did this for the current set (macOS `sips`).
- To add one: put the file in `src/assets/`, add a `photo('file.jpg', 'Alt text')`
  line in the right place. To remove: delete the line and the file.
- Alt text should describe what's in the photo ("Kitchen with dining table"),
  for screen readers and Google Images.

### Zadar photos
- `src/assets/zadar-*.jpg`, imported at the top of `src/pages/index.astro`.
  The hero is `zadar-old-town-aerial.jpg`; the four in the Location row are in
  the `zadarPhotos` list with their captions.
- The hero aerial photo is fairly low resolution; a sharper one would look
  better on big screens (see [todo.md](todo.md)).

### Social preview images
- `public/img/og-home.jpg`, `og-room.jpg`, `og-studio.jpg`, `og-two-bedroom.jpg`
  (1200×630 JPEG, ~110–230 KB so WhatsApp shows them).
- They were made from small HTML templates (photo + name + "Zadar Old Town"
  text in the site's fonts) screenshotted with headless Chrome. The templates
  weren't kept; to remake one, build a 1200×630 HTML page with the main photo,
  screenshot it, and save as JPEG under 300 KB.
- Remake them when the main photo of a unit changes.

## Units

To add, rename or remove a unit you'd touch:
1. `src/data/units.ts` (the unit itself, its slug in `UnitSlug`)
2. `src/data/site.ts` → `units` (homepage card) and the image import in `index.astro`
3. `src/data/schema.ts` → `unitTypes` (Room or Apartment, bedrooms)
4. `public/img/og-<slug>.jpg`
5. Rentlio link and max guests in `units.ts`

The sitemap, header menu, "Other units" cards, homepage booking form and
structured data pick up the change automatically.

## Contact details

All in `src/data/site.ts`:
- `phone` is how the number is shown; `phoneLink` is what phones dial
  (international format, no spaces).
- `email` is used for mailto links, the legal pages and structured data.
