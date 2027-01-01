<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import * as m from '#lib/paraglide/messages.js';

	const kpis = $derived([
		{
			id: 'build',
			val: m.kpi_1_val(),
			unit: m.kpi_1_unit(),
			label: m.kpi_1_label(),
			accent: 'text-fg-primary'
		},
		{
			id: 'isa',
			val: m.kpi_2_val(),
			unit: m.kpi_2_unit(),
			label: m.kpi_2_label(),
			accent: 'text-lane-algorithm'
		},
		{
			id: 'safety',
			val: m.kpi_3_val(),
			unit: m.kpi_3_unit(),
			label: m.kpi_3_label(),
			accent: 'text-lane-proof'
		},
		{
			id: 'ai',
			val: m.kpi_4_val(),
			unit: m.kpi_4_unit({ version: releaseStore.version }),
			label: m.kpi_4_label(),
			accent: 'text-lane-schedule'
		}
	]);
</script>

<section
	aria-label="Production Toolchain Metrics"
	class="mx-auto max-w-[1280px] border-x border-b border-grid bg-surface-1"
>
	<div
		class="grid grid-cols-1 divide-y divide-grid sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
	>
		{#each kpis as item (item.id)}
			<div class="p-6">
				<div class="font-binary text-xs font-bold text-fg-muted">
					{item.unit}
				</div>
				<div class="font-binary mt-1.5 text-2xl font-black tracking-tight sm:text-3xl {item.accent}">
					{item.val}
				</div>
				<p class="mt-2 text-xs leading-relaxed text-fg-secondary">
					{item.label}
				</p>
			</div>
		{/each}
	</div>
</section>
