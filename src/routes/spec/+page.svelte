<script lang="ts">
	import NodeFrameInspector from '#lib/components/interactive/NodeFrameInspector.svelte';
	import DocLayout from '#lib/components/layout/DocLayout.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import {
		getLocalizedArenaFields,
		getLocalizedHeaderFields,
		getLocalizedOpcodes29,
		getLocalizedProofFields
	} from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const locale = $derived(getLocale());
	const headerFields = $derived(getLocalizedHeaderFields());
	const arenaFields = $derived(getLocalizedArenaFields());
	const proofFields = $derived(getLocalizedProofFields());
	const opcodes29 = $derived(getLocalizedOpcodes29());

	const toc = $derived([
		{ id: 'invariants', hex: '0x01', label: m.spec_toc_1() },
		{ id: 'rul-header', hex: '0x02', label: m.spec_toc_2() },
		{ id: 'arena-proof', hex: '0x03', label: m.spec_toc_3() },
		{ id: 'node-frame', hex: '0x04', label: m.spec_toc_4() },
		{ id: 'isa-29', hex: '0x05', label: m.spec_toc_5() },
		{ id: 'verifier-rules', hex: '0x06', label: m.spec_toc_6() }
	]);
</script>

<SeoHead
	title={m.spec_page_title()}
	description={m.spec_page_desc()}
	path="/spec"
	{locale}
/>

<DocLayout
	badge="SPECIFICATION · .RL v0.4"
	title={m.spec_page_title()}
	lead={m.spec_page_desc()}
	{toc}
>
	<!-- Section 1: Architectural Invariants -->
	<section id="invariants" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">[0x01] CORE EQUATION</div>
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
	</section>

	<!-- Section 2: RulHeader (64 Bytes) -->
	<section id="rul-header" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">[0x02] SECTION 1 OF .RL</div>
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
							<td class="px-3.5 py-2.5 text-lane-algorithm font-bold">{f.offset}</td>
							<td class="px-3.5 py-2.5 text-fg-primary font-bold">{f.field}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
							<td class="px-3.5 py-2.5 font-sans text-fg-secondary">
								{f.desc}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 3: ArenaDescriptor & ProofEntry (16 Bytes each) -->
	<section id="arena-proof" class="p-6 sm:p-8 lg:p-10 space-y-8">
		<div>
			<div class="font-binary mb-2 text-xs font-bold text-lane-proof">[0x03] SECTIONS 2 & 3 OF .RL</div>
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
								<td class="px-3.5 py-2.5 text-lane-proof font-bold">{f.offset}</td>
								<td class="px-3.5 py-2.5 text-fg-primary font-bold">{f.field}</td>
								<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
								<td class="px-3.5 py-2.5 font-sans text-fg-secondary">
									{f.desc}
								</td>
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
							<td class="px-3.5 py-2.5 text-lane-schedule font-bold">{f.offset}</td>
							<td class="px-3.5 py-2.5 text-fg-primary font-bold">{f.field}</td>
							<td class="px-3.5 py-2.5 text-fg-muted">{f.type}</td>
							<td class="px-3.5 py-2.5 font-sans text-fg-secondary">
								{f.desc}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 4: Interactive 128-Bit NodeFrame -->
	<section id="node-frame" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">[0x04] SECTION 4 OF .RL</div>
		<h2 class="mb-4 text-2xl font-black text-fg-primary">{m.spec_s4_title()}</h2>
		<NodeFrameInspector />
	</section>

	<!-- Section 5: Complete 29-Opcode ISA Catalog -->
	<section id="isa-29" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-algorithm">[0x05] 29-OPCODE ISA (v0.4.0)</div>
		<h2 class="text-2xl font-black text-fg-primary">{m.spec_s5_title()}</h2>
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
					{#each opcodes29 as op (op.hex)}
						<tr class="hover:bg-canvas/60">
							<td class="px-3 py-2 font-bold text-lane-algorithm">{op.hex}</td>
							<td class="px-3 py-2 font-extrabold text-fg-primary">{op.name}</td>
							<td class="px-3 py-2 text-fg-muted">{op.category}</td>
							<td class="px-3 py-2 text-lane-proof">{op.signature}</td>
							<td class="px-3 py-2 font-sans text-fg-secondary">
								{op.description}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 6: Single-Pass O(N) Verifier Rules -->
	<section id="verifier-rules" class="p-6 sm:p-8 lg:p-10">
		<div class="font-binary mb-2 text-xs font-bold text-lane-proof">[0x06] STATIC VERIFICATION (~5.78 NS/NODE)</div>
		<h2 class="text-2xl font-black text-fg-primary">
			{m.spec_s6_title()}
		</h2>
		<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-algorithm">{m.spec_s6_r1_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s6_r1_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-proof">{m.spec_s6_r2_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s6_r2_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-lane-schedule">{m.spec_s6_r3_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s6_r3_desc()}
				</p>
			</div>
			<div class="rounded-xl border border-subtle bg-surface-1 p-4">
				<div class="font-binary text-xs font-bold text-fg-primary">{m.spec_s6_r4_title()}</div>
				<p class="mt-1.5 text-xs leading-relaxed text-fg-secondary">
					{m.spec_s6_r4_desc()}
				</p>
			</div>
		</div>
	</section>
</DocLayout>
