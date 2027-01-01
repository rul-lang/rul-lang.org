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
	rulLine: string;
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
	rulToken: string;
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

export interface ProductionStackRow {
	stack: string;
	healthRps: string;
	healthP99: string;
	getRps: string;
	getP99: string;
	postRps: string;
	postP99: string;
	compileTime: string;
	binarySize: string;
	peakRam: string;
	isRul?: boolean;
}

export type OpcodeCategory105 =
	| 'Data & Locals'
	| 'Arithmetic & Bitwise'
	| 'Predicates & Reductions'
	| 'Hardware & Contract'
	| 'Control Flow & Dispatch'
	| 'Regions & Bridge'
	| 'OS I/O & Sockets'
	| 'Concurrency & FFI';

export interface OpcodeSpec {
	hex: string;
	name: string;
	category: OpcodeCategory105;
	introducedIn: string;
	signature: string;
	descriptionEn: string;
}

export interface ProofRuleSpec {
	id: number;
	name: string;
	directive: string;
	since: string;
	purposeEn: string;
}

export interface CapabilityBitSpec {
	hex: string;
	name: string;
	scopeEn: string;
}

export interface KaniProofSpec {
	name: string;
	propertyEn: string;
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
	readOnlyHint: boolean;
	group: 'readonly' | 'execute';
	latencyBadge: string;
	signature: string;
	descEn: string;
	descVi: string;
}

export interface StdlibModuleSpec {
	name: string;
	cap: string;
	uri: string;
	summaryEn: string;
}

export interface ExtPackageSpec {
	name: string;
	cap: string;
	deps: string;
	summaryEn: string;
}

export interface MilestoneSpec {
	id: string;
	version: string;
	status: 'shipped' | 'active' | 'planned' | 'experimental';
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

export interface ReleaseAsset {
	name: string;
	size: number;
	download_count: number;
	browser_download_url: string;
}

export interface ReleaseEntry {
	id: number;
	tag_name: string;
	name: string;
	published_at: string;
	prerelease: boolean;
	html_url: string;
	body: string;
	assets: ReleaseAsset[];
}

export interface ReleaseMeta {
	source: string;
	generatedAt: string;
	latestTag: string;
	latestVersion: string;
	latestPublishedAt: string;
	latestUrl: string;
	releaseCount: number;
}

export interface ReleasesSnapshot {
	source: string;
	generatedAt: string;
	latestTag: string;
	latestVersion: string;
	latestPublishedAt: string;
	latestUrl: string;
	releases: ReleaseEntry[];
}
