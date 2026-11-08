import { BENCHMARKS_80MB, MCP_TOOLS_6 } from '#lib/data/benchmarks80MB.js';
import {
	ARENA_DESCRIPTOR_16B_FIELDS,
	OPCODES_29,
	PROOF_ENTRY_16B_FIELDS,
	RUL_HEADER_64B_FIELDS
} from '#lib/data/opcodes29.js';
import { BYTE_FIELDS_16, PIPELINE_7_NODES } from '#lib/data/pipeline7Nodes.js';
import { AEO_FAQS, ROADMAP_MILESTONES, SITE_META } from '#lib/data/siteMeta.js';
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

	const byteTable = BYTE_FIELDS_16.map(
		(b) =>
			`| Byte \`${b.byteIdx}\` (\`${b.bitRange}\`) | \`${b.fieldName}\` (\`${b.rustType}\`) | \`${b.lane.toUpperCase()}\` | ${b.verifierRuleEn} |`
	).join('\n');

	const opcodeTable = OPCODES_29.map(
		(o) => `| \`${o.hex}\` | \`${o.name}\` | ${o.category} | \`${o.signature}\` | ${o.descriptionEn} |`
	).join('\n');

	const benchmarkTable = BENCHMARKS_80MB.map(
		(b) =>
			`| \`[${b.id}]\` ${b.labelEn} | ${b.execModeEn} | \`${b.latencyMs} ms\` | \`${b.bandwidthGBs} GB/s\` | \`${b.speedupVsC}\` | \`${b.speedupVsAos}\` |`
	).join('\n');

	const traceTable = PIPELINE_7_NODES.map(
		(n) =>
			`| \`#${n.idx}\` | \`${n.opcodeName}\` | \`${n.trace.kind}\` | \`${n.trace.len}\` | \`${n.trace.min}\` | \`${n.trace.max}\` | \`${n.trace.sumOrTrues}\` | \`${n.trace.nanInf}\` | \`${n.trace.sample}\` |`
	).join('\n');

	const mcpList = MCP_TOOLS_6.map(
		(t) => `- **\`${t.name}\`** (\`${t.latencyBadge}\`): \`${t.signature}\` — ${t.descEn}`
	).join('\n');

	const roadmapList = ROADMAP_MILESTONES.map(
		(m) =>
			`### ${m.version} — ${m.titleEn} (${m.timeframeEn})\n${m.summaryEn}\n${m.bulletsEn.map((b) => `- ${b}`).join('\n')}`
	).join('\n\n');

	const faqList = AEO_FAQS.map((f) => `### Q: ${f.questionEn}\n${f.answerEn}`).join('\n\n');

	const body = `# Rul (.rl) — Complete 1-Shot Technical Specification & AI Agent Context (${SITE_META.defaultTag})

- **Canonical Repository**: ${SITE_META.githubRepo}
- **Community Discord**: ${SITE_META.discordCanonicalUrl} (${SITE_META.discordInviteUrl})
- **Zenodo DOI**: ${SITE_META.doiUrl} (${SITE_META.doi})
- **Maintained By**: ${SITE_META.organizationName} (https://github.com/rul-lang)
- **License**: ${SITE_META.license}
- **Core Equation**: \`Artifact (.rl) = Algorithm + Schedule + Proof\`

---

## 1. Binary Layout of a \`.rl\` Program

Every executable \`.rl\` program is a flat binary image aligned on 16-byte and 64-byte boundaries for zero-copy \`mmap\`:
1. \`RulHeader\` (64 bytes, 64-byte aligned)
2. \`ArenaDescriptor\` Table (\`arena_count * 16 bytes\`)
3. \`ProofEntry\` Sidecar Table (\`proof_count * 16 bytes\`)
4. \`NodeFrame\` Instruction Array (\`node_count * 16 bytes\` — 128-bit Topological SSA-DAG)

### 1.1. RulHeader (64 Bytes)
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${headerTable}

### 1.2. ArenaDescriptor (16 Bytes)
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${arenaTable}

### 1.3. ProofEntry Sidecar Table (16 Bytes)
| Byte Offset | Field | Type | Description |
| :--- | :--- | :--- | :--- |
${proofTable}

### 1.4. 128-Bit NodeFrame Instruction Layout (Bytes 0..15)
| Byte / Bits | Field & Type | Lane | O(N) Verifier Invariant Checked |
| :--- | :--- | :--- | :--- |
${byteTable}

---

## 2. Complete 29-Opcode Instruction Set (${SITE_META.defaultTag})

| Opcode | Mnemonic | Category | Signature | Description |
| :--- | :--- | :--- | :--- | :--- |
${opcodeTable}

---

## 3. Canonical 7-Node \`.rls\` Assembly & White-Box Trace Example

### 3.1. Symbolic Assembly (\`src/main.rls\` — 208 Bytes in \`.rl\` -> 817-Byte Standalone Linux ELF64)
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

### 3.2. White-Box Execution Trace (\`rul trace\`)
| Node | Opcode | Kind | Len | Min | Max | Sum/Trues | NaN/Inf | Sample[0..4] |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | :--- |
${traceTable}

---

## 4. Empirical Benchmark (10,000,000 \`f64\` Elements = 80 MB Array)

| Implementation | Execution Mode | Median Latency | Effective Bandwidth | Speedup vs C 8-Acc | Speedup vs Legacy AoS |
| :--- | :--- | ---: | ---: | ---: | ---: |
${benchmarkTable}

---

## 5. Model Context Protocol (\`rul-mcp\`) Tools for Autonomous AI Agents

${mcpList}

---

## 6. Roadmap from ${SITE_META.defaultTag} to \`v1.0\` General-Purpose Systems Language

${roadmapList}

---

## 7. Frequently Asked Engineering Questions (AEO Reference)

${faqList}
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
