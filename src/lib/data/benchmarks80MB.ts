import type { BenchmarkRow, ComparisonRow, McpToolSpec, SchedulePolicySpec } from '#lib/types/rul.js';

export const SCHEDULE_POLICIES: SchedulePolicySpec[] = [
	{
		id: 'auto_l1',
		byteHex: '0x10',
		byteValue: 0x10,
		bits8: '0001 0000',
		rlsToken: 'fg=1 pol=auto_l1',
		nameEn: '0x10 · AutoL1Tile (1-Core Default)',
		nameVi: '0x10 · AutoL1Tile (Mặc định 1 Nhân)',
		latencyMs: 6.12,
		bandwidthGBs: 13.07,
		speedupVsC: 1.20,
		speedupVsAos: 11.55,
		summaryEn: 'Automatic 1,024-element (8 KB) L1-cache tile fusion on a single core with zero heap allocations.',
		summaryVi: 'Tự động hợp nhất từng khối 1.024 phần tử (8 KB) vừa khít bộ nhớ đệm L1 trên 1 nhân, không cấp phát heap.'
	},
	{
		id: 'simd',
		byteHex: '0x11',
		byteValue: 0x11,
		bits8: '0001 0001',
		rlsToken: 'fg=1 pol=simd',
		nameEn: '0x11 · SimdStream (1-Core AVX2 Fused)',
		nameVi: '0x11 · SimdStream (1 Nhân AVX2 Hợp nhất)',
		latencyMs: 5.91,
		bandwidthGBs: 13.53,
		speedupVsC: 1.24,
		speedupVsAos: 11.95,
		summaryEn: 'Strict 1-core vs. 1-core winner: 8-lane AVX2 YMM register fusion beating hand-written 8-accumulator C (7.32 ms -> 5.91 ms).',
		summaryVi: 'Chiến thắng tuyệt đối 1 nhân đối đầu 1 nhân: hợp nhất thanh ghi AVX2 YMM vượt qua C 8-accumulator viết tay (7.32 ms -> 5.91 ms).'
	},
	{
		id: 'multicore',
		byteHex: '0x12',
		byteValue: 0x12,
		bits8: '0001 0010',
		rlsToken: 'fg=1 pol=multicore',
		nameEn: '0x12 · MultiCore (1-Byte Mutation)',
		nameVi: '0x12 · MultiCore (Chỉ đổi đúng 1 Byte)',
		latencyMs: 3.19,
		bandwidthGBs: 25.04,
		speedupVsC: 2.29,
		speedupVsAos: 22.12,
		summaryEn: 'Flipping 2 bits in Byte 2 (0x11 -> 0x12) parallelizes 1,024-element L1 tiles across all CPU cores without touching algorithm opcodes.',
		summaryVi: 'Chỉ lật 2 bit tại Byte 2 (0x11 -> 0x12) để phân tải các khối L1 1.024 phần tử lên toàn bộ nhân CPU mà không sửa thuật toán.'
	},
	{
		id: 'zonemap',
		byteHex: '0x12 + ZM',
		byteValue: 0x12,
		bits8: '0001 0010',
		rlsToken: 'fg=1 pol=multicore + ArenaZoneMap',
		nameEn: '0x12 + ZoneMap · O(1) Cold Tile Skipping',
		nameVi: '0x12 + ZoneMap · Bỏ Qua Khối Lạnh O(1)',
		latencyMs: 1.55,
		bandwidthGBs: 51.53,
		speedupVsC: 4.72,
		speedupVsAos: 45.51,
		summaryEn: 'Combines MultiCore L1 tiling with block min/max metadata (ArenaZoneMap) to skip cold 1,024-element tiles in O(1) without DRAM reads.',
		summaryVi: 'Kết hợp đa nhân L1 với siêu dữ liệu min/max từng khối (ArenaZoneMap) để bỏ qua các khối không thỏa điều kiện lọc trong O(1).'
	}
];

export const BENCHMARKS_80MB: BenchmarkRow[] = [
	{
		id: 'A',
		labelEn: '[A] Imperative AoS + Vec::collect()',
		labelVi: '[A] AoS Truyền thống + Vec::collect()',
		execModeEn: '1-Core AoS + Heap Allocation',
		execModeVi: '1 Nhân AoS + Cấp phát Heap',
		latencyMs: 70.66,
		bandwidthGBs: 1.13,
		speedupVsC: '0.10x',
		speedupVsAos: '1.00x',
		isRul: false
	},
	{
		id: 'B',
		labelEn: '[B] Idiomatic Rust SoA (filter().map().sum())',
		labelVi: '[B] Rust SoA Chuẩn (filter().map().sum())',
		execModeEn: '1-Core SoA Iterator Chain',
		execModeVi: '1 Nhân Chuỗi Iterator SoA',
		latencyMs: 19.12,
		bandwidthGBs: 4.18,
		speedupVsC: '0.38x',
		speedupVsAos: '3.70x',
		isRul: false
	},
	{
		id: 'C',
		labelEn: '[C] Hand-Written C/Rust 8-Accumulator SoA',
		labelVi: '[C] C/Rust Viết Tay 8-Accumulator SoA',
		execModeEn: '1-Core 8-Lane Unrolled Baseline',
		execModeVi: '1 Nhân 8 Làn Trải Vòng Lặp (Mốc chuẩn)',
		latencyMs: 7.32,
		bandwidthGBs: 10.92,
		speedupVsC: '1.00x (Baseline)',
		speedupVsAos: '9.65x',
		isRul: false,
		isBaseline: true
	},
	{
		id: 'D',
		labelEn: '[D] Rul (.rl) Tier 2 Fused SIMD (0x11)',
		labelVi: '[D] Rul (.rl) Tier 2 SIMD Hợp Nhất (0x11)',
		execModeEn: '1-Core L1-Tile SIMD (SimdStream)',
		execModeVi: '1 Nhân L1-Tile SIMD (SimdStream)',
		latencyMs: 5.91,
		bandwidthGBs: 13.53,
		speedupVsC: '1.24x (1-Core vs 1-Core)',
		speedupVsAos: '11.95x',
		isRul: true,
		policyId: 'simd'
	},
	{
		id: 'E',
		labelEn: '[E] Rul (.rl) Tier 2 MultiCore (0x12)',
		labelVi: '[E] Rul (.rl) Tier 2 Đa Nhân (0x12)',
		execModeEn: 'All Cores (1-Byte Schedule Mutation)',
		execModeVi: 'Toàn Bộ Nhân (Đổi 1 Byte Lịch Trình)',
		latencyMs: 3.19,
		bandwidthGBs: 25.04,
		speedupVsC: '2.29x (Schedule Byte)',
		speedupVsAos: '22.12x',
		isRul: true,
		policyId: 'multicore'
	},
	{
		id: 'F',
		labelEn: '[F] Rul (.rl) Tier 2 MultiCore + ZoneMap',
		labelVi: '[F] Rul (.rl) Tier 2 Đa Nhân + ZoneMap',
		execModeEn: 'All Cores + O(1) Cold Tile Skipping',
		execModeVi: 'Toàn Bộ Nhân + Bỏ Qua Khối Lạnh O(1)',
		latencyMs: 1.55,
		bandwidthGBs: 51.53,
		speedupVsC: '4.72x (Peak Speedup)',
		speedupVsAos: '45.51x',
		isRul: true,
		isWinner: true,
		policyId: 'zonemap'
	}
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
	{
		dimensionEn: 'Primary Author',
		dimensionVi: 'Chủ thể viết mã chính',
		cLang: 'Human programmer',
		goLang: 'Human engineering teams',
		rustLang: 'Human systems engineers',
		rulLangEn: 'AI Agents (with human-auditable tools)',
		rulLangVi: 'AI Agents (kèm công cụ kiểm toán hộp trắng cho người)'
	},
	{
		dimensionEn: 'Artifact Format',
		dimensionVi: 'Định dạng mã nguồn',
		cLang: 'Text (.c, .h)',
		goLang: 'Text (.go)',
		rustLang: 'Text (.rs)',
		rulLangEn: 'Flat Binary .rl (16-Byte Instructions)',
		rulLangVi: 'Nhị phân phẳng .rl (Khung lệnh 16-Byte)'
	},
	{
		dimensionEn: 'Parse Overhead',
		dimensionVi: 'Chi phí phân tích cú pháp',
		cLang: 'High',
		goLang: 'Medium',
		rustLang: 'Very High (Macros, AST)',
		rulLangEn: '0 ms (Direct zero-copy binary mmap)',
		rulLangVi: '0 ms (Nạp nhị phân trực tiếp zero-copy)'
	},
	{
		dimensionEn: 'Memory Safety',
		dimensionVi: 'An toàn bộ nhớ',
		cLang: 'None (Manual pointers)',
		goLang: 'Garbage Collector (Runtime pauses)',
		rustLang: 'Borrow Checker (Constraint solver)',
		rulLangEn: 'Versioned TokenOp (O(1) check per node)',
		rulLangVi: 'TokenOp có phiên bản (Kiểm tra O(1) mỗi node)'
	},
	{
		dimensionEn: 'Bounds Checking',
		dimensionVi: 'Kiểm tra tràn biên mảng',
		cLang: 'Unchecked (Buffer overflows)',
		goLang: 'Runtime branch per access',
		rustLang: 'Runtime branch (unless elided)',
		rulLangEn: 'Load-time Shape + ProofEntry sidecar table',
		rulLangVi: 'Kiểm chứng lúc nạp qua Shape + bảng ProofEntry'
	},
	{
		dimensionEn: 'Verify + Compile Time',
		dimensionVi: 'Thời gian Kiểm chứng + Biên dịch',
		cLang: 'Seconds',
		goLang: 'Sub-second to seconds',
		rustLang: 'Seconds to minutes',
		rulLangEn: '~5.8 ns/node Verify + ~6.4 µs ELF64 AOT',
		rulLangVi: '~5.8 ns/node Kiểm chứng + ~6.4 µs ELF64 AOT'
	},
	{
		dimensionEn: 'Sandbox Security',
		dimensionVi: 'Bảo mật Sandbox phần cứng',
		cLang: 'Full OS process',
		goLang: 'Full OS process',
		rustLang: 'Full OS process (unsafe crates)',
		rulLangEn: '64-Bit CapabilityMask in File Header',
		rulLangVi: 'Bitmask CapabilityMask 64-Bit ngay ở Header'
	}
];

export const MCP_TOOLS_6: McpToolSpec[] = [
	{
		name: 'rul_assemble_and_verify',
		latencyBadge: '~8.8 µs + 5.8 ns/node',
		signature: '(rls_source: string) -> VerifiedSummary + .rl hex',
		descEn: 'Assembles symbolic .rls instructions into a 128-bit binary .rl image and runs the single-pass O(N) static verifier.',
		descVi: 'Lắp ráp mã ký hiệu .rls thành ảnh nhị phân .rl 128-bit và chạy bộ kiểm chứng tĩnh 1 lượt O(N).'
	},
	{
		name: 'rul_test_differential',
		latencyBadge: 'Tier 0 == Tier 1 == Tier 2',
		signature: '(rls_source: string, arenas: ArenaData[]) -> DiffReport',
		descEn: 'Executes the verified program across Tier 0 (Oracle), Tier 1 (Stencil), and Tier 2 (L1 Fused) to prove bitwise/ULP equivalence.',
		descVi: 'Chạy đối chiếu chương trình trên cả Tier 0 (Oracle), Tier 1 (Stencil) và Tier 2 (L1 Fused) để chứng minh kết quả khớp tuyệt đối.'
	},
	{
		name: 'rul_autotune_schedule',
		latencyBadge: '1-Byte Sweep',
		signature: '(rls_source: string) -> Optimal ScheduleHint + Telemetry',
		descEn: 'Sweeps AutoL1Tile (0x10), SimdStream (0x11), and MultiCore (0x12) policies and selects the highest GB/s hardware reward score.',
		descVi: 'Quét qua các chính sách AutoL1Tile (0x10), SimdStream (0x11), MultiCore (0x12) và giữ lại cấu hình đạt băng thông GB/s cao nhất.'
	},
	{
		name: 'rul_compile_standalone',
		latencyBadge: '~6.4 µs ELF64',
		signature: '(rls_source: string) -> Standalone Linux x86_64 ELF64',
		descEn: 'Emits a zero-dependency Linux x86_64 AVX2 ELF64 executable (628 B – 1,037 B) using linear-scan YMM register allocation.',
		descVi: 'Phát sinh file thực thi Linux x86_64 AVX2 ELF64 độc lập (628 B – 1.037 B) với bộ cấp phát thanh ghi YMM quét tuyến tính.'
	},
	{
		name: 'rul_trace',
		latencyBadge: 'White-Box Inspector',
		signature: '(rls_source: string) -> NodeTraceRow[0..N-1]',
		descEn: 'Returns exact per-node min, max, sum/trues, NaN/Inf count, and sample[0..4] telemetry across every SSA instruction.',
		descVi: 'Trả về bảng thống kê min, max, sum/trues, số lượng NaN/Inf và 4 mẫu đầu tiên tại từng node SSA để con người và AI kiểm tra.'
	},
	{
		name: 'rul_cas_intrinsics',
		latencyBadge: '64-Bit FNV-1a CAS',
		signature: '(op: sort | hash_join | group_by | simd_scan) -> CasHash',
		descEn: 'Executes verified I64/U8 content-addressed kernels (sort, hash_join, group_by, simd_scan_byte) in RulCasStore.',
		descVi: 'Thực thi các hạt nhân I64/U8 định danh theo nội dung (sort, hash_join, group_by, simd_scan_byte) trong RulCasStore.'
	}
];
