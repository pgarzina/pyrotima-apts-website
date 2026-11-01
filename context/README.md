# Project context

Background notes for anyone (you, or an AI assistant) continuing work on the
Pyrotima Apartments website. The code explains *how* things work; these notes
explain *what* the site is, *why* it was built this way, and what's left to do.

Last updated: 1 November 2026.

| File | What's in it |
|---|---|
| [project-overview.md](project-overview.md) | The property, the people, accounts and services, the working style |
| [architecture.md](architecture.md) | How the code is organised: pages, components, data files, styles |
| [content-guide.md](content-guide.md) | How to change text, photos, units, contact details, legal text |
| [booking-rentlio.md](booking-rentlio.md) | How the booking forms hand guests over to Rentlio |
| [analytics-consent.md](analytics-consent.md) | Google Analytics 4, the cookie banner and the click-to-load map |
| [seo.md](seo.md) | Titles, canonical URLs, sitemap, robots.txt, structured data |
| [deployment.md](deployment.md) | Git workflow, Cloudflare Workers, domains, how to publish |
| [design.md](design.md) | The Claude Design source, colours, fonts, layout rules |
| [decisions.md](decisions.md) | Decisions made along the way and the reasons behind them |
| [todo.md](todo.md) | Open tasks and ideas |
| [tools/](tools/) | Helper scripts used during development (not part of the site) |

## Quick start

```sh
npm install        # once, after cloning
npm run dev        # http://localhost:4321, updates as you save
npm run build      # the finished site in dist/ (takes a while: resizes photos)
npm run preview    # serves dist/ at http://localhost:4321
```

To publish: commit and push to `main` on GitHub. Cloudflare builds and puts it
live on https://pyrotima.apartments within a couple of minutes.
