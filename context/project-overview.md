# Project overview

## The property

- **Name:** Pyrotima Apartments
- **Address:** Done Ive Prodana 12, Zadar, Croatia (Zadar Old Town, about 50 m
  from the Duke's Palace and People's Square)
- **Operator:** a private accommodation provider (*mali iznajmljivač /
  iznajmljivač u domaćinstvu*), not a company. The name and registration details
  are not on the site yet (see [todo.md](todo.md)).
- **Phone:** 092 423 7328 (international: +385 92 423 7328)
- **Email:** info@pyrotima.apartments
- **Google Maps listing:** https://www.google.com/maps?cid=1542722059888687924

### The three units

| Unit | Slug | Guests | Booking.com | Airbnb |
|---|---|---|---|---|
| Room | `room` | up to 2 | "Piccola Pyrotima" listing (8.6) | rooms/35312861 |
| Studio | `studio` | up to 2 | "Piccola Pyrotima" listing (8.6) | rooms/35759231 |
| Two-Bedroom Apartment | `two-bedroom` | up to 4 | "Pyrotima Apartments" listing (9.3) | rooms/35799330 |

The Room and Studio share one Booking.com listing and one Rentlio booking page;
the Two-Bedroom has its own of each. All three are also on Expedia.

House rules shown on the site: check-in 2:00 pm – midnight, check-out by
10:00 am, no pets, no smoking, paid public parking nearby, airport shuttle on
request, upper floors by stairs only.

## The website

- **Live address:** https://pyrotima.apartments (primary)
- **Redirects (301, keep the path):** https://www.pyrotima.apartments,
  https://pyrotima.com, https://www.pyrotima.com
- **Repository:** https://github.com/pgarzina/pyrotima-apts-website (private),
  branch `main`
- **Hosting:** Cloudflare Workers (static assets), deployed automatically from
  GitHub. The workers.dev address and preview URLs are switched off.
- **Language:** English only.

### Pages

| Address | Page |
|---|---|
| `/` | Homepage: hero, units, booking form, good to know, location, ratings, contact |
| `/units/room/`, `/units/studio/`, `/units/two-bedroom/` | One page per unit, from a single template |
| `/privacy/` | Privacy policy |
| `/legal-notice/` | Legal notice |
| `/sitemap.xml`, `/robots.txt` | Generated for search engines |

## Services and accounts

| Service | Used for | Notes |
|---|---|---|
| **Rentlio** | Booking engine and property management | Two booking pages; see [booking-rentlio.md](booking-rentlio.md). `pyrotima.apartments` is added in each page's Implementation tab. |
| **Google Analytics 4** | Visitor statistics | Measurement ID `G-CX2LPZPXDF`. Data retention 14 months. Enhanced measurement "Form interactions" switched off. See [analytics-consent.md](analytics-consent.md). |
| **Google Search Console** | Search visibility | Sitemap submitted. |
| **Bing Webmaster Tools** | Search visibility | Sitemap submitted (worth confirming). |
| **Cloudflare** | Hosting, domains, DNS | See [deployment.md](deployment.md). |
| **Claude Design** | Source of the visual designs | See [design.md](design.md). |

## Tech stack

- **Astro 7** static site (no server code, no database). Node 22.22 or newer
  (developed on Node 24).
- **Only dependency:** `astro` (Sharp for images comes with it).
- Plain CSS (scoped styles in each component plus `src/styles/global.css`).
  No CSS framework, no JavaScript framework.
- Fonts from Google Fonts: Instrument Serif and Instrument Sans.

## Working style (how the owner likes to work)

- The owner is learning web development: explain each step in plain language.
- Keep dependencies to a minimum; don't add packages unless clearly needed.
- Mark missing content clearly rather than inventing it (yellow `<Missing>` tags,
  `[bracketed]` placeholders in legal text). Never invent legal or business facts.
- Changes are reviewed locally first (`npm run dev`). **Commit and push only when
  asked.**
- Never force-push or rewrite history on GitHub.
- Never commit secrets, `.env` files, `node_modules`, `dist/` or editor swap
  files (`*.swp`).
- Commit author: `pgarzina <petar.garzina@gmail.com>`.
- Hosting configuration changes (Cloudflare settings, `wrangler.jsonc`) only
  when explicitly asked.
