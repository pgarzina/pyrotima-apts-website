# Pyrotima Apartments

[![Cloudflare deploy](https://github.com/pgarzina/pyrotima-apts-website/actions/workflows/deploy-status.yml/badge.svg)](https://github.com/pgarzina/pyrotima-apts-website/actions/workflows/deploy-status.yml)

**Live site: [pyrotima.apartments](https://pyrotima.apartments)**

A fast, attractive accommodation website for Pyrotima Apartments, three holiday rentals in Zadar's Old Town, Croatia. Built as a hands-on, end-to-end **vibe-coding learning project**, taking a real business website from initial planning and design through implementation and launch.

The goal was to learn how to work with AI agents while delivering something useful for real guests: clear accommodation information, a responsive design, and a straightforward path to booking.

![Pyrotima Apartments homepage](docs/screenshots/desktop.jpg)

<p align="center">
  <img src="docs/screenshots/unit.jpg" alt="Two-Bedroom Apartment page with photo gallery" width="68%">
  &nbsp;
  <img src="docs/screenshots/mobile.jpg" alt="Homepage on a phone" width="22%">
</p>

## Highlights

- **Real users, real business.** The site is live and takes guests from browsing to booking for three units (a two-bedroom apartment, a studio and a room).
- **Fast and low-maintenance.** A static Astro site with a single runtime dependency, served from Cloudflare's edge and deployed automatically on every push to `main`.
- **Booking that fits how guests think.** One form with a unit choice routes guests to the right Rentlio booking page, because Rentlio can't be embedded in an iframe.
- **Privacy by default.** Google Analytics 4 with Consent Mode v2 loads nothing until the visitor accepts, the Accept and Reject buttons carry equal weight, and the Google map loads only on click.
- **Search-ready.** Per-page metadata, structured data, a generated sitemap and robots.txt, and Google Search Console set up for indexing.
- **Content separated from layout.** All text, units and legal content live in `src/data/`, so the owner's details can change without touching components.

The reasoning behind each of these is in the [decisions log](context/decisions.md).

## AI agents used

I started in ChatGPT for meta prompting and planning, then switched to Claude Design for the designs and Claude Code for the implementation.

- **ChatGPT** — Meta prompting and initial planning, plus supporting tasks including Cloudflare setup, analytics, and double-checking Claude's work.
- **Claude Design** — Exploring and refining the website's visual identity and design.
- **Claude Code** — Implementing the website and iterating on features and fixes.

## Tech stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Framework | Astro | Fast static pages, reusable components, and optimized images |
| Styling | Custom CSS | Responsive layouts, shared colour and font variables, and component styles |
| Browser interactions | TypeScript / JavaScript | Booking forms, galleries, navigation, and consent controls |
| Version control | Git / GitHub | Source code and change history |
| Build & deployment | Cloudflare Workers Builds | Automatic builds and deployments from GitHub's `main` branch |
| Hosting | Cloudflare Workers with static assets | Serving the built website on the custom domain |
| Domains & DNS | Cloudflare | Domain routing and redirects |
| Reservations | Rentlio | Booking and availability |
| Analytics | Google Analytics 4 | Consent-first page views and booking-engine handoff events |
| SEO | Metadata, structured data, sitemap & Google Search Console | Search visibility and indexing |

## Working on the project

Use Node.js **22.22.0 or newer**. Install dependencies with `npm ci`, start locally with `npm run dev`, and build with `npm run build`. Pushes to `main` trigger Cloudflare's deployment process, configured in its dashboard.

Content lives in `src/data/`, shared UI in `src/components/`, and pages in `src/pages/`. For future maintainers, the [context notes](context/README.md) explain the architecture, booking integration, analytics, and deployment in more detail.

## What I learned

AI helped turn an idea into a production website, but reviewing the output and testing the complete guest journey remained essential. The learning went beyond code: design, booking integrations, privacy, analytics, domains, and deployment were all part of shipping the finished site.
