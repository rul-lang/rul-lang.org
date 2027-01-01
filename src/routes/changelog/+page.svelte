<script lang="ts">
	import { onMount } from 'svelte';
	import SafeReleaseBody from '#lib/components/changelog/SafeReleaseBody.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import releasesSnapshotRaw from '#lib/data/releases.generated.json';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';
	import type { ReleasesSnapshot } from '#lib/types/rul.js';
	import { isSafeGithubAssetUrl } from '#lib/utils/safeReleaseMarkdown.js';

	type FilterMode = 'all' | 'stable' | 'prerelease';

	const staticSnapshot = releasesSnapshotRaw as ReleasesSnapshot;
	const locale = $derived(getLocale());
	let filterMode = $state<FilterMode>('all');

	const activeReleases = $derived(
		releaseStore.releases.length > 0 ? releaseStore.releases : staticSnapshot.releases
	);

	const totalCount = $derived(activeReleases.length);
	const stableCount = $derived(activeReleases.filter((r) => !r.prerelease).length);
	const prereleaseCount = $derived(activeReleases.filter((r) => r.prerelease).length);

	const visibleReleases = $derived.by(() => {
		if (filterMode === 'stable') return activeReleases.filter((r) => !r.prerelease);
		if (filterMode === 'prerelease') return activeReleases.filter((r) => r.prerelease);
		return activeReleases;
	});

	onMount(() => {
		releaseStore.seedStaticReleases(staticSnapshot.releases, staticSnapshot.generatedAt);
		releaseStore.initReleaseFetch();
	});

	function formatBytes(bytes: number): string {
		if (bytes <= 0) return '0 B';
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`;
		return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
	}

	function formatDate(iso: string): string {
		return iso ? iso.slice(0, 10) : '';
	}
</script>

<SeoHead
	title={m.changelog_page_title()}
	description={m.changelog_page_desc()}
	path="/changelog"
	{locale}
/>

<div class="mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas">
	<!-- Page Header -->
	<div class="border-b border-grid px-4 py-10 sm:px-8 lg:px-12 lg:py-12">
		<div class="mb-4 flex flex-wrap items-center gap-2">
			<a
				href={localizeHref('/')}
				class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-fg-muted transition-colors hover:border-strong hover:text-fg-primary"
			>
				&larr; {m.nav_home()}
			</a>
			<span
				class="font-binary rounded-lg border border-lane-proof/40 bg-lane-proof/10 px-2.5 py-1 text-xs font-bold text-lane-proof"
			>
				{releaseStore.tag} ({releaseStore.publishedAt})
			</span>
			<a
				href={SITE_META.cratesIoUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-fg-secondary hover:border-strong hover:text-fg-primary"
			>
				crates.io/crates/rul ↗
			</a>
			<a
				href="{SITE_META.githubRepo}/releases"
				target="_blank"
				rel="noopener noreferrer"
				class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 text-xs font-semibold text-lane-algorithm hover:border-lane-algorithm"
			>
				GitHub Releases ↗
			</a>
		</div>

		<h1 class="max-w-4xl text-3xl font-black tracking-tight text-fg-primary sm:text-4xl lg:text-5xl">
			{m.changelog_page_title()}
		</h1>
		<p class="mt-3 max-w-3xl text-base leading-relaxed text-fg-secondary">
			{m.changelog_page_desc()}
		</p>

		<!-- Controls: Filter Tabs + Live GitHub Sync Status -->
		<div class="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-grid pt-5">
			<div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter Releases">
				<button
					type="button"
					role="tab"
					aria-selected={filterMode === 'all'}
					onclick={() => (filterMode = 'all')}
					class="font-binary cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors {filterMode ===
					'all'
						? 'border-fg-primary bg-fg-primary text-canvas'
						: 'border-subtle bg-surface-1 text-fg-secondary hover:border-strong'}"
				>
					{m.changelog_filter_all()} ({totalCount})
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={filterMode === 'stable'}
					onclick={() => (filterMode = 'stable')}
					class="font-binary cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors {filterMode ===
					'stable'
						? 'border-lane-proof bg-lane-proof text-canvas'
						: 'border-subtle bg-surface-1 text-fg-secondary hover:border-strong'}"
				>
					{m.changelog_filter_stable()} ({stableCount})
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={filterMode === 'prerelease'}
					onclick={() => (filterMode = 'prerelease')}
					class="font-binary cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors {filterMode ===
					'prerelease'
						? 'border-status-warn bg-status-warn text-canvas'
						: 'border-subtle bg-surface-1 text-fg-secondary hover:border-strong'}"
				>
					{m.changelog_filter_prerelease()} ({prereleaseCount})
				</button>
			</div>

			<div class="flex flex-wrap items-center gap-2.5 text-xs">
				<span class="font-binary text-fg-muted">
					{#if releaseStore.syncStatus === 'loading'}
						{m.changelog_sync_loading()}
					{:else if releaseStore.syncStatus === 'live'}
						{m.changelog_sync_live()}
					{:else}
						{m.changelog_sync_static()}
					{/if}
				</span>
				<button
					type="button"
					disabled={releaseStore.syncStatus === 'loading'}
					onclick={() => releaseStore.initReleaseFetch(true)}
					class="font-binary cursor-pointer rounded-lg border border-subtle bg-surface-1 px-3 py-1.5 text-xs font-bold text-fg-primary transition-colors hover:border-strong disabled:cursor-wait disabled:opacity-60"
				>
					{m.changelog_sync_button()}
				</button>
			</div>
		</div>

		{#if releaseStore.syncStatus === 'error' && releaseStore.syncError}
			<div
				role="status"
				class="font-binary mt-4 rounded-lg border border-status-warn/40 bg-status-warn/10 px-3.5 py-2 text-xs text-fg-secondary"
			>
				{m.changelog_sync_error()} ({releaseStore.syncError})
			</div>
		{/if}
	</div>

	<!-- Release Timeline -->
	<div class="px-4 py-8 sm:px-8 lg:px-12 lg:py-10">
		{#if releaseStore.syncStatus === 'loading' && visibleReleases.length === 0}
			<!-- Skeleton Loading State -->
			<div class="space-y-4" aria-busy="true" aria-label="Loading releases">
				{#each [1, 2, 3] as n (n)}
					<div class="rounded-xl border border-subtle bg-surface-1 p-6">
						<div class="h-5 w-40 rounded bg-surface-2"></div>
						<div class="mt-3 h-4 w-2/3 rounded bg-surface-2"></div>
						<div class="mt-2 h-4 w-1/2 rounded bg-surface-2"></div>
					</div>
				{/each}
			</div>
		{:else if visibleReleases.length === 0}
			<!-- Empty State -->
			<div class="rounded-xl border border-subtle bg-surface-1 p-8 text-center">
				<div class="text-base font-bold text-fg-primary">{m.changelog_empty_title()}</div>
				<p class="mt-1.5 text-sm text-fg-secondary">{m.changelog_empty_desc()}</p>
				<button
					type="button"
					onclick={() => (filterMode = 'all')}
					class="font-binary mt-4 cursor-pointer rounded-lg bg-fg-primary px-4 py-2 text-xs font-bold text-canvas"
				>
					{m.changelog_filter_all()}
				</button>
			</div>
		{:else}
			<div class="space-y-6">
				{#each visibleReleases as rel (rel.tag_name)}
					{@const safeAssets = rel.assets.filter((a) => isSafeGithubAssetUrl(a.browser_download_url))}
					<article
						id={rel.tag_name}
						class="rounded-xl border border-subtle bg-surface-1 p-5 sm:p-6"
					>
						<header class="flex flex-col justify-between gap-3 border-b border-grid pb-4 sm:flex-row sm:items-center">
							<div class="flex flex-wrap items-center gap-2.5">
								<span class="font-binary rounded-lg bg-fg-primary px-2.5 py-1 text-xs font-black text-canvas">
									{rel.tag_name}
								</span>
								<h2 class="text-lg font-extrabold text-fg-primary sm:text-xl">
									{rel.name}
								</h2>
								{#if rel.prerelease}
									<span class="font-binary rounded bg-status-warn/15 px-2 py-0.5 text-[11px] font-bold text-status-warn">
										Pre-release
									</span>
								{:else}
									<span class="font-binary rounded bg-lane-proof/15 px-2 py-0.5 text-[11px] font-bold text-lane-proof">
										Stable
									</span>
								{/if}
							</div>

							<div class="font-binary flex flex-wrap items-center gap-3 text-xs text-fg-muted">
								<time datetime={rel.published_at}>{formatDate(rel.published_at)}</time>
								<a
									href={rel.html_url}
									target="_blank"
									rel="noopener noreferrer"
									class="font-bold text-lane-algorithm hover:underline"
								>
									GitHub ↗
								</a>
							</div>
						</header>

						<!-- Safe AST Markdown Body (Escaped Svelte Template Nodes) -->
						<div class="mt-4">
							{#if rel.body.trim()}
								<SafeReleaseBody markdown={rel.body} />
							{:else}
								<p class="text-xs text-fg-muted">
									See full release details on GitHub.
								</p>
							{/if}
						</div>

						<!-- Validated GitHub Download Assets -->
						{#if safeAssets.length > 0}
							<details class="mt-5 rounded-lg border border-grid bg-canvas">
								<summary class="font-binary cursor-pointer px-3.5 py-2.5 text-xs font-bold text-fg-primary">
									{m.changelog_assets_label()} ({safeAssets.length})
								</summary>
								<ul class="divide-y divide-grid border-t border-grid text-xs">
									{#each safeAssets as asset (asset.name)}
										<li class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2">
											<a
												href={asset.browser_download_url}
												target="_blank"
												rel="noopener noreferrer"
												class="font-binary font-semibold text-lane-algorithm hover:underline break-all"
											>
												{asset.name}
											</a>
											<span class="font-binary text-fg-muted">
												{formatBytes(asset.size)}
											</span>
										</li>
									{/each}
								</ul>
							</details>
						{/if}
					</article>
				{/each}
			</div>
		{/if}
	</div>
</div>
