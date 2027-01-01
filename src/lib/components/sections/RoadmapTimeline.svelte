<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import { getLocalizedNextMilestones } from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const nextMilestones = $derived(getLocalizedNextMilestones());
</script>

<SectionFrame id="roadmap" lane="schedule">
	<div class="mb-6 max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.road_title({ version: releaseStore.version })}
		</h2>
		<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.road_subtitle({ version: releaseStore.version })}
		</p>
	</div>

	<!-- Shipped Summary Banner (v0.1 - latest: 9 Milestones Complete) -->
	<div class="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-lane-proof/50 bg-surface-1 p-5 sm:flex-row sm:items-center">
		<div class="space-y-1">
			<div class="font-binary text-xs font-bold text-lane-proof">
				v0.1 - {releaseStore.tag} · {m.road_status_shipped()}
			</div>
			<h3 class="text-base font-extrabold text-fg-primary sm:text-lg">
				{m.ms_0_title({ version: releaseStore.version })}
			</h3>
			<p class="max-w-2xl text-xs leading-relaxed text-fg-secondary sm:text-sm">
				{m.ms_0_summary()}
			</p>
		</div>

		<div class="flex shrink-0 flex-wrap gap-2">
			<a
				href={localizeHref('/changelog')}
				class="font-binary whitespace-nowrap rounded-xl border border-strong bg-canvas px-4 py-2.5 text-xs font-bold text-fg-primary transition-colors hover:bg-surface-2"
			>
				{m.nav_changelog()}
			</a>
			<a
				href={localizeHref('/roadmap')}
				class="font-binary whitespace-nowrap rounded-xl bg-fg-primary px-4 py-2.5 text-xs font-extrabold text-canvas transition-opacity hover:opacity-90"
			>
				{m.road_cta_full()}
			</a>
		</div>
	</div>

	<!-- Upcoming 3 Tracks (v1.4, v1.5, self-hosting) -->
	<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
		{#each nextMilestones as ms (ms.id)}
			<article class="flex min-w-0 flex-col justify-between rounded-xl border border-subtle bg-surface-1 p-5">
				<div>
					<div class="font-binary flex items-center justify-between gap-2 text-xs font-bold">
						<span class="rounded bg-surface-2 px-2 py-0.5 text-fg-primary">{ms.version}</span>
						<span class="text-fg-muted">{ms.timeframe}</span>
					</div>
					<h3 class="mt-3 text-base font-extrabold text-fg-primary">{ms.title}</h3>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{ms.summary}</p>
				</div>
				<ul class="mt-4 space-y-1.5 border-t border-grid pt-3 text-xs text-fg-muted">
					{#each ms.bullets as b, i (i)}
						<li class="break-words">· {b}</li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</SectionFrame>
