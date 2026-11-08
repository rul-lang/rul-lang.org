<script lang="ts">
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import { getLocalizedMilestones } from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const milestones = $derived(getLocalizedMilestones());
</script>

<SectionFrame id="roadmap" hexOffset="0x1C0" tag={m.road_section_tag()} lane="schedule">
	<div class="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
		<div class="max-w-3xl">
			<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
				{m.road_title()}
			</h2>
			<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
				{m.road_subtitle()}
			</p>
		</div>

		<a
			href={localizeHref('/roadmap')}
			class="font-binary inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-fg-primary px-4 py-2.5 text-xs font-black text-canvas transition-opacity hover:opacity-90"
		>
			<span>{m.road_cta_full()}</span>
			<span>→</span>
		</a>
	</div>

	<div class="space-y-4">
		{#each milestones as ms (ms.id)}
			<div
				class="rounded-2xl border p-5 transition-colors sm:p-6 {ms.status === 'shipped'
					? 'border-lane-proof/50 bg-surface-1'
					: ms.status === 'active'
						? 'border-lane-algorithm/50 bg-surface-1'
						: 'border-subtle bg-surface-1/70'}"
			>
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3">
					<div class="font-binary flex items-center gap-2.5 text-xs font-bold">
						<span
							class="rounded px-2.5 py-1 {ms.status === 'shipped'
								? 'bg-lane-proof text-canvas font-black'
								: ms.status === 'active'
									? 'bg-lane-algorithm text-canvas font-black'
									: 'bg-surface-2 text-fg-secondary'}"
						>
							{ms.version}
						</span>
						<span class="text-fg-muted">
							{ms.timeframe}
						</span>
					</div>

					<span
						class="font-binary text-[11px] font-bold uppercase {ms.status === 'shipped'
							? 'text-lane-proof'
							: ms.status === 'active'
								? 'text-lane-algorithm'
								: 'text-fg-muted'}"
					>
						{ms.status === 'shipped'
							? m.road_status_shipped()
							: ms.status === 'active'
								? m.road_status_active()
								: m.road_status_planned()}
					</span>
				</div>

				<h3 class="mt-3.5 text-lg font-extrabold text-fg-primary sm:text-xl">
					{ms.title}
				</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-fg-secondary">
					{ms.summary}
				</p>

				<ul class="mt-3.5 grid grid-cols-1 gap-2 text-xs text-fg-secondary md:grid-cols-3">
					{#each ms.bullets as bullet, idx (idx)}
						<li class="rounded-lg border border-grid bg-canvas p-3 leading-relaxed">
							<span class="font-binary mr-1 font-bold text-lane-algorithm">[{idx + 1}]</span>
							{bullet}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</SectionFrame>
