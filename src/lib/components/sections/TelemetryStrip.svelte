<script lang="ts">
	import * as m from '#lib/paraglide/messages.js';

	const kpis = $derived([
		{
			offset: '0x40',
			val: m.kpi_1_val(),
			unit: m.kpi_1_unit(),
			label: m.kpi_1_label(),
			accent: 'text-fg-primary'
		},
		{
			offset: '0x50',
			val: m.kpi_2_val(),
			unit: m.kpi_2_unit(),
			label: m.kpi_2_label(),
			accent: 'text-lane-proof'
		},
		{
			offset: '0x60',
			val: m.kpi_3_val(),
			unit: m.kpi_3_unit(),
			label: m.kpi_3_label(),
			accent: 'text-lane-algorithm'
		},
		{
			offset: '0x70',
			val: m.kpi_4_val(),
			unit: m.kpi_4_unit(),
			label: m.kpi_4_label(),
			accent: 'text-lane-schedule'
		}
	]);
</script>

<section
	aria-label="Key Binary & Hardware Telemetry"
	class="mx-auto max-w-[1280px] border-x border-b border-grid bg-surface-1"
>
	<div class="grid grid-cols-1 divide-y divide-grid sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
		{#each kpis as item (item.offset)}
			<div class="p-6 sm:p-7">
				<div class="font-binary mb-2 flex items-center justify-between text-xs">
					<span class="text-fg-dim">[{item.offset}]</span>
					<span class="rounded border border-subtle bg-canvas px-2 py-0.5 font-bold text-fg-secondary">
						{item.unit}
					</span>
				</div>
				<div class="font-binary text-3xl font-black tracking-tight sm:text-4xl {item.accent}">
					{item.val}
				</div>
				<p class="mt-2 text-xs leading-relaxed font-medium text-fg-secondary sm:text-sm">
					{item.label}
				</p>
			</div>
		{/each}
	</div>
</section>
