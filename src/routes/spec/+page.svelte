<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import NodeFrameInspector from '#lib/components/interactive/NodeFrameInspector.svelte';
	import DocLayout from '#lib/components/layout/DocLayout.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import {
		getLocalizedArenaFields,
		getLocalizedHeaderFields,
		getLocalizedOpcodes105,
		getLocalizedProofFields
	} from '#lib/data/i18nData.js';
	import {
		CAPABILITY_BITS_12,
		KANI_PROOFS_9,
		OPCODE_CATEGORIES_105,
		PROOF_RULES_14
	} from '#lib/data/opcodes105.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import type { OpcodeCategory105 } from '#lib/types/rul.js';

	const locale = $derived(getLocale());
	const headerFields = $derived(getLocalizedHeaderFields(locale));
	const arenaFields = $derived(getLocalizedArenaFields());
	const proofFields = $derived(getLocalizedProofFields());
	const allOpcodes = $derived(getLocalizedOpcodes105());

	let selectedCategory = $state<OpcodeCategory105 | 'ALL'>('ALL');
	let searchQuery = $state('');

	const filteredOpcodes = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		return allOpcodes.filter((op) => {
			if (selectedCategory !== 'ALL' && op.category !== selectedCategory) return false;
			if (!q) return true;
			return (
				op.name.toLowerCase().includes(q) ||
				op.hex.toLowerCase().includes(q) ||
				op.description.toLowerCase().includes(q) ||
				op.signature.toLowerCase().includes(q)
			);
		});
	});

	const toc = $derived([
		{ id: 'invariants', label: m.spec_toc_1() },
		{ id: 'rul-header', label: m.spec_toc_2() },
		{ id: 'arena-proof', label: m.spec_toc_3() },
		{ id: 'capabilities', label: m.spec_toc_cap() },
		{ id: 'node-frame', label: m.spec_toc_4() },
		{ id: 'isa-105', label: m.spec_toc_5() },
		{ id: 'verifier-rules', label: m.spec_toc_6() }
	]);
</script>

<SeoHead
	title={m.spec_page_title({ version: releaseStore.version })}
	description={m.spec_page_desc()}
	path="/spec"
	{locale}
/>

<DocLayout
	badge="SPECIFICATION · .RL v1.0 FROZEN"
	title={m.spec_page_title({ version: releaseStore.version })}
	lead={m.spec_page_desc()}
	{toc}
>
	<!-- Section 1: Architectural Invariants & §4.1 ReduceSum Semantics -->
	<section id="invariants" class="p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">
			Artifact (.rl) = Algorithm + Schedule + Proof
		</h2>
		<p class="mt-3 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.spec_s1_intro()}
		</p>

		<div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-algorithm">{m.spec_s1_c1_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s1_c1_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-proof">{m.spec_s1_c2_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s1_c2_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-schedule">{m.spec_s1_c3_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s1_c3_desc()}
				</p>
			</div>
		</div>

		<!-- Spec §4.1 ReduceSum Parity Note -->
		<div class="mt-5 rounded-xl border border-lane-algorithm/35 bg-surface-1 p-4 text-xs leading-relaxed text-fg-secondary sm:text-sm">
			<div class="font-binary mb-1 text-xs font-bold text-lane-algorithm">
				Spec §4.1: Deterministic ReduceSum &amp; Tier 2 Tile Folding
			</div>
			<p>{m.spec_reduce_sum_note()}</p>
		</div>
	</section>

	<!-- Section 2: RulHeader (64 Bytes, Sections 1..5d) -->
	<section id="rul-header" class="p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">{m.spec_s2_title()}</h2>
		<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_offset()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_field()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_type()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_desc()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each headerFields as f (f.field)}
						<tr>
							<td class="px-3.5 py-2.5 font-bold text-lane-algorithm">{f.offset}</td>
							<td class="px-3.5 py-2.5 font-bold text-fg-primary">{f.field}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
							<td class="px-3.5 py-2.5 font-sans text-fg-secondary">{f.desc}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 3: ArenaDescriptor, ProofEntry & 14 ProofRuleKinds -->
	<section id="arena-proof" class="space-y-8 p-6 sm:p-8 lg:p-10">
		<div>
			<h2 class="text-2xl font-black text-fg-primary">{m.spec_s3_title()}</h2>
			<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
				<table class="font-binary w-full border-collapse text-left text-xs">
					<thead>
						<tr class="border-b border-grid bg-surface-2 text-fg-muted">
							<th scope="col" class="px-3.5 py-2.5">{m.spec_col_offset()}</th>
							<th scope="col" class="px-3.5 py-2.5">ArenaDescriptor</th>
							<th scope="col" class="px-3.5 py-2.5">{m.spec_col_type()}</th>
							<th scope="col" class="px-3.5 py-2.5">{m.spec_col_desc()}</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-grid">
						{#each arenaFields as f (f.field)}
							<tr>
								<td class="px-3.5 py-2.5 font-bold text-lane-proof">{f.offset}</td>
								<td class="px-3.5 py-2.5 font-bold text-fg-primary">{f.field}</td>
								<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
								<td class="px-3.5 py-2.5 font-sans text-fg-secondary">{f.desc}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>

		<div class="overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_offset()}</th>
						<th scope="col" class="px-3.5 py-2.5">ProofEntry</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_type()}</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_desc()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each proofFields as f (f.field)}
						<tr>
							<td class="px-3.5 py-2.5 font-bold text-lane-schedule">{f.offset}</td>
							<td class="px-3.5 py-2.5 font-bold text-fg-primary">{f.field}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
							<td class="px-3.5 py-2.5 font-sans text-fg-secondary">{f.desc}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div>
			<h3 class="text-lg font-extrabold text-fg-primary">
				14 ProofRuleKind Records (1..=13 Frozen v1.0 + 14 FuncProofBase v1.1)
			</h3>
			<div class="mt-3 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
				<table class="font-binary w-full border-collapse text-left text-xs">
					<thead>
						<tr class="border-b border-grid bg-surface-2 text-fg-muted">
							<th scope="col" class="px-3 py-2">ID</th>
							<th scope="col" class="px-3 py-2">NAME</th>
							<th scope="col" class="px-3 py-2">DIRECTIVE</th>
							<th scope="col" class="px-3 py-2">SINCE</th>
							<th scope="col" class="px-3 py-2">{m.spec_col_desc()}</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-grid">
						{#each PROOF_RULES_14 as pr (pr.id)}
							<tr>
								<td class="px-3 py-2 font-bold text-lane-schedule">{pr.id}</td>
								<td class="px-3 py-2 font-bold text-fg-primary">{pr.name}</td>
								<td class="px-3 py-2 text-lane-algorithm">{pr.directive}</td>
								<td class="px-3 py-2 text-fg-muted">{pr.since}</td>
								<td class="px-3 py-2 font-sans text-fg-secondary">{pr.purposeEn}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	</section>

	<!-- Section 4: CapabilityMask 64-Bit Sandbox Table -->
	<section id="capabilities" class="p-6 sm:p-8 lg:p-10">
		<h2 class="text-2xl font-black text-fg-primary">
			CapabilityMask (64-Bit Least-Privilege Sandbox)
		</h2>
		<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3.5 py-2.5">BITMASK</th>
						<th scope="col" class="px-3.5 py-2.5">CAPABILITY</th>
						<th scope="col" class="px-3.5 py-2.5">{m.spec_col_desc()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each CAPABILITY_BITS_12 as bit (bit.name)}
						<tr>
							<td class="px-3.5 py-2 font-bold text-lane-proof">{bit.hex}</td>
							<td class="px-3.5 py-2 font-extrabold text-fg-primary">{bit.name}</td>
							<td class="px-3.5 py-2 font-sans text-fg-secondary">{bit.scopeEn}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 5: Interactive 128-Bit NodeFrame -->
	<section id="node-frame" class="p-6 sm:p-8 lg:p-10">
		<h2 class="mb-4 text-2xl font-black text-fg-primary">{m.spec_s4_title()}</h2>
		<NodeFrameInspector />
	</section>

	<!-- Section 6: Complete 105-Opcode Frozen v1.0 ISA Catalog with Filter -->
	<section id="isa-105" class="p-6 sm:p-8 lg:p-10">
		<div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
			<div>
				<h2 class="text-2xl font-black text-fg-primary">{m.spec_s5_title()}</h2>
				<p class="mt-1 text-xs text-fg-muted">
					Showing {filteredOpcodes.length} of {allOpcodes.length} frozen opcodes (0x01..=0x92).
				</p>
			</div>
			<div class="w-full sm:w-64">
				<label for="isa-search" class="mb-1 block text-xs font-semibold text-fg-secondary">
					Filter by opcode or hex
				</label>
				<input
					id="isa-search"
					type="search"
					bind:value={searchQuery}
					placeholder="e.g. RegionLoad, 0x85, FFI"
					class="font-binary w-full rounded-lg border border-strong bg-surface-1 px-3 py-1.5 text-xs text-fg-primary placeholder:text-fg-dim focus:border-lane-algorithm focus:outline-none"
				/>
			</div>
		</div>

		<!-- Category Filter Pills -->
		<div class="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Opcode Categories">
			<button
				type="button"
				role="tab"
				aria-selected={selectedCategory === 'ALL'}
				onclick={() => (selectedCategory = 'ALL')}
				class="font-binary cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors {selectedCategory ===
				'ALL'
					? 'border-fg-primary bg-fg-primary text-canvas'
					: 'border-subtle bg-surface-1 text-fg-secondary hover:border-strong'}"
			>
				All ({allOpcodes.length})
			</button>
			{#each OPCODE_CATEGORIES_105 as cat (cat)}
				{@const count = allOpcodes.filter((o) => o.category === cat).length}
				<button
					type="button"
					role="tab"
					aria-selected={selectedCategory === cat}
					onclick={() => (selectedCategory = cat)}
					class="font-binary cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors {selectedCategory ===
					cat
						? 'border-lane-algorithm bg-lane-algorithm text-canvas'
						: 'border-subtle bg-surface-1 text-fg-secondary hover:border-strong'}"
				>
					{cat} ({count})
				</button>
			{/each}
		</div>

		<div class="mt-4 overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="font-binary w-full border-collapse text-left text-xs">
				<thead>
					<tr class="border-b border-grid bg-surface-2 text-fg-muted">
						<th scope="col" class="px-3 py-2.5">HEX</th>
						<th scope="col" class="px-3 py-2.5">OPCODE</th>
						<th scope="col" class="px-3 py-2.5">{m.spec_col_category()}</th>
						<th scope="col" class="px-3 py-2.5">{m.spec_col_semantics()}</th>
						<th scope="col" class="px-3 py-2.5">{m.spec_col_desc()}</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each filteredOpcodes as op (op.hex)}
						<tr class="hover:bg-canvas/60">
							<td class="px-3 py-2 font-bold text-lane-algorithm">{op.hex}</td>
							<td class="px-3 py-2 font-extrabold text-fg-primary">{op.name}</td>
							<td class="px-3 py-2 text-fg-muted">{op.category}</td>
							<td class="px-3 py-2 text-lane-proof">{op.signature}</td>
							<td class="px-3 py-2 font-sans text-fg-secondary">{op.description}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 7: O(N) Verifier Rules & 9 Kani Bounded Model-Checking Proofs -->
	<section id="verifier-rules" class="space-y-8 p-6 sm:p-8 lg:p-10">
		<div>
			<h2 class="text-2xl font-black text-fg-primary">{m.spec_s6_title()}</h2>
			<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
				<div class="rounded-xl border border-subtle bg-surface-1 p-4">
					<div class="font-binary text-xs font-bold text-lane-algorithm">{m.spec_s6_r1_title()}</div>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.spec_s6_r1_desc()}</p>
				</div>
				<div class="rounded-xl border border-subtle bg-surface-1 p-4">
					<div class="font-binary text-xs font-bold text-lane-proof">{m.spec_s6_r2_title()}</div>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.spec_s6_r2_desc()}</p>
				</div>
				<div class="rounded-xl border border-subtle bg-surface-1 p-4">
					<div class="font-binary text-xs font-bold text-lane-schedule">{m.spec_s6_r3_title()}</div>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.spec_s6_r3_desc()}</p>
				</div>
				<div class="rounded-xl border border-subtle bg-surface-1 p-4">
					<div class="font-binary text-xs font-bold text-fg-primary">{m.spec_s6_r4_title()}</div>
					<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">{m.spec_s6_r4_desc()}</p>
				</div>
			</div>
		</div>

		<div>
			<h3 class="text-lg font-extrabold text-fg-primary">
				9 Symbolic Kani Bounded Model-Checking Proofs (src/kani_proofs.rs)
			</h3>
			<div class="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
				{#each KANI_PROOFS_9 as kp (kp.name)}
					<div class="rounded-xl border border-subtle bg-surface-1 p-3.5">
						<div class="font-binary text-xs font-bold text-lane-proof break-all">{kp.name}</div>
						<p class="mt-1 text-xs leading-relaxed text-fg-secondary">{kp.propertyEn}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>
</DocLayout>
