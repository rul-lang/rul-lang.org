<script lang="ts">
	import type { Snippet } from 'svelte';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	interface TocItem {
		id: string;
		label: string;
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
	<!-- Document Header -->
	<div class="border-b border-grid px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
		<div class="mb-4 flex flex-wrap items-center gap-2">
			<a
				href={localizeHref('/')}
				class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-fg-muted transition-colors hover:border-strong hover:text-fg-primary"
			>
				&larr; {m.nav_home()}
			</a>
			<span
				class="font-binary max-w-full break-words rounded-lg border border-lane-algorithm/40 bg-lane-algorithm/10 px-2.5 py-1 text-xs font-bold text-lane-algorithm"
			>
				{badge}
			</span>
			<a
				href={localizeHref('/changelog')}
				class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-lane-proof hover:border-lane-proof"
			>
				{releaseStore.tag}
			</a>
			<a
				href={SITE_META.doiUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="font-binary max-w-full break-all rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-medium text-fg-muted hover:text-fg-primary"
			>
				DOI: {SITE_META.doi}
			</a>
		</div>

		<h1 class="max-w-4xl break-words text-3xl font-black tracking-tight text-fg-primary sm:text-4xl lg:text-5xl">
			{title}
		</h1>
		<p class="mt-3 max-w-3xl text-base leading-relaxed text-fg-secondary">
			{lead}
		</p>
	</div>

	<!-- 2-Column Technical Document Grid -->
	<div class="grid grid-cols-1 lg:grid-cols-12">
		<!-- Left Sticky Table of Contents -->
		<aside class="min-w-0 border-b border-grid p-4 sm:px-8 lg:col-span-3 lg:border-r lg:border-b-0 lg:p-6">
			<div class="sticky top-22 space-y-5">
				<div class="font-binary text-xs font-bold text-fg-muted">
					{m.doc_sections_header()}
				</div>
				<nav class="flex flex-col gap-1" aria-label="Document Sections">
					{#each toc as item (item.id)}
						<a
							href="#{item.id}"
							class="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-fg-secondary transition-colors hover:bg-surface-1 hover:text-fg-primary"
						>
							{item.label}
						</a>
					{/each}
				</nav>

				<div class="rounded-xl border border-subtle bg-surface-1 p-3.5">
					<div class="font-binary text-xs font-bold text-lane-algorithm">
						{m.doc_ai_context_title()}
					</div>
					<p class="mt-1 text-xs leading-relaxed text-fg-muted">
						{m.doc_ai_context_desc({ version: releaseStore.version })}
					</p>
					<a
						href="/llms-full.txt"
						target="_blank"
						class="font-binary mt-2.5 inline-flex w-full items-center justify-center rounded-lg border border-subtle bg-surface-2 px-3 py-1.5 text-xs font-bold text-fg-primary transition-colors hover:border-lane-algorithm"
					>
						GET /llms-full.txt &rarr;
					</a>
				</div>
			</div>
		</aside>

		<!-- Right Document Content -->
		<div class="min-w-0 divide-y divide-grid lg:col-span-9">
			{@render children()}
		</div>
	</div>
</div>
