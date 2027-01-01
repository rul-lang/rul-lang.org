import { MCP_RESOURCES_20, MCP_TOOLS_12, RUL_EXT_7_PACKAGES, STDLIB_17_MODULES } from '#lib/data/benchmarks80MB.js';
import { ENZY_CAVEATS, LIMITATIONS } from '#lib/data/caveats.js';
import { SITE_META } from '#lib/data/siteMeta.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const toolLines = MCP_TOOLS_12.map(
		(t, i) => `${i + 1}. \`${t.name}\` (\`readOnlyHint: ${t.readOnlyHint}\`): ${t.descEn}`
	).join('\n');

	const stdlibNames = STDLIB_17_MODULES.map((s) => `\`${s.name}\``).join(', ');
	const extNames = RUL_EXT_7_PACKAGES.map((p) => `\`${p.name}\``).join(', ');

	const body = `# Rul (.rl) ${SITE_META.defaultTag}: Production & Enterprise Systems Programming Language for AI / SI Agents

> Rul (\`.rl\` / \`.rul\`) is a complete, production-ready and enterprise systems programming language designed for AI / SI Agents and engineering teams. It compiles Compact \`.rul\` source (68%-85% fewer tokens) or fixed 16-byte (128-bit) \`.rl\` binary IR directly to standalone native executables and C-ABI shared libraries for 4 native targets with zero LLVM dependency, static memory safety, and statically verified capability sandboxing.

- **Latest Release**: \`${SITE_META.defaultTag}\` (${SITE_META.defaultPublishedAt})
- **Status**: Production & Enterprise Ready for AI / SI Agents (9 roadmap milestones shipped, frozen 105-opcode \`v1.0\` ISA)
- **Native AOT Targets (Zero LLVM)**: Linux \`x86_64\` (with \`--target-cpu=native\` & \`io_uring\`), Linux \`AArch64\`, macOS Apple Silicon (\`Mach-O 64\` + \`kqueue\` + ad-hoc signing), Windows \`x64\` (\`PE32+\` + \`WSAPoll\` + \`WaitOnAddress\`), plus \`wasm32-unknown-unknown\` library portability
- **C-ABI Shared Libraries**: \`rul build --shared --header\` emits trap-isolated \`.so\`/\`.dylib\`/\`.dll\` + \`.h\` headers with lock-free 64-slot context pooling
- **Safety by Construction**: Single-pass \`O(N)\` static verifier (\`~5.8 ns/instruction\`), **9 Kani bounded model-checking proofs**, \`#![forbid(unsafe_code)]\`, **0 external crates** in compiler core, zero GC, linear region ownership (\`AffineToken\` + \`ArenaVersionTrie\`), and 64-bit \`CapabilityMask\` (\`CAP_NONE = 0x0\` proves 0 network, 0 disk, no unbounded loops, checked before execution)
- **Standard Library & Extensions**: **17 Tier-1 \`stdlib\` modules** (${stdlibNames}) + **7 Tier-2 \`rul-lang/rul-ext\` packages** (${extNames})
- **AI Synthesis (\`rul-mcp ${SITE_META.defaultTag}\`)**: **12 MCP tools**, **${MCP_RESOURCES_20.length} embedded MCP resources**, \`pass@1 = 96%\` (\`48/50\`) and \`pass@2 = 98%\` (\`49/50\`) on Rul-50 (measured at v0.9.0 with a live LLM run; transcripts are not archived, CI checks only the task corpus and grader)
- **Install & Embedding**: \`${SITE_META.installCommand}\` or \`${SITE_META.cargoInstallCommand}\` (${SITE_META.cratesIoUrl})
- **Public Production Proof**:
  - **Enzy v0.2.0** (${SITE_META.enzyRepo}, pure-Rul web framework): AWS \`c7i.2xlarge\` \`x86_64\` (85.0M reqs, 0 errors) achieves **286.2k RPS** (\`/health\`, \`0.30 ms\` p99), **166.1k RPS** (\`GET\` Auth+SQLite, \`0.66 ms\`), **101.2k RPS** (\`POST\` Auth+SQLite, \`1.04 ms\`), beating C++ \`uWebSockets\` 3/3 on \`x86_64\` 2.8-3.1x faster than Go and 1.8-1.9x faster than Bun; **6.28 MiB** peak RAM, **168 KiB** binary, **74 ms** build (vs \`16.30 s\` Rust Axum). On AWS Graviton3 ARM64 (\`c7g.2xlarge\`, 74.5M reqs, 0 errors) it is 3.4-3.7x faster than Go and 3.7-4.2x faster than Bun, and C++ is faster on \`/health\` (264.5k RPS, 0.44 ms vs 256.1k, 0.46 ms). ${ENZY_CAVEATS}
  - **NEP v0.3.2** (${SITE_META.nepRepo}, pure-Rul AI Memory Engine): \`~700 kB\` standalone binary on Linux \`x86_64\`/\`AArch64\` & Windows \`x64\` + \`62.0 kB\` \`libnep_core.so\` (v0.3.2); latency measured on \`nepd 0.2.1\`: hybrid recall \`p95 = 4.43 ms\` (\`0.41 ms\` context, \`0.80 ms\` ingest), \`LongMemEval-S\` \`R@5 = 97.2%\` / \`R@20 = 99.6%\` (retrieval recall only, measured on v0.1.0).
  - **Embedded Crate**: \`rul ${SITE_META.defaultVersion}\` on \`crates.io\` (\`VerifiedProgram\`, \`ArenaZoneMap\` + Bloom filters, \`TileDecodeProvider\`, used in \`rul-sqlite\`).
- **Zenodo DOI**: [${SITE_META.doi}](${SITE_META.doiUrl})
- **Canonical Repository**: [${SITE_META.githubRepo}](${SITE_META.githubRepo})
- **License**: Dual-licensed under \`MIT OR Apache-2.0\`

## Current Limitations

${LIMITATIONS}

## Quickstart

\`\`\`bash
# Install standalone toolchain (no rustc or LLVM needed to run .rul/.rl)
${SITE_META.installCommand}
# Or install from crates.io
${SITE_META.cargoInstallCommand}

rul new my-service && cd my-service
rul check
rul build -O --target-cpu=native
rul trace
\`\`\`

## Model Context Protocol Server (\`rul-mcp ${SITE_META.defaultTag}\`)

\`\`\`json
{
  "mcpServers": {
    "rul": {
      "command": "rul-mcp",
      "args": []
    }
  }
}
\`\`\`

12 MCP Tools (20 embedded resources at \`rul://spec/*\` and \`rul://stdlib/*\`):
${toolLines}

## Primary Documentation & Machine Endpoints

- [Complete 1-Shot AI Specification (/llms-full.txt)](${SITE_META.canonicalBase}/llms-full.txt): Full 64B \`RulHeader\`, 14 \`ProofRuleKind\`s, 64-bit \`CapabilityMask\` (11 defined bits), all 105 frozen opcodes (\`0x01..=0x92\`), 9 Kani proofs, production benchmarks, and 12 MCP tools.
- [Binary & ISA Specification (/spec)](${SITE_META.canonicalBase}/spec): Interactive 16-byte frame inspector, filterable 105-opcode table, CapabilityMask, and Spec 4.1 ReduceSum semantics.
- [Auto-Synced Release Changelog (/changelog)](${SITE_META.canonicalBase}/changelog): Full release history synced from GitHub Releases (${SITE_META.defaultTag} back to v0.1.0).
- [Technical Roadmap (/roadmap)](${SITE_META.canonicalBase}/roadmap): All 9 shipped milestones (v0.1 to ${SITE_META.defaultTag}) plus upcoming v1.4 (\`rul add\`/\`rul.lock\`), v1.5, and a self-hosting proposal (#102).
- [Technical Whitepaper & Prior Art (/whitepaper)](${SITE_META.canonicalBase}/whitepaper): Zenodo DOI citation, BibTeX, SHA-256 prior art, and evolution to ${SITE_META.defaultTag}.
- [MCP Discovery Manifest (/.well-known/mcp.json)](${SITE_META.canonicalBase}/.well-known/mcp.json): Machine-readable \`rul-mcp ${SITE_META.defaultVersion}\` descriptor.
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
