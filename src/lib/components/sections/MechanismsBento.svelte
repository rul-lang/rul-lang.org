<script lang="ts">
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
</script>

<SectionFrame id="mechanisms" hexOffset="0x140" tag={m.mech_section_tag()} lane="proof">
	<div class="mb-8 max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.mech_title()}
		</h2>
		<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.mech_subtitle()}
		</p>
	</div>

	<!-- 2x2 Pareto Bento Grid -->
	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		<!-- Mechanism 1: Zero Text Parsing & 4-Section Binary Layout -->
		<article class="flex flex-col justify-between rounded-2xl border border-subtle bg-surface-1 p-5 sm:p-6">
			<div>
				<div class="font-binary mb-3 flex items-center justify-between text-xs">
					<span class="rounded bg-lane-algorithm/15 px-2.5 py-1 font-bold text-lane-algorithm">
						{m.mech_1_badge()}
					</span>
					<span class="text-fg-muted">src/bytecode.rs</span>
				</div>
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_1_title()}
				</h3>
				<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary">
					{m.mech_1_body()}
				</p>
			</div>

			<!-- 4-Section Contiguous Binary Strip Diagram -->
			<div class="font-binary mt-5 space-y-1.5 rounded-xl border border-grid bg-canvas p-3 text-xs">
				<div class="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5">
					<span class="font-bold text-fg-primary">1. RulHeader</span>
					<span class="text-lane-algorithm">64 Bytes (64B-aligned)</span>
				</div>
				<div class="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5">
					<span class="font-bold text-fg-primary">2. ArenaDescriptor Table</span>
					<span class="text-fg-muted">arena_count × 16 Bytes</span>
				</div>
				<div class="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5">
					<span class="font-bold text-fg-primary">3. ProofEntry Sidecar Table</span>
					<span class="text-lane-proof">proof_count × 16 Bytes</span>
				</div>
				<div class="flex items-center justify-between rounded bg-lane-algorithm/15 px-2.5 py-1.5">
					<span class="font-bold text-fg-primary">4. NodeFrame Instruction DAG</span>
					<span class="font-bold text-lane-algorithm">node_count × 16 Bytes</span>
				</div>
			</div>
		</article>

		<!-- Mechanism 2: Versioned Memory Tokens (ReadLease vs AffineConsume) -->
		<article class="flex flex-col justify-between rounded-2xl border border-subtle bg-surface-1 p-5 sm:p-6">
			<div>
				<div class="font-binary mb-3 flex items-center justify-between text-xs">
					<span class="rounded bg-lane-proof/15 px-2.5 py-1 font-bold text-lane-proof">
						{m.mech_2_badge()}
					</span>
					<span class="text-fg-muted">src/verifier.rs</span>
				</div>
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_2_title()}
				</h3>
				<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary">
					{m.mech_2_body()}
				</p>
			</div>

			<!-- TokenOp State Machine Diagram -->
			<div class="font-binary mt-5 rounded-xl border border-grid bg-canvas p-3.5 text-xs">
				<div class="mb-2 text-[11px] font-bold text-fg-muted">
					TOKEN_OP (32-BIT) = [mode: 2b | arena_id: 14b | version: 16b]
				</div>
				<div class="space-y-1.5">
					<div class="flex items-center justify-between rounded border border-subtle bg-surface-1 px-2.5 py-1.5">
						<span class="text-fg-secondary">0b01 ReadLease(arena=0, ver=1)</span>
						<span class="font-bold text-lane-proof">{m.mech_2_diag_1()}</span>
					</div>
					<div class="flex items-center justify-between rounded border border-status-warn/40 bg-status-warn/10 px-2.5 py-1.5">
						<span class="text-fg-primary">0b10 AffineConsume(arena=0, ver=1)</span>
						<span class="font-bold text-status-warn">{m.mech_2_diag_2()}</span>
					</div>
					<div class="flex items-center justify-between rounded border border-status-error/40 bg-status-error/10 px-2.5 py-1.5">
						<span class="text-fg-secondary">Reuse stale ReadLease(arena=0, ver=1)</span>
						<span class="font-bold text-status-error">{m.mech_2_diag_3()}</span>
					</div>
				</div>
			</div>
		</article>

		<!-- Mechanism 3: Compile-Time Bounds Proofs & CapabilityMask -->
		<article class="flex flex-col justify-between rounded-2xl border border-subtle bg-surface-1 p-5 sm:p-6">
			<div>
				<div class="font-binary mb-3 flex items-center justify-between text-xs">
					<span class="rounded bg-lane-schedule/15 px-2.5 py-1 font-bold text-lane-schedule">
						{m.mech_3_badge()}
					</span>
					<span class="text-fg-muted">ProofEntry + CapMask</span>
				</div>
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_3_title()}
				</h3>
				<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary">
					{m.mech_3_body()}
				</p>
			</div>

			<div class="font-binary mt-5 rounded-xl border border-grid bg-canvas p-3.5 text-xs space-y-2">
				<div class="flex items-center justify-between">
					<span class="text-fg-muted">proof_idx == 0 (90%+ nodes):</span>
					<span class="font-bold text-lane-proof">TRIVIAL_BY_SHAPE (0 runtime checks)</span>
				</div>
				<div class="flex items-center justify-between">
					<span class="text-fg-muted">proof_idx > 0 (ArenaSlice / Gather):</span>
					<span class="font-bold text-lane-algorithm">lo &lt;= hi &lt;= effective_target_len</span>
				</div>
				<div class="flex items-center justify-between border-t border-grid pt-2">
					<span class="text-fg-muted">RulHeader.capability_mask = 0x0:</span>
					<span class="font-bold text-lane-schedule">CAP_NONE (Pure Compute Sandbox)</span>
				</div>
			</div>
		</article>

		<!-- Mechanism 4: White-Box Observability -->
		<article class="flex flex-col justify-between rounded-2xl border border-subtle bg-surface-1 p-5 sm:p-6">
			<div>
				<div class="font-binary mb-3 flex items-center justify-between text-xs">
					<span class="rounded bg-fg-primary px-2.5 py-1 font-black text-canvas">
						{m.mech_4_badge()}
					</span>
					<span class="text-fg-muted">rul trace & decompile</span>
				</div>
				<h3 class="text-lg font-extrabold text-fg-primary sm:text-xl">
					{m.mech_4_title()}
				</h3>
				<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary">
					{m.mech_4_body()}
				</p>
			</div>

			<div class="font-binary mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-grid bg-canvas p-3.5 text-xs">
				<div>
					<div class="font-bold text-fg-primary">{m.mech_4_contract()}</div>
					<div class="text-fg-muted">{m.mech_4_compile_time()}</div>
				</div>
				<a
					href={localizeHref('/spec')}
					class="rounded-lg border border-subtle bg-surface-2 px-3 py-1.5 font-bold text-lane-algorithm hover:border-lane-algorithm"
				>
					{m.mech_4_spec_cta()}
				</a>
			</div>
		</article>
	</div>
</SectionFrame>
