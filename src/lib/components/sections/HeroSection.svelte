<script lang="ts">
	import QuickstartTerminal from '#lib/components/interactive/QuickstartTerminal.svelte';
	import { byteToHexBare, PIPELINE_7_NODES } from '#lib/data/pipeline7Nodes.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { releaseStore } from '#lib/state/release.svelte.js';
	import { workbench } from '#lib/state/workbench.svelte.js';
</script>

<section
	class="relative mx-auto max-w-[1280px] border-x border-b border-grid bg-canvas/95 px-4 py-12 sm:px-8 lg:px-12 lg:py-16"
>
	<!-- Top Binary Coordinate & Live Release Tag -->
	<div class="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-grid pb-3">
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="font-binary rounded border border-subtle bg-surface-1 px-2 py-0.5 text-[11px] font-bold text-fg-muted"
			>
				[0x00..0x3F]
			</span>
			<span
				class="font-binary rounded border border-subtle bg-surface-1 px-2.5 py-0.5 text-xs font-semibold text-fg-secondary"
			>
				{m.hero_eyebrow()}
			</span>
		</div>

		<a
			href={releaseStore.url}
			target="_blank"
			rel="noopener noreferrer"
			class="font-binary inline-flex items-center gap-2 rounded-md border border-lane-proof/40 bg-lane-proof/10 px-2.5 py-0.5 text-xs font-bold text-lane-proof transition-colors hover:border-lane-proof"
		>
			<span class="h-1.5 w-1.5 rounded-full bg-lane-proof"></span>
			<span>Release {releaseStore.tag} ({releaseStore.publishedAt}) ↗</span>
		</a>
	</div>

	<!-- Split 60/40 Pareto Hero Grid -->
	<div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
		<!-- Left 60% (7 cols): Headline + 3 Pillar Badges + 30s Quickstart Terminal -->
		<div class="space-y-6 lg:col-span-7">
			<h1
				class="text-4xl leading-[1.04] font-black tracking-tight text-fg-primary sm:text-5xl lg:text-6xl"
			>
				<span class="block">{m.hero_title_line1()}</span>
				<span class="block">{m.hero_title_line2()}</span>
				<span class="block text-lane-algorithm">{m.hero_title_line3()}</span>
			</h1>

			<!-- Inverted-Pyramid Direct Answer Lead Paragraph (AEO / Answer Engine Optimized) -->
			<p class="max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg">
				{m.hero_lead()}
			</p>

			<!-- 10-Second First-Principles Comparison Strip (Old Text Middleman vs Rul 16-Byte Binary) -->
			<div class="rounded-xl border border-subtle bg-surface-1 p-3.5 sm:p-4">
				<div class="font-binary mb-2.5 text-[11px] font-extrabold tracking-wider text-fg-muted uppercase">
					{m.hero_fp_title()}
				</div>
				<div class="space-y-2 text-xs sm:text-sm">
					<div class="flex flex-col gap-1 rounded-lg border border-grid bg-canvas/70 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
						<span class="font-binary shrink-0 text-[11px] font-bold text-status-error">
							✗ {m.hero_fp_old_label()}
						</span>
						<span class="text-fg-muted line-through decoration-status-error/60">
							{m.hero_fp_old_flow()}
						</span>
					</div>
					<div class="flex flex-col gap-1 rounded-lg border border-lane-proof/40 bg-lane-proof/10 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
						<span class="font-binary shrink-0 text-[11px] font-extrabold text-lane-proof">
							✓ {m.hero_fp_new_label()}
						</span>
						<span class="font-semibold text-fg-primary">
							{m.hero_fp_new_flow()}
						</span>
					</div>
				</div>
			</div>

			<!-- Official 3 Pillar Badges (from rul-banner-dark.svg) -->
			<div class="font-binary flex flex-wrap items-center gap-2 text-xs font-bold">
				<span
					class="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface-2 px-3.5 py-2 text-fg-primary"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-lane-algorithm"></span>
					{m.hero_badge_1()}
				</span>
				<span class="text-fg-dim font-black">+</span>
				<span
					class="inline-flex items-center gap-2 rounded-xl border border-strong bg-surface-2 px-3.5 py-2 text-fg-primary"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-lane-schedule"></span>
					{m.hero_badge_2()}
				</span>
				<span class="text-fg-dim font-black">+</span>
				<span
					class="inline-flex items-center gap-2 rounded-xl bg-fg-primary px-3.5 py-2 font-extrabold text-canvas"
				>
					<span class="h-2.5 w-2.5 rounded-xs bg-lane-proof"></span>
					{m.hero_badge_3()}
				</span>
			</div>

			<!-- 30-Second Copy-and-Run CLI Terminal -->
			<QuickstartTerminal />

			<!-- Primary CTAs -->
			<div class="flex flex-wrap items-center gap-3 pt-1">
				<a
					href="#workbench"
					class="font-binary inline-flex items-center gap-2 rounded-xl bg-fg-primary px-5 py-3 text-xs font-black text-canvas transition-opacity hover:opacity-90 sm:text-sm"
				>
					<span>{m.hero_cta_workbench()}</span>
					<span>↓</span>
				</a>
				<a
					href={localizeHref('/spec')}
					class="font-binary inline-flex items-center gap-2 rounded-xl border border-strong bg-surface-1 px-4 py-3 text-xs font-bold text-fg-primary transition-colors hover:bg-surface-2 sm:text-sm"
				>
					{m.hero_cta_spec()}
				</a>
				<a
					href={SITE_META.doiUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="font-binary inline-flex items-center gap-2 rounded-xl border border-subtle bg-surface-1 px-4 py-3 text-xs font-semibold text-fg-secondary transition-colors hover:border-lane-algorithm hover:text-fg-primary sm:text-sm"
				>
					{m.hero_cta_whitepaper()} ↗
				</a>
			</div>
		</div>

		<!-- Right 40% (5 cols): Live 7-Node Binary Image Matrix & Official 6-Block Architecture Card -->
		<div class="rounded-2xl border border-subtle bg-surface-1 p-4 sm:p-5 lg:col-span-5">
			<div class="mb-3 flex items-center justify-between border-b border-grid pb-2.5">
				<span class="font-binary text-[11px] font-extrabold tracking-wider text-lane-algorithm">
					{m.hero_matrix_title()}
				</span>
				<span class="font-binary rounded bg-lane-proof/20 px-2 py-0.5 text-[10px] font-bold text-lane-proof">
					CAP_NONE=0x0
				</span>
			</div>

			<p class="mb-3 text-xs text-fg-muted">
				{m.hero_matrix_subtitle()}
			</p>

			<!-- Binary Section Header Mini-Map -->
			<div class="font-binary mb-2 grid grid-cols-3 gap-1.5 text-center text-[10px]">
				<div class="rounded border border-grid bg-canvas px-2 py-1.5 text-fg-muted">
					<div class="font-bold text-fg-primary">RulHeader</div>
					<div>64 Bytes (0x00..0x3F)</div>
				</div>
				<div class="rounded border border-grid bg-canvas px-2 py-1.5 text-fg-muted">
					<div class="font-bold text-fg-primary">Arena[0] + Proof[0]</div>
					<div>32 Bytes (0x40..0x5F)</div>
				</div>
				<div class="rounded border border-lane-algorithm/40 bg-lane-algorithm/10 px-2 py-1.5 text-lane-algorithm">
					<div class="font-bold">NodeFrame[0..6]</div>
					<div>112 Bytes (7 × 16B)</div>
				</div>
			</div>

			<!-- 7 Interactive 16-Byte Hex Rows -->
			<div class="font-binary space-y-1.5 rounded-xl border border-grid bg-canvas p-2.5">
				{#each PIPELINE_7_NODES as node (node.idx)}
					{@const isSelected = workbench.selectedNodeIdx === node.idx}
					{@const rowBytes =
						isSelected ? workbench.activeBytes16 : node.bytes16}
					<a
						href="#workbench"
						onclick={() => workbench.selectNode(node.idx)}
						class="group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition-all {isSelected
							? 'border-lane-algorithm bg-lane-algorithm/15 text-fg-primary'
							: 'border-transparent bg-surface-1/60 text-fg-secondary hover:border-subtle hover:bg-surface-1'}"
					>
						<div class="flex items-center gap-2">
							<span class="font-black text-lane-algorithm">#{node.idx}</span>
							<span class="w-24 truncate font-bold text-fg-primary">{node.opcodeName}</span>
						</div>

						<!-- First 4 Control Bytes + Token/Operand Summary -->
						<div class="flex items-center gap-1 text-[11px]">
							<span class="rounded bg-lane-algorithm/20 px-1 py-0.5 font-bold text-lane-algorithm">
								{byteToHexBare(rowBytes[0])}
							</span>
							<span class="rounded bg-lane-algorithm/20 px-1 py-0.5 font-bold text-lane-algorithm">
								{byteToHexBare(rowBytes[1])}
							</span>
							<span class="rounded bg-lane-schedule/25 px-1 py-0.5 font-bold text-lane-schedule">
								{byteToHexBare(rowBytes[2])}
							</span>
							<span class="rounded bg-lane-proof/25 px-1 py-0.5 font-bold text-lane-proof">
								{byteToHexBare(rowBytes[3])}
							</span>
							<span class="hidden text-fg-dim sm:inline">
								· {node.tokenOpLabel} · {node.operandsLabel}
							</span>
						</div>
					</a>
				{/each}
			</div>

			<!-- Core Equation Footer inside Matrix Card -->
			<div
				class="font-binary mt-3 flex items-center justify-between rounded-lg border border-grid bg-canvas px-3 py-2 text-[11px] text-fg-muted"
			>
				<span>Artifact (.rl) = Algorithm + Schedule + Proof</span>
				<span class="font-bold text-lane-proof">✓ 5.78 ns/node</span>
			</div>
		</div>
	</div>
</section>
