import { ENZY_CAVEATS, LIMITATIONS } from '#lib/data/caveats.js';
import { getEnglishFaqs } from '#lib/data/faqs.js';
import {
	BENCHMARKS_80MB,
	ENZY_AWS_ARM64_BENCHMARKS,
	ENZY_AWS_X86_BENCHMARKS,
	MCP_RESOURCES_20,
	MCP_TOOLS_12,
	RUL_EXT_7_PACKAGES,
	STDLIB_17_MODULES
} from '#lib/data/benchmarks80MB.js';
import {
	ARENA_DESCRIPTOR_16B_FIELDS,
	CAPABILITY_BITS_12,
	KANI_PROOFS_9,
	OPCODES_105,
	PROOF_ENTRY_16B_FIELDS,
	PROOF_RULES_14,
	RUL_HEADER_64B_FIELDS
} from '#lib/data/opcodes105.js';
import { BYTE_FIELDS_16, PIPELINE_7_NODES } from '#lib/data/pipeline7Nodes.js';
import { ROADMAP_MILESTONES, SITE_META } from '#lib/data/siteMeta.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const headerTable = RUL_HEADER_64B_FIELDS.map(
		(f) => `| \`${f.offset}\` | \`${f.field}\` | \`${f.type}\` | ${f.descEn} |`
	).join('\n');

	const arenaTable = ARENA_DESCRIPTOR_16B_FIELDS.map(
		(f) => `| \`${f.offset}\` | \`${f.field}\` | \`${f.type}\` | ${f.descEn} |`
	).join('\n');

	const proofTable = PROOF_ENTRY_16B_FIELDS.map(
		(f) => `| \`${f.offset}\` | \`${f.field}\` | \`${f.type}\` | ${f.descEn} |`
	).join('\n');

	const proofRulesTable = PROOF_RULES_14.map(
		(p) => `| \`${p.id}\` | \`${p.name}\` | \`${p.directive}\` | \`${p.since}\` | ${p.purposeEn} |`
	).join('\n');

	const capTable = CAPABILITY_BITS_12.map(
		(c) => `| \`${c.hex}\` | \`${c.name}\` | ${c.scopeEn} |`
	).join('\n');

	const kaniList = KANI_PROOFS_9.map((k, i) => `${i + 1}. \`${k.name}\`: ${k.propertyEn}`).join('\n');

	const byteTable = BYTE_FIELDS_16.map(
		(b) =>
			`| Byte \`${b.byteIdx}\` (\`${b.bitRange}\`) | \`${b.fieldName}\` (\`${b.rustType}\`) | \`${b.lane.toUpperCase()}\` | ${b.verifierRuleEn} |`
	).join('\n');

	const opcodeTable = OPCODES_105.map(
		(o) =>
			`| \`${o.hex}\` | \`${o.name}\` | ${o.category} | \`${o.introducedIn}\` | \`${o.signature}\` | ${o.descriptionEn} |`
	).join('\n');

	const enzyX86Table = ENZY_AWS_X86_BENCHMARKS.map(
		(r) =>
			`| ${r.stack} | ${r.healthRps} (${r.healthP99}) | ${r.getRps} (${r.getP99}) | ${r.postRps} (${r.postP99}) | ${r.compileTime} | ${r.binarySize} | ${r.peakRam} |`
	).join('\n');

	const enzyArmTable = ENZY_AWS_ARM64_BENCHMARKS.map(
		(r) =>
			`| ${r.stack} | ${r.healthRps} (${r.healthP99}) | ${r.getRps} (${r.getP99}) | ${r.postRps} (${r.postP99}) | ${r.compileTime} | ${r.binarySize} | ${r.peakRam} |`
	).join('\n');

	const benchmarkTable = BENCHMARKS_80MB.map(
		(b) =>
			`| \`[${b.id}]\` ${b.labelEn} | ${b.execModeEn} | \`${b.latencyMs} ms\` | \`${b.bandwidthGBs} GB/s\` | \`${b.speedupVsC}\` | \`${b.speedupVsAos}\` |`
	).join('\n');

	const traceTable = PIPELINE_7_NODES.map(
		(n) =>
			`| \`#${n.idx}\` | \`${n.opcodeName}\` | \`${n.trace.kind}\` | \`${n.trace.len}\` | \`${n.trace.min}\` | \`${n.trace.max}\` | \`${n.trace.sumOrTrues}\` | \`${n.trace.nanInf}\` | \`${n.trace.sample}\` |`
	).join('\n');

	const stdlibTable = STDLIB_17_MODULES.map(
		(s) => `| \`${s.name}\` | \`${s.cap}\` | \`${s.uri}\` | ${s.summaryEn} |`
	).join('\n');

	const extTable = RUL_EXT_7_PACKAGES.map(
		(p) => `| \`${p.name}\` | \`${p.cap}\` | \`${p.deps}\` | ${p.summaryEn} |`
	).join('\n');

	const mcpList = MCP_TOOLS_12.map(
		(t) =>
			`- **\`${t.name}\`** (\`readOnlyHint: ${t.readOnlyHint}\`, \`${t.latencyBadge}\`): \`${t.signature}\` : ${t.descEn}`
	).join('\n');

	const roadmapList = ROADMAP_MILESTONES.map(
		(m) =>
			`### ${m.version}: ${m.titleEn} (${m.timeframeEn})\n${m.summaryEn}\n${m.bulletsEn.map((b) => `- ${b}`).join('\n')}`
	).join('\n\n');

	const faqList = getEnglishFaqs(SITE_META.defaultVersion)
		.map((f) => `### Q: ${f.question}\n${f.answer}`)
		.join('\n\n');

	const body = `# Rul (.rl): Complete 1-Shot Production & Enterprise Technical Specification for AI / SI Agents (${SITE_META.defaultTag})

- **Release**: ${SITE_META.defaultTag} (${SITE_META.defaultPublishedAt})
- **Status**: Production & Enterprise Systems Programming Language for AI / SI Agents (9 Milestones Shipped, 105 Frozen Opcodes)
- **Canonical Repository**: ${SITE_META.githubRepo}
- **Extension Packages**: ${SITE_META.rulExtRepo}
- **Crates.io Package**: ${SITE_META.cratesIoUrl} (\`${SITE_META.cargoInstallCommand}\`)
- **Changelog**: ${SITE_META.canonicalBase}/changelog
- **Community Discord**: ${SITE_META.discordCanonicalUrl} (${SITE_META.discordInviteUrl})
- **Zenodo DOI**: ${SITE_META.doiUrl} (${SITE_META.doi})
- **License**: ${SITE_META.license}
- **Core Equation**: \`Artifact (.rl) = Algorithm + Schedule + Proof\`

---

## 1. Executive Summary: Production & Enterprise Readiness for AI / SI Agents (${SITE_META.defaultTag})

Rul (\`.rl\` / \`.rul\`) is a complete production and enterprise systems programming language engineered for autonomous AI / SI Agents and engineering teams:
- **Fast Delivery**: Compact \`.rul\` syntax reduces token count by 68%-85%, compiling to standalone native machine code in microseconds to milliseconds without LLVM (74 ms full web service build vs 16.30 s Rust Axum).
- **Safety by Construction**: Single-pass \`O(N)\` static verifier (\`~5.8 ns/node\`), 9 Kani bounded model-checking proofs, \`#![forbid(unsafe_code)]\`, zero external crates in the compiler core, zero GC, linear region ownership (\`AffineToken\` + \`ArenaVersionTrie\`), and 64-bit \`CapabilityMask\` sandboxing (\`CAP_NONE = 0x0\` statically proves 0 network, 0 disk, no unbounded loops).
- **Cross-OS Native AOT & Interop**: 4 native AOT targets (Linux \`x86_64\` with \`--target-cpu=native\` & \`io_uring\`, Linux \`AArch64\`, macOS Apple Silicon \`Mach-O 64\`, Windows \`x64\` \`PE32+\`), \`wasm32-unknown-unknown\` library portability, C-ABI FFI imports (\`RLFF v1/v2\`), and bidirectional C-ABI shared libraries (\`rul build --shared --header\` emitting \`.so\`/\`.dylib\`/\`.dll\` + \`.h\`).
- **Standard Library & Extensions**: 17 Tier-1 \`stdlib\` modules embedded in \`rul\` and \`rul-mcp\` plus 7 Tier-2 official \`rul-lang/rul-ext\` packages (\`csv\`, \`zip\`, \`smtp\`, \`time_iso\`, \`openapi\`, \`redis\`, \`pg\`).

---

## 2. Public Production Proof (Real Measured Benchmarks)

### 2.1. Enzy v0.2.0 (${SITE_META.enzyRepo}) : Pure-Rul Web Framework
2-node isolated AWS EC2 cluster (1 pinned vCPU, \`c=64\`, constant-time SHA-256 Auth + RBAC + JSON schema validation + SQLite WAL, 159.6M total validated requests, 0 errors):

${ENZY_CAVEATS}

On x86_64 Enzy is 2.8-3.1x faster than Go and 1.8-1.9x faster than Bun; on ARM64 3.4-3.7x and 3.7-4.2x, and C++ is faster on ARM64 /health.

#### AWS \`c7i.2xlarge\` (\`x86_64\`, 85.0M requests, 0 errors)
| Stack | GET /health (p99) | GET Auth+SQLite (p99) | POST Auth+SQLite (p99) | Build | Binary | Peak RAM |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
${enzyX86Table}

#### AWS \`c7g.2xlarge\` (\`ARM64\` Graviton3, 74.5M requests, 0 errors)
| Stack | GET /health (p99) | GET Auth+SQLite (p99) | POST Auth+SQLite (p99) | Build | Binary | Peak RAM |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
${enzyArmTable}

### 2.2. NEP v0.3.2 (${SITE_META.nepRepo}) : Pure-Rul AI Memory Engine
- Standalone \`~700 kB\` native binary (\`nepd\`) on Linux \`x86_64\`/\`AArch64\` and Windows \`x64\`, plus \`62.0 kB\` (v0.3.2) \`CAP_NONE\` C-ABI shared library \`libnep_core.so\` (86/86 C-ABI checks).
- Latency (measured on \`nepd 0.2.1\` x86_64, median of 5 runs): \`GET /v1/context/{entity_id}\` \`p95 = 0.41 ms\`, \`POST /v1/ingest\` \`p95 = 0.80 ms\`, \`POST /v1/recall\` hybrid \`p95 = 4.43 ms\` (all HTTP endpoints \`< 5 ms\` p95).
- Retrieval recall only, not end-to-end QA (\`LongMemEval-S\`, \`n = 470\`, local ONNX vectors, \`nepd v0.1.0\`): \`R@5 = 97.2%\`, \`R@10 = 98.7%\`, \`R@20 = 99.6%\`, \`NDCG@10 = 90.2%\`, \`MRR = 90.7%\`.

### 2.3. Embedded Rust Crate (\`rul ${SITE_META.defaultVersion}\`)
- Published at ${SITE_META.cratesIoUrl} (\`cargo install rul\`).
- Provides immutable \`VerifiedProgram\` verify-once/execute-many handles (\`telemetry.verify_ns == 0\`), \`ArenaZoneMap\` with opt-in 256-bit per-tile Bloom filters, and \`Sync\` \`TileDecodeProvider\` for compressed columns (used in \`rul-sqlite\`).

---

## 3. Binary Layout of a \`.rl\` Program (v1.0 Frozen / v1.1 Opt-In)

### 3.1. RulHeader (64 Bytes)
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${headerTable}

### 3.2. ArenaDescriptor (16 Bytes)
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${arenaTable}

### 3.3. ProofEntry Sidecar Table (16 Bytes) & 14 ProofRuleKinds
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${proofTable}

| ID | Rule Kind | Directive | Since | Purpose |
| :--- | :--- | :--- | :--- | :--- |
${proofRulesTable}

### 3.4. CapabilityMask (64-Bit Sandbox)
| Hex | Capability | Scope |
| :--- | :--- | :--- |
${capTable}

### 3.5. 128-Bit NodeFrame Instruction Layout (Bytes 0..15)
| Byte / Bits | Field & Type | Lane | O(N) Verifier Invariant Checked |
| :--- | :--- | :--- | :--- |
${byteTable}

### 3.6. Spec 4.1: Deterministic ReduceSum & Tier 2 Tile Folding
For \`N <= 1,024\`, \`Tier 0 == Tier 1 == Tier 2 (single-core) == x86_64 AVX2 == AArch64 NEON\` are bit-identical using the canonical 8-lane left-paired fold. For \`N > 1,024\`, \`Tier 2\` folds per 1,024-element tile in ascending tile order (keeping zoned, unzoned, and \`TileDecodeProvider\` bit-identical to one another). Above 1,024 elements Tier 2 can therefore differ from Tier 0, Tier 1 and AOT in the low bits; under \`MultiCore\`, merge order also depends on the thread count.

---

## 4. Complete Frozen 105-Opcode Instruction Set (\`0x01..=0x92\`)

| Opcode | Mnemonic | Category | Since | Signature | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
${opcodeTable}

---

## 5. Formal Verification: 9 Kani Bounded Model-Checking Proofs

${kaniList}

---

## 6. Standard Library (17 Tier-1 Modules) & Official Extensions (7 Tier-2 Packages)

### 6.1. Tier-1 Embedded \`stdlib/\`
| Module | Cap | MCP Resource URI | Summary |
| :--- | :--- | :--- | :--- |
${stdlibTable}

### 6.2. Tier-2 \`rul-lang/rul-ext\`
| Package | Cap | Deps | Summary |
| :--- | :--- | :--- | :--- |
${extTable}

---

## 7. Canonical 7-Node \`.rul\` Assembly, Trace & Columnar Benchmark

\`\`\`text
cap 0x0
arena 0 len=4096 lane=f64x8 mut=false align=64 ver=1
node $n0 = ArenaInput f64x8 fg=1 pol=simd proof=0 tok=read(0,1) a=0 b=0
node $n1 = ConstF64   f64x1 fg=1 pol=simd proof=0 tok=pure const=100.0
node $n2 = CmpGt      maskx8 fg=1 pol=simd proof=0 tok=pure a=$n0 b=$n1
node $n3 = Mul        f64x8 fg=1 pol=simd proof=0 tok=pure a=$n0 b=$n0
node $n4 = SelectZero f64x8 fg=1 pol=simd proof=0 tok=pure a=$n2 b=$n3
node $n5 = ReduceSum  f64x1 fg=1 pol=simd proof=0 tok=pure a=$n4 b=0
node $n6 = AssertContract f64x1 fg=1 pol=simd proof=0 tok=pure a=$n5 b=0
output $n6
\`\`\`

| Node | Opcode | Kind | Len | Min | Max | Sum/Trues | NaN/Inf | Sample[0..4] |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
${traceTable}

### Columnar 80 MB (10,000,000 f64) Benchmark
Note (docs/BENCHMARKS.md): The historical x86_64 table below predates a v1.3.2 fix to baseline [C] (removing a bool->u8->f64 conversion); on Apple M1 after the fix, single-core [D] ran at 0.96x-1.03x of [C] and MultiCore [E] ran at 0.99x-1.06x of multi-core [G].

| Implementation | Execution Mode | Median Latency | Effective Bandwidth | Speedup vs C 8-Acc | Speedup vs Legacy AoS |
| :--- | :--- | ---: | ---: | ---: | ---: |
${benchmarkTable}

---

## 8. Model Context Protocol (\`rul-mcp ${SITE_META.defaultTag}\`: 12 Tools, ${MCP_RESOURCES_20.length} Resources)

${mcpList}

Embedded Resources (${MCP_RESOURCES_20.length}): ${MCP_RESOURCES_20.map((r) => `\`${r}\``).join(', ')}

---

## 9. Roadmap History (v0.1 to ${SITE_META.defaultTag} Shipped + v1.4/v1.5 and the self-hosting proposal)

${roadmapList}

---

## Current Limitations

${LIMITATIONS}

---

## 10. Frequently Asked Engineering Questions (AEO Reference)

${faqList}
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
