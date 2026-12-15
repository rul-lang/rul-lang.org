<script lang="ts">
	import {
		getLocalizedBenchmarks80MB,
		getLocalizedSchedulePolicies,
		getPolicySummary
	} from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { workbench } from '#lib/state/workbench.svelte.js';

	const maxBandwidth = 51.53;
	const policies = $derived(getLocalizedSchedulePolicies());
	const benchmarks = $derived(getLocalizedBenchmarks80MB());
</script>

<div class="space-y-6">
	<!-- Interactive 1-Byte ScheduleHint Selector Strip -->
	<div class="rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-6">
		<div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-grid pb-3">
			<div class="flex items-center gap-2.5">
				<span class="font-binary rounded bg-lane-schedule/20 px-2.5 py-1 text-xs font-extrabold text-lane-schedule">
					{m.bench_byte2_label()}: {workbench.activePolicy.byteHex}
				</span>
				<span class="font-binary text-xs text-fg-muted">
					bits[16..23] = <strong class="text-fg-primary">{workbench.activePolicy.bits8}</strong>
				</span>
			</div>
			<span class="font-binary text-xs font-bold text-lane-proof">
				{workbench.activePolicy.latencyMs} ms · {workbench.activePolicy.bandwidthGBs} GB/s ({workbench.activePolicy.speedupVsC}x vs C)
			</span>
		</div>

		<!-- 4 Schedule Policy Buttons -->
		<div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4" role="radiogroup" aria-label="Byte 2 ScheduleHint Policy">
			{#each policies as pol (pol.id)}
				{@const active = workbench.schedulePolicyId === pol.id}
				<button
					type="button"
					role="radio"
					aria-checked={active}
					onclick={() => workbench.selectPolicy(pol.id)}
					class="cursor-pointer rounded-xl border p-3.5 text-left transition-all {active
						? 'border-lane-schedule bg-surface-2 ring-1 ring-lane-schedule'
						: 'border-subtle bg-canvas hover:border-strong'}"
				>
					<div class="font-binary flex items-center justify-between text-xs font-bold">
						<span class={active ? 'text-lane-schedule' : 'text-fg-secondary'}>{pol.byteHex}</span>
						<span class="rounded bg-surface-1 px-1.5 py-0.5 text-[10px] text-fg-muted">
							{pol.bits8}
						</span>
					</div>
					<div class="mt-1.5 text-xs font-bold text-fg-primary">
						{pol.name}
					</div>
					<div class="font-binary mt-2 flex items-baseline justify-between border-t border-grid pt-2">
						<span class="text-sm font-black text-lane-proof">{pol.bandwidthGBs} GB/s</span>
						<span class="text-xs font-semibold text-fg-muted">{pol.latencyMs} ms</span>
					</div>
				</button>
			{/each}
		</div>

		<p class="mt-3.5 text-xs leading-relaxed text-fg-secondary">
			<strong class="font-binary text-lane-schedule">{workbench.activePolicy.rulToken}:</strong>
			{getPolicySummary(workbench.schedulePolicyId)}
		</p>
	</div>

	<!-- 6-Bar Empirical Benchmark Comparison (80 MB / 10,000,000 f64 Elements) -->
	<div class="rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-6">
		<div class="space-y-4">
			{#each benchmarks as row (row.id)}
				{@const widthPct = Math.max(4, Math.round((row.bandwidthGBs / maxBandwidth) * 100))}
				{@const isHighlighted = row.policyId === workbench.schedulePolicyId || row.isWinner}
				<div
					class="rounded-xl border p-3.5 transition-colors {row.isRul
						? isHighlighted
							? 'border-lane-proof/60 bg-canvas'
							: 'border-subtle bg-canvas/70'
						: 'border-grid bg-canvas/40'}"
				>
					<div class="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
						<div class="flex items-center gap-2">
							<span class="font-bold text-fg-primary">
								{row.label}
							</span>
							<span class="font-binary hidden rounded border border-subtle bg-surface-1 px-2 py-0.5 text-[11px] text-fg-muted md:inline">
								{row.execMode}
							</span>
						</div>

						<div class="font-binary flex items-center gap-3 text-xs">
							<span class="text-fg-secondary font-semibold">{row.latencyMs.toFixed(2)} ms</span>
							<span
								class="w-24 text-right font-black {row.isRul
									? 'text-lane-proof'
									: 'text-fg-primary'}"
							>
								{row.bandwidthGBs.toFixed(2)} GB/s
							</span>
							<span
								class="hidden w-36 rounded px-2 py-0.5 text-right text-[11px] font-bold sm:inline-block {row.isWinner
									? 'bg-lane-proof text-canvas'
									: row.isRul
										? 'bg-lane-proof/15 text-lane-proof'
										: row.isBaseline
											? 'bg-fg-primary text-canvas'
											: 'bg-surface-2 text-fg-muted'}"
							>
								{row.speedupVsC}
							</span>
						</div>
					</div>

					<!-- Progress Bar -->
					<div class="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
						<div
							class="h-full rounded-full transition-all duration-300 {row.isWinner
								? 'bg-lane-proof'
								: row.isRul
									? 'bg-lane-algorithm'
									: row.isBaseline
										? 'bg-fg-primary'
										: 'bg-fg-dim'}"
							style="width: {widthPct}%"
						></div>
					</div>
				</div>
			{/each}
		</div>

		<!-- BM-HORNER-50 Deep Pipeline Callout -->
		<div class="mt-6 rounded-xl border border-lane-algorithm/30 bg-canvas p-4">
			<div class="font-binary text-xs font-bold text-lane-algorithm">
				{m.bench_horner_title()}
			</div>
			<p class="mt-1 text-xs leading-relaxed text-fg-secondary sm:text-sm">
				{m.bench_horner_desc()}
			</p>
		</div>
	</div>
</div>
