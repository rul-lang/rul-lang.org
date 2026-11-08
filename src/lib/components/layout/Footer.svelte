<script lang="ts">
	import { getBibtexCitation, SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	let copiedBibtex = $state(false);

	async function copyBibtex() {
		try {
			await navigator.clipboard.writeText(getBibtexCitation(releaseStore.version));
			copiedBibtex = true;
			setTimeout(() => {
				copiedBibtex = false;
			}, 2000);
		} catch {
			// Ignore clipboard errors
		}
	}
</script>

<footer class="relative z-10 border-t border-grid bg-canvas">
	<div class="mx-auto max-w-[1280px] border-x border-grid px-4 py-12 sm:px-8 lg:px-12">
		<div class="grid grid-cols-1 gap-10 md:grid-cols-12">
			<!-- Col 1: Brand & Magic Signature (5 cols) -->
			<div class="space-y-3 md:col-span-5">
				<div class="flex items-center gap-2.5">
					<svg viewBox="0 0 512 512" class="h-7 w-7 shrink-0" aria-hidden="true">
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
					<span class="text-lg font-black text-fg-primary">rul</span>
					<span
						class="font-binary rounded bg-fg-primary px-1.5 py-0.5 text-xs font-black text-canvas"
					>
						.rl
					</span>
					<a
						href={releaseStore.url}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded border border-subtle bg-surface-1 px-2 py-0.5 text-xs font-bold text-lane-proof hover:border-lane-proof"
					>
						{releaseStore.tag}
					</a>
				</div>
				<p class="max-w-sm text-sm leading-relaxed text-fg-secondary">
					{m.footer_tagline()}
				</p>
				<div
					class="font-binary inline-block rounded-lg border border-subtle bg-surface-1 px-3 py-1.5 text-xs text-fg-muted"
				>
					magic = b"RUL\x00\x01\x00\x00\x00" · 128-Bit IR
				</div>
			</div>

			<!-- Col 2: Specification & Research Routes (3 cols) -->
			<div class="space-y-2.5 md:col-span-3">
				<div class="font-binary text-xs font-bold tracking-wider text-fg-muted uppercase">
					{m.footer_spec_docs()}
				</div>
				<ul class="space-y-2 text-sm font-medium text-fg-secondary">
					<li>
						<a href={localizeHref('/')} class="hover:text-fg-primary">{m.nav_home()}</a>
					</li>
					<li>
						<a href={localizeHref('/spec')} class="hover:text-fg-primary">{m.nav_spec()} (v0.4)</a>
					</li>
					<li>
						<a href={localizeHref('/whitepaper')} class="hover:text-fg-primary">
							{m.nav_whitepaper()} (DOI)
						</a>
					</li>
					<li>
						<a href={localizeHref('/roadmap')} class="hover:text-fg-primary">{m.nav_roadmap()}</a>
					</li>
					<li>
						<a
							href={SITE_META.githubRepo}
							target="_blank"
							rel="noopener noreferrer"
							class="hover:text-fg-primary"
						>
							GitHub (rul-lang/rul) ↗
						</a>
					</li>
					<li>
						<a
							href={SITE_META.discordPath}
							target="_blank"
							rel="noopener noreferrer"
							title={SITE_META.discordCanonicalUrl}
							class="inline-flex items-center gap-1.5 hover:text-fg-primary"
						>
							<svg viewBox="0 0 24 24" class="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
								<path
									d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
								/>
							</svg>
							<span>Discord (rul-lang.org/discord) ↗</span>
						</a>
					</li>
				</ul>
			</div>

			<!-- Col 3: AI Agent & LLM Discovery (AEO / GEO Endpoints) (4 cols) -->
			<div class="space-y-3 md:col-span-4">
				<div class="font-binary text-xs font-bold tracking-wider text-lane-algorithm uppercase">
					{m.footer_ai_discovery()}
				</div>
				<div class="grid grid-cols-2 gap-2 text-xs">
					<a
						href="/llms.txt"
						target="_blank"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-3 py-2 font-semibold text-fg-secondary transition-colors hover:border-lane-algorithm hover:text-fg-primary"
					>
						/llms.txt
					</a>
					<a
						href="/llms-full.txt"
						target="_blank"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-3 py-2 font-semibold text-lane-algorithm transition-colors hover:border-lane-algorithm"
					>
						/llms-full.txt
					</a>
					<a
						href="/.well-known/mcp.json"
						target="_blank"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-3 py-2 font-semibold text-fg-secondary transition-colors hover:border-lane-schedule hover:text-fg-primary"
					>
						/.well-known/mcp.json
					</a>
					<a
						href="/sitemap.xml"
						target="_blank"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-3 py-2 font-semibold text-fg-secondary transition-colors hover:border-lane-proof hover:text-fg-primary"
					>
						/sitemap.xml
					</a>
					<a
						href="/robots.txt"
						target="_blank"
						class="font-binary col-span-2 rounded-lg border border-subtle bg-surface-1 px-3 py-1.5 text-center font-semibold text-fg-muted transition-colors hover:border-fg-secondary hover:text-fg-primary"
					>
						/robots.txt ({m.footer_robots_policy()})
					</a>
				</div>

				<button
					type="button"
					onclick={copyBibtex}
					class="font-binary mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-subtle bg-surface-2 px-3 py-2 text-xs font-bold text-fg-primary transition-colors hover:border-lane-proof"
				>
					<span>{copiedBibtex ? m.footer_copied() : m.footer_copy_bibtex()}</span>
					<span class="text-fg-muted">({SITE_META.doi})</span>
				</button>
			</div>
		</div>

		<div
			class="mt-10 flex flex-col items-start justify-between gap-3 border-t border-grid pt-6 text-xs text-fg-muted sm:flex-row sm:items-center"
		>
			<div class="font-binary">© {new Date().getFullYear()} {SITE_META.name}</div>
			<div class="font-binary">{m.footer_license()}</div>
		</div>
	</div>
</footer>
