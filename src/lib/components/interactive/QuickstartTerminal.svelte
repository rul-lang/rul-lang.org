<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';

	type TabId = 'quickstart' | 'cli' | 'mcp';
	let activeTab = $state<TabId>('quickstart');
	let copied = $state(false);

	const SNIPPETS = $derived<Record<TabId, { title: string; cmd: string; copyText: string }>>({
		quickstart: {
			title: m.term_tab_quickstart({ version: releaseStore.version }),
			copyText: `${SITE_META.installCommand}\n# or: ${SITE_META.cargoInstallCommand}\nrul new my-service && cd my-service\nrul check && rul build -O --target-cpu=native`,
			cmd: `# Install standalone rul ${releaseStore.tag} (zero LLVM dependency)
$ ${SITE_META.installCommand}
# Or install from crates.io
$ ${SITE_META.cargoInstallCommand}

# Verify in O(N), compile native binary, and trace
$ rul new my-service && cd my-service
$ rul check
$ rul build -O --target-cpu=native
$ rul trace`
		},
		cli: {
			title: m.term_tab_cli(),
			copyText:
				'rul link --optimize app.rul -o build/app.rl\nrul build --shared --header build/app.h build/app.rl\nrul decompile --compact build/app.rl',
			cmd: `# Link modular .rul + stdlib with zero capability escalation
$ rul link --optimize app.rul -o build/app.rl

# Emit C-ABI shared library (.so / .dylib / .dll) + header
$ rul build --shared --header build/app.h build/app.rl

# Cross-compile for Linux, macOS Apple Silicon, or Windows x64
$ rul build --target aarch64-macos -O build/app.rl

# Inspect compact source (68%-85% fewer tokens) or call graph
$ rul decompile --compact build/app.rl
$ rul graph --format mermaid build/app.rl`
		},
		mcp: {
			title: m.term_tab_mcp(),
			copyText: `{\n  "mcpServers": {\n    "rul": {\n      "command": "rul-mcp",\n      "args": []\n    }\n  }\n}`,
			cmd: `// .mcp.json (rul-mcp ${releaseStore.tag}: 12 tools, 20 embedded resources)
{
  "mcpServers": {
    "rul": {
      "command": "rul-mcp",
      "args": []
    }
  }
}
// Read-only (4): rul_isa_reference, rul_diagnose_and_repair_hint,
//   rul_decompile_and_inspect, rul_cas_intrinsics
// Build & Run (8): rul_assemble_and_verify, rul_link_modules,
//   rul_lint_and_optimize, rul_compile_standalone, rul_test_differential,
//   rul_autotune_schedule, rul_trace, rul_report_issue`
		}
	});

	async function copyCurrent() {
		try {
			await navigator.clipboard.writeText(SNIPPETS[activeTab].copyText);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2000);
		} catch {
			// Ignore clipboard errors
		}
	}
</script>

<div class="overflow-hidden rounded-xl border border-subtle bg-surface-1">
	<!-- Terminal Top Bar -->
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-grid bg-surface-2 px-3.5 py-2">
		<div class="flex flex-wrap items-center gap-1" role="tablist" aria-label="Install and Tooling Commands">
			{#each ['quickstart', 'cli', 'mcp'] as const as tab (tab)}
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === tab}
					onclick={() => (activeTab = tab)}
					class="font-binary cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-bold transition-colors {activeTab ===
					tab
						? 'bg-fg-primary text-canvas'
						: 'text-fg-muted hover:text-fg-primary'}"
				>
					{SNIPPETS[tab].title}
				</button>
			{/each}
		</div>

		<button
			type="button"
			onclick={copyCurrent}
			class="font-binary cursor-pointer whitespace-nowrap rounded-lg border border-subtle bg-canvas px-2.5 py-1 text-xs font-bold transition-colors active:scale-[0.98] {copied
				? 'border-lane-proof text-lane-proof'
				: 'text-fg-secondary hover:border-strong hover:text-fg-primary'}"
		>
			{copied ? m.footer_copied() : m.common_copy()}
		</button>
	</div>

	<!-- Terminal Body -->
	<pre
		class="font-binary overflow-x-auto bg-canvas p-4 text-xs leading-relaxed text-fg-secondary"><code>{SNIPPETS[activeTab].cmd}</code></pre>
</div>
