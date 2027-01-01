<script lang="ts">
	import {
		getLocalizedBenchmarks80MB,
		getLocalizedSchedulePolicies,
		getPolicySummary
	} from '#lib/data/i18nData.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { workbench } from '#lib/state/workbench.svelte.js';

	const policies = $derived(getLocalizedSchedulePolicies());
	const benchmarks = $derived(getLocalizedBenchmarks80MB());
</script>

<div class="space-y-6">
	<!-- Interactive 1-Byte ScheduleHint Selector Strip -->
	<div class="rounded-xl border border-subtle bg-surface-1 p-4 sm:p-6">
		<div class="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-grid pb-3">
			<div class="flex flex-wrap items-center gap-2.5">
				<span class="font-binary rounded-lg bg-lane-schedule/15 px-2.5 py-1 text-xs font-extrabold text-lane-schedule">
					{m.bench_byte2_label()}: {workbench.activePolicy.byteHex}
				</span>
				<span class="font-binary text-xs text-fg-muted">
					bits[16..23] = <strong class="text-fg-primary">{workbench.activePolicy.bits8}</strong>
				</span>
			</div>
			<span class="font-binary text-xs font-bold text-lane-proof">
				{workbench.activePolicy.latencyMs} ms · {workbench.activePolicy.bandwidthGBs} GB/s
			</span>
		</div>

		<!-- 4 Schedule Policy Buttons -->
		<div
			class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
			role="radiogroup"
			aria-label="Byte 2 ScheduleHint Policy"
		>
			{#each policies as pol (pol.id)}
				{@const active = workbench.schedulePolicyId === pol.id}
				<button
					type="button"
					role="radio"
					aria-checked={active}
					onclick={() => workbench.selectPolicy(pol.id)}
					class="cursor-pointer rounded-xl border p-3.5 text-left transition-colors active:scale-[0.98] {active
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

	<!-- Numeric Table (No Filled Progress Bars) -->
	<div class="rounded-xl border border-subtle bg-surface-1 p-4 sm:p-6">
		<div class="overflow-x-auto rounded-lg border border-grid bg-canvas">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_impl()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.wp_col_mode()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_latency()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_bw()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">{m.wp_col_speedup()}</th>
						<th scope="col" class="px-3.5 py-2.5 text-right">vs AoS</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each benchmarks as row (row.id)}
						{@const isSelectedPolicy = row.policyId === workbench.schedulePolicyId}
						<tr
							class={isSelectedPolicy
								? 'bg-lane-proof/12 font-bold text-fg-primary'
								: row.isRul
									? 'bg-surface-1/40 text-fg-primary'
									: 'text-fg-secondary'}
						>
							<td class="px-3.5 py-2.5 font-bold text-fg-primary">{row.label}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{row.execMode}</td>
							<td class="px-3.5 py-2.5 text-right font-semibold">{row.latencyMs.toFixed(2)} ms</td>
							<td class="px-3.5 py-2.5 text-right font-black {row.isRul ? 'text-lane-proof' : 'text-fg-primary'}">
								{row.bandwidthGBs.toFixed(2)} GB/s
							</td>
							<td class="px-3.5 py-2.5 text-right">{row.speedupVsC}</td>
							<td class="px-3.5 py-2.5 text-right text-fg-muted">{row.speedupVsAos}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<!-- Provenance Caveat & Horner-50 Note -->
		<div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
			<div class="min-w-0 rounded-lg border border-grid bg-canvas p-3.5 text-xs leading-relaxed text-fg-muted">
				<strong class="font-binary text-fg-primary">* Provenance (docs/BENCHMARKS.md):</strong>
				{m.bench_provenance_note()}
				<a
					href="{SITE_META.githubRepo}/blob/main/docs/BENCHMARKS.md"
					target="_blank"
					rel="noopener noreferrer"
					class="font-binary ml-1 font-semibold text-lane-algorithm underline"
				>
					docs/BENCHMARKS.md ↗
				</a>
			</div>
			<div class="min-w-0 rounded-lg border border-grid bg-canvas p-3.5 text-xs leading-relaxed text-fg-secondary">
				<div class="font-binary font-bold text-lane-algorithm">{m.bench_horner_title()}</div>
				<p class="mt-1">{m.bench_horner_desc()}</p>
			</div>
		</div>
	</div>
</div>
