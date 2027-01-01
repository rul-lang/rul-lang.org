<script lang="ts">
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import { MCP_RESOURCES_20 } from '#lib/data/benchmarks80MB.js';
	import {
		getLocalizedComparisonMatrix,
		getLocalizedMcpTools
	} from '#lib/data/i18nData.js';
	import * as m from '#lib/paraglide/messages.js';
	import { releaseStore } from '#lib/state/release.svelte.js';

	const rows = $derived(getLocalizedComparisonMatrix());
	const tools = $derived(getLocalizedMcpTools());
	const readOnlyTools = $derived(tools.filter((t) => t.group === 'readonly'));
	const executeTools = $derived(tools.filter((t) => t.group === 'execute'));
</script>

<SectionFrame id="comparison" lane="algorithm">
	<!-- Part 1: C vs Go vs Rust vs Rul (.rl) Comparison Table -->
	<div class="mb-12">
		<div class="mb-6 max-w-3xl">
			<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
				{m.cmp_title()}
			</h2>
			<p class="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
				{m.cmp_subtitle()}
			</p>
		</div>

		<div class="overflow-x-auto rounded-xl border border-subtle bg-surface-1">
			<table class="w-full border-collapse text-left text-xs sm:text-sm">
				<thead>
					<tr class="font-binary border-b border-grid bg-surface-2 text-xs font-bold text-fg-muted">
						<th scope="col" class="px-4 py-3.5">{m.cmp_col_dimension()}</th>
						<th scope="col" class="px-4 py-3.5">C (clang -O3)</th>
						<th scope="col" class="px-4 py-3.5">Go (gc)</th>
						<th scope="col" class="px-4 py-3.5">Rust (rustc + LLVM)</th>
						<th scope="col" class="bg-lane-algorithm/15 px-4 py-3.5 font-black text-lane-algorithm">
							Rul (.rl) {releaseStore.tag}
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-grid">
					{#each rows as row (row.id)}
						<tr class="transition-colors hover:bg-canvas/60">
							<td class="px-4 py-3 font-bold text-fg-primary">{row.dimension}</td>
							<td class="px-4 py-3 text-fg-muted">{row.cLang}</td>
							<td class="px-4 py-3 text-fg-muted">{row.goLang}</td>
							<td class="px-4 py-3 text-fg-secondary">{row.rustLang}</td>
							<td class="font-binary bg-lane-algorithm/5 px-4 py-3 text-xs font-bold text-fg-primary">
								{row.rulLang}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<!-- Part 2: Built-In Model Context Protocol Server (rul-mcp: 12 Tools + 20 Resources) -->
	<div class="border-t border-grid pt-10">
		<div class="mb-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
			<div class="max-w-2xl">
				<h3 class="text-xl font-black text-fg-primary sm:text-2xl">
					{m.mcp_title({ version: releaseStore.version })}
				</h3>
				<p class="mt-2 text-sm leading-relaxed text-fg-secondary">
					{m.mcp_subtitle()}
				</p>
			</div>
			<a
				href="/.well-known/mcp.json"
				target="_blank"
				class="font-binary inline-flex items-center gap-2 self-start whitespace-nowrap rounded-xl border border-subtle bg-surface-1 px-3.5 py-2 text-xs font-bold text-lane-schedule hover:border-lane-schedule"
			>
				<span>GET /.well-known/mcp.json</span>
				<span>↗</span>
			</a>
		</div>

		<!-- Group 1: Read-Only Tools (4) -->
		<div class="mb-6">
			<div class="font-binary mb-3 text-xs font-bold text-lane-proof">
				{m.mcp_group_readonly()} ({readOnlyTools.length})
			</div>
			<div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">
				{#each readOnlyTools as tool (tool.name)}
					<div class="rounded-xl border border-subtle bg-surface-1 p-4">
						<div class="font-binary flex flex-wrap items-center justify-between gap-2 text-xs">
							<span class="font-extrabold text-lane-algorithm">{tool.name}</span>
							<span class="rounded bg-lane-proof/15 px-2 py-0.5 text-[10px] font-bold text-lane-proof">
								readOnlyHint: true
							</span>
						</div>
						<p class="mt-2 text-xs leading-relaxed text-fg-secondary">{tool.desc}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Group 2: Build, Verify & Execute Tools (8) -->
		<div class="mb-6">
			<div class="font-binary mb-3 text-xs font-bold text-lane-schedule">
				{m.mcp_group_execute()} ({executeTools.length})
			</div>
			<div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">
				{#each executeTools as tool (tool.name)}
					<div class="rounded-xl border border-subtle bg-surface-1 p-4">
						<div class="font-binary flex flex-wrap items-center justify-between gap-2 text-xs">
							<span class="font-extrabold text-fg-primary">{tool.name}</span>
							<span class="rounded bg-surface-2 px-2 py-0.5 text-[10px] font-semibold text-fg-muted">
								{tool.latencyBadge}
							</span>
						</div>
						<p class="mt-2 text-xs leading-relaxed text-fg-secondary">{tool.desc}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- 20 Embedded Resources Strip -->
		<div class="rounded-xl border border-subtle bg-surface-2 p-4">
			<div class="font-binary mb-2 text-xs font-bold text-fg-primary">
				{m.mcp_resources_label()} ({MCP_RESOURCES_20.length})
			</div>
			<div class="font-binary flex flex-wrap gap-1.5 text-[11px] text-fg-secondary">
				{#each MCP_RESOURCES_20 as uri (uri)}
					<span class="rounded border border-grid bg-canvas px-2 py-0.5">{uri}</span>
				{/each}
			</div>
		</div>
	</div>
</SectionFrame>
