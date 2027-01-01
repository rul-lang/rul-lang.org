/// <reference types="node" />
import { execFileSync } from 'node:child_process';
import { SITE_META } from '#lib/data/siteMeta.js';
import { locales } from '#lib/paraglide/runtime.js';
import type { RequestHandler } from './$types';

export const prerender = true;

const ROUTES = ['/', '/spec', '/changelog', '/roadmap', '/whitepaper'] as const;

function buildLocalizedUrl(base: string, route: string, loc: string): string {
	if (loc === 'en') {
		return `${base}${route === '/' ? '/' : route}`;
	}
	return `${base}${route === '/' ? `/${loc}` : `/${loc}${route}`}`;
}

/** Last content change: the newer of the latest release and the last commit, never the build date. */
function lastModified(): string {
	let committed = '';
	try {
		committed = execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim();
	} catch {
		// Builds from an archive have no git history.
	}
	return committed > SITE_META.defaultPublishedAt ? committed : SITE_META.defaultPublishedAt;
}

export const GET: RequestHandler = () => {
	const base = SITE_META.canonicalBase;
	const lastmod = lastModified();

	const localizedEntries = ROUTES.flatMap((route) => {
		const enUrl = buildLocalizedUrl(base, route, 'en');
		const priority = route === '/' ? '1.0' : '0.9';
		const alternateLinks = locales
			.map(
				(loc) =>
					`    <xhtml:link rel="alternate" hreflang="${loc}" href="${buildLocalizedUrl(base, route, loc)}" />`
			)
			.join('\n');

		return locales.map((loc) => {
			const locUrl = buildLocalizedUrl(base, route, loc);
			return `  <url>
    <loc>${locUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternateLinks}
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`;
		});
	}).join('\n');

	const agentEntries = ['/llms.txt', '/llms-full.txt', '/.well-known/mcp.json']
		.map(
			(path) => `  <url>
    <loc>${base}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${localizedEntries}
${agentEntries}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
