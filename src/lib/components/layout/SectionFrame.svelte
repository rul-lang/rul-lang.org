<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SemanticLane } from '#lib/types/rul.js';

	interface Props {
		id?: string;
		eyebrow?: string;
		lane?: SemanticLane | 'neutral';
		class?: string;
		children: Snippet;
	}

	let { id, eyebrow, lane = 'neutral', class: className = '', children }: Props = $props();

	const laneTextClass = $derived(
		lane === 'algorithm'
			? 'text-lane-algorithm'
			: lane === 'schedule'
				? 'text-lane-schedule'
				: lane === 'proof'
					? 'text-lane-proof'
					: 'text-fg-muted'
	);
</script>

<section
	{id}
	class="relative mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas px-4 py-12 sm:px-8 lg:px-12 lg:py-16 {className}"
>
	{#if eyebrow}
		<div class="font-binary mb-3 text-xs font-bold tracking-wider uppercase {laneTextClass}">
			{eyebrow}
		</div>
	{/if}

	{@render children()}
</section>
