import { describe, expect, it, vi } from 'vitest';

// Simulate the next release: everything that names "the current version" has to follow the data.
vi.mock('./data/release-meta.generated.json', async (importOriginal) => {
	const original = await importOriginal<{ default: Record<string, unknown> }>();
	return {
		default: {
			...original.default,
			latestTag: 'v9.9.9',
			latestVersion: '9.9.9',
			latestPublishedAt: '2099-01-01'
		}
	};
});

import * as m from '#lib/paraglide/messages.js';
import { locales } from '#lib/paraglide/runtime.js';
import { canUseSnapshot } from '../../scripts/fetch-releases';
import { GET as llms } from '../routes/llms.txt/+server';
import { GET as llmsFull } from '../routes/llms-full.txt/+server';
import { GET as mcp } from '../routes/.well-known/mcp.json/+server';
import { GET as sitemap } from '../routes/sitemap.xml/+server';

const catalogs = import.meta.glob<Record<string, string>>('../../messages/*.json', {
	eager: true,
	import: 'default'
});

const body = async (handler: unknown) =>
	(await (handler as () => Response | Promise<Response>)()).text();

describe('a newer release needs no manual edit', () => {
	it('flows into mcp.json, llms.txt, llms-full.txt and the sitemap', async () => {
		expect(JSON.parse(await body(mcp)).version).toBe('9.9.9');
		for (const handler of [llms, llmsFull]) {
			const text = await body(handler);
			expect(text).toContain('v9.9.9');
			expect(text).not.toContain('undefined');
		}
		expect(await body(sitemap)).toContain('<lastmod>2099-01-01</lastmod>');
	});

	it('flows into the homepage title and description in all languages', () => {
		for (const locale of locales) {
			expect(m.site_title({ version: '9.9.9' }, { locale })).toContain('9.9.9');
			expect(m.site_description({ version: '9.9.9' }, { locale })).toContain('9.9.9');
		}
	});

	it('has no current version typed into any message', () => {
		// Keys that name the release a fix or measurement belongs to.
		const historical = new Set(['bench_provenance_note', 'faq_7_a']);
		expect(Object.keys(catalogs)).toHaveLength(12);
		for (const [file, catalog] of Object.entries(catalogs)) {
			for (const [key, value] of Object.entries(catalog)) {
				if (historical.has(key)) continue;
				expect(value, `${file} ${key}`).not.toMatch(/(?<![\d.])v?1\.\d{1,2}\.\d{1,2}(?![\d.])/);
			}
		}
	});

	it('only lets local and pull-request builds fall back to the committed snapshot', () => {
		expect(canUseSnapshot({})).toBe(true);
		expect(canUseSnapshot({ CI: 'true', GITHUB_EVENT_NAME: 'pull_request' })).toBe(true);
		for (const event of ['push', 'schedule', 'repository_dispatch', 'workflow_dispatch']) {
			expect(canUseSnapshot({ CI: 'true', GITHUB_EVENT_NAME: event })).toBe(false);
		}
	});
});
