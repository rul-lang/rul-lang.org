<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SemanticLane } from '#lib/types/rul.js';

	interface Props {
		id?: string;
		hexOffset: string;
		tag?: string;
		lane?: SemanticLane | 'neutral';
		class?: string;
		children: Snippet;
	}

	let {
		id,
		hexOffset,
		tag,
		lane = 'neutral',
		class: className = '',
		children
	}: Props = $props();

	const laneColorClass = $derived(
		lane === 'algorithm'
			? 'text-lane-algorithm border-lane-algorithm/40 bg-lane-algorithm/10'
			: lane === 'schedule'
				? 'text-lane-schedule border-lane-schedule/40 bg-lane-schedule/10'
				: lane === 'proof'
					? 'text-lane-proof border-lane-proof/40 bg-lane-proof/10'
					: 'text-fg-muted border-subtle bg-surface-1'
	);
</script>

<section
	{id}
	class="relative mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas/95 px-4 py-14 sm:px-8 lg:px-12 lg:py-20 {className}"
>
	<!-- Top Binary Memory Coordinate Strip -->
	<div class="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3">
		<div class="flex items-center gap-2.5">
			<span
				class="font-binary rounded border border-subtle bg-surface-1 px-2 py-0.5 text-[11px] font-bold text-fg-muted"
			>
				[{hexOffset}]
			</span>
			{#if tag}
				<span
					class="font-binary rounded border px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase {laneColorClass}"
				>
					{tag}
				</span>
			{/if}
		</div>
		<span class="font-binary hidden text-[11px] text-fg-dim sm:inline">
			ALIGN=64B · FRAME=16B (128-BIT)
		</span>
	</div>

	{@render children()}
</section>
