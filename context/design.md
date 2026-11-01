# Design

## Source

The visual design comes from **Claude Design** (DesignSync project
`9d93c733-d057-4fec-ba0c-a6b34c16c06f`). The style is called **"Limestone"**.
Design files that were implemented:

| Design file | Implemented as |
|---|---|
| `Homepage Limestone.dc.html` | `src/pages/index.astro` (including the ratings redesign with platform logos) |
| `Unit.dc.html` | `src/pages/units/[slug].astro` (gallery, amenities, policies, booking panel) |
| `Legal.dc.html` | `src/pages/privacy.astro`, `src/pages/legal-notice.astro`, `src/data/legal.ts` |

The workflow so far: the owner tries ideas in Claude Design first, then the
design file is implemented here, matching it closely.

Later additions not in the original designs (kept in the same style): the
booking forms, the cookie banner, the click-to-load map placeholder, the Zadar
photo row and the Complaints section.

## Colours (`src/styles/global.css`)

| Token | Value | Used for |
|---|---|---|
| `--color-bg` | `#efebe3` | warm limestone page background |
| `--color-ink` | `#23271f` | main text |
| `--color-muted` | `#4a4d44` | body copy |
| `--color-subtle` | `#5f6257` | small print |
| `--color-line` | `#cbc4b6` | thin dividers |
| `--color-card` | `#f8f6f1` | light cards |
| `--color-green` | `#2f5246` | buttons, booking panels, accents |
| `--color-green-label` | `#365a4d` | small uppercase labels |
| `--color-cream` | `#f4f1ea` | text on green |
| `--color-on-green-muted` | `#d6dfd9` | secondary text on green |
| `--color-on-green-line` | `#9fb5ab` | lines on green |
| `--color-missing-bg` / `-ink` | `#fff1c2` / `#5c4400` | yellow "missing" tags and placeholders |

## Typography

- **Instrument Serif** (headings, large numbers, the logo text)
- **Instrument Sans** 400/500/600 (everything else)
- Loaded from Google Fonts in `BaseLayout.astro`.
- Small labels: uppercase, letter-spacing ~0.08–0.12em, 13px.

## Layout

- Breakpoint 900px. Side gutter `clamp(20px, 5.6vw, 72px)` (homepage) or
  `clamp(20px, 4vw, 40px)` (unit and legal pages); section gap
  `clamp(72px, 10vw, 120px)`.
- Square corners everywhere (no border radius).
- Buttons: green with cream text (`.button`), or cream on green panels
  (`.rentlio-button`). Form fields: cream, 48px tall, 16px text (stops phones
  zooming in).
- Phones: sticky header with full-screen menu; unit galleries become a swipe
  row; a sticky "Book your stay" bar at the bottom.

## Brand assets

- Favicon: `public/favicon.svg` (green square, serif "P") and
  `public/apple-touch-icon.png`.
- Platform logos: `src/assets/logos/` (from Wikimedia, public domain).
- Social preview images: `public/img/og-*.jpg` (see [content-guide.md](content-guide.md)).
