<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Navbar from '#lib/components/layout/Navbar.svelte';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';
	import { workbench } from '#lib/state/workbench.svelte.js';
	import type { LayoutProps } from './$types';
	import './layout.css';

	let { children }: LayoutProps = $props();

	onMount(() => {
		workbench.initTheme();
		releaseStore.initReleaseFetch();
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<div class="relative min-h-[100dvh] flex flex-col bg-canvas text-fg-primary">
	<div class="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
		<div class="relative mx-auto h-full max-w-[1280px]">
			<div class="bg-register-grid-left"></div>
			<div class="bg-register-grid-right"></div>
		</div>
	</div>
	<Navbar />
	<main class="relative z-10 flex-1">
		{@render children()}
	</main>
	<Footer />
</div>

<!-- Hidden Paraglide Crawler Links for Static Prerendering of All Locales -->
<div style="display:none" aria-hidden="true">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}>{locale}</a>
		<a href={resolve(localizeHref('/', { locale }) as Path)}>home-{locale}</a>
		<a href={resolve(localizeHref('/spec', { locale }) as Path)}>spec-{locale}</a>
		<a href={resolve(localizeHref('/changelog', { locale }) as Path)}>changelog-{locale}</a>
		<a href={resolve(localizeHref('/whitepaper', { locale }) as Path)}>whitepaper-{locale}</a>
		<a href={resolve(localizeHref('/roadmap', { locale }) as Path)}>roadmap-{locale}</a>
	{/each}
</div>
