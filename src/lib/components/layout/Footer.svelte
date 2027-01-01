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
			<!-- Brand -->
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
				</div>
				<p class="max-w-sm text-sm leading-relaxed text-fg-secondary">
					{m.footer_tagline()}
				</p>
				<div class="flex flex-wrap gap-2 pt-1 text-xs">
					<a
						href={SITE_META.cratesIoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 font-semibold text-fg-secondary hover:border-strong hover:text-fg-primary"
					>
						crates.io/crates/rul
					</a>
					<a
						href={SITE_META.rulExtRepo}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary rounded-lg border border-subtle bg-surface-1 px-2.5 py-1 font-semibold text-fg-secondary hover:border-strong hover:text-fg-primary"
					>
						rul-lang/rul-ext
					</a>
				</div>
			</div>

			<!-- Specification & Docs -->
			<div class="space-y-2.5 md:col-span-3">
				<div class="font-binary text-xs font-bold text-fg-muted">
					{m.footer_spec_docs()}
				</div>
				<ul class="space-y-2 text-sm font-medium text-fg-secondary">
					<li>
						<a href={localizeHref('/')} class="hover:text-fg-primary">{m.nav_home()}</a>
					</li>
					<li>
						<a href={localizeHref('/spec')} class="hover:text-fg-primary">{m.nav_spec()}</a>
					</li>
					<li>
						<a href={localizeHref('/changelog')} class="hover:text-fg-primary">{m.nav_changelog()}</a>
					</li>
					<li>
						<a href={localizeHref('/roadmap')} class="hover:text-fg-primary">{m.nav_roadmap()}</a>
					</li>
					<li>
						<a href={localizeHref('/whitepaper')} class="hover:text-fg-primary">
							{m.nav_whitepaper()}
						</a>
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
							class="hover:text-fg-primary"
						>
							Discord ↗
						</a>
					</li>
				</ul>
			</div>

			<!-- AI Agent & LLM Discovery -->
			<div class="space-y-3 md:col-span-4">
				<div class="font-binary text-xs font-bold text-lane-algorithm">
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
					class="font-binary mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-subtle bg-surface-2 px-3 py-2 text-xs font-bold text-fg-primary transition-colors hover:border-lane-proof active:scale-[0.98]"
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
