import * as m from '#lib/paraglide/messages.js';
import type { SchedulePolicyId } from '#lib/types/rul.js';
import { BENCHMARKS_80MB, MCP_TOOLS_6, SCHEDULE_POLICIES } from './benchmarks80MB.js';
import {
	ARENA_DESCRIPTOR_16B_FIELDS,
	OPCODES_29,
	PROOF_ENTRY_16B_FIELDS,
	RUL_HEADER_64B_FIELDS
} from './opcodes29.js';
import { PRIOR_ART_MANIFEST, ROADMAP_MILESTONES } from './siteMeta.js';

export function getNodeDescription(idx: number): string {
	switch (idx) {
		case 0:
			return m.node_0_desc();
		case 1:
			return m.node_1_desc();
		case 2:
			return m.node_2_desc();
		case 3:
			return m.node_3_desc();
		case 4:
			return m.node_4_desc();
		case 5:
			return m.node_5_desc();
		case 6:
			return m.node_6_desc();
		default:
			return m.node_0_desc();
	}
}

export function getByteVerifierRule(byteIdx: number): string {
	switch (byteIdx) {
		case 0:
			return m.byte_0_rule();
		case 1:
			return m.byte_1_rule();
		case 2:
			return m.byte_2_rule();
		case 3:
			return m.byte_3_rule();
		case 4:
			return m.byte_4_rule();
		case 5:
			return m.byte_5_rule();
		case 6:
			return m.byte_6_rule();
		case 7:
			return m.byte_7_rule();
		case 8:
			return m.byte_8_rule();
		case 9:
			return m.byte_9_rule();
		case 10:
			return m.byte_10_rule();
		case 11:
			return m.byte_11_rule();
		case 12:
			return m.byte_12_rule();
		case 13:
			return m.byte_13_rule();
		case 14:
			return m.byte_14_rule();
		case 15:
			return m.byte_15_rule();
		default:
			return m.byte_0_rule();
	}
}

export function getPolicyName(id: SchedulePolicyId): string {
	switch (id) {
		case 'auto_l1':
			return m.pol_auto_l1_name();
		case 'simd':
			return m.pol_simd_name();
		case 'multicore':
			return m.pol_multicore_name();
		case 'zonemap':
			return m.pol_zonemap_name();
	}
}

export function getPolicySummary(id: SchedulePolicyId): string {
	switch (id) {
		case 'auto_l1':
			return m.pol_auto_l1_summary();
		case 'simd':
			return m.pol_simd_summary();
		case 'multicore':
			return m.pol_multicore_summary();
		case 'zonemap':
			return m.pol_zonemap_summary();
	}
}

export function getLocalizedSchedulePolicies() {
	return SCHEDULE_POLICIES.map((pol) => ({
		...pol,
		name: getPolicyName(pol.id),
		summary: getPolicySummary(pol.id)
	}));
}

export function getBenchmarkLabel(id: string): string {
	switch (id) {
		case 'A':
			return m.bm_A_label();
		case 'B':
			return m.bm_B_label();
		case 'C':
			return m.bm_C_label();
		case 'D':
			return m.bm_D_label();
		case 'E':
			return m.bm_E_label();
		case 'F':
			return m.bm_F_label();
		default:
			return m.bm_A_label();
	}
}

export function getBenchmarkMode(id: string): string {
	switch (id) {
		case 'A':
			return m.bm_A_mode();
		case 'B':
			return m.bm_B_mode();
		case 'C':
			return m.bm_C_mode();
		case 'D':
			return m.bm_D_mode();
		case 'E':
			return m.bm_E_mode();
		case 'F':
			return m.bm_F_mode();
		default:
			return m.bm_A_mode();
	}
}

export function getLocalizedBenchmarks80MB() {
	return BENCHMARKS_80MB.map((row) => ({
		...row,
		label: getBenchmarkLabel(row.id),
		execMode: getBenchmarkMode(row.id)
	}));
}

export function getLocalizedComparisonMatrix() {
	return [
		{
			id: 1,
			dimension: m.cmp_1_dim(),
			cLang: m.cmp_1_c(),
			goLang: m.cmp_1_go(),
			rustLang: m.cmp_1_rust(),
			rulLang: m.cmp_1_rul()
		},
		{
			id: 2,
			dimension: m.cmp_2_dim(),
			cLang: m.cmp_2_c(),
			goLang: m.cmp_2_go(),
			rustLang: m.cmp_2_rust(),
			rulLang: m.cmp_2_rul()
		},
		{
			id: 3,
			dimension: m.cmp_3_dim(),
			cLang: m.cmp_3_c(),
			goLang: m.cmp_3_go(),
			rustLang: m.cmp_3_rust(),
			rulLang: m.cmp_3_rul()
		},
		{
			id: 4,
			dimension: m.cmp_4_dim(),
			cLang: m.cmp_4_c(),
			goLang: m.cmp_4_go(),
			rustLang: m.cmp_4_rust(),
			rulLang: m.cmp_4_rul()
		},
		{
			id: 5,
			dimension: m.cmp_5_dim(),
			cLang: m.cmp_5_c(),
			goLang: m.cmp_5_go(),
			rustLang: m.cmp_5_rust(),
			rulLang: m.cmp_5_rul()
		},
		{
			id: 6,
			dimension: m.cmp_6_dim(),
			cLang: m.cmp_6_c(),
			goLang: m.cmp_6_go(),
			rustLang: m.cmp_6_rust(),
			rulLang: m.cmp_6_rul()
		},
		{
			id: 7,
			dimension: m.cmp_7_dim(),
			cLang: m.cmp_7_c(),
			goLang: m.cmp_7_go(),
			rustLang: m.cmp_7_rust(),
			rulLang: m.cmp_7_rul()
		}
	];
}

export function getLocalizedMcpTools() {
	const descs = [
		m.mcp_tool_1_desc(),
		m.mcp_tool_2_desc(),
		m.mcp_tool_3_desc(),
		m.mcp_tool_4_desc(),
		m.mcp_tool_5_desc(),
		m.mcp_tool_6_desc()
	];
	return MCP_TOOLS_6.map((tool, i) => ({
		...tool,
		desc: descs[i] ?? tool.descEn
	}));
}

export function getLocalizedMilestones() {
	const localized = [
		{
			timeframe: m.ms_0_time(),
			title: m.ms_0_title(),
			summary: m.ms_0_summary(),
			bullets: [m.ms_0_b1(), m.ms_0_b2(), m.ms_0_b3()]
		},
		{
			timeframe: m.ms_1_time(),
			title: m.ms_1_title(),
			summary: m.ms_1_summary(),
			bullets: [m.ms_1_b1(), m.ms_1_b2(), m.ms_1_b3()]
		},
		{
			timeframe: m.ms_2_time(),
			title: m.ms_2_title(),
			summary: m.ms_2_summary(),
			bullets: [m.ms_2_b1(), m.ms_2_b2(), m.ms_2_b3()]
		},
		{
			timeframe: m.ms_3_time(),
			title: m.ms_3_title(),
			summary: m.ms_3_summary(),
			bullets: [m.ms_3_b1(), m.ms_3_b2(), m.ms_3_b3()]
		},
		{
			timeframe: m.ms_4_time(),
			title: m.ms_4_title(),
			summary: m.ms_4_summary(),
			bullets: [m.ms_4_b1(), m.ms_4_b2(), m.ms_4_b3()]
		}
	];

	return ROADMAP_MILESTONES.map((ms, idx) => ({
		...ms,
		timeframe: localized[idx]?.timeframe ?? ms.timeframeEn,
		title: localized[idx]?.title ?? ms.titleEn,
		summary: localized[idx]?.summary ?? ms.summaryEn,
		bullets: localized[idx]?.bullets ?? ms.bulletsEn
	}));
}

export function getLocalizedFaqs() {
	return [
		{ id: 'what-is-rul', question: m.faq_1_q(), answer: m.faq_1_a() },
		{ id: 'how-memory-safety-works', question: m.faq_2_q(), answer: m.faq_2_a() },
		{ id: 'why-not-black-box', question: m.faq_3_q(), answer: m.faq_3_a() },
		{ id: 'why-written-in-rust', question: m.faq_4_q(), answer: m.faq_4_a() },
		{ id: 'benchmark-speedup', question: m.faq_5_q(), answer: m.faq_5_a() },
		{ id: 'v1-roadmap', question: m.faq_6_q(), answer: m.faq_6_a() }
	];
}

export function getLocalizedHeaderFields() {
	const descs = [
		m.hdr_1_desc(),
		m.hdr_2_desc(),
		m.hdr_3_desc(),
		m.hdr_4_desc(),
		m.hdr_5_desc(),
		m.hdr_6_desc(),
		m.hdr_7_desc(),
		m.hdr_8_desc()
	];
	return RUL_HEADER_64B_FIELDS.map((f, i) => ({
		...f,
		desc: descs[i] ?? f.descEn
	}));
}

export function getLocalizedArenaFields() {
	const descs = [
		m.arena_1_desc(),
		m.arena_2_desc(),
		m.arena_3_desc(),
		m.arena_4_desc(),
		m.arena_5_desc(),
		m.arena_6_desc()
	];
	return ARENA_DESCRIPTOR_16B_FIELDS.map((f, i) => ({
		...f,
		desc: descs[i] ?? f.descEn
	}));
}

export function getLocalizedProofFields() {
	const descs = [
		m.proof_1_desc(),
		m.proof_2_desc(),
		m.proof_3_desc(),
		m.proof_4_desc(),
		m.proof_5_desc()
	];
	return PROOF_ENTRY_16B_FIELDS.map((f, i) => ({
		...f,
		desc: descs[i] ?? f.descEn
	}));
}

export function getLocalizedOpcodes29() {
	const descs = [
		m.op_1_desc(),
		m.op_2_desc(),
		m.op_3_desc(),
		m.op_4_desc(),
		m.op_5_desc(),
		m.op_6_desc(),
		m.op_7_desc(),
		m.op_8_desc(),
		m.op_9_desc(),
		m.op_10_desc(),
		m.op_11_desc(),
		m.op_12_desc(),
		m.op_13_desc(),
		m.op_14_desc(),
		m.op_15_desc(),
		m.op_16_desc(),
		m.op_17_desc(),
		m.op_18_desc(),
		m.op_19_desc(),
		m.op_20_desc(),
		m.op_21_desc(),
		m.op_22_desc(),
		m.op_23_desc(),
		m.op_24_desc(),
		m.op_25_desc(),
		m.op_26_desc(),
		m.op_27_desc(),
		m.op_28_desc(),
		m.op_29_desc()
	];
	return OPCODES_29.map((op, i) => ({
		...op,
		description: descs[i] ?? op.descriptionEn
	}));
}

export function getLocalizedPriorArt() {
	const roles = [
		m.pa_1_role(),
		m.pa_2_role(),
		m.pa_3_role(),
		m.pa_4_role(),
		m.pa_5_role(),
		m.pa_6_role(),
		m.pa_7_role(),
		m.pa_8_role()
	];
	return PRIOR_ART_MANIFEST.map((item, i) => ({
		...item,
		role: roles[i] ?? item.roleEn
	}));
}
