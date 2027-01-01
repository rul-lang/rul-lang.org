<script lang="ts">
	import {
		PIPELINE_7_NODES,
		RUL_FOOTER_LINE,
		RUL_HEADER_LINES
	} from '#lib/data/pipeline7Nodes.js';
	import * as m from '#lib/paraglide/messages.js';
	import { workbench } from '#lib/state/workbench.svelte.js';
</script>

<div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
	<!-- Left: Interactive Symbolic Assembly View (.rul) (5 cols) -->
	<div class="flex min-w-0 flex-col rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-5 lg:col-span-5">
		<div class="mb-3 flex items-center justify-between border-b border-grid pb-2.5">
			<span class="font-binary text-xs font-bold text-fg-primary">
				{m.wb_rul_title()}
			</span>
			<span class="font-binary rounded bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-lane-algorithm">
				~8.8 µs assemble
			</span>
		</div>

		<div class="font-binary flex-1 space-y-1 overflow-x-auto rounded-xl border border-grid bg-canvas p-3 text-xs">
			{#each RUL_HEADER_LINES as hdr, i (i)}
				<div class="px-2 py-1 text-fg-dim select-all">{hdr}</div>
			{/each}

			{#each PIPELINE_7_NODES as node (node.idx)}
				{@const isSelected = workbench.selectedNodeIdx === node.idx}
				<button
					type="button"
					onclick={() => workbench.selectNode(node.idx)}
					class="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors {isSelected
						? 'bg-lane-algorithm/15 text-fg-primary ring-1 ring-lane-algorithm'
						: 'text-fg-secondary hover:bg-surface-1 hover:text-fg-primary'}"
				>
					<span class="w-5 shrink-0 font-bold text-lane-algorithm">#{node.idx}</span>
					<span class="truncate">{node.rulLine}</span>
				</button>
			{/each}

			<div class="px-2 py-1 text-lane-proof font-bold select-all">{RUL_FOOTER_LINE}</div>
		</div>
	</div>

	<!-- Right: White-Box Execution Tracer Table (rul trace) (7 cols) -->
	<div class="flex min-w-0 flex-col rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-5 lg:col-span-7">
		<div class="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-2.5">
			<span class="font-binary text-xs font-bold text-fg-primary">
				{m.wb_trace_title()}
			</span>
			<span class="font-binary text-[11px] text-fg-muted">
				{m.wb_trace_hint()}
			</span>
		</div>

		<div class="overflow-x-auto rounded-xl border border-grid bg-canvas">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-[11px] font-bold text-fg-muted">
						<th scope="col" class="px-2.5 py-2">NODE</th>
						<th scope="col" class="px-2.5 py-2">OPCODE</th>
						<th scope="col" class="px-2.5 py-2">KIND</th>
						<th scope="col" class="px-2.5 py-2 text-right">LEN</th>
						<th scope="col" class="px-2.5 py-2 text-right">MIN</th>
						<th scope="col" class="px-2.5 py-2 text-right">MAX</th>
						<th scope="col" class="px-2.5 py-2 text-right">SUM/TRUES</th>
						<th scope="col" class="px-2.5 py-2 text-center">NAN</th>
						<th scope="col" class="px-2.5 py-2">SAMPLE[0..4]</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each PIPELINE_7_NODES as node (node.idx)}
						{@const isSelected = workbench.selectedNodeIdx === node.idx}
						<tr
							onclick={() => workbench.selectNode(node.idx)}
							class="cursor-pointer transition-colors {isSelected
								? 'bg-lane-proof/15 text-fg-primary font-semibold'
								: 'text-fg-secondary hover:bg-surface-1'}"
						>
							<td class="px-2.5 py-2 font-bold text-lane-algorithm">#{node.idx}</td>
							<td class="px-2.5 py-2 font-bold text-fg-primary">{node.opcodeName}</td>
							<td class="px-2.5 py-2 text-fg-muted">{node.trace.kind}</td>
							<td class="px-2.5 py-2 text-right">{node.trace.len}</td>
							<td class="px-2.5 py-2 text-right">{node.trace.min}</td>
							<td class="px-2.5 py-2 text-right">{node.trace.max}</td>
							<td class="px-2.5 py-2 text-right font-bold text-fg-primary">
								{node.trace.sumOrTrues}
							</td>
							<td class="px-2.5 py-2 text-center">
								<span
									class="inline-flex items-center rounded bg-lane-proof/20 px-1.5 py-0.5 text-[10px] font-extrabold text-lane-proof"
								>
									{node.trace.nanInf}
								</span>
							</td>
							<td class="px-2.5 py-2 text-[11px] text-fg-muted">{node.trace.sample}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
