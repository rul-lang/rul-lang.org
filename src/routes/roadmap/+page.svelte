<script lang="ts">
	import DocLayout from '#lib/components/layout/DocLayout.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import { getLocalizedMilestones } from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const locale = $derived(getLocale());
	const milestones = $derived(getLocalizedMilestones());

	const toc = $derived([
		{ id: 'why-data-first', hex: '0x01', label: m.rm_toc_1() },
		{ id: 'milestones', hex: '0x02', label: m.rm_toc_2() },
		{ id: 'non-goals', hex: '0x03', label: m.rm_toc_3() }
	]);
</script>

<SeoHead
	title={m.roadmap_page_title()}
	description={m.roadmap_page_desc()}
	path="/roadmap"
	{locale}
/>

<DocLayout
	badge="ROADMAP · v0.4.0 → v1.0"
	title={m.roadmap_page_title()}
	lead={m.roadmap_page_desc()}
	{toc}
>
	<!-- Section 1: Why Data Pipelines First -->
	<section id="why-data-first" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">[0x01] STRATEGY</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.rm_s1_title()}
		</h2>
		<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.rm_s1_body()}
		</p>
	</section>

	<!-- Section 2: Milestones -->
	<section id="milestones" class="p-6 sm:p-8 lg:p-10 space-y-6">
		<div class="font-binary text-xs font-bold text-lane-schedule">[0x02] SIX-MONTH ROADMAP TO v1.0</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.rm_s2_title()}
		</h2>

		<div class="space-y-5">
			{#each milestones as ms (ms.id)}
				<div class="rounded-2xl border border-subtle bg-surface-1 p-5 sm:p-6">
					<div class="font-binary flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3 text-xs">
						<span class="font-black text-lane-algorithm">{ms.version} · {ms.timeframe}</span>
						<span class="font-bold text-lane-proof uppercase">
							{ms.status === 'shipped'
								? m.road_status_shipped()
								: ms.status === 'active'
									? m.road_status_active()
									: m.road_status_planned()}
						</span>
					</div>
					<h3 class="mt-3 text-lg font-extrabold text-fg-primary sm:text-xl">
						{ms.title}
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
						{ms.summary}
					</p>
					<ul class="mt-4 space-y-2 text-xs leading-relaxed text-fg-secondary sm:text-sm">
						{#each ms.bullets as bullet, idx (idx)}
							<li class="rounded-lg border border-grid bg-canvas px-3.5 py-2.5">
								<span class="font-binary mr-1.5 font-bold text-lane-algorithm">0{idx + 1}.</span>
								{bullet}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Section 3: Non-Goals -->
	<section id="non-goals" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-proof">[0x03] ARCHITECTURAL DISCIPLINE</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.rm_s3_title()}
		</h2>
		<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r1_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.rm_s3_r1_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r2_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.rm_s3_r2_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r3_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.rm_s3_r3_desc()}
				</p>
			</div>
		</div>
	</section>
</DocLayout>
