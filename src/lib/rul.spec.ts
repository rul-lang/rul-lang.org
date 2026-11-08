import { describe, expect, it } from 'vitest';
import { BYTE_FIELDS_16, PIPELINE_7_NODES } from './data/pipeline7Nodes';
import { OPCODES_29 } from './data/opcodes29';
import { SCHEDULE_POLICIES } from './data/benchmarks80MB';
import { AEO_FAQS, SITE_META } from './data/siteMeta';
import { workbench } from './state/workbench.svelte';
import enMessages from '../../messages/en.json';
import viMessages from '../../messages/vi.json';
import zhMessages from '../../messages/zh.json';
import jaMessages from '../../messages/ja.json';
import koMessages from '../../messages/ko.json';
import ruMessages from '../../messages/ru.json';
import deMessages from '../../messages/de.json';
import frMessages from '../../messages/fr.json';
import esMessages from '../../messages/es.json';
import ptMessages from '../../messages/pt.json';
import itMessages from '../../messages/it.json';
import nlMessages from '../../messages/nl.json';
import inlangSettings from '../../project.inlang/settings.json';

const ALL_CATALOGS: Record<string, Record<string, string>> = {
	en: enMessages,
	vi: viMessages,
	zh: zhMessages,
	ja: jaMessages,
	ko: koMessages,
	ru: ruMessages,
	de: deMessages,
	fr: frMessages,
	es: esMessages,
	pt: ptMessages,
	it: itMessages,
	nl: nlMessages
};

describe('Rul (.rl) Binary Spec & Website Data Invariants', () => {
	it('maintains exact 16-byte NodeFrame layout and strict topological order (inA < idx, inB < idx)', () => {
		expect(PIPELINE_7_NODES).toHaveLength(7);

		for (const node of PIPELINE_7_NODES) {
			expect(node.bytes16).toHaveLength(16);
			if (node.inA !== null) {
				expect(node.inA).toBeLessThan(node.idx);
			}
			if (node.inB !== null) {
				expect(node.inB).toBeLessThan(node.idx);
			}
		}
	});

	it('defines all 16 NodeFrame byte fields (0..15) and 29 deterministic opcodes', () => {
		expect(BYTE_FIELDS_16).toHaveLength(16);
		expect(BYTE_FIELDS_16.map((f) => f.byteIdx)).toEqual(
			Array.from({ length: 16 }, (_, idx) => idx)
		);
		expect(OPCODES_29).toHaveLength(29);
	});

	it('keeps 100% key parity across all 12 global language catalogs with English (en) as base', () => {
		expect(inlangSettings.locales).toEqual([
			'en',
			'vi',
			'zh',
			'ja',
			'ko',
			'ru',
			'de',
			'fr',
			'es',
			'pt',
			'it',
			'nl'
		]);

		const enKeys = Object.keys(enMessages)
			.filter((k) => k !== '$schema')
			.sort();

		expect(enKeys.length).toBeGreaterThanOrEqual(377);

		for (const [localeCode, catalog] of Object.entries(ALL_CATALOGS)) {
			const keys = Object.keys(catalog)
				.filter((k) => k !== '$schema')
				.sort();
			expect(keys, `Locale ${localeCode} key parity`).toEqual(enKeys);

			for (const key of enKeys) {
				expect(catalog[key].trim().length, `Locale ${localeCode}.${key} non-empty`).toBeGreaterThan(
					0
				);
			}
		}
	});

	it('includes baseline v0.4.0 metadata, Zenodo DOI, Discord redirect metadata, and all 4 execution schedules', () => {
		expect(SITE_META.defaultVersion).toBe('0.4.0');
		expect(SITE_META.defaultTag).toBe('v0.4.0');
		expect(SITE_META.doi).toBe('10.5281/zenodo.23722094');
		expect(SITE_META.discordPath).toBe('/discord');
		expect(SITE_META.discordCanonicalUrl).toBe('https://rul-lang.org/discord');
		expect(SITE_META.discordInviteUrl).toBe('https://discord.gg/esEdXcz4Py');
		expect(SCHEDULE_POLICIES.map((s) => s.id)).toEqual([
			'auto_l1',
			'simd',
			'multicore',
			'zonemap'
		]);
		expect(AEO_FAQS.length).toBeGreaterThanOrEqual(6);
	});

	it('defaults to English (en) locale and Light Mode (light) theme', () => {
		expect(inlangSettings.baseLocale).toBe('en');
		expect(workbench.theme).toBe('light');
	});
});
