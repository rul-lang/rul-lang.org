<script lang="ts">
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import { RUL_EXT_7_PACKAGES, STDLIB_17_MODULES } from '#lib/data/benchmarks80MB.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
</script>

<SectionFrame id="mechanisms" eyebrow={m.mech_section_tag()} lane="algorithm">
	<div class="max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.mech_title()}
		</h2>
		<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.mech_subtitle()}
		</p>
	</div>

	<!-- Asymmetric 12-Col Architecture Layout (5 cols Safety + 7 cols Enterprise Runtime & Stdlib) -->
	<div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
		<!-- Left 5 Cols: Safety by Construction -->
		<div class="flex min-w-0 flex-col justify-between rounded-xl border border-subtle bg-surface-1 p-5 sm:p-6 lg:col-span-5">
			<div>
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_safety_title()}
				</h3>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{m.mech_safety_body()}
				</p>

				<dl class="font-binary mt-5 space-y-2.5 border-t border-grid pt-4 text-xs">
					<div class="flex items-start justify-between gap-3">
						<dt class="font-bold text-lane-proof">CAP_NONE (0x0)</dt>
						<dd class="text-right text-fg-secondary">{m.mech_cap_none()}</dd>
					</div>
					<div class="flex items-start justify-between gap-3">
						<dt class="font-bold text-fg-primary">CAP_FS / NET / CLOCK</dt>
						<dd class="text-right text-fg-secondary">{m.mech_cap_io()}</dd>
					</div>
					<div class="flex items-start justify-between gap-3">
						<dt class="font-bold text-fg-primary">CAP_TASK / FFI / DIVERGE</dt>
						<dd class="text-right text-fg-secondary">{m.mech_cap_sys()}</dd>
					</div>
					<div class="flex items-start justify-between gap-3 border-t border-grid pt-2.5">
						<dt class="font-bold text-lane-algorithm">9 Kani Proofs</dt>
						<dd class="text-right text-fg-secondary">{m.mech_kani_summary()}</dd>
					</div>
				</dl>
			</div>

			<div class="mt-5 border-t border-grid pt-4">
				<a
					href={localizeHref('/spec')}
					class="font-binary text-xs font-bold text-lane-algorithm hover:underline"
				>
					{m.mech_4_spec_cta()}
				</a>
			</div>
		</div>

		<!-- Right 7 Cols: 2 Stacked Distinct Bands (Cross-OS AOT + Stdlib/Extensions) -->
		<div class="flex min-w-0 flex-col gap-6 lg:col-span-7">
			<!-- Band 1: 4 Native OS Targets + C-ABI Shared Libraries -->
			<div class="rounded-xl border border-subtle bg-surface-2 p-5 sm:p-6">
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_targets_title()}
				</h3>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{m.mech_targets_body()}
				</p>
				<div class="font-binary mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
					<div class="rounded-lg border border-grid bg-canvas px-3 py-2">
						<div class="font-bold text-fg-primary">Linux x86_64 &amp; AArch64</div>
						<div class="mt-0.5 text-fg-muted">ELF64, io_uring/epoll, --target-cpu=native, .so</div>
					</div>
					<div class="rounded-lg border border-grid bg-canvas px-3 py-2">
						<div class="font-bold text-fg-primary">macOS Apple Silicon</div>
						<div class="mt-0.5 text-fg-muted">Mach-O 64, kqueue, ad-hoc SHA-256 sign, .dylib</div>
					</div>
					<div class="rounded-lg border border-grid bg-canvas px-3 py-2">
						<div class="font-bold text-fg-primary">Windows x64</div>
						<div class="mt-0.5 text-fg-muted">PE32+ Win64 ABI, WSAPoll, WaitOnAddress, .dll</div>
					</div>
					<div class="rounded-lg border border-grid bg-canvas px-3 py-2">
						<div class="font-bold text-fg-primary">C-ABI + wasm32 Lib</div>
						<div class="mt-0.5 text-fg-muted">rul build --shared --header (.h) + wasm32-unknown</div>
					</div>
				</div>
			</div>

			<!-- Band 2: 17 Tier-1 Stdlib + 7 Tier-2 rul-ext -->
			<div class="rounded-xl border border-subtle bg-surface-1 p-5 sm:p-6">
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
						{m.mech_stdlib_title()}
					</h3>
					<a
						href={SITE_META.rulExtRepo}
						target="_blank"
						rel="noopener noreferrer"
						class="font-binary text-xs font-bold text-lane-algorithm hover:underline"
					>
						rul-lang/rul-ext ↗
					</a>
				</div>
				<p class="mt-1.5 text-sm leading-relaxed text-fg-secondary">
					{m.mech_stdlib_body()}
				</p>

				<div class="mt-4 space-y-3">
					<div>
						<div class="font-binary mb-1.5 text-[11px] font-bold text-fg-muted">
							Tier 1 Core stdlib ({STDLIB_17_MODULES.length} embedded modules)
						</div>
						<div class="font-binary flex flex-wrap gap-1.5 text-[11px]">
							{#each STDLIB_17_MODULES as mod (mod.name)}
								<span class="rounded border border-grid bg-canvas px-2 py-0.5 text-fg-primary">
									{mod.name}
								</span>
							{/each}
						</div>
					</div>

					<div>
						<div class="font-binary mb-1.5 text-[11px] font-bold text-fg-muted">
							Tier 2 Official Extensions ({RUL_EXT_7_PACKAGES.length} packages in rul-ext)
						</div>
						<div class="font-binary flex flex-wrap gap-1.5 text-[11px]">
							{#each RUL_EXT_7_PACKAGES as pkg (pkg.name)}
								<span class="rounded border border-lane-proof/40 bg-lane-proof/10 px-2 py-0.5 font-semibold text-lane-proof">
									{pkg.name}
								</span>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</SectionFrame>
