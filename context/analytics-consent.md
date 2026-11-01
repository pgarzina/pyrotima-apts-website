# Analytics, cookie consent and the map

## Summary

- **Google Analytics 4**, measurement ID `G-CX2LPZPXDF` (in `src/data/site.ts`
  → `analyticsId`).
- **Consent first:** nothing from Google Analytics loads until the visitor
  clicks "Accept analytics". This is Google **Consent Mode v2, basic** setup.
- **Advertising consent is always denied** (no Google Ads). Google signals and
  ad personalisation are switched off.
- GA only runs on the live domain (`pyrotima.apartments`), so local testing
  never sends data.
- The **Google map is click-to-load**: no request to Google until the visitor
  clicks "Load Google Maps".

All of it lives in `src/components/CookieConsent.astro` (included once in
`BaseLayout`), plus the event in `src/scripts/rentlio-form.ts` and the map in
`src/components/Map.astro`.

## How the consent works

1. On every page an inline script sets Consent Mode defaults: `ad_storage`,
   `ad_user_data`, `ad_personalization`, `analytics_storage` all **denied**.
   (No network request; it only fills `window.dataLayer`.)
2. It reads the saved choice from **localStorage** key
   `pyrotima-cookie-consent` → `{ "analytics": "granted" | "denied", "date": … }`.
   A choice older than **12 months** counts as no choice (banner shows again).
3. No choice → the banner shows. "Granted" → GA loads. "Denied" → nothing.
4. **Accept:** `consent update analytics_storage: granted`, then the
   `gtag.js` script is added (once; a guard prevents double loading) and
   `gtag('config', …)` sends the page view.
5. **Reject / withdraw:** saves "denied", deletes `_ga` and `_ga_<ID>` cookies
   (on the host and `.pyrotima.apartments`), and if GA was running on the page,
   reloads it so the script is gone. Other open tabs follow via the `storage`
   event.
6. **"Cookie settings"** in the footer (`data-cookie-settings`) reopens the
   banner, with the current choice marked (`aria-pressed`).

The banner's two buttons look identical on purpose (equal prominence, as EU
regulators expect). Without JavaScript the banner never shows and GA never
loads.

## Events sent to GA4

| Event | When | Parameters |
|---|---|---|
| `page_view` | Every page load (automatic from `gtag('config')`) | standard |
| `booking_engine_click` | A booking form is sent and passes validation | see below |

`booking_engine_click` parameters (no personal data, no dates, no URLs):

| Parameter | Values |
|---|---|
| `accommodation_type` | `room`, `studio`, `two-bedroom` |
| `button_location` | `homepage`, `unit_page` |
| `booking_engine` | `pyrotima-room-and-studio`, `pyrotima-two-bed-apt` (fixed name set at build time, from the Rentlio host) |
| `guests` | number |
| `has_dates` | true / false |
| `nights` | number (only when dates are chosen) |

Delivery: the form waits for GA's `event_callback` (timeout 1 s, fallback
1.2 s) before continuing to Rentlio, so the event isn't lost when the page
changes. A second click while waiting is ignored (no duplicates). The
browser's own validation runs first, so an invalid form sends nothing.

Note: GA4 batches hits and sends page views about 5 s after load, or
immediately when the visitor leaves the page. That's normal.

## GA4 property settings (done)

- Data retention: **14 months** (stated in the privacy policy)
- Enhanced measurement → **Form interactions: off** (otherwise GA adds its own
  `form_submit` event next to `booking_engine_click`)

## Still worth doing in GA4

- Accept the **Data processing terms** (Admin → Account settings), if not done
- **Custom definitions** (Admin): event-scoped custom dimensions for
  `accommodation_type`, `button_location`, `booking_engine`; optionally custom
  metrics for `guests`, `nights`. Parameters only show in reports after this,
  and only from that day on.
- Mark `booking_engine_click` as a **key event**
- Optional: an internal traffic filter for your own visits

## Checking it works

- **Realtime:** open the live site in a private window, accept the banner,
  then GA4 → Reports → Realtime shows you, with `page_view`. Send a booking
  form → `booking_engine_click` appears; click it to see parameters.
- **DebugView:** Admin → DebugView, together with Google Tag Assistant
  (tagassistant.google.com).
- **Explorations:** Explore → Free form, filter event name =
  `booking_engine_click`, break down by `accommodation_type`,
  `button_location`, Session source / medium, country, device. Explore →
  Funnel: unit page view → `booking_engine_click`.

Limits: counts only visitors who accepted; GA sees the hand-over to Rentlio,
not whether the booking was completed (that would need Rentlio-side tracking).

## Automated test

`context/tools/consent-test.mjs` drives headless Chrome over the DevTools
protocol and checks: reject (no GA script, cookies or requests), accept (GA
loads, page views, `booking_engine_click` with the right parameters, no
duplicates), withdrawal, refreshes, expired consent, two tabs, the
click-to-load map and an invalid form. It intercepts GA and Rentlio requests,
so nothing reaches GA or Rentlio. Usage is at the top of the file.

## Privacy policy

`src/data/legal.ts` describes all of the above: what GA collects, consent as
the legal basis, Google Ireland / US transfer under the EU–US Data Privacy
Framework, cookie names and lifetimes (`_ga`, `_ga_CX2LPZPXDF`, 2 years),
the consent choice in localStorage (12 months), the click-to-load map and
Rentlio's own cookies. The Cookies section has `id="cookies"`
(`/privacy/#cookies`), linked from the banner and the map placeholder.
Update the policy if anything here changes.
