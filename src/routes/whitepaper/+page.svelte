<script lang="ts">
	import DocLayout from '#lib/components/layout/DocLayout.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import {
		getLocalizedBenchmarks80MB,
		getLocalizedPriorArt
	} from '#lib/data/i18nData.js';
	import { getBibtexCitation, SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	const locale = $derived(getLocale());
	let copiedBib = $state(false);
	const benchmarks = $derived(getLocalizedBenchmarks80MB());
	const priorArt = $derived(getLocalizedPriorArt());

	const toc = $derived([
		{ id: 'abstract', hex: '0x01', label: m.wp_toc_1() },
		{ id: 'first-principles', hex: '0x02', label: m.wp_toc_2() },
		{ id: 'evaluation', hex: '0x03', label: m.wp_toc_3() },
		{ id: 'citation', hex: '0x04', label: m.wp_toc_4() },
		{ id: 'prior-art', hex: '0x05', label: m.wp_toc_5() }
	]);

	async function copyBib() {
		try {
			await navigator.clipboard.writeText(getBibtexCitation(releaseStore.version));
			copiedBib = true;
			setTimeout(() => (copiedBib = false), 2000);
		} catch {
			// Ignore
		}
	}
</script>

<SeoHead
	title={m.whitepaper_page_title()}
	description={m.whitepaper_page_desc()}
	path="/whitepaper"
	{locale}
	isScholarly={true}
/>

<DocLayout
	badge="WHITEPAPER · ZENODO DOI {SITE_META.doi}"
	title={m.whitepaper_page_title()}
	lead={m.whitepaper_page_desc()}
	{toc}
>
	<!-- Section 1: Abstract -->
	<section id="abstract" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">{m.wp_s1_tag()}</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.wp_s1_title()}
		</h2>
		<div class="font-binary mt-2 flex flex-wrap items-center gap-3 text-xs text-fg-muted">
			<span>{m.wp_s1_published()}: <strong class="text-fg-primary">{SITE_META.datePublished}</strong></span>
			<span>·</span>
			<a href={SITE_META.doiUrl} target="_blank" rel="noopener noreferrer" class="text-lane-proof underline">
				https://doi.org/{SITE_META.doi}
			</a>
		</div>

		<p class="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.wp_s1_p1()}
		</p>
		<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.wp_s1_p2()}
		</p>
	</section>

	<!-- Section 2: First Principles -->
	<section id="first-principles" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-schedule">[0x02] FIRST-PRINCIPLES DECONSTRUCTION</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.wp_s2_title()}
		</h2>
		<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
			<div class="rounded-xl border border-subtle bg-surface-1 p-5">
				<div class="font-binary text-xs font-bold text-status-error">{m.wp_s2_old_title()}</div>
				<ul class="mt-2.5 space-y-2 text-xs leading-relaxed text-fg-secondary">
					<li>• {m.wp_s2_old_1()}</li>
					<li>• {m.wp_s2_old_2()}</li>
					<li>• {m.wp_s2_old_3()}</li>
				</ul>
			</div>
			<div class="rounded-xl border border-lane-proof/50 bg-surface-1 p-5">
				<div class="font-binary text-xs font-bold text-lane-proof">{m.wp_s2_new_title()}</div>
				<ul class="mt-2.5 space-y-2 text-xs leading-relaxed text-fg-secondary">
					<li>• {m.wp_s2_new_1()}</li>
					<li>• {m.wp_s2_new_2()}</li>
					<li>• {m.wp_s2_new_3()}</li>
				</ul>
			</div>
		</div>
	</section>

	<!-- Section 3: Empirical Evaluation -->
	<section id="evaluation" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-proof">[0x03] EMPIRICAL EVALUATION (80 MB / 10M F64)</div>
		<h2 class="text-2xl font-black text-fg-primary">{m.wp_s3_title()}</h2>
		<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_impl()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_mode()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_latency()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_bw()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_speedup()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each benchmarks as b (b.id)}
						<tr class={b.isWinner ? 'bg-lane-proof/15 font-bold text-fg-primary' : ''}>
							<td class="px-3.5 py-2.5 text-fg-primary">{b.label}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{b.execMode}</td>
							<td class="px-3.5 py-2.5 text-right">{b.latencyMs.toFixed(2)} ms</td>
							<td class="px-3.5 py-2.5 text-right text-lane-proof font-bold">{b.bandwidthGBs.toFixed(2)} GB/s</td>
							<td class="px-3.5 py-2.5 text-right">{b.speedupVsC}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 4: Zenodo DOI & BibTeX -->
	<section id="citation" class="p-6 sm:p-8 lg:p-10">
		<div class="mb-3 flex flex-wrap items-center justify-between gap-2">
			<div>
				<div class="font-binary text-xs font-bold text-lane-algorithm">[0x04] ACADEMIC CITATION</div>
				<h2 class="text-2xl font-black text-fg-primary">{m.wp_s4_title()}</h2>
			</div>
			<button
				type="button"
				onclick={copyBib}
				class="font-binary cursor-pointer rounded-xl border border-subtle bg-surface-2 px-3.5 py-2 text-xs font-bold text-fg-primary hover:border-lane-proof"
			>
				{copiedBib ? m.footer_copied() : m.footer_copy_bibtex()}
			</button>
		</div>
		<pre
			class="font-binary overflow-x-auto rounded-xl border border-subtle bg-surface-1 p-4 text-xs leading-relaxed text-fg-secondary"><code>{getBibtexCitation(releaseStore.version)}</code></pre>
	</section>

	<!-- Section 5: Cryptographic SHA-256 Prior Art Manifest -->
	<section id="prior-art" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-proof">[0x05] CRYPTOGRAPHIC PRIOR ART (SHA-256 + OPENTIMESTAMPS)</div>
		<h2 class="text-2xl font-black text-fg-primary">{m.wp_s5_title()}</h2>
		<p class="mt-2 text-sm text-fg-secondary">
			{m.wp_s5_desc()}
		</p>

		<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_path()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_role()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_sha256()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each priorArt as item (item.path)}
						<tr>
							<td class="px-3.5 py-2.5 font-bold text-lane-algorithm">{item.path}</td>
							<td class="px-3.5 py-2.5 font-sans text-fg-secondary">
								{item.role}
							</td>
							<td class="px-3.5 py-2.5 text-[11px] text-fg-muted select-all">{item.sha256}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
</DocLayout>
