export type SemanticLane = 'algorithm' | 'schedule' | 'proof';

export interface RulNodeSpec {
	idx: number;
	id: string;
	opcodeHex: string;
	opcodeName: string;
	typeLane: string;
	scheduleHint: string;
	proofIdx: number;
	tokenOpLabel: string;
	operandsLabel: string;
	rlsLine: string;
	bytes16: number[];
	inA: number | null;
	inB: number | null;
	trace: {
		live: 'yes' | 'no';
		kind: 'ColumnF64' | 'Scalar' | 'ColumnMask';
		len: number;
		min: string;
		max: string;
		sumOrTrues: string;
		nanInf: number;
		sample: string;
	};
	descriptionEn: string;
	descriptionVi: string;
}

export interface ByteFieldMeta {
	byteIdx: number;
	bitRange: string;
	shortLabel: string;
	fieldName: string;
	rustType: string;
	lane: SemanticLane;
	formula: string;
	verifierRuleEn: string;
	verifierRuleVi: string;
}

export type SchedulePolicyId = 'auto_l1' | 'simd' | 'multicore' | 'zonemap';

export interface SchedulePolicySpec {
	id: SchedulePolicyId;
	byteHex: string;
	byteValue: number;
	bits8: string;
	rlsToken: string;
	nameEn: string;
	nameVi: string;
	latencyMs: number;
	bandwidthGBs: number;
	speedupVsC: number;
	speedupVsAos: number;
	summaryEn: string;
	summaryVi: string;
}

export interface BenchmarkRow {
	id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
	labelEn: string;
	labelVi: string;
	execModeEn: string;
	execModeVi: string;
	latencyMs: number;
	bandwidthGBs: number;
	speedupVsC: string;
	speedupVsAos: string;
	isRul: boolean;
	isBaseline?: boolean;
	isWinner?: boolean;
	policyId?: SchedulePolicyId;
}

export interface OpcodeSpec {
	hex: string;
	name: string;
	category: 'Memory & Arena' | 'Arithmetic & Math' | 'Predicate & Mask' | 'Reduction & Compaction' | 'Hardware & Contract';
	signature: string;
	descriptionEn: string;
	descriptionVi: string;
}

export interface BinarySectionField {
	offset: string;
	field: string;
	type: string;
	descEn: string;
	descVi: string;
}

export interface ComparisonRow {
	dimensionEn: string;
	dimensionVi: string;
	cLang: string;
	goLang: string;
	rustLang: string;
	rulLangEn: string;
	rulLangVi: string;
}

export interface McpToolSpec {
	name: string;
	latencyBadge: string;
	signature: string;
	descEn: string;
	descVi: string;
}

export interface MilestoneSpec {
	id: string;
	version: string;
	status: 'shipped' | 'active' | 'planned';
	timeframeEn: string;
	timeframeVi: string;
	titleEn: string;
	titleVi: string;
	summaryEn: string;
	summaryVi: string;
	bulletsEn: string[];
	bulletsVi: string[];
}

export interface FaqItem {
	id: string;
	questionEn: string;
	questionVi: string;
	answerEn: string;
	answerVi: string;
}

export interface PriorArtEntry {
	path: string;
	sha256: string;
	roleEn: string;
	roleVi: string;
}
