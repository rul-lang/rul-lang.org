<script lang="ts">
	import { page } from '$app/state';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale, locales, localizeHref, setLocale } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';
	import { workbench } from '#lib/state/workbench.svelte.js';

	type SupportedLocale = (typeof locales)[number];

	const LOCALE_META: { code: SupportedLocale; short: string; label: string; region: string }[] = [
		{ code: 'en', short: 'EN', label: 'English', region: 'Global' },
		{ code: 'vi', short: 'VI', label: 'Tiếng Việt', region: 'Asia' },
		{ code: 'zh', short: 'ZH', label: '简体中文', region: 'Asia' },
		{ code: 'ja', short: 'JA', label: '日本語', region: 'Asia' },
		{ code: 'ko', short: 'KO', label: '한국어', region: 'Asia' },
		{ code: 'ru', short: 'RU', label: 'Русский', region: 'Eurasia' },
		{ code: 'de', short: 'DE', label: 'Deutsch', region: 'Europe' },
		{ code: 'fr', short: 'FR', label: 'Français', region: 'Europe' },
		{ code: 'es', short: 'ES', label: 'Español', region: 'EU / LatAm' },
		{ code: 'pt', short: 'PT', label: 'Português', region: 'LatAm / EU' },
		{ code: 'it', short: 'IT', label: 'Italiano', region: 'Europe' },
		{ code: 'nl', short: 'NL', label: 'Nederlands', region: 'Europe' }
	];

	let mobileOpen = $state(false);
	let langMenuOpen = $state(false);
	let langMenuContainer = $state<HTMLDivElement | null>(null);

	const nonEnRegex = new RegExp(
		`^\\/(${locales.filter((l) => l !== 'en').join('|')})(?=\\/|$)`
	);

	const currentLocale = $derived.by<SupportedLocale>(() => {
		const match = page.url.pathname.match(nonEnRegex);
		if (match && match[1]) {
			return match[1] as SupportedLocale;
		}
		return getLocale();
	});

	const activeLocaleMeta = $derived(
		LOCALE_META.find((l) => l.code === currentLocale) ?? LOCALE_META[0]
	);

	const navItems = $derived([
		{ href: '/', label: m.nav_home() },
		{ href: '/spec', label: m.nav_spec() },
		{ href: '/whitepaper', label: m.nav_whitepaper() },
		{ href: '/roadmap', label: m.nav_roadmap() }
	]);

	function isActive(targetHref: string): boolean {
		const clean = page.url.pathname.replace(nonEnRegex, '') || '/';
		if (targetHref === '/') return clean === '/';
		return clean.startsWith(targetHref);
	}

	function selectLanguage(code: SupportedLocale) {
		langMenuOpen = false;
		mobileOpen = false;
		setLocale(code);
	}

	function handleWindowClick(event: MouseEvent) {
		if (langMenuOpen && langMenuContainer && !langMenuContainer.contains(event.target as Node)) {
			langMenuOpen = false;
		}
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			langMenuOpen = false;
			mobileOpen = false;
		}
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

<header class="sticky top-0 z-50 h-16 w-full border-b border-grid bg-canvas/90 backdrop-blur-md">
	<div
		class="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-3 border-x border-grid px-4 sm:px-6"
	>
		<!-- Zone 1: Brand Lockup + Live GitHub Release Pill (Zero Wrapping) -->
		<div class="flex shrink-0 items-center gap-2.5">
			<a
				href={localizeHref('/')}
				class="group flex items-center gap-2 focus:outline-none"
				aria-label="Rul (.rl) Home"
			>
				<svg
					viewBox="0 0 512 512"
					class="h-8 w-8 shrink-0 transition-transform duration-150 group-hover:scale-105"
					aria-hidden="true"
				>
					<rect x="16" y="16" width="480" height="480" rx="96" class="fill-fg-primary" />
					<g class="fill-canvas">
						<rect x="88" y="80" width="76" height="352" rx="16" />
						<rect x="184" y="80" width="164" height="72" rx="16" />
						<rect x="348" y="152" width="76" height="84" rx="16" />
						<rect x="184" y="236" width="164" height="72" rx="16" />
						<rect x="272" y="328" width="76" height="104" rx="16" />
						<rect x="364" y="360" width="60" height="72" rx="16" />
					</g>
				</svg>
				<span class="text-lg font-black tracking-tight text-fg-primary">rul</span>
				<span
					class="font-binary inline-flex items-center rounded bg-fg-primary px-1.5 py-0.5 text-[11px] font-black text-canvas"
				>
					.rl
				</span>
			</a>

			<span class="hidden h-4 w-px bg-subtle sm:inline-block" aria-hidden="true"></span>

			<!-- Dynamic GitHub Release Badge (v0.4.0 fallback + live API sync) -->
			<a
				href={releaseStore.url}
				target="_blank"
				rel="noopener noreferrer"
				title="Latest GitHub Release ({releaseStore.tag})"
				class="font-binary hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-subtle bg-surface-1/90 px-2.5 py-0.5 text-[11px] font-semibold text-fg-secondary transition-colors hover:border-lane-proof hover:text-fg-primary sm:inline-flex"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-lane-proof"></span>
				<span>{releaseStore.tag}</span>
			</a>
		</div>

		<!-- Zone 2: Centered Segmented Primary Navigation (Never Wraps) -->
		<nav
			class="hidden items-center gap-1 rounded-xl border border-subtle/80 bg-surface-1/75 p-1 md:flex"
			aria-label="Main Navigation"
		>
			{#each navItems as item (item.href)}
				<a
					href={localizeHref(item.href)}
					aria-current={isActive(item.href) ? 'page' : undefined}
					class="whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] transition-all {isActive(
						item.href
					)
						? 'bg-canvas font-bold text-fg-primary shadow-2xs ring-1 ring-subtle'
						: 'font-medium text-fg-secondary hover:bg-surface-2/60 hover:text-fg-primary'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<!-- Zone 3: Right Controls (AI Spec Pill + 12-Language Switcher + Icon Theme Toggle + GitHub CTA) -->
		<div class="flex shrink-0 items-center gap-2">
			<!-- 1-Shot AI Spec Endpoint (/llms-full.txt) -->
			<a
				href="/llms-full.txt"
				target="_blank"
				class="font-binary hidden h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-lane-algorithm/30 bg-lane-algorithm/5 px-2.5 text-[11px] font-semibold text-lane-algorithm transition-colors hover:border-lane-algorithm hover:bg-lane-algorithm/10 xl:inline-flex"
				title="Complete 1-Shot Specification for AI Coding Agents (/llms-full.txt)"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-lane-algorithm" aria-hidden="true"></span>
				<span>/{m.nav_llms_txt()}</span>
			</a>

			<!-- 12-Language Selector Popover -->
			<div class="relative" bind:this={langMenuContainer}>
				<button
					type="button"
					onclick={() => (langMenuOpen = !langMenuOpen)}
					aria-expanded={langMenuOpen}
					aria-haspopup="menu"
					aria-label="Select Language ({activeLocaleMeta.label})"
					class="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-subtle bg-surface-1 px-2.5 text-xs font-semibold text-fg-primary transition-colors hover:border-strong"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="h-3.5 w-3.5 shrink-0 text-lane-algorithm"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
						<path d="M2 12h20" />
					</svg>
					<span class="font-binary text-[11px] font-bold text-fg-primary">
						{activeLocaleMeta.short}
					</span>
					<span class="hidden text-xs font-medium text-fg-secondary lg:inline">
						{activeLocaleMeta.label}
					</span>
					<svg
						viewBox="0 0 16 16"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						class="h-3 w-3 text-fg-dim transition-transform duration-150 {langMenuOpen
							? 'rotate-180'
							: ''}"
						aria-hidden="true"
					>
						<path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</button>

				{#if langMenuOpen}
					<div
						class="absolute end-0 z-50 mt-2 w-72 rounded-xl border border-strong bg-surface-1 p-2 shadow-xl"
						role="menu"
						aria-label="12 Supported Languages"
					>
						<div
							class="font-binary mb-1.5 flex items-center justify-between border-b border-grid px-2 pb-1.5 text-[10px] font-bold text-fg-muted uppercase"
						>
							<span>{m.nav_lang_menu_title()}</span>
							<span>{m.nav_lang_base()}</span>
						</div>
						<div class="grid grid-cols-2 gap-1">
							{#each LOCALE_META as item (item.code)}
								<button
									type="button"
									role="menuitem"
									onclick={() => selectLanguage(item.code)}
									class="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-start text-xs transition-colors {currentLocale ===
									item.code
										? 'bg-fg-primary font-bold text-canvas'
										: 'text-fg-secondary hover:bg-surface-2 hover:text-fg-primary'}"
								>
									<span class="truncate">{item.label}</span>
									<span
										class="font-binary ms-1.5 text-[10px] font-bold {currentLocale === item.code
											? 'text-canvas/80'
											: 'text-fg-dim'}"
									>
										{item.short}
									</span>
								</button>
							{/each}
						</div>
					</div>
				{/if}
			</div>

			<!-- 1-Bit Binary Theme Toggle (Crisp Icon Button) -->
			<button
				type="button"
				onclick={() => workbench.toggleTheme()}
				aria-label={m.nav_theme_toggle()}
				title="{m.nav_theme_toggle()} ({workbench.theme === 'dark' ? '0 · DARK' : '1 · LIGHT'})"
				class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-surface-1 text-fg-secondary transition-colors hover:border-strong hover:text-fg-primary"
			>
				{#if workbench.theme === 'dark'}
					<!-- Moon Icon (Bit 0 · Dark) -->
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="h-4 w-4 text-lane-algorithm"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{:else}
					<!-- Sun Icon (Bit 1 · Light) -->
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="h-4 w-4 text-lane-algorithm"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" />
						<path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" />
						<path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" />
						<path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" />
						<path d="m19.07 4.93-1.41 1.41" />
					</svg>
				{/if}
			</button>

			<!-- Discord Community Redirect (/discord -> https://discord.gg/esEdXcz4Py) -->
			<a
				href={SITE_META.discordPath}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Discord ({SITE_META.discordCanonicalUrl})"
				title="Discord Community ({SITE_META.discordCanonicalUrl})"
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface-1 text-fg-secondary transition-colors hover:border-strong hover:text-fg-primary"
			>
				<svg
					viewBox="0 0 24 24"
					class="h-4 w-4 shrink-0 fill-current"
					aria-hidden="true"
				>
					<path
						d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
					/>
				</svg>
			</a>

			<!-- GitHub Repo CTA -->
			<a
				href={SITE_META.githubRepo}
				target="_blank"
				rel="noopener noreferrer"
				class="font-binary hidden h-8 items-center gap-1.5 whitespace-nowrap rounded-lg bg-fg-primary px-3 text-xs font-extrabold text-canvas transition-opacity hover:opacity-90 sm:inline-flex"
			>
				<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
					<path
						d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
					/>
				</svg>
				<span>GitHub</span>
			</a>

			<!-- Mobile Hamburger -->
			<button
				type="button"
				onclick={() => (mobileOpen = !mobileOpen)}
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-surface-1 text-fg-primary md:hidden"
				aria-expanded={mobileOpen}
				aria-label="Toggle Menu"
			>
				<span class="font-binary text-xs font-bold">{mobileOpen ? '×' : '≡'}</span>
			</button>
		</div>
	</div>

	<!-- Mobile Navigation Drawer -->
	{#if mobileOpen}
		<div class="border-b border-grid bg-canvas px-4 py-3 shadow-lg md:hidden">
			<div class="flex flex-col gap-1.5">
				{#each navItems as item (item.href)}
					<a
						href={localizeHref(item.href)}
						onclick={() => (mobileOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-semibold {isActive(item.href)
							? 'bg-surface-2 text-fg-primary'
							: 'text-fg-secondary'}"
					>
						{item.label}
					</a>
				{/each}

				<!-- Mobile 12-Language Quick Grid -->
				<div class="mt-2 border-t border-grid pt-2">
					<div class="font-binary mb-1.5 text-[10px] font-bold text-fg-muted uppercase">
						{m.nav_mobile_lang_label()} ({activeLocaleMeta.label})
					</div>
					<div class="grid grid-cols-4 gap-1">
						{#each LOCALE_META as item (item.code)}
							<button
								type="button"
								onclick={() => selectLanguage(item.code)}
								class="font-binary rounded border px-2 py-1 text-center text-[11px] font-bold {currentLocale ===
								item.code
									? 'border-fg-primary bg-fg-primary text-canvas'
									: 'border-subtle bg-surface-1 text-fg-secondary'}"
							>
								{item.short}
							</button>
						{/each}
					</div>
				</div>

				<div class="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-grid pt-2">
					<a
						href="/llms-full.txt"
						target="_blank"
						class="font-binary text-xs font-semibold text-lane-algorithm"
					>
						/{m.nav_llms_txt()} (AI Spec)
					</a>
					<div class="flex items-center gap-3">
						<a
							href={SITE_META.discordPath}
							target="_blank"
							rel="noopener noreferrer"
							class="font-binary inline-flex items-center gap-1 text-xs font-bold text-fg-primary"
						>
							<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
								<path
									d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
								/>
							</svg>
							<span>Discord →</span>
						</a>
						<a
							href={SITE_META.githubRepo}
							target="_blank"
							rel="noopener noreferrer"
							class="font-binary text-xs font-bold text-fg-primary"
						>
							GitHub ({releaseStore.tag}) →
						</a>
					</div>
				</div>
			</div>
		</div>
	{/if}
</header>
