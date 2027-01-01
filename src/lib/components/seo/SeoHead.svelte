<script lang="ts">
	import { getLocalizedFaqs } from '#lib/data/i18nData.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import { locales } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	interface Props {
		title: string;
		description: string;
		path?: string;
		locale?: string;
		isScholarly?: boolean;
		includeFaqSchema?: boolean;
	}

	let {
		title,
		description,
		path = '/',
		locale = 'en',
		isScholarly = false,
		includeFaqSchema = false
	}: Props = $props();

	const OG_LOCALE_MAP: Record<string, string> = {
		en: 'en_US',
		vi: 'vi_VN',
		zh: 'zh_CN',
		ja: 'ja_JP',
		ko: 'ko_KR',
		ru: 'ru_RU',
		de: 'de_DE',
		fr: 'fr_FR',
		es: 'es_ES',
		pt: 'pt_BR',
		it: 'it_IT',
		nl: 'nl_NL'
	};

	function localizedUrlFor(cleanRoute: string, loc: string): string {
		if (loc === 'en') {
			return `${SITE_META.canonicalBase}${cleanRoute === '/' ? '/' : cleanRoute}`;
		}
		return `${SITE_META.canonicalBase}${cleanRoute === '/' ? `/${loc}` : `/${loc}${cleanRoute}`}`;
	}

	const cleanPath = $derived.by(() => {
		const nonEnLocales = locales.filter((l) => l !== 'en');
		const pattern = new RegExp(`^\\/(${nonEnLocales.join('|')})(?=\\/|$)`);
		return path.replace(pattern, '') || '/';
	});

	const enUrl = $derived(localizedUrlFor(cleanPath, 'en'));
	const canonicalUrl = $derived(localizedUrlFor(cleanPath, locale));
	const ogImageUrl = `${SITE_META.canonicalBase}/og-banner.png`;

	const jsonLdString = $derived.by(() => {
		const operatingSystems = [
			'Linux x86_64',
			'Linux AArch64',
			'macOS Apple Silicon',
			'Windows x64'
		];

		const languageNode = {
			'@type': 'ComputerLanguage',
			'@id': `${SITE_META.canonicalBase}/#language`,
			name: 'Rul (.rl)',
			alternateName: ['Rul', '.rl', '.rul', 'Rule-Carrying Unified Linear Graph'],
			description:
				'Production and enterprise systems programming language for AI / SI Agents compiling Compact .rul and 128-bit .rl binary IR to zero-LLVM native binaries with static memory and capability verification.',
			url: SITE_META.canonicalBase
		};

		const graph: Record<string, unknown>[] = [
			languageNode,
			{
				'@type': 'SoftwareApplication',
				'@id': `${SITE_META.canonicalBase}/#application`,
				name: 'Rul (.rl) Toolchain',
				applicationCategory: 'DeveloperApplication',
				softwareVersion: releaseStore.version,
				operatingSystem: operatingSystems,
				description,
				url: SITE_META.canonicalBase,
				downloadUrl: releaseStore.url,
				releaseNotes: `${SITE_META.canonicalBase}/changelog`,
				license: [
					'https://opensource.org/licenses/MIT',
					'https://www.apache.org/licenses/LICENSE-2.0'
				],
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD'
				}
			},
			{
				'@type': 'SoftwareSourceCode',
				'@id': `${SITE_META.canonicalBase}/#software`,
				name: 'Rul (.rl)',
				alternateName: 'Rule-Carrying Unified Linear Graph',
				description,
				version: releaseStore.version,
				softwareVersion: releaseStore.version,
				programmingLanguage: { '@id': `${SITE_META.canonicalBase}/#language` },
				runtimePlatform: [
					...operatingSystems,
					'WebAssembly (wasm32-unknown-unknown library)'
				].join(', '),
				codeRepository: SITE_META.githubRepo,
				downloadUrl: releaseStore.url,
				license: [
					'https://opensource.org/licenses/MIT',
					'https://www.apache.org/licenses/LICENSE-2.0'
				],
				sameAs: [
					SITE_META.githubRepo,
					SITE_META.rulExtRepo,
					SITE_META.cratesIoUrl,
					SITE_META.doiUrl,
					SITE_META.discordCanonicalUrl
				]
			},
			{
				'@type': 'ScholarlyArticle',
				'@id': `${SITE_META.canonicalBase}/whitepaper/#article`,
				headline:
					'Rul (.rl): A 128-Bit Schedule- and Proof-Carrying Binary SSA-DAG Programming Language and Execution Engine for Autonomous AI Agents',
				datePublished: SITE_META.datePublished,
				identifier: {
					'@type': 'PropertyValue',
					propertyID: 'DOI',
					value: SITE_META.doi
				},
				sameAs: SITE_META.doiUrl,
				url: `${SITE_META.canonicalBase}/whitepaper`
			}
		];

		if (includeFaqSchema) {
			graph.push({
				'@type': 'FAQPage',
				'@id': `${canonicalUrl}#faq`,
				mainEntity: getLocalizedFaqs().map((item) => ({
					'@type': 'Question',
					name: item.question,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.answer
					}
				}))
			});
		}

		return JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': graph
		}).replace(/</g, '\\u003c');
	});
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta
		name="keywords"
		content="Rul, .rl, .rul, Production Systems Programming Language, Enterprise Systems Language, AI Agents, SI Agents, AI-Native Programming Language, 128-Bit Binary IR, Zero-LLVM Native AOT, Kani Proofs, CapabilityMask, rul-mcp, C-ABI Shared Libraries, Enzy, NEP"
	/>
	<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />

	<link rel="canonical" href={canonicalUrl} />
	{#each locales as loc (loc)}
		<link rel="alternate" hreflang={loc} href={localizedUrlFor(cleanPath, loc)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={enUrl} />

	<!-- OpenGraph -->
	<meta property="og:type" content={isScholarly ? 'article' : 'website'} />
	<meta
		property="og:site_name"
		content="Rul (.rl): Production Systems Language for AI & SI Agents"
	/>
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="340" />
	<meta property="og:locale" content={OG_LOCALE_MAP[locale] ?? 'en_US'} />

	<!-- X / Twitter Cards -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImageUrl} />

	<!-- Google Scholar / Highwire Press Academic Citation Meta Tags -->
	{#if isScholarly}
		<meta
			name="citation_title"
			content="Rul (.rl): A 128-Bit Schedule- and Proof-Carrying Binary SSA-DAG Programming Language and Execution Engine for Autonomous AI Agents"
		/>
		<meta name="citation_publication_date" content="2026/10/28" />
		<meta name="citation_doi" content={SITE_META.doi} />
		<meta name="citation_public_url" content={SITE_META.doiUrl} />
	{/if}

	<!-- Schema.org JSON-LD Graph (escaped < -> \u003c) -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLdString}</script>`}
</svelte:head>
