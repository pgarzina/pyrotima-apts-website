# Booking: Rentlio

Bookings happen on **Rentlio**, the booking engine and property management
system. The website doesn't take bookings itself: its forms send guests to the
right Rentlio page with their dates and number of guests already filled in.

## The two Rentlio booking pages

| Booking page | Units | Unit IDs (`unitTypeId`) |
|---|---|---|
| https://pyrotima-room-and-studio.book.rentl.io/ | Room, Studio | Room `8e32bbcd-4641-47a3-98fd-2043997c3369`, Studio `bb88bf8b-486e-49aa-be51-e3e682895066` |
| https://pyrotima-two-bed-apt.book.rentl.io/ | Two-Bedroom Apartment | (single unit, no ID needed) |

The links live in `src/data/units.ts` → `rentlioUrl`. For the Room and Studio,
the `?unitTypeId=…` part makes Rentlio show only that unit.

An older booking page, `pyrotimaproperty.book.rentl.io`, was replaced by these
two and is no longer used. In Rentlio, Room is internally named "Marta".

## Why a form and not an embedded widget

Rentlio's booking page sends `X-Frame-Options: SAMEORIGIN`, so it **can't be
shown inside the site** (no iframe). Rentlio's help article
(https://help.rentl.io/en/articles/766823-how-to-implement-rentlio-booking-engine-to-your-website)
only covers links and GET forms, so the site uses a small GET form.

Rentlio needs the site's address in each booking page's **Implementation** tab
(done for `pyrotima.apartments`).

## URL parameters Rentlio accepts

| Parameter | Format | Example |
|---|---|---|
| `from`, `to` | `DD-MM-YYYY` | `10-06-2027` |
| `adults` | number | `2` |
| `children`, `rooms` | number | (not used) |
| `language` | code | `en` |
| `unitTypeId` | unit UUID | see above |

Example: `https://pyrotima-room-and-studio.book.rentl.io/?unitTypeId=bb88bf8b-…&language=en&from=10-06-2027&to=13-06-2027&adults=2`

## The forms on the site

- **Unit pages** (`src/components/RentlioWidget.astro`): check-in, check-out,
  guests (1 to the unit's `maxGuests`), "Book your stay". The form's address
  and hidden fields come from the unit's `rentlioUrl`.
- **Homepage** (`src/components/HomeBooking.astro`): adds a **Unit** choice,
  starting on "Choose a unit" (required). Picking a unit points the form at
  that unit's Rentlio page and limits the guests list to what it sleeps.
  A combined "Room or Studio" option was tried and dropped to keep it simple.
- **Shared logic** (`src/scripts/rentlio-form.ts`):
  - converts the date pickers' `YYYY-MM-DD` into Rentlio's `DD-MM-YYYY`
  - leaves empty dates out so Rentlio shows its own calendar
  - check-in can't be before today; check-out must be after check-in
  - re-enables fields when the guest comes back with the Back button
  - sends the `booking_engine_click` analytics event (only with consent), see
    [analytics-consent.md](analytics-consent.md)
- Shared field/button styles: `.rentlio-field`, `.rentlio-button` in
  `src/styles/global.css`.

## Known Rentlio behaviour

- With no dates, the **Two-Bedroom** booking page opens **empty**: Rentlio
  searches today + 2 nights and returns no unit for a stay starting today
  (the Room/Studio page does). Likely a same-day booking / cut-off setting in
  Rentlio. With dates chosen in the site's form it works.
- Minimum stay is 2 nights off-season and 3 nights in season (around April
  onwards), set in Rentlio.

## Testing a booking link

Check a unit shows for given dates (Rentlio puts the data in the page):

```sh
curl -sL "https://pyrotima-two-bed-apt.book.rentl.io/?from=10-06-2027&to=13-06-2027&adults=2&language=en" \
  | grep -oE '"unitTypeName":"[^"]+"|"available":(true|false)|"minStay":[0-9]+' | sort -u
```

`"unitTypes":[]` in the page means no unit was returned for those dates.
