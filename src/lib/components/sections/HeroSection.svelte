<script lang="ts">
	import QuickstartTerminal from '#lib/components/interactive/QuickstartTerminal.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';
</script>

<section
	class="relative mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas px-4 pt-10 pb-12 sm:px-8 lg:px-12 lg:pt-14 lg:pb-16"
>
	<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
		<!-- Left Column: Strictly 4 Text Elements (Eyebrow, 2-Line H1, Concise Subtext, 2 CTAs) -->
		<div class="min-w-0 space-y-5 lg:col-span-6">
			<div class="font-binary text-xs font-bold tracking-wider text-lane-algorithm uppercase">
				{releaseStore.tag} · {m.hero_eyebrow()}
			</div>

			<h1
				class="text-4xl leading-[1.08] font-black tracking-tight text-fg-primary sm:text-5xl"
			>
				<span class="block">{m.hero_title_line1()}</span>
				<span class="block text-lane-algorithm">{m.hero_title_line2()}</span>
			</h1>

			<p class="max-w-[54ch] text-base leading-relaxed text-fg-secondary">
				{m.hero_lead()}
			</p>

			<div class="flex flex-wrap items-center gap-3 pt-1">
				<a
					href="#production"
					class="font-binary inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-fg-primary px-5 py-3 text-xs font-extrabold text-canvas transition-opacity hover:opacity-90 active:scale-[0.98] sm:text-sm"
				>
					<span>{m.hero_cta_workbench()}</span>
				</a>
				<a
					href={localizeHref('/spec')}
					class="font-binary inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-strong bg-surface-1 px-5 py-3 text-xs font-bold text-fg-primary transition-colors hover:bg-surface-2 active:scale-[0.98] sm:text-sm"
				>
					<span>{m.hero_cta_spec({ version: releaseStore.version })}</span>
				</a>
			</div>
		</div>

		<!-- Right Column: Actionable Install, Compact .rul & MCP Terminal -->
		<div class="min-w-0 lg:col-span-6">
			<QuickstartTerminal />
		</div>
	</div>
</section>
