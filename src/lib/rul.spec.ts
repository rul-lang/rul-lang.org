import { describe, expect, it } from 'vitest';
import changelogPageRaw from '../routes/changelog/+page.svelte?raw';
import safeReleaseBodyRaw from './components/changelog/SafeReleaseBody.svelte?raw';
import { BYTE_FIELDS_16, PIPELINE_7_NODES } from './data/pipeline7Nodes';
import {
	CAPABILITY_BITS_12,
	KANI_PROOFS_9,
	OPCODES_105,
	PROOF_RULES_14,
	RUL_HEADER_64B_FIELDS
} from './data/opcodes105';
import {
	ENZY_AWS_ARM64_BENCHMARKS,
	ENZY_AWS_X86_BENCHMARKS,
	MCP_RESOURCES_20,
	MCP_TOOLS_12,
	RUL_EXT_7_PACKAGES,
	SCHEDULE_POLICIES,
	STDLIB_17_MODULES
} from './data/benchmarks80MB';
import { RELEASE_META, SITE_META } from './data/siteMeta';
import releasesSnapshot from './data/releases.generated.json';
import { workbench } from './state/workbench.svelte';
import {
	isSafeGithubAssetUrl,
	isSafeHttpsUrl,
	parseInlineTokens,
	parseSafeReleaseMarkdown
} from './utils/safeReleaseMarkdown';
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
import { getEnglishFaqs } from './data/faqs';
import { buildMcpManifest } from './data/mcpManifest';
import { GET as getLlmsTxt } from '../routes/llms.txt/+server';
import { GET as getLlmsFullTxt } from '../routes/llms-full.txt/+server';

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

describe('Rul (.rl) Spec, Ecosystem & Website Invariants', () => {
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

	it('defines 16 NodeFrame byte fields, 105 unique frozen opcodes, 14 ProofRuleKinds, 12 CapabilityBits, and 9 Kani proofs', () => {
		expect(BYTE_FIELDS_16).toHaveLength(16);
		expect(BYTE_FIELDS_16.map((f) => f.byteIdx)).toEqual(
			Array.from({ length: 16 }, (_, idx) => idx)
		);
		expect(RUL_HEADER_64B_FIELDS).toHaveLength(12);
		expect(OPCODES_105).toHaveLength(105);
		expect(new Set(OPCODES_105.map((o) => o.hex)).size).toBe(105);
		expect(new Set(OPCODES_105.map((o) => o.name)).size).toBe(105);
		expect(PROOF_RULES_14).toHaveLength(14);
		expect(CAPABILITY_BITS_12).toHaveLength(12);
		expect(KANI_PROOFS_9).toHaveLength(9);
	});

	it('exposes all 12 MCP tools with exact readOnlyHint parity, 20 resources, 17 stdlib modules, and 7 rul-ext packages', () => {
		expect(MCP_TOOLS_12).toHaveLength(12);
		const readOnlyNames = MCP_TOOLS_12.filter((t) => t.readOnlyHint)
			.map((t) => t.name)
			.sort();
		expect(readOnlyNames).toEqual([
			'rul_cas_intrinsics',
			'rul_decompile_and_inspect',
			'rul_diagnose_and_repair_hint',
			'rul_isa_reference'
		]);
		expect(MCP_RESOURCES_20).toHaveLength(20);
		expect(STDLIB_17_MODULES).toHaveLength(17);
		expect(RUL_EXT_7_PACKAGES).toHaveLength(7);
		expect(ENZY_AWS_X86_BENCHMARKS.length).toBe(5);
		expect(ENZY_AWS_ARM64_BENCHMARKS.length).toBe(5);

		// The generated /.well-known/mcp.json matches 12 tools & 20 resources
		const mcpManifest = buildMcpManifest();
		expect(mcpManifest.version).toBe(SITE_META.defaultVersion);
		expect(mcpManifest.title).toContain('Production Systems Language');
		expect(mcpManifest.title).toContain('AI / SI Agents');
		expect(mcpManifest.title.includes('—')).toBe(false);
		expect(mcpManifest.title.includes('–')).toBe(false);
		expect(mcpManifest.description).toContain('AI / SI Agents');
		expect(mcpManifest.tools).toHaveLength(12);
		expect(mcpManifest.resources).toHaveLength(20);
		const manifestReadOnly = mcpManifest.tools
			.filter((t) => t.annotations.readOnlyHint)
			.map((t) => t.name)
			.sort();
		expect(manifestReadOnly).toEqual(readOnlyNames);
	});

	it('keeps unified Production & Enterprise + AI / SI Agents positioning across all 12 locales and llms endpoints', async () => {
		expect(enMessages.site_title).toContain('Production Systems Language');
		expect(enMessages.site_title).toContain('AI & SI Agents');
		expect(enMessages.hero_eyebrow).toContain('Production');
		expect(enMessages.hero_eyebrow).toContain('AI / SI Agents');
		expect(enMessages.hero_title_line1).toContain('AI & SI Agents');
		expect(enMessages.hero_title_line2.toLowerCase()).toContain('production');

		expect(viMessages.site_title).toContain('Production');
		expect(viMessages.site_title).toContain('AI & SI Agents');
		expect(viMessages.hero_eyebrow).toContain('AI / SI Agents');

		for (const [localeCode, catalog] of Object.entries(ALL_CATALOGS)) {
			expect(catalog.site_title, `${localeCode}.site_title mentions AI & SI Agents`).toContain(
				'AI & SI Agents'
			);
			expect(catalog.site_title, `${localeCode}.site_title preserves version`).toContain(
				'(v{version})'
			);
			expect(catalog.hero_eyebrow, `${localeCode}.hero_eyebrow mentions AI / SI Agents`).toContain(
				'AI / SI Agents'
			);
			expect(
				catalog.hero_title_line1,
				`${localeCode}.hero_title_line1 mentions AI & SI Agents`
			).toContain('AI & SI Agents');
			expect(catalog.hero_lead, `${localeCode}.hero_lead mentions AI / SI Agents`).toContain(
				'AI / SI Agents'
			);
		}

		const llmsResponse = await getLlmsTxt({} as Parameters<typeof getLlmsTxt>[0]);
		const llmsText = await llmsResponse.text();
		expect(llmsText).toContain('Production & Enterprise Systems Programming Language for AI / SI Agents');
		expect(llmsText).toContain('AI / SI Agents and engineering teams');

		const llmsFullResponse = await getLlmsFullTxt({} as Parameters<typeof getLlmsFullTxt>[0]);
		const llmsFullText = await llmsFullResponse.text();
		expect(llmsFullText).toContain('for AI / SI Agents');
		expect(llmsFullText.toLowerCase()).toContain('production & enterprise');
	});

	it('keeps 100% key parity across all 12 language catalogs with zero em/en-dashes and zero internal project leaks', () => {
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

		expect(enKeys.length).toBeGreaterThanOrEqual(350);

		const forbiddenTerms = /\b(VTQA|KELVOT|SYNVOT|RULAI|MYELI|RSale|RustSale)\b/i;

		for (const [localeCode, catalog] of Object.entries(ALL_CATALOGS)) {
			const keys = Object.keys(catalog)
				.filter((k) => k !== '$schema')
				.sort();
			expect(keys, `Locale ${localeCode} key parity`).toEqual(enKeys);

			for (const key of enKeys) {
				const value = catalog[key];
				expect(value.trim().length, `Locale ${localeCode}.${key} non-empty`).toBeGreaterThan(0);
				expect(value.includes('—'), `Locale ${localeCode}.${key} has em-dash`).toBe(false);
				expect(value.includes('–'), `Locale ${localeCode}.${key} has en-dash`).toBe(false);
				expect(forbiddenTerms.test(value), `Locale ${localeCode}.${key} mentions internal project`).toBe(
					false
				);
			}
		}
	});

	it('has zero untranslated English prose strings across all 11 non-English catalogs', () => {
		// Purely technical strings (language names / numeric footprints / CLI commands) allowed to match en.json verbatim.
		const TECHNICAL_IDENTICAL_ALLOWLIST = new Set([
			'cmp_title',
			'cmp_6_c',
			'cmp_6_go',
			'cmp_6_rust',
			'ms_1_b1'
		]);

		const englishProseWords =
			/\b(the|with|without|before|across|every|which|that|this|from|does|their|into|through|between|where|when|how|what|there|these|those|other|about|under|after|build|runs|reads|writes|checks|returns|verifies|compares|enforces|validates|guarantees|eliminates|prevents)\b/gi;

		const enKeys = Object.keys(enMessages).filter((k) => k !== '$schema');

		for (const [localeCode, catalog] of Object.entries(ALL_CATALOGS)) {
			if (localeCode === 'en') continue;

			for (const key of enKeys) {
				if (TECHNICAL_IDENTICAL_ALLOWLIST.has(key)) continue;

				const enVal = ALL_CATALOGS.en[key];
				const locVal = catalog[key];
				const enWordCount = (enVal.match(/[A-Za-z]{2,}/g) ?? []).length;

				if (enWordCount >= 4) {
					expect(
						locVal,
						`Locale ${localeCode}.${key} is identical to en.json (untranslated English prose)`
					).not.toBe(enVal);
				}

				const enStopHits = new Set(
					(locVal.match(englishProseWords) ?? []).map((w) => w.toLowerCase())
				);
				expect(
					enStopHits.size,
					`Locale ${localeCode}.${key} still contains English prose (${[...enStopHits].join(', ')}): "${locVal}"`
				).toBeLessThan(3);
			}
		}
	});

	it('loads lightweight release metadata from release-meta.generated.json in sync with releases.generated.json', () => {
		expect(releasesSnapshot.releases.length).toBeGreaterThanOrEqual(10);
		expect(RELEASE_META.releaseCount).toBe(releasesSnapshot.releases.length);
		expect(RELEASE_META.latestVersion).toBe(releasesSnapshot.latestVersion);
		expect(RELEASE_META.latestTag).toBe(releasesSnapshot.latestTag);
		expect(SITE_META.defaultVersion).toBe(RELEASE_META.latestVersion);
		expect(SITE_META.defaultTag).toBe(RELEASE_META.latestTag);
		expect(SITE_META.cargoInstallCommand).toBe('cargo install rul');
		expect(SITE_META.cratesIoUrl).toBe('https://crates.io/crates/rul');
		expect(SITE_META.rulExtRepo).toBe('https://github.com/rul-lang/rul-ext');
		expect(SITE_META.enzyRepo).toBe('https://github.com/creditbird/enzy');
		expect(SITE_META.nepRepo).toBe('https://github.com/creditbird/nep');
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
		expect(getEnglishFaqs(SITE_META.defaultVersion).length).toBeGreaterThanOrEqual(6);
	});

	it('defaults to English (en) locale and Light Mode (light) theme', () => {
		expect(inlangSettings.baseLocale).toBe('en');
		expect(workbench.theme).toBe('light');
	});
});

describe('XSS-Safe Release Markdown Parser (safeReleaseMarkdown.ts)', () => {
	it('keeps underscores inside identifiers literal, as GitHub does', () => {
		for (const text of ['hash_join_sum_i64 and group_by_sum', 'RUL_E_070, __init__x, a__b__c']) {
			expect(parseInlineTokens(text)).toEqual([{ type: 'text', text }]);
		}
		expect(parseInlineTokens('an _emphasised_ and __strong__ word')).toEqual([
			{ type: 'text', text: 'an ' },
			{ type: 'italic', text: 'emphasised' },
			{ type: 'text', text: ' and ' },
			{ type: 'bold', text: 'strong' },
			{ type: 'text', text: ' word' }
		]);
		expect(parseInlineTokens('_hash_join_sum_i64_')).toEqual([
			{ type: 'italic', text: 'hash_join_sum_i64' }
		]);
	});

	it('strictly allows only https:// URLs and rejects javascript:, data:, vbscript:, and http:', () => {
		expect(isSafeHttpsUrl('https://github.com/rul-lang/rul/pull/152')).toBe(true);
		expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
		expect(isSafeHttpsUrl('JAVASCRIPT:alert(1)')).toBe(false);
		expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
		expect(isSafeHttpsUrl('vbscript:msgbox(1)')).toBe(false);
		expect(isSafeHttpsUrl('http://github.com/rul-lang/rul')).toBe(false);
		expect(isSafeHttpsUrl('https://github.com/rul-lang/rul\nnewline')).toBe(false);
	});

	it('validates GitHub asset download URLs strictly against https://github.com/', () => {
		expect(
			isSafeGithubAssetUrl(
				'https://github.com/rul-lang/rul/releases/download/v0.0.1/rul-linux-x86_64.tar.gz'
			)
		).toBe(true);
		expect(isSafeGithubAssetUrl('https://evil.example.com/rul.tar.gz')).toBe(false);
		expect(isSafeGithubAssetUrl('javascript:alert(1)')).toBe(false);
	});

	it('degrades malicious markdown links to plain text and preserves raw HTML as escaped text tokens', () => {
		const malicious =
			'Click [xss](javascript:alert(1)) or [data](data:text/html;base64,PHNjcmlwdD4=) or [vb](vbscript:1) and <script>alert("pwn")</script><img src=x onerror=alert(1)> plus [safe](https://github.com/rul-lang/rul).';
		const tokens = parseInlineTokens(malicious);

		const links = tokens.filter((t) => t.type === 'link');
		expect(links).toHaveLength(1);
		expect(links[0]).toEqual({
			type: 'link',
			text: 'safe',
			href: 'https://github.com/rul-lang/rul'
		});

		const textCombined = tokens
			.filter((t) => t.type === 'text')
			.map((t) => t.text)
			.join('');
		expect(textCombined).toContain('<script>alert("pwn")</script>');
		expect(textCombined).toContain('xss');
	});

	it('parses headings, lists, fenced code blocks, blockquotes, and tables into typed AST blocks', () => {
		const md = [
			'## Highlights',
			'',
			'> Important note about **v0.0.1**.',
			'',
			'- Added `--target-cpu=native` in https://github.com/rul-lang/rul/pull/143',
			'- Fixed `io_uring` close flush',
			'',
			'```bash',
			'cargo install rul',
			'```',
			'',
			'| Target | Format |',
			'| :--- | :--- |',
			'| Linux | ELF64 |'
		].join('\n');

		const blocks = parseSafeReleaseMarkdown(md);
		expect(blocks.map((b) => b.type)).toEqual([
			'heading',
			'blockquote',
			'list',
			'code',
			'table'
		]);
		const tableBlock = blocks[4];
		if (tableBlock?.type === 'table') {
			expect(tableBlock.headers).toHaveLength(2);
			expect(tableBlock.rows).toHaveLength(1);
		}
	});

	it('ensures /changelog components never use {@html}', () => {
		expect(changelogPageRaw.includes('{@html')).toBe(false);
		expect(safeReleaseBodyRaw.includes('{@html')).toBe(false);
	});
});
