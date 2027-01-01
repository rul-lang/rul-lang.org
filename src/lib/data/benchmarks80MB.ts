import type {
	BenchmarkRow,
	ComparisonRow,
	ExtPackageSpec,
	McpToolSpec,
	ProductionStackRow,
	SchedulePolicySpec,
	StdlibModuleSpec
} from '#lib/types/rul.js';

export const ENZY_AWS_X86_BENCHMARKS: ProductionStackRow[] = [
	{
		stack: 'Enzy v0.2.0 (Pure Rul)',
		healthRps: '286.2k',
		healthP99: '0.30 ms',
		getRps: '166.1k',
		getP99: '0.66 ms',
		postRps: '101.2k',
		postP99: '1.04 ms',
		compileTime: '74 ms',
		binarySize: '168 KiB',
		peakRam: '6.28 MiB',
		isRul: true
	},
	{
		stack: 'C++ uWebSockets (-O3 -flto)',
		healthRps: '246.6k',
		healthP99: '0.49 ms',
		getRps: '146.3k',
		getP99: '0.80 ms',
		postRps: '82.5k',
		postP99: '1.43 ms',
		compileTime: '10.22 s',
		binarySize: '358 KiB',
		peakRam: '19.25 MiB'
	},
	{
		stack: 'Rust Axum (tokio current_thread)',
		healthRps: '176.3k',
		healthP99: '0.45 ms',
		getRps: '108.4k',
		getP99: '0.81 ms',
		postRps: '66.4k',
		postP99: '1.82 ms',
		compileTime: '16.30 s',
		binarySize: '1.26 MiB',
		peakRam: '14.90 MiB'
	},
	{
		stack: 'Hono + Bun (bun:sqlite)',
		healthRps: '159.7k',
		healthP99: '0.76 ms',
		getRps: '90.0k',
		getP99: '1.38 ms',
		postRps: '52.7k',
		postP99: '2.36 ms',
		compileTime: '56 ms*',
		binarySize: '77.0 MiB*',
		peakRam: '65.87 MiB'
	},
	{
		stack: 'Go net/http (GOMAXPROCS=1)',
		healthRps: '93.3k',
		healthP99: '1.40 ms',
		getRps: '53.9k',
		getP99: '1.89 ms',
		postRps: '36.3k',
		postP99: '2.54 ms',
		compileTime: '13.06 s',
		binarySize: '6.82 MiB',
		peakRam: '23.04 MiB'
	}
];

export const ENZY_AWS_ARM64_BENCHMARKS: ProductionStackRow[] = [
	{
		stack: 'Enzy v0.2.0 (Pure Rul)',
		healthRps: '256.1k',
		healthP99: '0.46 ms',
		getRps: '118.8k',
		getP99: '0.94 ms',
		postRps: '60.5k',
		postP99: '1.93 ms',
		compileTime: '84 ms',
		binarySize: '172 KiB',
		peakRam: '5.91 MiB',
		isRul: true
	},
	{
		stack: 'C++ uWebSockets (-O3 -flto)',
		healthRps: '264.5k',
		healthP99: '0.44 ms',
		getRps: '116.3k',
		getP99: '1.04 ms',
		postRps: '55.4k',
		postP99: '2.24 ms',
		compileTime: '9.61 s',
		binarySize: '322 KiB',
		peakRam: '16.84 MiB'
	},
	{
		stack: 'Rust Axum (tokio current_thread)',
		healthRps: '164.3k',
		healthP99: '0.45 ms',
		getRps: '82.2k',
		getP99: '0.84 ms',
		postRps: '42.4k',
		postP99: '1.60 ms',
		compileTime: '16.74 s',
		binarySize: '1.19 MiB',
		peakRam: '12.51 MiB'
	},
	{
		stack: 'Go net/http (GOMAXPROCS=1)',
		healthRps: '69.3k',
		healthP99: '1.97 ms',
		getRps: '32.5k',
		getP99: '2.73 ms',
		postRps: '17.7k',
		postP99: '4.50 ms',
		compileTime: '12.13 s',
		binarySize: '6.25 MiB',
		peakRam: '20.61 MiB'
	},
	{
		stack: 'Hono + Bun (bun:sqlite)',
		healthRps: '61.5k',
		healthP99: '2.00 ms',
		getRps: '28.1k',
		getP99: '4.26 ms',
		postRps: '16.2k',
		postP99: '5.52 ms',
		compileTime: '55 ms*',
		binarySize: '76.9 MiB*',
		peakRam: '63.55 MiB'
	}
];

export const STDLIB_17_MODULES: StdlibModuleSpec[] = [
	{ name: 'vec', cap: '0x0', uri: 'rul://stdlib/vec', summaryEn: 'Multi-instance I64/U8 dynamic vectors with bulk append' },
	{ name: 'string', cap: '0x0', uri: 'rul://stdlib/string', summaryEn: 'RFC 3629 UTF-8 validation, substring search, i64 parse/format' },
	{ name: 'str_buf', cap: '0x0', uri: 'rul://stdlib/str_buf', summaryEn: 'Plain-region string helper safe for RLFX shared libraries' },
	{ name: 'hashmap', cap: '0x0', uri: 'rul://stdlib/hashmap', summaryEn: '64-bit FNV-1a open-addressing hash map with tombstones & compaction' },
	{ name: 'slab', cap: '0x0', uri: 'rul://stdlib/slab', summaryEn: '64-bit generational GenHandle slab allocator preventing ABA/UAF' },
	{ name: 'group_by', cap: '0x0', uri: 'rul://stdlib/group_by', summaryEn: 'Single-pass segmented count/sum/min/max over sorted i64/f64 keys' },
	{ name: 'json_tape', cap: '0x0', uri: 'rul://stdlib/json_tape', summaryEn: 'RFC 8259 flat 64-bit structural tape with O(1) subtree skip' },
	{ name: 'hex', cap: '0x0', uri: 'rul://stdlib/hex', summaryEn: 'RFC 4648 lowercase/uppercase hex encoder and decoder' },
	{ name: 'base64', cap: '0x0', uri: 'rul://stdlib/base64', summaryEn: 'Standard and URL-safe Base64 codec' },
	{ name: 'sha256', cap: '0x0', uri: 'rul://stdlib/sha256', summaryEn: 'FIPS 180-4 SHA-256 and HMAC-SHA256 (lowers to SHA-NI / ARMv8 Crypto)' },
	{ name: 'http', cap: '0x0', uri: 'rul://stdlib/http', summaryEn: 'Streaming HTTP/1.1 server parser, wire formatter, and key sharding' },
	{ name: 'http_client', cap: '0x0', uri: 'rul://stdlib/http_client', summaryEn: 'CRLF-safe HTTP/1.1 client, chunked parser, and WebSocket upgrade (64 MiB)' },
	{ name: 'ws_frame', cap: '0x0', uri: 'rul://stdlib/ws_frame', summaryEn: 'RFC 6455 WebSocket frame codec and 32-bit XOR masking (64 MiB)' },
	{ name: 'io', cap: '0x108', uri: 'rul://stdlib/io', summaryEn: 'Buffered stdin/stdout/stderr and file I/O helpers' },
	{ name: 'sqlite', cap: '0x408', uri: 'rul://stdlib/sqlite', summaryEn: 'CAP_FFI libsqlite3 wrapper with busy_timeout' },
	{ name: 'sqlite_stmt', cap: '0x408', uri: 'rul://stdlib/sqlite_stmt', summaryEn: 'worker_safe=true parameterized SQLite3 statements (1 MiB SQL / 64 MiB value)' },
	{ name: 'tls', cap: '0x408', uri: 'rul://stdlib/tls', summaryEn: 'worker_safe=true cross-OS OpenSSL 3 Memory-BIO TLS 1.2/1.3' }
];

export const RUL_EXT_7_PACKAGES: ExtPackageSpec[] = [
	{ name: 'csv', cap: '0x0', deps: 'none', summaryEn: 'Zero-syscall RFC 4180 CSV parser and writer (RLFX and TaskSpawn safe)' },
	{ name: 'zip', cap: '0x408', deps: 'libz', summaryEn: 'PKWARE ZIP reader and DEFLATE extractor with ZIP-Slip and zip-bomb guards' },
	{ name: 'smtp', cap: '0x408', deps: 'tls, base64', summaryEn: 'RFC 5321/3207 SMTP client with STARTTLS, implicit TLS, and buffer zeroization' },
	{ name: 'time_iso', cap: '0x0', deps: 'none', summaryEn: 'Zero-syscall ISO-8601 UTC <-> Unix seconds/ms parser and formatter' },
	{ name: 'openapi', cap: '0x0 / 0x138', deps: 'none', summaryEn: 'OpenAPI 3.1.0 generator + Scalar/Swagger HTML5 CLI from .rul annotations' },
	{ name: 'redis', cap: '0xc8', deps: 'none', summaryEn: 'Zero-FFI RESP2 Redis client with pipelining, AUTH, and deadlines' },
	{ name: 'pg', cap: '0x0 / 0xc8 / 0x4c8', deps: 'optional tls', summaryEn: 'Pure-Rul PostgreSQL 3.0 wire client (SCRAM-SHA-256, prepared statements, no libpq)' }
];

export const SCHEDULE_POLICIES: SchedulePolicySpec[] = [
	{
		id: 'auto_l1',
		byteHex: '0x10',
		byteValue: 0x10,
		bits8: '0001 0000',
		rulToken: 'fg=1 pol=l1',
		nameEn: '0x10 · AutoL1Tile (1-Core Default)',
		nameVi: '0x10 · AutoL1Tile (Mặc định 1 nhân)',
		latencyMs: 6.12,
		bandwidthGBs: 13.07,
		speedupVsC: 1.2,
		speedupVsAos: 11.55,
		summaryEn: 'Automatic 1,024-element (8 KB) L1-cache tile fusion on one core with zero heap allocations.',
		summaryVi: 'Tự động hợp nhất khối 1.024 phần tử (8 KB) vừa khít L1 trên 1 nhân, không cấp phát heap.'
	},
	{
		id: 'simd',
		byteHex: '0x11',
		byteValue: 0x11,
		bits8: '0001 0001',
		rulToken: 'fg=1 pol=simd',
		nameEn: '0x11 · SimdStream (1-Core AVX2/NEON)',
		nameVi: '0x11 · SimdStream (1 nhân AVX2/NEON)',
		latencyMs: 5.91,
		bandwidthGBs: 13.53,
		speedupVsC: 1.24,
		speedupVsAos: 11.95,
		summaryEn: '1-core 8-lane SIMD L1-tile stream fusion (5.91 ms on 80 MB; matches fixed hand-written C [C] within 0.96x-1.03x on Apple M1).',
		summaryVi: 'Hợp nhất dòng SIMD 8 làn 1 nhân trong L1 (5.91 ms trên 80 MB; đạt 0.96x-1.03x so với bản C [C] đã sửa trên Apple M1).'
	},
	{
		id: 'multicore',
		byteHex: '0x12',
		byteValue: 0x12,
		bits8: '0001 0010',
		rulToken: 'fg=1 pol=multicore',
		nameEn: '0x12 · MultiCore (1-Byte Switch)',
		nameVi: '0x12 · MultiCore (Đổi 1 byte)',
		latencyMs: 3.19,
		bandwidthGBs: 25.04,
		speedupVsC: 2.29,
		speedupVsAos: 22.12,
		summaryEn: 'Changing 2 bits in Byte 2 (0x11 -> 0x12) parallelizes 1,024-element L1 tiles across all CPU cores without rewriting algorithm opcodes.',
		summaryVi: 'Đổi 2 bit ở Byte 2 (0x11 -> 0x12) để phân tải các khối L1 1.024 phần tử lên toàn bộ nhân CPU mà không sửa thuật toán.'
	},
	{
		id: 'zonemap',
		byteHex: '0x12 + ZM',
		byteValue: 0x12,
		bits8: '0001 0010',
		rulToken: 'fg=1 pol=multicore + ArenaZoneMap',
		nameEn: '0x12 + ZoneMap · O(1) Tile Pruning',
		nameVi: '0x12 + ZoneMap · Bỏ qua khối lạnh O(1)',
		latencyMs: 1.55,
		bandwidthGBs: 51.53,
		speedupVsC: 4.72,
		speedupVsAos: 45.51,
		summaryEn: 'Combines MultiCore L1 tiling with ArenaZoneMap min/max + optional Bloom filters and TileDecodeProvider to skip cold tiles in O(1).',
		summaryVi: 'Kết hợp đa nhân L1 với siêu dữ liệu min/max ArenaZoneMap, Bloom filter tùy chọn và TileDecodeProvider để bỏ qua khối lạnh trong O(1).'
	}
];

export const BENCHMARKS_80MB: BenchmarkRow[] = [
	{
		id: 'A',
		labelEn: '[A] Imperative AoS + Vec::collect()',
		labelVi: '[A] AoS truyền thống + Vec::collect()',
		execModeEn: '1-Core AoS + Heap',
		execModeVi: '1 nhân AoS + Heap',
		latencyMs: 70.66,
		bandwidthGBs: 1.13,
		speedupVsC: '0.10x',
		speedupVsAos: '1.00x',
		isRul: false
	},
	{
		id: 'B',
		labelEn: '[B] Idiomatic Rust SoA (filter().map().sum())',
		labelVi: '[B] Rust SoA chuẩn (filter().map().sum())',
		execModeEn: '1-Core SoA Iterator',
		execModeVi: '1 nhân chuỗi Iterator SoA',
		latencyMs: 19.12,
		bandwidthGBs: 4.18,
		speedupVsC: '0.38x',
		speedupVsAos: '3.70x',
		isRul: false
	},
	{
		id: 'C',
		labelEn: '[C] Hand-Written C/Rust 8-Acc SoA*',
		labelVi: '[C] C/Rust viết tay 8-Acc SoA*',
		execModeEn: '1-Core 8-Lane Unrolled',
		execModeVi: '1 nhân 8 làn trải vòng lặp',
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
		labelVi: '[D] Rul (.rl) Tier 2 SIMD hợp nhất (0x11)',
		execModeEn: '1-Core L1-Tile SIMD',
		execModeVi: '1 nhân L1-Tile SIMD',
		latencyMs: 5.91,
		bandwidthGBs: 13.53,
		speedupVsC: '1.24x*',
		speedupVsAos: '11.95x',
		isRul: true,
		policyId: 'simd'
	},
	{
		id: 'E',
		labelEn: '[E] Rul (.rl) Tier 2 MultiCore (0x12)',
		labelVi: '[E] Rul (.rl) Tier 2 đa nhân (0x12)',
		execModeEn: 'All Cores (1-Byte Hint)',
		execModeVi: 'Toàn bộ nhân (Đổi 1 byte)',
		latencyMs: 3.19,
		bandwidthGBs: 25.04,
		speedupVsC: '2.29x*',
		speedupVsAos: '22.12x',
		isRul: true,
		policyId: 'multicore'
	},
	{
		id: 'F',
		labelEn: '[F] Rul (.rl) Tier 2 MultiCore + ZoneMap',
		labelVi: '[F] Rul (.rl) Tier 2 đa nhân + ZoneMap',
		execModeEn: 'All Cores + O(1) Tile Skipping',
		execModeVi: 'Toàn bộ nhân + bỏ qua khối lạnh',
		latencyMs: 1.55,
		bandwidthGBs: 51.53,
		speedupVsC: '4.72x*',
		speedupVsAos: '45.51x',
		isRul: true,
		isWinner: true,
		policyId: 'zonemap'
	}
];

export const COMPARISON_MATRIX: ComparisonRow[] = [
	{
		dimensionEn: 'Source & IR Format',
		dimensionVi: 'Mã nguồn & định dạng IR',
		cLang: 'Text (.c, .h)',
		goLang: 'Text (.go)',
		rustLang: 'Text (.rs)',
		rulLangEn: 'Compact .rul (68%-85% fewer tokens) + 16B binary .rl',
		rulLangVi: 'Compact .rul (giảm 68%-85% token) + nhị phân 16B .rl'
	},
	{
		dimensionEn: 'Build Speed (Full Service)',
		dimensionVi: 'Tốc độ biên dịch (cả dịch vụ)',
		cLang: '~10.2 s (-O3 -flto)',
		goLang: '~13.1 s (gc)',
		rustLang: '~16.3 s (rustc + LLVM)',
		rulLangEn: '74 ms native AOT (0 LLVM; ~6.4 us micro-kernels)',
		rulLangVi: '74 ms native AOT (0 LLVM; ~6.4 us nhân nhỏ)'
	},
	{
		dimensionEn: 'Memory Safety',
		dimensionVi: 'An toàn bộ nhớ',
		cLang: 'Manual (UB / UAF risk)',
		goLang: 'Tracing GC pauses',
		rustLang: 'Borrow checker + unsafe crates',
		rulLangEn: 'Single-pass O(N) linear regions + 9 Kani proofs (0 GC, 0 unsafe)',
		rulLangVi: 'Region tuyến tính O(N) + 9 chứng minh Kani (0 GC, 0 unsafe)'
	},
	{
		dimensionEn: 'Sandbox Capabilities',
		dimensionVi: 'Cô lập quyền hạn Sandbox',
		cLang: 'Full OS process',
		goLang: 'Full OS process',
		rustLang: 'Full OS process',
		rulLangEn: '64-bit header CapabilityMask (CAP_NONE proves 0 net/disk/loops)',
		rulLangVi: 'Header CapabilityMask 64-bit (CAP_NONE: 0 mạng/đĩa/vòng lặp vô hạn)'
	},
	{
		dimensionEn: 'Targets & Interop',
		dimensionVi: 'Nền tảng & tương thích',
		cLang: 'Native + C ABI',
		goLang: 'Native + cgo',
		rustLang: 'LLVM targets + C ABI',
		rulLangEn: '4 OS native AOT (Linux/macOS/Win) + wasm32 + .so/.dylib/.dll + .h',
		rulLangVi: '4 OS native AOT (Linux/macOS/Win) + wasm32 + .so/.dylib/.dll + .h'
	},
	{
		dimensionEn: 'Peak Service Footprint',
		dimensionVi: 'Tài nguyên chạy thực tế',
		cLang: '358 KiB · 19.25 MiB RAM',
		goLang: '6.82 MiB · 23.04 MiB RAM',
		rustLang: '1.26 MiB · 14.90 MiB RAM',
		rulLangEn: '168 KiB binary · 6.28 MiB RAM (Enzy v0.2.0 AWS x86_64)',
		rulLangVi: 'File 168 KiB · 6.28 MiB RAM (Enzy v0.2.0 AWS x86_64)'
	},
	{
		dimensionEn: 'AI Agent Tooling',
		dimensionVi: 'Công cụ cho AI Agent',
		cLang: 'External linters',
		goLang: 'gopls / CLI',
		rustLang: 'rust-analyzer / CLI',
		rulLangEn: 'Built-in rul-mcp v1.3.4 (12 tools, 20 resources, pass@1 96%)',
		rulLangVi: 'Tích hợp rul-mcp v1.3.4 (12 công cụ, 20 tài nguyên, pass@1 96%)'
	}
];

export const MCP_RESOURCES_20: string[] = [
	'rul://spec/isa-card',
	'rul://spec/diagnostics',
	'rul://stdlib/catalog',
	'rul://stdlib/vec',
	'rul://stdlib/string',
	'rul://stdlib/str_buf',
	'rul://stdlib/hashmap',
	'rul://stdlib/io',
	'rul://stdlib/http',
	'rul://stdlib/sqlite',
	'rul://stdlib/sqlite_stmt',
	'rul://stdlib/group_by',
	'rul://stdlib/slab',
	'rul://stdlib/json_tape',
	'rul://stdlib/http_client',
	'rul://stdlib/ws_frame',
	'rul://stdlib/tls',
	'rul://stdlib/hex',
	'rul://stdlib/base64',
	'rul://stdlib/sha256'
];

export const MCP_TOOLS_12: McpToolSpec[] = [
	// Read-Only Tools (4): matches tool_read_only_hint() in src/mcp.rs
	{
		name: 'rul_isa_reference',
		readOnlyHint: true,
		group: 'readonly',
		latencyBadge: 'Read-Only',
		signature: '(topic?, stdlib_module?, include_source?) -> ISA Card / Template',
		descEn: 'Reads the embedded 105-opcode ISA reference card, topic filters, and ready-to-paste caller templates for all 17 stdlib modules.',
		descVi: 'Tra cứu thẻ ISA 105 opcode nhúng sẵn theo chủ đề và lấy mẫu import sẵn dùng cho cả 17 mô-đun stdlib.'
	},
	{
		name: 'rul_diagnose_and_repair_hint',
		readOnlyHint: true,
		group: 'readonly',
		latencyBadge: 'Read-Only',
		signature: '(rul_path | rul_source, module?, shared?) -> RUL-E001..E093',
		descEn: 'Runs single-pass verification and returns structured JSON diagnostics with exact line snippets, repair_hint, and example_fix.',
		descVi: 'Kiểm chứng 1 lượt và trả về chẩn đoán JSON RUL-E001..E093 kèm đoạn mã lỗi, gợi ý sửa và ví dụ.'
	},
	{
		name: 'rul_decompile_and_inspect',
		readOnlyHint: true,
		group: 'readonly',
		latencyBadge: 'Read-Only',
		signature: '(rl_path | rl_hex, compact?) -> Canonical / Compact .rul',
		descEn: 'Decodes, verifies, and losslessly decompiles .rl binaries into canonical or Compact .rul shorthand (68%-85% fewer tokens).',
		descVi: 'Giải mã, kiểm chứng và dịch ngược không suy hao tệp .rl sang .rul chuẩn hoặc Compact .rul (giảm 68%-85% token).'
	},
	{
		name: 'rul_cas_intrinsics',
		readOnlyHint: true,
		group: 'readonly',
		latencyBadge: 'Read-Only',
		signature: '(op: sort | hash_join | group_by | set_membership | scan) -> CasResult',
		descEn: 'Lists and evaluates verified 64-bit FNV-1a content-addressed I64/F64/U8 kernels in RulCasStore.',
		descVi: 'Liệt kê và chạy các nhân nội tại định danh nội dung 64-bit FNV-1a (sort, hash_join, group_by, set_membership).'
	},
	// Build, Verify & Execute Tools (8)
	{
		name: 'rul_assemble_and_verify',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: '~5.8 ns/node',
		signature: '(rul_path | rul_source, output_rl_path?, perf_hints?) -> VerifiedSummary',
		descEn: 'Assembles Compact or canonical .rul into .rl, runs the O(N) verifier, and optionally writes .rl to disk for zero-token handoff.',
		descVi: 'Lắp ráp .rul sang .rl, chạy bộ kiểm chứng O(N) và tùy chọn ghi tệp .rl để truyền giữa các bước không tốn token.'
	},
	{
		name: 'rul_link_modules',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: 'Up to 256 modules',
		signature: '(stdlib?, module_paths?, cap?, shared?, optimize?, output_rl_path?) -> Linked',
		descEn: 'Verifies and links up to 256 .rul modules plus embedded stdlib with zero silent capability escalation and auto FuncProofBase windows.',
		descVi: 'Kiểm chứng và liên kết tới 256 mô-đun .rul cùng stdlib nhúng sẵn, không leo thang quyền và tự động chia cửa sổ chứng chỉ.'
	},
	{
		name: 'rul_lint_and_optimize',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: '< 2 ms Advisor',
		signature: '(rul_path | rl_path, output_rl_path?, output_rul_path?) -> Hints + Opt',
		descEn: 'Runs the 5-category static performance advisor and optional O(N) SSA peephole optimizer with Compact .rul output.',
		descVi: 'Chạy bộ tư vấn hiệu năng 5 nhóm dưới 2 ms và tối ưu SSA O(N), xuất tệp .rl tối ưu hoặc Compact .rul.'
	},
	{
		name: 'rul_compile_standalone',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: '4 OS Native AOT',
		signature: '(rl_path | rul_path, target?, shared?, header_path?, optimize?) -> Binary',
		descEn: 'Compiles standalone executables or trap-isolated C-ABI shared libraries (.so/.dylib/.dll + .h) for Linux, macOS, and Windows.',
		descVi: 'Biên dịch tệp chạy độc lập hoặc thư viện C-ABI cô lập bẫy (.so/.dylib/.dll + .h) cho Linux, macOS và Windows.'
	},
	{
		name: 'rul_test_differential',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: 'Tier 0 == AOT',
		signature: '(rl_path | rul_path, stdin_utf8?, stdin_hex?, args?) -> ParityReport',
		descEn: 'Verifies exact Tier 0 Interpreter vs native AOT parity with custom stdin, arguments, and columnar tier checks.',
		descVi: 'Chạy đối chiếu khớp tuyệt đối giữa Tier 0 và mã máy AOT với stdin, đối số tùy chỉnh và kiểm tra các tầng cột.'
	},
	{
		name: 'rul_autotune_schedule',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: '1-Byte Sweep',
		signature: '(rul_path | rl_path) -> Best ScheduleHint + GB/s',
		descEn: 'Sweeps 1-byte ScheduleHint policies (AutoL1Tile, SimdStream, MultiCore) and selects the fastest measured schedule.',
		descVi: 'Quét các chính sách ScheduleHint 1-byte (AutoL1Tile, SimdStream, MultiCore) và chọn cấu hình nhanh nhất.'
	},
	{
		name: 'rul_trace',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: 'White-Box Trace',
		signature: '(rul_path | rl_path) -> NodeTraceRow[0..N-1]',
		descEn: 'Executes the White-Box Tracer returning per-node min, max, sum/trues, NaN/Inf count, and sample[0..4] telemetry.',
		descVi: 'Chạy bộ soi hộp trắng trả về min, max, tổng, số NaN/Inf và mẫu [0..4] tại từng node SSA.'
	},
	{
		name: 'rul_report_issue',
		readOnlyHint: false,
		group: 'execute',
		latencyBadge: 'Sanitized Report',
		signature: '(target, title, body, submit?) -> Preview / IssueURL',
		descEn: 'Confirmation-gated issue reporter that redacts secrets, checks duplicates, and routes toolchain defects to rul-lang/rul.',
		descVi: 'Công cụ báo lỗi có bước xem trước, tự ẩn bí mật, dò trùng và chuyển lỗi toolchain về rul-lang/rul.'
	}
];

/** Backward-compatible alias for older imports */
export const MCP_TOOLS_6 = MCP_TOOLS_12;
