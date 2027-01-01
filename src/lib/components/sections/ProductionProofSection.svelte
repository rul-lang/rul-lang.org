<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import {
		ENZY_AWS_ARM64_BENCHMARKS,
		ENZY_AWS_X86_BENCHMARKS
	} from '#lib/data/benchmarks80MB.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';

	let archTab = $state<'x86_64' | 'arm64'>('x86_64');

	const activeRows = $derived(
		archTab === 'x86_64' ? ENZY_AWS_X86_BENCHMARKS : ENZY_AWS_ARM64_BENCHMARKS
	);
</script>

<SectionFrame id="production" eyebrow={m.prod_eyebrow()} lane="proof">
	<div class="max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.prod_title()}
		</h2>
		<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.prod_subtitle()}
		</p>
	</div>

	<!-- Primary Proof: Enzy v0.2.0 AWS 2-Node Benchmark Table -->
	<div class="mt-7 rounded-xl border border-subtle bg-surface-1 p-4 sm:p-6">
		<div class="mb-4 flex flex-col justify-between gap-3 border-b border-grid pb-4 md:flex-row md:items-center">
			<div>
				<div class="flex flex-wrap items-center gap-2">
					<h3 class="text-lg font-extrabold text-fg-primary">
						Enzy v0.2.0
					</h3>
					<a
						href={SITE_META.enzyRepo}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded-lg border border-subtle bg-canvas px-2 py-0.5 text-xs font-semibold text-lane-algorithm hover:border-lane-algorithm"
					>
						github.com/creditbird/enzy ↗
					</a>
				</div>
				<p class="mt-1 text-xs leading-relaxed text-fg-secondary sm:text-sm">
					{m.prod_enzy_desc()}
				</p>
			</div>

			<div
				class="flex max-w-full flex-wrap self-start gap-1 rounded-lg border border-subtle bg-canvas p-1"
				role="tablist"
				aria-label="AWS Benchmark Architecture"
			>
				<button
					type="button"
					role="tab"
					aria-selected={archTab === 'x86_64'}
					onclick={() => (archTab = 'x86_64')}
					class="font-binary cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors {archTab ===
					'x86_64'
						? 'bg-fg-primary text-canvas'
						: 'text-fg-muted hover:text-fg-primary'}"
				>
					AWS c7i x86_64 (85.0M reqs)
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={archTab === 'arm64'}
					onclick={() => (archTab = 'arm64')}
					class="font-binary cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors {archTab ===
					'arm64'
						? 'bg-fg-primary text-canvas'
						: 'text-fg-muted hover:text-fg-primary'}"
				>
					AWS c7g ARM64 (74.5M reqs)
				</button>
			</div>
		</div>

		<div class="overflow-x-auto rounded-lg border border-grid bg-canvas">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.prod_col_stack()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">GET /health (p99)</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">GET Auth+SQLite (p99)</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">POST Auth+SQLite (p99)</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.prod_col_build()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.prod_col_binary()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.prod_col_ram()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each activeRows as row (row.stack)}
						<tr class={row.isRul ? 'bg-lane-proof/10 font-bold text-fg-primary' : 'text-fg-secondary'}>
							<td class="px-3.5 py-2.5 {row.isRul ? 'font-extrabold text-fg-primary' : 'font-semibold text-fg-primary'}">
								{row.stack}
							</td>
							<td class="px-3.5 py-2.5 text-right">
								<span class={row.isRul ? 'text-lane-proof font-extrabold' : ''}>{row.healthRps}</span>
								<span class="text-fg-dim"> ({row.healthP99})</span>
							</td>
							<td class="px-3.5 py-2.5 text-right">
								<span class={row.isRul ? 'text-lane-proof font-extrabold' : ''}>{row.getRps}</span>
								<span class="text-fg-dim"> ({row.getP99})</span>
							</td>
							<td class="px-3.5 py-2.5 text-right">
								<span class={row.isRul ? 'text-lane-proof font-extrabold' : ''}>{row.postRps}</span>
								<span class="text-fg-dim"> ({row.postP99})</span>
							</td>
							<td class="px-3.5 py-2.5 text-right {row.isRul ? 'text-lane-algorithm font-extrabold' : ''}">
								{row.compileTime}
							</td>
							<td class="px-3.5 py-2.5 text-right">{row.binarySize}</td>
							<td class="px-3.5 py-2.5 text-right">{row.peakRam}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<p class="mt-3 text-xs leading-relaxed text-fg-muted">
			{m.prod_enzy_footnote()}
			<a href="{SITE_META.enzyRepo}#readme" target="_blank" rel="noopener noreferrer" class="underline">Enzy README ↗</a>
		</p>
	</div>

	<!-- Secondary Asymmetric Strip: NEP v0.3.2 (7 cols) + Embedded Crate & Ecosystem (5 cols) -->
	<div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
		<!-- NEP v0.3.2 -->
		<article class="flex min-w-0 flex-col justify-between rounded-xl border border-subtle bg-surface-1 p-5 lg:col-span-7">
			<div>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h3 class="text-lg font-extrabold text-fg-primary">NEP v0.3.2</h3>
					<a
						href={SITE_META.nepRepo}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded-lg border border-subtle bg-canvas px-2 py-0.5 text-xs font-semibold text-lane-algorithm hover:border-lane-algorithm"
					>
						github.com/creditbird/nep ↗
					</a>
				</div>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{m.prod_nep_desc()}
				</p>
			</div>

			<div class="font-binary mt-5 grid grid-cols-2 gap-3 border-t border-grid pt-4 sm:grid-cols-4">
				<div>
					<div class="text-lg font-black text-lane-proof">4.43 ms</div>
					<div class="text-[11px] text-fg-muted">Hybrid recall p95</div>
				</div>
				<div>
					<div class="text-lg font-black text-fg-primary">0.41 ms</div>
					<div class="text-[11px] text-fg-muted">Context read p95</div>
				</div>
				<div>
					<div class="text-lg font-black text-lane-algorithm">97.2%</div>
					<div class="text-[11px] text-fg-muted">LongMemEval R@5</div>
				</div>
				<div>
					<div class="text-lg font-black text-fg-primary">~700 kB</div>
					<div class="text-[11px] text-fg-muted">nepd + 62.0 kB .so</div>
				</div>
			</div>
		</article>

		<!-- Embedded Rust Crate & Ecosystem -->
		<article class="flex min-w-0 flex-col justify-between rounded-xl border border-subtle bg-surface-2 p-5 lg:col-span-5">
			<div>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h3 class="text-lg font-extrabold text-fg-primary">rul {releaseStore.version} Crate</h3>
					<a
						href={SITE_META.cratesIoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded-lg border border-subtle bg-canvas px-2 py-0.5 text-xs font-semibold text-lane-schedule hover:border-lane-schedule"
					>
						crates.io/crates/rul ↗
					</a>
				</div>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{m.prod_crate_desc()}
				</p>
			</div>

			<div class="font-binary mt-5 space-y-1.5 border-t border-grid pt-4 text-xs text-fg-secondary">
				<div class="flex items-center justify-between">
					<span>Install CLI / lib</span>
					<code class="rounded bg-canvas px-2 py-0.5 font-bold text-fg-primary">cargo install rul</code>
				</div>
				<div class="flex items-center justify-between">
					<span>Columnar APIs</span>
					<span class="font-semibold text-fg-primary">VerifiedProgram, Bloom, TileDecode</span>
				</div>
				<div class="flex items-center justify-between">
					<span>Used in OSS</span>
					<span class="font-semibold text-lane-proof">rul-sqlite, Enzy, NEP</span>
				</div>
			</div>
		</article>
	</div>
</SectionFrame>
