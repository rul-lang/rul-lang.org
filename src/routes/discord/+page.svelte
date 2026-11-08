<script lang="ts">
	import { onMount } from 'svelte';
	import { SITE_META } from '#lib/data/siteMeta.js';

	onMount(() => {
		window.location.replace(SITE_META.discordInviteUrl);
	});
</script>

<svelte:head>
	<title>Discord Community — {SITE_META.name}</title>
	<meta http-equiv="refresh" content="0;url={SITE_META.discordInviteUrl}" />
	<meta name="robots" content="noindex, follow" />
	<link rel="canonical" href={SITE_META.discordInviteUrl} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script>window.location.replace(${JSON.stringify(SITE_META.discordInviteUrl)});</script>`}
</svelte:head>

<section
	class="mx-auto flex min-h-[65vh] max-w-[1280px] flex-col items-center justify-center border-x border-grid px-4 py-16 text-center"
>
	<div class="w-full max-w-md rounded-2xl border border-subtle bg-surface-1 p-6 shadow-xs sm:p-8">
		<div
			class="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-lane-algorithm/40 bg-lane-algorithm/10 text-lane-algorithm"
		>
			<svg viewBox="0 0 24 24" class="h-6 w-6 fill-current" aria-hidden="true">
				<path
					d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
				/>
			</svg>
		</div>

		<div class="font-binary text-xs font-bold tracking-wider text-lane-algorithm uppercase">
			[302 REDIRECT · DISCORD INVITE]
		</div>
		<h1 class="mt-1.5 text-xl font-black text-fg-primary">
			Redirecting to Rul (.rl) Discord…
		</h1>
		<p class="font-binary mt-2 text-xs text-fg-muted">
			{SITE_META.discordCanonicalUrl} → {SITE_META.discordInviteUrl}
		</p>

		<div class="mt-6">
			<a
				href={SITE_META.discordInviteUrl}
				rel="noopener noreferrer"
				class="font-binary inline-flex items-center justify-center gap-2 rounded-xl bg-fg-primary px-5 py-2.5 text-xs font-extrabold text-canvas transition-opacity hover:opacity-90"
			>
				<span>Open Discord Invite</span>
				<span>↗</span>
			</a>
		</div>
	</div>
</section>
