<script lang="ts">
	import { SITE_META } from '#lib/data/siteMeta.js';
	import * as m from '#lib/paraglide/messages.js';

	type TabId = 'quickstart' | 'cli' | 'mcp';
	let activeTab = $state<TabId>('quickstart');
	let copied = $state(false);

	const SNIPPETS = $derived<Record<TabId, { title: string; cmd: string; copyText: string }>>({
		quickstart: {
			title: m.term_tab_quickstart(),
			copyText: `${SITE_META.installCommand}\nrul new my-ai-pipeline && cd my-ai-pipeline\nrul check && rul run && rul trace`,
			cmd: `# 1. Install standalone rul binary (0 rustc/LLVM runtime deps)
$ ${SITE_META.installCommand}

# 2. Scaffold, O(N) verify in ~5.8ns/node, compile 817B ELF64 & trace
$ rul new my-ai-pipeline && cd my-ai-pipeline
$ rul check   # ✓ Verified 7 SSA nodes in 0.04 µs (CAP_NONE = 0x0)
$ rul run     # ✓ Compiled 817-byte ELF64 in 6.4 µs -> Output: 77999800.0
$ rul trace   # ✓ White-Box Inspector: #0..#6 (NaN/Inf = 0)`
		},
		cli: {
			title: m.term_tab_cli(),
			copyText: 'rul check && rul build && rul autotune && rul-bench',
			cmd: `$ rul build      # Assemble src/main.rul -> build/main.rl (208B) + ELF64 (817B)
$ rul decompile  # Lossless decompilation: build/main.rl -> readable .rul
$ rul autotune   # Sweep 1-byte ScheduleHint (0x10..0x12) -> 51.53 GB/s
$ rul-bench      # Run 10-pipeline differential & AOT benchmark suite`
		},
		mcp: {
			title: m.term_tab_mcp(),
			copyText: `{\n  "mcpServers": {\n    "rul": {\n      "command": "rul-mcp",\n      "args": []\n    }\n  }\n}`,
			cmd: `// .mcp.json — Connect Claude Code, Cursor, Codex, or Antigravity
{
  "mcpServers": {
    "rul": {
      "command": "rul-mcp",
      "args": []
    }
  }
}
// Exposes: rul_assemble_and_verify, rul_test_differential,
// rul_autotune_schedule, rul_compile_standalone, rul_trace, rul_cas_intrinsics`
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

<div class="overflow-hidden rounded-2xl border border-subtle bg-surface-1">
	<!-- Terminal Top Bar -->
	<div class="flex items-center justify-between border-b border-grid bg-surface-2 px-3.5 py-2">
		<div class="flex items-center gap-1.5" role="tablist" aria-label="Terminal Commands">
			{#each ['quickstart', 'cli', 'mcp'] as const as tab (tab)}
				<button
					type="button"
					role="tab"
					aria-selected={activeTab === tab}
					onclick={() => (activeTab = tab)}
					class="font-binary cursor-pointer rounded-md px-2.5 py-1 text-xs font-bold transition-colors {activeTab ===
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
			class="font-binary cursor-pointer rounded-md border border-subtle bg-canvas px-2.5 py-1 text-xs font-bold transition-colors {copied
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
