<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import DocLayout from '#lib/components/layout/DocLayout.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import { getLocalizedMilestones } from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';

	const locale = $derived(getLocale());
	const allMilestones = $derived(getLocalizedMilestones(locale));
	const shippedMilestones = $derived(allMilestones.filter((ms) => ms.status === 'shipped'));
	const upcomingMilestones = $derived(allMilestones.filter((ms) => ms.status !== 'shipped'));

	const toc = $derived([
		{ id: 'overview', label: m.rm_toc_1() },
		{ id: 'shipped', label: m.rm_toc_shipped({ version: releaseStore.version }) },
		{ id: 'upcoming', label: m.rm_toc_2() },
		{ id: 'non-goals', label: m.rm_toc_3() }
	]);
</script>

<SeoHead
	title={m.roadmap_page_title({ version: releaseStore.version })}
	description={m.roadmap_page_desc({ version: releaseStore.version })}
	path="/roadmap"
	{locale}
/>

<DocLayout
	badge="ROADMAP · v0.1 - {releaseStore.tag} SHIPPED"
	title={m.roadmap_page_title({ version: releaseStore.version })}
	lead={m.roadmap_page_desc({ version: releaseStore.version })}
	{toc}
>
	<!-- Section 1: Overview -->
	<section id="overview" class="p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">{m.rm_s1_title()}</h2>
		<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.rm_s1_body({ version: releaseStore.version })}
		</p>
		<div class="mt-4">
			<a
				href={localizeHref('/changelog')}
				class="font-binary inline-flex items-center gap-1.5 rounded-lg border border-strong bg-surface-1 px-3.5 py-2 text-xs font-bold text-fg-primary hover:bg-surface-2"
			>
				{m.nav_changelog()} &rarr;
			</a>
		</div>
	</section>

	<!-- Section 2: Shipped Milestones (v0.1 -> latest) -->
	<section id="shipped" class="space-y-5 p-6 sm:p-8 lg:p-10">
		<div>
			<h2 class="text-2xl font-black text-fg-primary">
				{m.rm_shipped_title({ version: releaseStore.version })}
			</h2>
			<p class="mt-1.5 text-sm text-fg-secondary">
				{m.rm_shipped_desc({ version: releaseStore.version })}
			</p>
		</div>

		<div class="space-y-4">
			{#each shippedMilestones as ms (ms.id)}
				<article class="rounded-xl border border-lane-proof/40 bg-surface-1 p-5">
					<div class="font-binary flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-2.5 text-xs">
						<span class="font-black text-lane-algorithm">{ms.version} · {ms.timeframe}</span>
						<span class="font-bold text-lane-proof">{m.road_status_shipped()}</span>
					</div>
					<h3 class="mt-3 text-base font-extrabold text-fg-primary sm:text-lg">{ms.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-fg-secondary">{ms.summary}</p>
					<ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-fg-secondary sm:text-sm">
						{#each ms.bullets as bullet, idx (idx)}
							<li class="rounded-lg border border-grid bg-canvas px-3 py-2">
								{bullet}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<!-- Section 3: Upcoming (v1.4, v1.5, selfhost/) -->
	<section id="upcoming" class="space-y-5 p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">{m.rm_s2_title()}</h2>

		<div class="space-y-4">
			{#each upcomingMilestones as ms (ms.id)}
				<article class="rounded-xl border border-subtle bg-surface-1 p-5">
					<div class="font-binary flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-2.5 text-xs">
						<span class="font-black text-lane-schedule">{ms.version} · {ms.timeframe}</span>
						<span class="font-bold text-fg-muted">
							{ms.status === 'active'
								? m.road_status_active()
								: ms.status === 'experimental'
									? m.road_status_experimental()
									: m.road_status_planned()}
						</span>
					</div>
					<h3 class="mt-3 text-base font-extrabold text-fg-primary sm:text-lg">{ms.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-fg-secondary">{ms.summary}</p>
					<ul class="mt-3 space-y-1.5 text-xs leading-relaxed text-fg-secondary sm:text-sm">
						{#each ms.bullets as bullet, idx (idx)}
							<li class="rounded-lg border border-grid bg-canvas px-3 py-2">
								{bullet}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<!-- Section 4: Non-Goals -->
	<section id="non-goals" class="p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">{m.rm_s3_title()}</h2>
		<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r1_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.rm_s3_r1_desc()}</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r2_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.rm_s3_r2_desc()}</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.rm_s3_r3_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.rm_s3_r3_desc()}</p>
			</div>
		</div>
	</section>
</DocLayout>
