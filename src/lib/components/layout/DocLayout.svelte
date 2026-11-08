<script lang="ts">
	import type { Snippet } from 'svelte';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	interface TocItem {
		id: string;
		label: string;
		hex: string;
	}

	interface Props {
		badge: string;
		title: string;
		lead: string;
		toc: TocItem[];
		children: Snippet;
	}

	let { badge, title, lead, toc, children }: Props = $props();
</script>

<div class="mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas">
	<!-- Document Hero Header -->
	<div class="border-b border-grid px-4 py-10 sm:px-8 lg:px-12 lg:py-14">
		<div class="mb-4 flex flex-wrap items-center gap-2">
			<a
				href={localizeHref('/')}
				class="font-binary rounded border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-fg-muted transition-colors hover:text-fg-primary"
			>
				← {m.nav_home()}
			</a>
			<span
				class="font-binary rounded border border-lane-algorithm/40 bg-lane-algorithm/10 px-2.5 py-1 text-xs font-bold text-lane-algorithm"
			>
				{badge}
			</span>
			<span
				class="font-binary rounded border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-lane-proof"
			>
				{releaseStore.tag}
			</span>
			<a
				href={SITE_META.doiUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="font-binary rounded border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-medium text-fg-muted hover:text-fg-primary"
			>
				DOI: {SITE_META.doi}
			</a>
		</div>

		<h1 class="max-w-4xl text-3xl font-black tracking-tight text-fg-primary sm:text-4xl lg:text-5xl">
			{title}
		</h1>
		<!-- Inverted-Pyramid Direct Answer Lead Block for AEO / Answer Engines -->
		<p class="mt-4 max-w-3xl text-base leading-relaxed text-fg-secondary sm:text-lg">
			{lead}
		</p>
	</div>

	<!-- 2-Column Technical Spec Grid -->
	<div class="grid grid-cols-1 lg:grid-cols-12">
		<!-- Left Sticky Table of Contents (3 cols) -->
		<aside class="border-b border-grid p-4 sm:px-8 lg:col-span-3 lg:border-r lg:border-b-0 lg:p-6">
			<div class="sticky top-22 space-y-4">
				<div class="font-binary text-xs font-bold tracking-wider text-fg-muted uppercase">
					{m.doc_sections_header()} [0x00..0xFF]
				</div>
				<nav class="flex flex-col gap-1" aria-label="Document Sections">
					{#each toc as item (item.id)}
						<a
							href="#{item.id}"
							class="group flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-fg-secondary transition-colors hover:bg-surface-1 hover:text-fg-primary"
						>
							<span class="font-binary text-[11px] text-fg-dim group-hover:text-lane-algorithm">
								{item.hex}
							</span>
							<span>{item.label}</span>
						</a>
					{/each}
				</nav>

				<div class="rounded-xl border border-subtle bg-surface-1 p-3.5">
					<div class="font-binary text-[11px] font-bold text-lane-algorithm">
						{m.doc_ai_context_title()}
					</div>
					<p class="mt-1 text-xs leading-relaxed text-fg-muted">
						{m.doc_ai_context_desc()}
					</p>
					<a
						href="/llms-full.txt"
						target="_blank"
						class="font-binary mt-2.5 inline-flex w-full items-center justify-center rounded-lg border border-subtle bg-surface-2 px-3 py-1.5 text-xs font-bold text-fg-primary transition-colors hover:border-lane-algorithm"
					>
						GET /llms-full.txt →
					</a>
				</div>
			</div>
		</aside>

		<!-- Right Spec Content (9 cols) -->
		<div class="divide-y divide-grid lg:col-span-9">
			{@render children()}
		</div>
	</div>
</div>
