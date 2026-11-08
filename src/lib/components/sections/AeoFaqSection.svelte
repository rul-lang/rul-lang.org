<script lang="ts">
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import { getLocalizedFaqs } from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';

	const faqs = $derived(getLocalizedFaqs());
</script>

<SectionFrame id="faq" hexOffset="0x1F0" tag={m.faq_section_tag()} lane="neutral">
	<div class="mb-8 max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl">
			{m.faq_title()}
		</h2>
		<p class="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.faq_subtitle()}
		</p>
	</div>

	<div class="space-y-3">
		{#each faqs as item, i (item.id)}
			<details
				class="group rounded-2xl border border-subtle bg-surface-1 open:border-strong"
				open={i < 2}
			>
				<summary
					class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-bold text-fg-primary sm:text-base"
				>
					<span class="flex items-center gap-3">
						<span class="font-binary text-xs font-extrabold text-lane-algorithm">
							Q0{i + 1}
						</span>
						<span>{item.question}</span>
					</span>
					<span
						class="font-binary shrink-0 rounded border border-subtle bg-canvas px-2 py-0.5 text-xs text-fg-muted transition-transform group-open:rotate-45"
					>
						+
					</span>
				</summary>
				<div class="border-t border-grid px-5 py-4 text-sm leading-relaxed text-fg-secondary">
					{item.answer}
				</div>
			</details>
		{/each}
	</div>
</SectionFrame>
