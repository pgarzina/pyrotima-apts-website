/*
  /robots.txt: lets search engines crawl the whole site and points them
  to the sitemap. (Pages that shouldn't be listed use a noindex tag instead.)
*/
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
	new Response(
		`User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', site).href}
`,
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
	);
