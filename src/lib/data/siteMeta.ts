import releasesSnapshotRaw from './releases.generated.json';
import type { FaqItem, MilestoneSpec, PriorArtEntry, ReleasesSnapshot } from '#lib/types/rul.js';

export const RELEASES_SNAPSHOT = releasesSnapshotRaw as ReleasesSnapshot;

export const SITE_META = {
	name: 'Rul (.rl)',
	canonicalBase: 'https://rul-lang.org',
	githubRepo: 'https://github.com/rul-lang/rul',
	rulExtRepo: 'https://github.com/rul-lang/rul-ext',
	enzyRepo: 'https://github.com/creditbird/enzy',
	nepRepo: 'https://github.com/creditbird/nep',
	cratesIoUrl: 'https://crates.io/crates/rul',
	discordPath: '/discord',
	discordCanonicalUrl: 'https://rul-lang.org/discord',
	discordInviteUrl: 'https://discord.gg/esEdXcz4Py',
	githubReleasesApi: 'https://api.github.com/repos/rul-lang/rul/releases/latest',
	githubReleasesListApi: 'https://api.github.com/repos/rul-lang/rul/releases?per_page=30',
	githubTagsApi: 'https://api.github.com/repos/rul-lang/rul/tags?per_page=1',
	defaultVersion: RELEASES_SNAPSHOT.latestVersion || '1.3.4',
	defaultTag: RELEASES_SNAPSHOT.latestTag || 'v1.3.4',
	defaultPublishedAt: RELEASES_SNAPSHOT.latestPublishedAt || '2027-01-01',
	defaultReleaseUrl:
		RELEASES_SNAPSHOT.latestUrl || 'https://github.com/rul-lang/rul/releases/tag/v1.3.4',
	doi: '10.5281/zenodo.23722094',
	doiUrl: 'https://doi.org/10.5281/zenodo.23722094',
	organizationName: 'Rul Core Architecture Team',
	datePublished: '2026-10-28',
	license: 'MIT OR Apache-2.0',
	installCommand: 'curl -fsSL https://raw.githubusercontent.com/rul-lang/rul/main/install.sh | sh',
	cargoInstallCommand: 'cargo install rul'
} as const;

export function getBibtexCitation(version: string = SITE_META.defaultVersion): string {
	return `@software{rul_2026_spec,
  author       = {Rul Core Architecture Team},
  title        = {{Rul (.rl): A 128-Bit Schedule- and Proof-Carrying Binary SSA-DAG Programming Language and Execution Engine for Autonomous AI Agents}},
  month        = oct,
  year         = 2026,
  publisher    = {Zenodo},
  version      = {${version}},
  doi          = {10.5281/zenodo.23722094},
  url          = {https://doi.org/10.5281/zenodo.23722094}
}`;
}

export const ROADMAP_MILESTONES: MilestoneSpec[] = [
	{
		id: 'shipped-v0.1-v0.4',
		version: 'v0.1 - v0.4',
		status: 'shipped',
		timeframeEn: 'Foundation · Shipped',
		timeframeVi: 'Nền tảng · Đã phát hành',
		titleEn: '128-Bit Columnar Core, White-Box Tracer & Linear-Scan AVX2 AOT',
		titleVi: 'Lõi cột 128-bit, White-Box Tracer & biên dịch AVX2 AOT',
		summaryEn: 'Proved the 16-byte binary format, single-pass O(N) verifier (~5.8 ns/node), 3-tier execution engine, and zero-LLVM Linux ELF64 compiler.',
		summaryVi: 'Chứng minh khung lệnh nhị phân 16-byte, bộ kiểm chứng O(N) 1 lượt (~5.8 ns/lệnh), engine 3 tầng và biên dịch Linux ELF64 không LLVM.',
		bulletsEn: [
			'64B RulHeader, 16B ArenaDescriptor, ProofEntry, and NodeFrame with linear-scan YMM register allocation.',
			'Lossless .rul <-> .rl assembler, rul trace white-box inspector, and rul-bench differential suite.',
			'Fused L1-cache tiling with ArenaZoneMap tile skipping and 64-bit FNV-1a CAS intrinsics.'
		],
		bulletsVi: [
			'RulHeader 64B, ArenaDescriptor 16B, ProofEntry và NodeFrame kèm cấp phát thanh ghi YMM tuyến tính.',
			'Bộ lắp ráp hai chiều .rul <-> .rl, công cụ soi rul trace và bộ đo đối chiếu rul-bench.',
			'Hợp nhất khối L1 kèm ArenaZoneMap bỏ qua khối lạnh và nhân nội tại CAS FNV-1a 64-bit.'
		]
	},
	{
		id: 'shipped-v0.5',
		version: 'v0.5',
		status: 'shipped',
		timeframeEn: 'Milestone 1 · Shipped',
		timeframeVi: 'Cột mốc 1 · Đã phát hành',
		titleEn: 'Turing-Complete Core, Structured Control Flow & Declared Regions',
		titleVi: 'Lõi Turing-complete, luồng điều khiển có cấu trúc & Region khai báo',
		summaryEn: 'Added Block/Loop/If/Else/Br/BrIf, typed locals, I64/U8 arithmetic, growable bounded regions, recursion, and CAP_DIVERGE termination policy.',
		summaryVi: 'Bổ sung Block/Loop/If/Else/Br/BrIf, biến cục bộ định kiểu, số học I64/U8, Region tăng trưởng có biên, đệ quy và chính sách dừng CAP_DIVERGE.',
		bulletsEn: [
			'Host-independent recursion guards (MAX_CALL_DEPTH = 4096, MAX_STACK_UNITS = 1<<20, trap 75).',
			'Single-pass scalar register allocator (~32 ns/node codegen) with O(N) linearity.',
			'5 exit programs (Brainfuck interpreter, fib, quicksort, sieve, sha256) pass Tier 0 == AOT.'
		],
		bulletsVi: [
			'Giới hạn đệ quy độc lập máy chủ (MAX_CALL_DEPTH = 4096, MAX_STACK_UNITS = 1<<20, bẫy 75).',
			'Bộ cấp phát thanh ghi vô hướng 1 lượt (~32 ns/node) tuyến tính O(N).',
			'5 chương trình chuẩn (trình thông dịch Brainfuck, fib, quicksort, sieve, sha256) khớp Tier 0 == AOT.'
		]
	},
	{
		id: 'shipped-v0.6',
		version: 'v0.6',
		status: 'shipped',
		timeframeEn: 'Milestone 2 · Shipped',
		timeframeVi: 'Cột mốc 2 · Đã phát hành',
		titleEn: 'Region Typestate Ownership, Verified Module Linking & Core Stdlib',
		titleVi: 'Quyền sở hữu typestate Region, liên kết mô-đun & thư viện chuẩn lõi',
		summaryEn: 'Shipped ArenaVersionTrie O(N+A) joins, RegionLease/Move/Drop, Section 5a const_data, BrTable, CallIndirect, and Section 5b RLMK rul link.',
		summaryVi: 'Hoàn thiện ArenaVersionTrie O(N+A), RegionLease/Move/Drop, Section 5a const_data, BrTable, CallIndirect và liên kết RLMK rul link.',
		bulletsEn: [
			'Zero silent capability escalation during multi-module linking with deterministic topological ordering.',
			'CAP_NONE StaticCostSummary bounds and JSON diagnostics via rul check --json.',
			'Zero-new-opcode stdlib (vec, string with RFC 3629 UTF-8, hashmap) and 3 linked exit programs.'
		],
		bulletsVi: [
			'Không leo thang quyền hạn ngầm khi liên kết mô-đun, sắp xếp thứ tự topo tất định.',
			'Báo cáo chi phí tĩnh StaticCostSummary cho CAP_NONE và chẩn đoán JSON qua rul check --json.',
			'Thư viện chuẩn không thêm opcode (vec, string UTF-8 RFC 3629, hashmap) và 3 chương trình chuẩn.'
		]
	},
	{
		id: 'shipped-v0.7',
		version: 'v0.7',
		status: 'shipped',
		timeframeEn: 'Milestone 3 · Shipped',
		timeframeVi: 'Cột mốc 3 · Đã phát hành',
		titleEn: 'Capability-Gated OS I/O, Sockets, Epoll & Columnar SIMD Bridge',
		titleVi: 'Syscall OS theo CapabilityMask, Socket, Epoll & cầu nối SIMD cột',
		summaryEn: 'Added fine-grained FS/NET/CLOCK/STDIO capability bits over an isolated 1,024-entry Virtual FD Table and RegionColumn SIMD bridging.',
		summaryVi: 'Bổ sung bit quyền chi tiết FS/NET/CLOCK/STDIO trên bảng Virtual FD 1.024 mục cô lập và cầu nối SIMD RegionColumn.',
		bulletsEn: [
			'21 region-safe OS syscalls: CLI args, filesystem, clocks, IPv4/IPv6 TCP/UDP sockets, and epoll.',
			'RegionColumn / RegionColumnStore bridge structured code directly to 256-bit AVX2 and 128-bit NEON.',
			'Linked cat, wc, grep, and csv_agg binaries match rustc -O byte-for-byte at 0.78x-1.14x latency.'
		],
		bulletsVi: [
			'21 syscall an toàn vùng nhớ: tham số CLI, tệp, đồng hồ, socket TCP/UDP IPv4/IPv6 và epoll.',
			'RegionColumn / RegionColumnStore nối mã cấu trúc thẳng vào nhân SIMD AVX2 256-bit và NEON 128-bit.',
			'Các bản chạy cat, wc, grep và csv_agg khớp từng byte với rustc -O ở mức 0.78x-1.14x độ trễ.'
		]
	},
	{
		id: 'shipped-v0.8',
		version: 'v0.8',
		status: 'shipped',
		timeframeEn: 'Milestone 4 · Shipped',
		timeframeVi: 'Cột mốc 4 · Đã phát hành',
		titleEn: 'Thread-Per-Core Concurrency, MPMC Channels & HTTP/1.1 Server',
		titleVi: 'Đa luồng thread-per-core, kênh MPMC & máy chủ HTTP/1.1',
		summaryEn: 'Delivered CAP_TASK 1:1 share-nothing workers, linear-Region MPMC channels, eventfd wakeups, SO_REUSEPORT, and stdlib/http.rul.',
		summaryVi: 'Phát hành luồng worker 1:1 không dùng chung bộ nhớ CAP_TASK, kênh MPMC chuyển Region tuyến tính, eventfd, SO_REUSEPORT và stdlib/http.rul.',
		bulletsEn: [
			'Zero-copy linear Region ownership transfer (Owned -> Moved -> Owned) prevents data races statically.',
			'Standalone 63 KiB ELF64 HTTP/1.1 KV server compiles in < 1 ms and passes Tier 0 == AOT == rustc -O.',
			'Beats Go net/http (1.32x-2.84x RPS) and Rust axum (1.42x-2.30x RPS) on 4-worker keep-alive KV.'
		],
		bulletsVi: [
			'Chuyển giao sở hữu Region tuyến tính zero-copy (Owned -> Moved -> Owned) chặn data race lúc biên dịch.',
			'Máy chủ HTTP/1.1 KV độc lập 63 KiB biên dịch < 1 ms, khớp tuyệt đối Tier 0 == AOT == rustc -O.',
			'Vượt Go net/http (1.32x-2.84x RPS) và Rust axum (1.42x-2.30x RPS) trên bài đo KV 4 worker.'
		]
	},
	{
		id: 'shipped-v0.9',
		version: 'v0.9',
		status: 'shipped',
		timeframeEn: 'Milestone 5 · Shipped',
		timeframeVi: 'Cột mốc 5 · Đã phát hành',
		titleEn: 'C ABI FFI, Structured Repair Diagnostics & Rul-50 Synthesis Benchmark',
		titleVi: 'C ABI FFI, chẩn đoán sửa lỗi có cấu trúc & bộ đo Rul-50',
		summaryEn: 'Completed the 105-opcode ISA with CAP_FFI (FfiBuf/FfiCall), dynamic ELF64 emission, RUL-E001..E088 JSON repair hints, and stdlib/sqlite.rul.',
		summaryVi: 'Hoàn tất tập lệnh 105 opcode với CAP_FFI (FfiBuf/FfiCall), phát sinh ELF64 động, chẩn đoán JSON RUL-E001..E088 và stdlib/sqlite.rul.',
		bulletsEn: [
			'Persistent 61.8 KiB HTTP/1.1 + SQLite + OpenSSL SHA-256 ledger service at least-privilege cap 0x548.',
			'Exhaustive machine-actionable repair hints across rul check --json and rul_diagnose_and_repair_hint.',
			'Rul-50 LLM synthesis benchmark reached pass@1 = 96.0% (48/50) and pass@2 = 98.0% (49/50).'
		],
		bulletsVi: [
			'Dịch vụ HTTP/1.1 + SQLite + OpenSSL SHA-256 độc lập 61.8 KiB ở mức quyền tối thiểu cap 0x548.',
			'Gợi ý sửa lỗi tự động đầy đủ qua rul check --json và công cụ MCP rul_diagnose_and_repair_hint.',
			'Bộ đo sinh mã Rul-50 đạt pass@1 = 96.0% (48/50) và pass@2 = 98.0% (49/50).'
		]
	},
	{
		id: 'shipped-v1.0',
		version: 'v1.0',
		status: 'shipped',
		timeframeEn: 'Milestone 6 · Shipped',
		timeframeVi: 'Cột mốc 6 · Đã phát hành',
		titleEn: 'Linux AArch64 Backend, Kani Formal Proofs & .rl v1.0 Binary Freeze',
		titleVi: 'Backend Linux AArch64, chứng minh hình thức Kani & đóng băng v1.0',
		summaryEn: 'Froze the 105-opcode .rl v1.0 specification, shipped full Linux AArch64 NEON AOT with acquire-release atomics, and launched Kani formal proofs.',
		summaryVi: 'Đóng băng đặc tả .rl v1.0 105 opcode, phát hành biên dịch Linux AArch64 NEON đủ atomics và khởi chạy chứng minh hình thức Kani.',
		bulletsEn: [
			'Full 105/105 opcode parity on Linux x86_64 and AArch64 with 64 KiB PT_LOAD congruence.',
			'64-program cross-architecture conformance suite and 250k-iteration deterministic fuzzing in CI.',
			'Zero-GLIBC static musl release archives for x86_64 and AArch64 Linux.'
		],
		bulletsVi: [
			'Tương đương 105/105 opcode trên Linux x86_64 và AArch64 với căn chỉnh PT_LOAD 64 KiB.',
			'Bộ kiểm chuẩn chéo 64 chương trình và kiểm thử ngẫu nhiên tất định 250k vòng lặp trên CI.',
			'Gói phát hành musl tĩnh hoàn toàn (không phụ thuộc GLIBC) cho Linux x86_64 và AArch64.'
		]
	},
	{
		id: 'shipped-v1.1',
		version: 'v1.1',
		status: 'shipped',
		timeframeEn: 'Milestone 7 · Shipped',
		timeframeVi: 'Cột mốc 7 · Đã phát hành',
		titleEn: 'Bidirectional C-ABI Shared Libraries (.so), Worker TLS FFI & Proof Windows',
		titleVi: 'Thư viện chia sẻ C-ABI (.so), FFI đa luồng TLS & cửa sổ chứng chỉ',
		summaryEn: 'Added opt-in minor=1 RLFX shared libraries with generated .h headers, worker_safe=true pthread FFI, FuncProofBase, record layouts, and 9 Kani proofs.',
		summaryVi: 'Bổ sung thư viện chia sẻ RLFX (minor=1) kèm sinh file .h, FFI worker_safe=true với pthread TLS, FuncProofBase, bố cục record và 9 chứng minh Kani.',
		bulletsEn: [
			'rul build --shared --header emits trap-isolated C-ABI .so libraries returning rul_abi_result_t.',
			'ProofRuleKind::FuncProofBase = 14 auto-windows linked images cleanly past 1,000 proofs.',
			'Single-pass .rul const/record byte-offset lowering and generational slab allocator (stdlib/slab.rul).'
		],
		bulletsVi: [
			'rul build --shared --header xuất thư viện C-ABI .so cô lập bẫy lỗi trả về rul_abi_result_t.',
			'ProofRuleKind::FuncProofBase = 14 tự động chia cửa sổ cho dự án liên kết vượt 1.000 chứng chỉ.',
			'Hạ tầng const/record tính offset byte 1 lượt và bộ cấp phát slab thế hệ (stdlib/slab.rul).'
		]
	},
	{
		id: 'shipped-v1.2',
		version: 'v1.2',
		status: 'shipped',
		timeframeEn: 'Milestone 8 · Shipped',
		timeframeVi: 'Cột mốc 8 · Đã phát hành',
		titleEn: 'Cross-OS Native AOT (macOS Mach-O & Windows PE32+) & TLS Stdlib',
		titleVi: 'Biên dịch đa hệ điều hành (macOS Mach-O & Windows PE32+) & TLS',
		summaryEn: 'Expanded zero-LLVM native AOT to Apple Silicon macOS (Mach-O 64 + kqueue + ad-hoc signing) and Windows x64 (PE32+ + WSAPoll + WaitOnAddress).',
		summaryVi: 'Mở rộng biên dịch AOT không LLVM sang macOS Apple Silicon (Mach-O 64 + kqueue + ký ad-hoc) và Windows x64 (PE32+ + WSAPoll + WaitOnAddress).',
		bulletsEn: [
			'4-target native executables and C-ABI shared libraries (.so/.dylib/.dll) with zero .rl format change.',
			'Added json_tape, http_client, ws_frame, and cross-OS OpenSSL 3 Memory-BIO tls stdlib modules.',
			'Shipped zero-external-crate reference desktop host dynamically loading verified Rul cores.'
		],
		bulletsVi: [
			'4 nền tảng nhị phân thực thi và thư viện chia sẻ (.so/.dylib/.dll) không đổi định dạng .rl.',
			'Thêm 4 mô-đun chuẩn json_tape, http_client, ws_frame và tls OpenSSL 3 Memory-BIO đa OS.',
			'Phát hành ứng dụng desktop mẫu không phụ thuộc ngoài nạp động lõi Rul đã kiểm chứng.'
		]
	},
	{
		id: 'shipped-v1.3',
		version: 'v1.3.0 - v1.3.4',
		status: 'shipped',
		timeframeEn: 'Milestone 9 · Latest Release (2027-01-01)',
		timeframeVi: 'Cột mốc 9 · Phiên bản mới nhất (2027-01-01)',
		titleEn: 'Compact .rul, SSA Optimizer, io_uring, --target-cpu=native & crates.io',
		titleVi: 'Compact .rul, bộ tối ưu SSA, io_uring, --target-cpu=native & crates.io',
		summaryEn: 'Shipped Compact .rul (68%-85% fewer tokens), O(N) optimizer, Linux io_uring, SHA-NI/ARMv8 Crypto lowering, VerifiedProgram, 17 stdlib, 12 MCP tools, and crates.io.',
		summaryVi: 'Hoàn thiện Compact .rul (giảm 68%-85% token), bộ tối ưu O(N), Linux io_uring, hạ tầng SHA-NI/ARMv8 Crypto, VerifiedProgram, 17 stdlib, 12 công cụ MCP và crates.io.',
		bulletsEn: [
			'Linux io_uring batched socket backend with automatic epoll fallback and Linux vDSO clock (~12.2 ns).',
			'Deploy-time --target-cpu=native, SHA-256 hardware lowering, bulk SIMD byte copy/scan, and runtime FMA3 fallback.',
			'17 Tier-1 stdlib + 7 Tier-2 rul-ext packages, 20 MCP resources, wasm32 library target, and cargo install rul.'
		],
		bulletsVi: [
			'Backend socket Linux io_uring gộp lô tự lùi về epoll và đồng hồ vDSO (~12.2 ns).',
			'Tùy chọn --target-cpu=native, hạ tầng phần cứng SHA-256, copy/quét byte SIMD và dự phòng FMA3.',
			'17 mô-đun stdlib Tầng 1 + 7 gói rul-ext Tầng 2, 20 tài nguyên MCP, hỗ trợ thư viện wasm32 và cargo install rul.'
		]
	},
	{
		id: 'next-v1.4',
		version: 'v1.4',
		status: 'active',
		timeframeEn: 'Next · Discussion #103',
		timeframeVi: 'Tiếp theo · Thảo luận #103',
		titleEn: 'Decentralized Package Management (rul add & rul.lock)',
		titleVi: 'Quản lý gói phân tán (rul add & rul.lock)',
		summaryEn: 'Add reproducible Git-hosted package pinning with SHA-256 lockfiles, CapabilityMask ceilings per dependency, and rul-mcp package auto-discovery.',
		summaryVi: 'Bổ sung ghim gói qua Git kèm khóa SHA-256 rul.lock, trần quyền CapabilityMask theo từng gói và tự động nhận diện trong rul-mcp.',
		bulletsEn: [
			'rul add github.com/rul-lang/rul-ext/<pkg>@<tag> resolving directly into deterministic rul.lock.',
			'Link-time capability ceilings enforced per package manifest (rul.pkg.toml).',
			'Automatic offline caching and workspace-confined MCP discovery for Tier-2 and Tier-3 packages.'
		],
		bulletsVi: [
			'Lệnh rul add github.com/rul-lang/rul-ext/<pkg>@<tag> ghi khóa tất định vào rul.lock.',
			'Ép trần quyền CapabilityMask lúc liên kết theo khai báo rul.pkg.toml của từng gói.',
			'Bộ nhớ đệm offline và tự động nạp tài nguyên MCP cho gói Tầng 2 và Tầng 3.'
		]
	},
	{
		id: 'next-v1.5',
		version: 'v1.5',
		status: 'planned',
		timeframeEn: 'Planned · Issues #147 & #156',
		timeframeVi: 'Theo lộ trình · Issue #147 & #156',
		titleEn: 'POPCNT / Bit-Plane Primitives & Baseline AVX/AVX2 Runtime Checks',
		titleVi: 'Lệnh POPCNT / bit-plane & kiểm tra AVX/AVX2 lúc chạy ở baseline',
		summaryEn: 'Extend bit-level throughput for compressed analytics (#147) and complete baseline x86_64 portability on pre-AVX2 CPUs (#156).',
		summaryVi: 'Mở rộng xử lý mức bit cho phân tích cột nén (#147) và hoàn thiện tương thích x86_64 baseline trên CPU chưa có AVX2 (#156).',
		bulletsEn: [
			'Hardware POPCNT and bit-plane scanning primitives for compressed bitmap indexes (#147).',
			'Runtime AVX/AVX2 feature checks for columnar baseline kernels, Ln/Exp, and mask loads (#156).',
			'Zero breaking changes to frozen .rl v1.0/v1.1 container binaries.'
		],
		bulletsVi: [
			'Hỗ trợ phần cứng POPCNT và quét bit-plane cho chỉ mục bitmap nén (#147).',
			'Kiểm tra tính năng AVX/AVX2 lúc chạy cho nhân cột baseline, Ln/Exp và nạp mask (#156).',
			'Giữ nguyên tương thích tuyệt đối với nhị phân .rl v1.0/v1.1 đã đóng băng.'
		]
	},
	{
		id: 'exp-selfhost',
		version: 'selfhost/',
		status: 'experimental',
		timeframeEn: 'Experimental Track',
		timeframeVi: 'Nhánh thử nghiệm',
		titleEn: 'Self-Hosting Rul Toolchain Components in Pure Rul',
		titleVi: 'Tự biên dịch các thành phần bộ công cụ bằng Rul thuần',
		summaryEn: 'Incremental exploration of writing assembler, verifier, and codegen modules in pure .rul to prove full language self-sufficiency.',
		summaryVi: 'Thử nghiệm từng bước việc viết bộ lắp ráp, kiểm chứng và sinh mã bằng mã .rul thuần để chứng minh năng lực tự chủ hoàn toàn.',
		bulletsEn: [
			'Exercises deep modular linking, FuncProofBase proof windows, and record schemas on compiler workloads.',
			'Maintains byte-for-byte differential parity against the Rust bootstrap reference compiler.',
			'Zero impact on production v1.x stability or CLI guarantees.'
		],
		bulletsVi: [
			'Kiểm thử liên kết đa mô-đun quy mô lớn, FuncProofBase và lược đồ record trên tải trình biên dịch.',
			'Duy trì khớp từng byte đối chiếu với trình biên dịch khởi thủy viết bằng Rust.',
			'Không làm ảnh hưởng tới độ ổn định v1.x và cam kết CLI production.'
		]
	}
];

export const AEO_FAQS: FaqItem[] = [
	{
		id: 'production-ready',
		questionEn: 'Is Rul ready for production and enterprise workloads?',
		questionVi: 'Rul đã sẵn sàng cho hệ thống production và doanh nghiệp chưa?',
		answerEn: 'Yes. Rul v1.3.4 is a complete systems programming language with 105 frozen opcodes, 4 native AOT OS targets (Linux x86_64/AArch64, macOS Apple Silicon, Windows x64) plus wasm32 library support, C-ABI shared libraries (.so/.dylib/.dll + .h), 17 stdlib modules, 7 rul-ext packages (including PostgreSQL and Redis), 9 Kani formal proofs, and zero external crates in the compiler core. Public production workloads built in pure Rul include Enzy v0.2.0 (286.2k RPS on AWS x86_64, 168 KiB binary, 6.28 MiB RAM, 74 ms build) and NEP v0.3.2 (AI memory engine, 4.43 ms p95 hybrid recall, 97.2% R@5 on LongMemEval-S).',
		answerVi: 'Có. Rul v1.3.4 là ngôn ngữ lập trình hệ thống hoàn chỉnh với 105 opcode đóng băng, biên dịch native AOT cho 4 hệ điều hành (Linux x86_64/AArch64, macOS Apple Silicon, Windows x64) cùng thư viện wasm32, xuất thư viện C-ABI (.so/.dylib/.dll + .h), 17 mô-đun stdlib, 7 gói rul-ext (gồm PostgreSQL, Redis), 9 chứng minh hình thức Kani và 0 crate ngoài trong lõi compiler. Các hệ thống production công khai viết thuần Rul gồm Enzy v0.2.0 (286.2k RPS trên AWS x86_64, file 168 KiB, RAM 6.28 MiB, build 74 ms) và NEP v0.3.2 (engine bộ nhớ AI, recall p95 4.43 ms, R@5 97.2% trên LongMemEval-S).'
	},
	{
		id: 'compare-rust-go-cpp',
		questionEn: 'How does Rul compare to Rust, Go, and C++?',
		questionVi: 'Rul so với Rust, Go và C++ như thế nào?',
		answerEn: 'On the Enzy v0.2.0 AWS c7i.2xlarge x86_64 benchmark (85.0M requests, 0 errors, Auth + SQLite WAL + JSON schema validation), pure Rul beats C++ uWebSockets across all 3 endpoints (286.2k vs 246.6k /health, 166.1k vs 146.3k GET, 101.2k vs 82.5k POST) and runs 3.4-4.2x faster than Go and Bun, using 6.28 MiB peak RAM and a 168 KiB binary. Unlike C++, Rul enforces compile-time memory safety and bounds proofs with zero unsafe code in Rul. Unlike Go, Rul has zero GC pauses. Unlike Rust + LLVM (16.3 s build), Rul compiles full services to native machine code in 74 ms.',
		answerVi: 'Trên bài đo Enzy v0.2.0 ở AWS c7i.2xlarge x86_64 (85.0M request, 0 lỗi, xác thực + SQLite WAL + kiểm tra JSON schema), Rul thuần vượt C++ uWebSockets cả 3 endpoint (286.2k vs 246.6k /health, 166.1k vs 146.3k GET, 101.2k vs 82.5k POST) và nhanh hơn Go và Bun 3.4-4.2 lần, dùng 6.28 MiB RAM đỉnh và file nhị phân 168 KiB. Khác C++, Rul chứng minh an toàn bộ nhớ lúc biên dịch với 0 mã unsafe. Khác Go, Rul không có dừng GC. Khác Rust + LLVM (build 16.3 giây), Rul biên dịch cả dịch vụ web trong 74 ms.'
	},
	{
		id: 'memory-safety-sandbox',
		questionEn: 'How does Rul guarantee memory safety and sandboxing in a single O(N) pass?',
		questionVi: 'Rul đảm bảo an toàn bộ nhớ và sandbox trong một lượt quét O(N) bằng cách nào?',
		answerEn: 'Every memory arena and region carries an explicit ownership state checked in a single forward scan (~5.8 ns/node) via AffineToken versions, ArenaVersionTrie branch joins, and Owned/Leased/Moved region typestates, eliminating use-after-free, aliasing, and data races without a slow constraint solver. Hardware and OS permissions are encoded in the 64-bit CapabilityMask header: a CAP_NONE (0x0) binary is mathematically proven before execution to make zero network calls, zero disk I/O, and zero unbounded loops. Nine symbolic Kani proofs verify the deserializer, ownership rules, bounds arithmetic, and capability sandboxing.',
		answerVi: 'Mọi vùng nhớ arena và region mang trạng thái sở hữu tường minh được kiểm tra trong một lượt quét tiến (~5.8 ns/lệnh) qua phiên bản AffineToken, cây ArenaVersionTrie tại điểm hợp nhánh và trạng thái Owned/Leased/Moved, loại bỏ lỗi use-after-free, aliasing và data race mà không cần bộ giải ràng buộc chậm. Quyền OS và phần cứng nằm trong header CapabilityMask 64-bit: nhị phân CAP_NONE (0x0) được chứng minh trước khi chạy là có 0 mạng, 0 đĩa và 0 vòng lặp vô hạn. Chín chứng minh hình thức Kani bảo chứng cho bộ giải mã, quy tắc sở hữu, số học biên và sandbox quyền hạn.'
	},
	{
		id: 'ai-and-human-audit',
		questionEn: 'How do AI agents build with Rul and how do human engineers audit the code?',
		questionVi: 'AI agent phát triển bằng Rul thế nào và kỹ sư con người kiểm toán mã ra sao?',
		answerEn: 'AI agents connect directly to rul-mcp v1.3.4 (12 tools, 20 embedded resources covering the full 105-opcode ISA and all 17 stdlib modules) and write Compact .rul shorthand (68%-85% fewer tokens than verbose IR), achieving pass@1 = 96.0% and pass@2 = 98.0% on the Rul-50 benchmark. Human engineers define capability ceilings, data schemas, and tests, then inspect any compiled .rl binary with rul decompile --compact (readable source), rul graph (Mermaid/DOT/JSON), and rul trace (per-node min, max, sum, NaN count, and samples).',
		answerVi: 'AI agent kết nối thẳng rul-mcp v1.3.4 (12 công cụ, 20 tài nguyên nhúng sẵn gồm đủ thẻ ISA 105 opcode và 17 mô-đun stdlib) và viết cú pháp Compact .rul (giảm 68%-85% token), đạt pass@1 = 96.0% và pass@2 = 98.0% trên bộ đo Rul-50. Kỹ sư con người đặt trần quyền CapabilityMask, lược đồ dữ liệu và bài kiểm thử, rồi kiểm tra mọi tệp .rl bất kỳ lúc nào qua rul decompile --compact (mã đọc được), rul graph (Mermaid/DOT/JSON) và rul trace (min, max, tổng, số NaN và mẫu dữ liệu từng bước).'
	},
	{
		id: 'platforms-ffi-stdlib',
		questionEn: 'Which operating systems, FFI targets, and libraries does Rul v1.3.4 support?',
		questionVi: 'Rul v1.3.4 hỗ trợ những hệ điều hành, FFI và thư viện nào?',
		answerEn: 'Rul v1.3.4 compiles standalone executables and C-ABI shared libraries (.so, .dylib, .dll plus generated .h headers) across 4 native targets with zero LLVM: Linux x86_64 (with --target-cpu=native and io_uring), Linux AArch64, macOS Apple Silicon (Mach-O 64 + kqueue + ad-hoc signing), and Windows x64 (PE32+ + WSAPoll), plus wasm32 library portability and crates.io embedding (cargo install rul). It ships 17 Tier-1 stdlib modules (vec, string, str_buf, hashmap, io, http, sqlite, sqlite_stmt, group_by, slab, json_tape, http_client, ws_frame, tls, hex, base64, sha256) and 7 Tier-2 rul-ext packages (csv, zip, smtp, time_iso, openapi, redis, pg).',
		answerVi: 'Rul v1.3.4 biên dịch tệp chạy độc lập và thư viện chia sẻ C-ABI (.so, .dylib, .dll kèm file .h tự sinh) trên 4 nền tảng native không cần LLVM: Linux x86_64 (có --target-cpu=native và io_uring), Linux AArch64, macOS Apple Silicon (Mach-O 64 + kqueue + ký ad-hoc) và Windows x64 (PE32+ + WSAPoll), kèm hỗ trợ thư viện wasm32 và nhúng qua crates.io (cargo install rul). Hệ sinh thái có sẵn 17 mô-đun stdlib Tầng 1 và 7 gói rul-ext Tầng 2 (csv, zip, smtp, time_iso, openapi, redis, pg).'
	},
	{
		id: 'why-bootstrap-rust',
		questionEn: 'Why is the Rul compiler implemented in Rust, and does running Rul require Rust?',
		questionVi: 'Tại sao trình biên dịch Rul viết bằng Rust, và chạy Rul có cần cài Rust không?',
		answerEn: 'Every systems language starts with a bootstrap host compiler. Rul builds its verifier, 3-tier execution engine, and 4-target native AOT compiler in zero-dependency Rust under #![forbid(unsafe_code)] with 0 external crates. Once installed via install.sh (or cargo install rul), the standalone rul binary compiles and runs .rul/.rl projects directly without rustc, Cargo, or LLVM. You can also embed rul 1.3.4 as a Rust library crate (VerifiedProgram, ArenaZoneMap + Bloom filters, TileDecodeProvider) or call Rul compiled .so/.dylib/.dll libraries from any C-ABI host.',
		answerVi: 'Mọi ngôn ngữ hệ thống đều bắt đầu bằng một trình biên dịch khởi thủy. Rul xây dựng bộ kiểm chứng, engine 3 tầng và trình biên dịch AOT 4 hệ điều hành bằng Rust thuần có #![forbid(unsafe_code)] và 0 crate ngoài. Sau khi cài bằng install.sh (hoặc cargo install rul), binary rul độc lập tự biên dịch và chạy dự án .rul/.rl mà không cần rustc, Cargo hay LLVM. Bạn cũng có thể nhúng crate rul 1.3.4 vào ứng dụng Rust (VerifiedProgram, ArenaZoneMap + Bloom filter, TileDecodeProvider) hoặc gọi thư viện .so/.dylib/.dll của Rul từ mọi ngôn ngữ hỗ trợ C-ABI.'
	}
];

export const PRIOR_ART_MANIFEST: PriorArtEntry[] = [
	{ path: 'docs/rul_spec_v0.md', sha256: '9174ff81b429b19785646f25707034a36b4ba7b4a7964b7e04ddbc31fda9d9c6', roleEn: 'Original .rl Binary Layout & O(N) Verifier Specification (v0.1 baseline)', roleVi: 'Đặc tả bố cục nhị phân .rl & Bộ kiểm chứng O(N) gốc (bản v0.1)' },
	{ path: 'docs/WHITEPAPER_RUL_V0_1.md', sha256: '141ea3d9b348369b4e233746619fee443387e931c821fe2eb32b93f760571b98', roleEn: 'Technical Whitepaper & Empirical Evaluation (Zenodo DOI)', roleVi: 'Bài báo khoa học kỹ thuật & Đánh giá thực nghiệm (Zenodo DOI)' },
	{ path: 'docs/new_language_for_AI.md', sha256: '88043cda84b7289e9fe26f4bc3547a58b994a91b1df8774bbc206dc6dba5504d', roleEn: 'First-Principles Architectural Breakdown for AI Agents', roleVi: 'Phân tích kiến trúc nguyên lý đầu tiên cho AI Agents' },
	{ path: 'src/bytecode.rs', sha256: '3a8c780cf4181c936b303943eafa3729eba9e519cd9d55569c28f1f630f26c03', roleEn: '64B RulHeader, 16B ArenaDescriptor, ProofEntry & 128-bit NodeFrame', roleVi: 'Định nghĩa RulHeader 64B, ArenaDescriptor 16B, ProofEntry & NodeFrame 128-bit' },
	{ path: 'src/verifier.rs', sha256: 'feaa5ae7e94b2bede64772d1ce595286bed35ac2afc9be9b571836813a4eb11b', roleEn: 'Single-Pass O(N) Linear Static Verifier (~5.78 ns/node)', roleVi: 'Bộ kiểm chứng tĩnh tuyến tính 1 lượt O(N) (~5.78 ns/node)' },
	{ path: 'src/engine.rs', sha256: '8037e2f718dc24d372a67111d9a6c5481ade4ff55a62d1b315b35c9ccf879bcf', roleEn: '3-Tier Execution Engine, L1-Tile Fuser, ZoneMap & White-Box Tracer', roleVi: 'Engine thực thi 3 tầng, hợp nhất L1-Tile, ZoneMap & White-Box Tracer' },
	{ path: 'src/aot.rs', sha256: 'fe8eddae822fae0df6ea751aaa7919fc81675a7c169d2aadb4c3b9e6f05f27ac', roleEn: 'Zero-LLVM Linux x86_64 AVX2 ELF64 Compiler (~6.4 us)', roleVi: 'Trình biên dịch mã máy Linux x86_64 AVX2 ELF64 không LLVM (~6.4 us)' },
	{ path: 'src/mcp.rs', sha256: 'c58faa2f0ac626412a6c8ef00ae67dabc85b863f4c0ba73c3e16a0ff909a91c6', roleEn: 'In-Memory stdio JSON-RPC 2.0 Model Context Protocol Server', roleVi: 'Máy chủ giao thức Model Context Protocol (JSON-RPC 2.0 qua stdio)' }
];
