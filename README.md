# Pyrotima Apartments

[![Cloudflare deploy](https://github.com/pgarzina/pyrotima-apts-website/actions/workflows/deploy-status.yml/badge.svg)](https://github.com/pgarzina/pyrotima-apts-website/actions/workflows/deploy-status.yml)

A fast, attractive accommodation website for [Pyrotima Apartments](https://pyrotima.apartments) in Zadar, Croatia. Built as a hands-on, end-to-end **vibe-coding learning project**, taking a real business website from initial planning and design through implementation and launch.

The goal was to learn how to work with AI agents while delivering something useful for real guests: clear accommodation information, a responsive design, and a straightforward path to booking.

## AI agents used

- **ChatGPT** — Initial planning and supporting tasks, including Cloudflare setup, analytics, and double-checking Claude's work.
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
