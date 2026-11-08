import type { FaqItem, MilestoneSpec, PriorArtEntry } from '#lib/types/rul.js';

export const SITE_META = {
	name: 'Rul (.rl)',
	canonicalBase: 'https://rul-lang.org',
	githubRepo: 'https://github.com/rul-lang/rul',
	discordPath: '/discord',
	discordCanonicalUrl: 'https://rul-lang.org/discord',
	discordInviteUrl: 'https://discord.gg/esEdXcz4Py',
	githubReleasesApi: 'https://api.github.com/repos/rul-lang/rul/releases/latest',
	githubTagsApi: 'https://api.github.com/repos/rul-lang/rul/tags?per_page=1',
	defaultVersion: '0.4.0',
	defaultTag: 'v0.4.0',
	doi: '10.5281/zenodo.23722094',
	doiUrl: 'https://doi.org/10.5281/zenodo.23722094',
	organizationName: 'Rul Core Architecture Team',
	datePublished: '2026-10-28',
	license: 'MIT OR Apache-2.0',
	installCommand: 'curl -fsSL https://raw.githubusercontent.com/rul-lang/rul/main/install.sh | sh',
	cargoInstallCommand: 'cargo install --git https://github.com/rul-lang/rul --bins --force'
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
		id: 'baseline-v0.4',
		version: 'v0.1.0 → v0.4.0',
		status: 'shipped',
		timeframeEn: 'Shipped Production Baseline',
		timeframeVi: 'Đã Phát Hành (Nền Tảng Sản Xuất)',
		titleEn: '29-Opcode Columnar SSA-DAG Core, White-Box Tracer & Linear-Scan AVX2 ELF64 AOT',
		titleVi: 'Lõi SSA-DAG Dữ Liệu Cột 29 Opcode, White-Box Tracer & Trình Biên Dịch AVX2 ELF64 AOT',
		summaryEn: 'Proved the 16-byte binary instruction format, single-pass O(N) verifier (~5.8 ns/node), 3-tier execution engine, rul-mcp server, and zero-LLVM native Linux ELF64 compiler (~6.4 µs) on real hardware.',
		summaryVi: 'Chứng minh thực nghiệm khung lệnh nhị phân 16-byte, bộ kiểm chứng O(N) 1 lượt (~5.8 ns/node), engine 3 tầng, máy chủ rul-mcp và trình biên dịch mã máy Linux ELF64 không cần LLVM (~6.4 µs).',
		bulletsEn: [
			'64-byte RulHeader, 16-byte ArenaDescriptor, 16-byte ProofEntry, and 16-byte NodeFrame across 29 opcodes.',
			'Lossless .rls <-> .rl symbolic assembler, standalone rul CLI, rul-bench, and 6-tool rul-mcp server.',
			'Linear-scan YMM register allocator (ymm2..ymm13) achieving 51.53 GB/s (4.72x over C) on 80 MB arrays.'
		],
		bulletsVi: [
			'RulHeader 64-byte, ArenaDescriptor 16-byte, ProofEntry 16-byte và NodeFrame 16-byte với 29 opcode.',
			'Bộ dịch hai chiều không suy hao .rls <-> .rl, công cụ dòng lệnh rul, rul-bench và máy chủ rul-mcp 6 công cụ.',
			'Bộ cấp phát thanh ghi YMM quét tuyến tính (ymm2..ymm13) đạt băng thông 51.53 GB/s (nhanh hơn C 4.72 lần).'
		]
	},
	{
		id: 'milestone-1-v0.5',
		version: 'v0.5',
		status: 'active',
		timeframeEn: 'Milestone 1 (Months 1–2)',
		timeframeVi: 'Cột Mốc 1 (Tháng 1–2)',
		titleEn: 'General-Purpose Control Flow, Functions & Composite Data Types',
		titleVi: 'Luồng Điều Khiển Đa Dụng, Hàm Mô-đun & Kiểu Dữ Liệu Phức Hợp',
		summaryEn: 'Expand the 16-byte instruction set beyond numeric arrays to support general scalars, structs, enums, UTF-8 strings, hash maps, conditional branches, and termination-proven loops.',
		summaryVi: 'Mở rộng tập lệnh 16-byte vượt khỏi mảng số học để hỗ trợ số nguyên, struct, enum, chuỗi UTF-8, bảng băm, rẽ nhánh và vòng lặp có chứng chỉ dừng.',
		bulletsEn: [
			'First-class i64, i32, u8, f32, fixed-layout structs, algebraic tagged unions, validated UTF-8 strings, and arena hash maps.',
			'SelectBranch: conditional branching requiring both branches to merge at an identical memory version state (checked in O(1)).',
			'RegionLoop & Call: bounded loops with ProofEntry termination fuel/variant witnesses and modular functions verified without whole-program inlining.'
		],
		bulletsVi: [
			'Hỗ trợ trực tiếp i64, i32, u8, f32, struct cố định, enum đại số, chuỗi UTF-8 hợp lệ và bảng băm trên Arena.',
			'SelectBranch: rẽ nhánh điều kiện bắt buộc hai nhánh hội tụ về cùng trạng thái phiên bản bộ nhớ (kiểm tra trong O(1)).',
			'RegionLoop & Call: vòng lặp kèm chứng chỉ dừng trong ProofEntry và bảng hàm mô-đun kiểm chứng độc lập không cần inline toàn chương trình.'
		]
	},
	{
		id: 'milestone-2-v0.6-v0.7',
		version: 'v0.6 – v0.7',
		status: 'planned',
		timeframeEn: 'Milestone 2 (Months 2–3)',
		timeframeVi: 'Cột Mốc 2 (Tháng 2–3)',
		titleEn: 'Rust-Grade Heap Ownership & Struct Lifetimes in O(N) Time',
		titleVi: 'Quyền Sở Hữu Heap & Vòng Đời Struct Cỡ Rust Trong Thời Gian O(N)',
		summaryEn: 'Generalize 32-bit TokenOp versions and 16-byte ProofEntry witnesses from flat arrays to region-based heap allocations and struct field borrows.',
		summaryVi: 'Tổng quát hóa token phiên bản 32-bit TokenOp và bảng ProofEntry 16-byte từ mảng phẳng sang cấp phát vùng nhớ Heap (Region) và mượn trường struct.',
		bulletsEn: [
			'Deterministic region heap allocation and deallocation tied to linear ownership tokens with zero GC and zero malloc/free fragmentation.',
			'Sidecar ProofEntry witnesses for disjoint struct field mutations and zero-copy sub-slice lifetimes checked in O(1) per instruction.',
			'Full protection against use-after-free, double-free, and aliasing without multi-second borrow-checker constraint solving.'
		],
		bulletsVi: [
			'Cấp phát và giải phóng vùng nhớ Heap tất định gắn liền với token sở hữu tuyến tính, không cần GC và không phân mảnh malloc/free.',
			'Chứng chỉ ProofEntry cho phép ghi đồng thời các trường struct tách biệt và kiểm tra vòng đời lát cắt zero-copy trong O(1).',
			'Chống tuyệt đối lỗi use-after-free, double-free và aliasing mà không tốn hàng giây giải hệ phương trình như Borrow Checker của rustc.'
		]
	},
	{
		id: 'milestone-3-v0.8-v0.9',
		version: 'v0.8 – v0.9',
		status: 'planned',
		timeframeEn: 'Milestone 3 (Months 4–5)',
		timeframeVi: 'Cột Mốc 3 (Tháng 4–5)',
		titleEn: 'Go-Style Deterministic Concurrency & Capability-Gated OS I/O',
		titleVi: 'Đồng Thời Định Tính Kiểu Go & Hệ Thống I/O Kiểm Soát Bằng CapabilityMask',
		summaryEn: 'Introduce lightweight tasks, ownership-transferring channels, and fine-grained header capability bits governing file, network, and process syscalls.',
		summaryVi: 'Bổ sung tác vụ nhẹ (tasks), kênh truyền chuyển giao quyền sở hữu (channels) và mặt nạ quyền hạn phần cứng chi tiết cho syscall tệp, mạng và tiến trình.',
		bulletsEn: [
			'Sending a buffer over a typed channel performs an AffineConsume on the sender token and transfers ownership to the receiver — preventing data races at load time without a GC.',
			'Extend 64-bit RulHeader.capability_mask to gate filesystem reads/writes, network sockets, timers, and subprocesses.',
			'A .rl binary with CAP_NONE (0x0) is mathematically blocked from making any network or disk call before execution starts.'
		],
		bulletsVi: [
			'Gửi bộ đệm qua channel sẽ tiêu thụ token của bên gửi (AffineConsume) và chuyển quyền sở hữu sang bên nhận — triệt tiêu data race ngay lúc nạp mà không cần GC.',
			'Mở rộng RulHeader.capability_mask 64-bit để kiểm soát đọc/ghi file, socket mạng, bộ đếm thời gian và tiến trình con.',
			'File .rl có CAP_NONE (0x0) bị khóa chặt về mặt toán học khỏi mọi lời gọi mạng hoặc ổ cứng trước khi chương trình kịp chạy.'
		]
	},
	{
		id: 'milestone-4-v1.0',
		version: 'v1.0',
		status: 'planned',
		timeframeEn: 'Milestone 4 (Month 6)',
		timeframeVi: 'Cột Mốc 4 (Tháng 6)',
		titleEn: 'Multi-Architecture Native Backends (x86_64, ARM64, WASI) & Formal Soundness Proofs',
		titleVi: 'Trình Biên Dịch Mã Máy Đa Kiến Trúc (x86_64, ARM64, WASI) & Chứng Minh Hình Thức Kani',
		summaryEn: 'Emit standalone executables across Linux, macOS, Windows, and WebAssembly without LLVM, backed by Kani model checking and a 50-program v1.0 conformance suite.',
		summaryVi: 'Phát sinh file thực thi độc lập trên Linux, macOS, Windows và WebAssembly không cần LLVM, được bảo chứng bởi kiểm chứng mô hình Kani và bộ 50 bài test chuẩn v1.0.',
		bulletsEn: [
			'Zero-LLVM native code generation for x86_64 and AArch64 (ARM64) across Linux, macOS, and Windows, plus deterministic WASI modules.',
			'Bounded model-checking proofs (Kani) and continuous differential fuzzing across the binary decoder, O(N) verifier, and native codegen.',
			'Frozen .rl v1.0 binary specification and public 50-program conformance test suite.'
		],
		bulletsVi: [
			'Sinh mã máy trực tiếp không cần LLVM cho x86_64 và AArch64 (ARM64) trên Linux, macOS, Windows cùng mô-đun WebAssembly (WASI).',
			'Chứng minh tính đúng đắn bằng Kani model-checking và kiểm thử đối chiếu liên tục (differential fuzzing) trên toàn bộ trình giải mã, verifier và AOT.',
			'Đóng băng đặc tả nhị phân .rl v1.0 và công bố bộ 50 chương trình kiểm chuẩn chính thức.'
		]
	}
];

export const AEO_FAQS: FaqItem[] = [
	{
		id: 'what-is-rul',
		questionEn: 'What is Rul (.rl) and why does it use a 16-byte binary format instead of human text?',
		questionVi: 'Rul (.rl) là gì và vì sao nó dùng khung nhị phân 16-byte thay vì chữ viết của con người?',
		answerEn: 'AI thinks in numbers and CPUs run binary — yet languages like C, Go, and Rust force AI to type out thousands of human words and wait seconds for a compiler (rustc/LLVM) to translate that text back into binary. Rul (.rl) deletes the human text middleman: AI agents emit fixed 16-byte (128-bit) binary bricks carrying the Algorithm, CPU Schedule, and Memory Safety Ticket up front — eliminating text parsing (0 ms) and compiling standalone Linux ELF64 executables in ~6.4 µs.',
		answerVi: 'AI suy nghĩ bằng con số và chip CPU chạy bằng nhị phân — nhưng các ngôn ngữ cũ như C, Go, Rust lại bắt AI phải gõ hàng nghìn chữ cái của con người rồi chờ trình biên dịch (rustc/LLVM) tốn hàng giây dịch ngược lại thành nhị phân. Rul (.rl) xóa bỏ hoàn toàn khâu trung gian văn bản đó: AI đúc thẳng các viên gạch nhị phân 16-byte (128-bit) gắn sẵn Thuật toán, Lịch trình CPU và Vé an toàn bộ nhớ — loại bỏ 100% thời gian đọc chữ (0 ms) và đóng gói ra file thực thi Linux ELF64 độc lập chỉ trong ~6.4 µs.'
	},
	{
		id: 'how-memory-safety-works',
		questionEn: 'How does Rul verify Rust-grade memory safety in ~5.8 ns per instruction without a slow borrow checker?',
		questionVi: 'Làm thế nào Rul kiểm tra an toàn bộ nhớ cỡ Rust chỉ trong ~5.8 ns mỗi lệnh mà không cần Borrow Checker chậm chạp?',
		answerEn: 'Think of every memory buffer (Arena) as a room with a numbered version ticket starting at version 1. Multiple instructions can read version 1 at the same time using a shared ReadLease (0b01). When an instruction modifies the buffer in-place via AffineConsume (0b10), it checks that the buffer is mutable and bumps the room to version 2. Any later instruction holding a stale version 1 ticket is rejected at the door in O(1) time during a single forward pass (~5.78 ns/node) — no multi-second borrow-checker solver required.',
		answerVi: 'Hãy hình dung mỗi vùng nhớ (Arena) như một căn phòng có vé đánh số phiên bản bắt đầu từ bản số 1. Nhiều lệnh có thể cùng đọc bản số 1 qua vé đọc chung ReadLease (0b01). Ngay khi có một lệnh sửa dữ liệu tại chỗ bằng AffineConsume (0b10), nó kiểm tra quyền sửa và nâng căn phòng lên bản số 2. Mọi lệnh phía sau còn cầm vé bản số 1 cũ sẽ bị chặn ngay ở cửa chỉ trong một lượt quét duy nhất (~5.78 ns/lệnh) — đạt độ an toàn của Rust mà không tốn hàng giây giải phương trình như Borrow Checker.'
	},
	{
		id: 'why-not-black-box',
		questionEn: 'If humans do not write .rl binary files by hand, how do engineering teams debug and maintain Rul systems?',
		questionVi: 'Nếu con người không tự gõ mã nhị phân .rl, đội ngũ kỹ sư kiểm soát, debug và bảo trì hệ thống Rul bằng cách nào?',
		answerEn: 'Humans stay 100% in control without typing binary — just as doctors read X-rays without drawing them by hand: (1) Humans set the rules up front — engineers define data schemas (ArenaDescriptor), hardware permission switches (64-bit CapabilityMask), and acceptance checks (AssertContract), while AI regenerates the verified .rl binary in microseconds; (2) Instant readable text via `rul decompile` converts any .rl file back into symbolic .rls assembly; (3) X-ray inspection via `rul trace` prints the exact min, max, sum, NaN/Inf count, and sample[0..4] values at every instruction step.',
		answerVi: 'Con người nắm 100% quyền kiểm soát mà không cần tự gõ nhị phân — giống như bác sĩ đọc phim X-quang mà không cần tự vẽ bằng tay: (1) Con người đặt luật ở đầu vào — kỹ sư thiết lập khung dữ liệu (ArenaDescriptor), công tắc quyền phần cứng (CapabilityMask 64-bit) và điều kiện nghiệm thu (AssertContract), còn AI đúc lại file .rl chỉ trong vài micro-giây; (2) Xem lại dạng chữ tức thì qua lệnh `rul decompile` chuyển file .rl sang mã .rls dễ đọc; (3) Chụp X-quang từng bước qua lệnh `rul trace` in rõ giá trị nhỏ nhất, lớn nhất, tổng, số lỗi NaN/Inf và 4 phần tử mẫu tại mọi bước lệnh.'
	},
	{
		id: 'why-written-in-rust',
		questionEn: 'Why is the Rul toolchain implemented in Rust if Rul is designed to replace human text languages for AI agents?',
		questionVi: 'Tại sao bộ công cụ Rul lại được viết bằng Rust nếu Rul sinh ra để thay thế các ngôn ngữ văn bản cho AI?',
		answerEn: 'Every new systems language requires an initial host language for its bootstrap compiler — just as the first C compiler was written in assembly and the first Rust compiler was written in OCaml. We built the Rul verifier, 3-tier execution engine, and native ELF64 compiler in dependency-free Rust under #![forbid(unsafe_code)]. Once the standalone `rul` binary is installed, users and AI agents verify, compile, and run .rl programs directly without needing rustc, Cargo, or LLVM.',
		answerVi: 'Mọi ngôn ngữ hệ thống mới đều cần một ngôn ngữ máy chủ ban đầu để viết trình biên dịch khởi thủy — giống như trình biên dịch C đầu tiên được viết bằng hợp ngữ và trình biên dịch Rust đầu tiên được viết bằng OCaml. Chúng tôi xây dựng bộ kiểm chứng, engine thực thi 3 tầng và trình biên dịch ELF64 của Rul bằng Rust thuần không phụ thuộc ngoài với chốt chặn #![forbid(unsafe_code)]. Khi đã cài file thực thi độc lập `rul`, người dùng và AI biên dịch và chạy thẳng các chương trình .rl mà không cần đến rustc, Cargo hay LLVM.'
	},
	{
		id: 'benchmark-speedup',
		questionEn: 'How does Rul achieve 51.53 GB/s (4.72x faster than hand-written C) by mutating a single byte?',
		questionVi: 'Làm sao Rul đạt tốc độ 51.53 GB/s (nhanh hơn C viết tay 4.72 lần) chỉ bằng cách đổi đúng 1 byte?',
		answerEn: 'In Rul, hardware scheduling (Byte 2: schedule_hint) is orthogonal to algorithm logic (Byte 0: opcode). On an 80 MB (10,000,000 f64) filter-square-sum pipeline, single-core Rul (`0x11 SimdStream`) fuses all operations into 1,024-element L1-cache tiles in AVX2 YMM registers, running in 5.91 ms vs. 7.32 ms for hand-written 8-accumulator C (1.24x faster). Mutating Byte 2 from 0x11 to 0x12 (`MultiCore`) parallelizes those L1 tiles across all CPU cores (3.19 ms, 2.29x), and enabling `ArenaZoneMap` block min/max metadata skips cold tiles in O(1) to finish in 1.55 ms (51.53 GB/s, 4.72x faster than 1-core C and 45.51x faster than imperative AoS).',
		answerVi: 'Trong Rul, lịch trình phần cứng (Byte 2: schedule_hint) tách biệt hoàn toàn với thuật toán (Byte 0: opcode). Trên bài toán lọc-bình phương-cộng dồn mảng 80 MB (10 triệu số f64), Rul đơn nhân (`0x11 SimdStream`) hợp nhất toàn bộ phép toán vào các khối đệm L1 1.024 phần tử trên thanh ghi AVX2 YMM, hoàn thành trong 5.91 ms so với 7.32 ms của C 8-accumulator viết tay (nhanh hơn 1.24x). Chỉ cần đổi Byte 2 từ 0x11 sang 0x12 (`MultiCore`), các khối L1 được chạy song song trên toàn bộ nhân CPU (3.19 ms, nhanh hơn 2.29x); khi bật thêm siêu dữ liệu `ArenaZoneMap`, các khối không thỏa điều kiện lọc được bỏ qua trong O(1), rút thời gian xuống còn 1.55 ms (51.53 GB/s — nhanh hơn 4.72x so với C đơn nhân và 45.51x so với AoS truyền thống).'
	},
	{
		id: 'v1-roadmap',
		questionEn: 'Can Rul replace Rust and Go for general-purpose backend and systems software?',
		questionVi: 'Rul có thể thay thế Rust và Go cho phần mềm hệ thống và backend đa dụng không?',
		answerEn: 'Yes — that is the exact target of the four-milestone v1.0 roadmap: Milestone 1 (v0.5) adds i64/i32/u8/f32, structs, tagged unions, UTF-8 strings, hash maps, O(1)-verified SelectBranch conditionals, and termination-proven RegionLoop iteration; Milestone 2 (v0.6–0.7) extends TokenOp and ProofEntry to region-based heap allocations and struct field borrows; Milestone 3 (v0.8–0.9) introduces Go-style lightweight tasks and ownership-transferring channels plus fine-grained CapabilityMask OS syscalls; Milestone 4 (v1.0) delivers zero-LLVM native backends for x86_64, ARM64, and WASI backed by Kani formal soundness proofs.',
		answerVi: 'Có — đó chính là mục tiêu của lộ trình 4 cột mốc tiến tới v1.0: Cột mốc 1 (v0.5) bổ sung i64/i32/u8/f32, struct, enum, chuỗi UTF-8, hash map, rẽ nhánh SelectBranch kiểm chứng O(1) và vòng lặp RegionLoop có chứng chỉ dừng; Cột mốc 2 (v0.6–0.7) mở rộng TokenOp và ProofEntry sang cấp phát vùng nhớ Heap (Region) và mượn trường struct; Cột mốc 3 (v0.8–0.9) đưa vào tác vụ nhẹ và channel chuyển giao quyền sở hữu kiểu Go cùng syscall hệ điều hành kiểm soát bởi CapabilityMask; Cột mốc 4 (v1.0) cung cấp trình biên dịch mã máy trực tiếp không cần LLVM cho x86_64, ARM64 và WASI được bảo chứng bởi chứng minh hình thức Kani.'
	}
];

export const PRIOR_ART_MANIFEST: PriorArtEntry[] = [
	{ path: 'docs/rul_spec_v0.md', sha256: '9174ff81b429b19785646f25707034a36b4ba7b4a7964b7e04ddbc31fda9d9c6', roleEn: 'Official .rl Binary Layout & O(N) Verifier Specification', roleVi: 'Đặc tả cấu trúc nhị phân .rl & Bộ kiểm chứng O(N)' },
	{ path: 'docs/WHITEPAPER_RUL_V0_1.md', sha256: '141ea3d9b348369b4e233746619fee443387e931c821fe2eb32b93f760571b98', roleEn: 'Technical Whitepaper & Empirical Evaluation (Zenodo DOI)', roleVi: 'Bài báo khoa học kỹ thuật & Đánh giá thực nghiệm (Zenodo DOI)' },
	{ path: 'docs/new_language_for_AI.md', sha256: '88043cda84b7289e9fe26f4bc3547a58b994a91b1df8774bbc206dc6dba5504d', roleEn: 'First-Principles Architectural Breakdown for AI Agents', roleVi: 'Phân tích kiến trúc nguyên lý đầu tiên cho AI Agents' },
	{ path: 'src/bytecode.rs', sha256: '3a8c780cf4181c936b303943eafa3729eba9e519cd9d55569c28f1f630f26c03', roleEn: '64B RulHeader, 16B ArenaDescriptor, ProofEntry & 128-bit NodeFrame', roleVi: 'Định nghĩa RulHeader 64B, ArenaDescriptor 16B, ProofEntry & NodeFrame 128-bit' },
	{ path: 'src/verifier.rs', sha256: 'feaa5ae7e94b2bede64772d1ce595286bed35ac2afc9be9b571836813a4eb11b', roleEn: 'Single-Pass O(N) Linear Static Verifier (~5.78 ns/node)', roleVi: 'Bộ kiểm chứng tĩnh tuyến tính 1 lượt O(N) (~5.78 ns/node)' },
	{ path: 'src/engine.rs', sha256: '8037e2f718dc24d372a67111d9a6c5481ade4ff55a62d1b315b35c9ccf879bcf', roleEn: '3-Tier Execution Engine, L1-Tile Fuser, ZoneMap & White-Box Tracer', roleVi: 'Engine thực thi 3 tầng, hợp nhất L1-Tile, ZoneMap & White-Box Tracer' },
	{ path: 'src/aot.rs', sha256: 'fe8eddae822fae0df6ea751aaa7919fc81675a7c169d2aadb4c3b9e6f05f27ac', roleEn: 'Zero-LLVM Linux x86_64 AVX2 ELF64 Compiler (~6.4 µs)', roleVi: 'Trình biên dịch mã máy Linux x86_64 AVX2 ELF64 không cần LLVM (~6.4 µs)' },
	{ path: 'src/mcp.rs', sha256: 'c58faa2f0ac626412a6c8ef00ae67dabc85b863f4c0ba73c3e16a0ff909a91c6', roleEn: 'In-Memory stdio JSON-RPC 2.0 Model Context Protocol Server', roleVi: 'Máy chủ giao thức Model Context Protocol (JSON-RPC 2.0 qua stdio)' }
];
