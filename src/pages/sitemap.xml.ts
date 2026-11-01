/*
  /sitemap.xml: the list of pages search engines should index.
  The legal pages are left out while they are marked noindex
  (they still contain [bracketed] placeholders).
*/
import type { APIRoute } from 'astro';
import { units, unitUrl } from '../data/units';

export const GET: APIRoute = ({ site }) => {
	const paths = ['/', ...units.map((u) => unitUrl(u.slug))];
	const urls = paths.map((path) => `\t<url><loc>${new URL(path, site).href}</loc></url>`).join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
	);
};
