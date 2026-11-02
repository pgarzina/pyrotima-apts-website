# Deployment and workflow

## Publishing

1. Make changes and check them with `npm run dev` (http://localhost:4321).
2. Optionally check the real build: `npm run build` then `npm run preview`.
3. Commit and push to `main` on GitHub.
4. Cloudflare builds and deploys automatically; the change is live on
   https://pyrotima.apartments in about 1–2 minutes.
5. The **Cloudflare deploy** badge at the top of the GitHub README shows
   whether the last deploy of `main` succeeded. It comes from
   `.github/workflows/deploy-status.yml`, which waits for Cloudflare's
   "Workers Builds" check on each commit and passes or fails with it (the run
   summary links to the Cloudflare build log). It updates once the build
   finishes, so it shows the previous result while a build is running.

## Cloudflare

- The site runs on **Cloudflare Workers** with static assets. The build and
  deploy settings are configured in the **Cloudflare dashboard** (Workers
  Builds connected to the GitHub repo). There is **no `wrangler.jsonc`** in the
  repo.
- **workers.dev address and preview URLs are switched off** (`workers_dev:
  false`, `preview_urls: false`). Because there's no config file in the repo, a
  deploy could switch workers.dev back on (Wrangler's default). If the old
  `….workers.dev` address ever loads the site again, add a `wrangler.jsonc`
  with those two settings to the repo.
- Missing pages return an empty 404. A designed 404 page would need
  `src/pages/404.astro` plus `assets.not_found_handling: "404-page"` in a
  `wrangler.jsonc`.
- Addresses without a trailing slash are redirected (307) to the version with
  one (`/units/room` → `/units/room/`).
- Cloudflare's **managed robots.txt** is on: it adds "content signals"
  comments above the site's own `robots.txt`.

## Domains

| Address | Behaviour |
|---|---|
| https://pyrotima.apartments | Primary (Custom Domain on the Worker) |
| https://www.pyrotima.apartments | 301 → primary, keeps path |
| https://pyrotima.com | 301 → primary, keeps path |
| https://www.pyrotima.com | 301 → primary, keeps path |

## Git

- Repo: https://github.com/pgarzina/pyrotima-apts-website (private), branch `main`.
- Commit only when the owner asks; never force-push or rewrite history.
- Author: `git -c user.name="pgarzina" -c user.email="petar.garzina@gmail.com" commit …`
- `.gitignore` excludes `dist/`, `.astro/`, `node_modules/`, `.env*`, `.DS_Store`,
  `.idea/`. Editor swap files (`*.swp`) are not ignored yet, so leave them out of
  commits (or add `*.swp` to `.gitignore`).

## Checking the live site

```sh
curl -s https://pyrotima.apartments/robots.txt
curl -s https://pyrotima.apartments/sitemap.xml
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://www.pyrotima.com/
```
