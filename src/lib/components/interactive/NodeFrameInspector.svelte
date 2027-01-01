<script lang="ts">
	import { getByteVerifierRule, getNodeDescription } from '#lib/data/i18nData.js';
	import { BYTE_FIELDS_16, byteToHexBare, PIPELINE_7_NODES } from '#lib/data/pipeline7Nodes.js';
	import * as m from '#lib/paraglide/messages.js';
	import { workbench } from '#lib/state/workbench.svelte.js';

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			workbench.stepByte(1);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			workbench.stepByte(-1);
		}
	}

	function laneBorderClass(lane: 'algorithm' | 'schedule' | 'proof', isSelected: boolean): string {
		if (lane === 'algorithm') {
			return isSelected
				? 'border-lane-algorithm bg-lane-algorithm/15 ring-1 ring-lane-algorithm'
				: 'border-t-2 border-t-lane-algorithm border-x-subtle border-b-subtle bg-surface-1 hover:bg-surface-2';
		}
		if (lane === 'schedule') {
			return isSelected
				? 'border-lane-schedule bg-lane-schedule/15 ring-1 ring-lane-schedule'
				: 'border-t-2 border-t-lane-schedule border-x-subtle border-b-subtle bg-surface-1 hover:bg-surface-2';
		}
		return isSelected
			? 'border-lane-proof bg-lane-proof/15 ring-1 ring-lane-proof'
			: 'border-t-2 border-t-lane-proof border-x-subtle border-b-subtle bg-surface-1 hover:bg-surface-2';
	}

	function laneTextClass(lane: 'algorithm' | 'schedule' | 'proof'): string {
		if (lane === 'algorithm') return 'text-lane-algorithm';
		if (lane === 'schedule') return 'text-lane-schedule';
		return 'text-lane-proof';
	}
</script>

<div
	class="rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-6"
	role="region"
	aria-label="128-Bit NodeFrame Binary Inspector"
>
	<!-- Header Bar: Node Selector Pills + 3 Lane Legend -->
	<div class="mb-5 flex flex-col justify-between gap-4 border-b border-grid pb-4 lg:flex-row lg:items-center">
		<div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="SSA Instruction Nodes">
			{#each PIPELINE_7_NODES as node (node.idx)}
				<button
					type="button"
					role="tab"
					aria-selected={workbench.selectedNodeIdx === node.idx}
					onclick={() => workbench.selectNode(node.idx)}
					class="font-binary cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-all {workbench.selectedNodeIdx ===
					node.idx
						? 'border-lane-algorithm bg-fg-primary text-canvas shadow-sm'
						: 'border-subtle bg-surface-2 text-fg-secondary hover:border-strong hover:text-fg-primary'}"
				>
					<span>#{node.idx}</span>
					<span class="ml-1 font-semibold">{node.opcodeName}</span>
				</button>
			{/each}
		</div>

		<!-- Semantic Lane Legend -->
		<div class="flex flex-wrap items-center gap-3 text-xs font-medium">
			<span class="inline-flex items-center gap-1.5 text-fg-secondary">
				<span class="h-2.5 w-2.5 rounded-xs bg-lane-algorithm"></span>
				{m.wb_lane_algorithm()}
			</span>
			<span class="inline-flex items-center gap-1.5 text-fg-secondary">
				<span class="h-2.5 w-2.5 rounded-xs bg-lane-schedule"></span>
				{m.wb_lane_schedule()}
			</span>
			<span class="inline-flex items-center gap-1.5 text-fg-secondary">
				<span class="h-2.5 w-2.5 rounded-xs bg-lane-proof"></span>
				{m.wb_lane_proof()}
			</span>
		</div>
	</div>

	<!-- Active Instruction Summary Strip -->
	<div class="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-grid bg-canvas px-3.5 py-2.5">
		<div class="font-binary flex min-w-0 flex-wrap items-center gap-2 text-xs sm:text-sm">
			<span class="rounded bg-lane-algorithm/15 px-2 py-0.5 font-bold text-lane-algorithm">
				NODE #{workbench.activeNode.idx} ({workbench.activeNode.id})
			</span>
			<span class="break-all font-semibold text-fg-primary">{workbench.activeNode.rulLine}</span>
		</div>
		<span class="font-binary text-xs text-fg-muted">16 BYTES = 128 BITS</span>
	</div>

	<!-- 16-Byte Register Strip (8 cols on mobile/tablet, 16 cols on desktop) -->
	<div
		role="toolbar"
		class="grid grid-cols-4 gap-1.5 sm:grid-cols-8 lg:grid-cols-16"
		tabindex="0"
		onkeydown={handleKeydown}
		aria-label="16-Byte Instruction Register Strip (Use Left/Right arrows to step bytes)"
	>
		{#each BYTE_FIELDS_16 as meta (meta.byteIdx)}
			{@const byteVal = workbench.activeBytes16[meta.byteIdx] ?? 0}
			{@const isSelected = workbench.selectedByteIdx === meta.byteIdx}
			<button
				type="button"
				onclick={() => workbench.selectByte(meta.byteIdx)}
				onmouseenter={() => workbench.selectByte(meta.byteIdx)}
				class="font-binary group flex cursor-pointer flex-col items-center justify-between rounded-lg border p-2 text-center transition-all duration-100 {laneBorderClass(
					meta.lane,
					isSelected
				)}"
			>
				<span class="text-[10px] font-semibold text-fg-dim">B{meta.byteIdx}</span>
				<span class="my-1 text-sm font-extrabold tracking-tight text-fg-primary">
					{byteToHexBare(byteVal)}
				</span>
				<span class="text-[10px] font-bold {laneTextClass(meta.lane)}">
					{meta.shortLabel}
				</span>
			</button>
		{/each}
	</div>

	<!-- 8-Bit Binary Breakdown & O(N) Verifier Rule Panel -->
	<div class="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-subtle bg-canvas p-4 lg:grid-cols-12">
		<!-- Left: 8 Individual Bit Cells (b7..b0) (5 cols) -->
		<div class="flex min-w-0 flex-col justify-between lg:col-span-5">
			<div class="mb-2 flex items-center justify-between">
				<span class="font-binary text-xs font-bold tracking-wider text-fg-muted uppercase">
					{m.wb_bit_inspector_title()} · BYTE {workbench.selectedByteIdx} ({workbench.activeByteMeta
						.bitRange})
				</span>
				<span class="font-binary text-sm font-black {laneTextClass(workbench.activeByteMeta.lane)}">
					{workbench.activeByteHex}
				</span>
			</div>

			<div class="grid grid-cols-8 gap-1.5">
				{#each workbench.activeByteBits8 as bit, i (i)}
					<div
						class="font-binary flex flex-col items-center justify-center rounded-md border py-2 {bit ===
						1
							? 'border-fg-primary bg-fg-primary text-canvas font-black'
							: 'border-subtle bg-surface-1 text-fg-dim font-medium'}"
					>
						<span class="text-sm">{bit}</span>
						<span class="mt-0.5 text-[9px] opacity-70">2^{7 - i}</span>
					</div>
				{/each}
			</div>

			<div class="font-binary mt-2.5 flex items-center justify-between text-xs text-fg-muted">
				<span>{m.wb_field_label()}: <strong class="text-fg-primary">{workbench.activeByteMeta.fieldName}</strong></span>
				<span>{m.wb_type_label()}: <strong class="text-fg-primary">{workbench.activeByteMeta.rustType}</strong></span>
			</div>
		</div>

		<!-- Right: Formula & Single-Pass O(N) Verifier Invariant (7 cols) -->
		<div class="flex min-w-0 flex-col justify-between border-t border-grid pt-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
			<div>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<span class="font-binary text-xs font-bold text-lane-proof uppercase">
						✓ {m.wb_verifier_rule_label()} (~5.78 ns)
					</span>
					<span
						class="font-binary max-w-full break-words rounded border border-subtle bg-surface-1 px-2 py-0.5 text-xs text-fg-secondary"
					>
						{workbench.activeByteMeta.formula}
					</span>
				</div>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{getByteVerifierRule(workbench.selectedByteIdx)}
				</p>
			</div>

			<div class="mt-3 rounded-lg border border-grid bg-surface-1 px-3 py-2 text-xs text-fg-muted">
				<strong class="font-binary text-fg-primary">{m.wb_node_label()} #{workbench.activeNode.idx}:</strong>
				{getNodeDescription(workbench.activeNode.idx)}
			</div>
		</div>
	</div>
</div>
