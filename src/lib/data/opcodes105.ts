import type {
	BinarySectionField,
	CapabilityBitSpec,
	KaniProofSpec,
	OpcodeCategory105,
	OpcodeSpec,
	ProofRuleSpec
} from '#lib/types/rul.js';

export const RUL_HEADER_64B_FIELDS: BinarySectionField[] = [
	{
		offset: '0..8',
		field: 'magic',
		type: '[u8; 8]',
		descEn: 'Canonical magic signature: b"RUL\\x00\\x01\\x00\\x00\\x00" (v1.0 frozen) or minor=1 (v1.1 RLFX/RLFF v2/FuncProofBase)',
		descVi: 'Chữ ký chuẩn: b"RUL\\x00\\x01\\x00\\x00\\x00" (v1.0 đóng băng) hoặc minor=1 (v1.1 RLFX/RLFF v2/FuncProofBase)'
	},
	{
		offset: '8..16',
		field: 'graph_hash',
		type: 'u64',
		descEn: '64-bit FNV-1a integrity hash over Arena, Proof, Node, and domain-separated Section 5a-5d payloads',
		descVi: 'Mã băm toàn vẹn FNV-1a 64-bit trên bảng Arena, Proof, Node và các phần mở rộng 5a-5d'
	},
	{
		offset: '16..24',
		field: 'capability_mask',
		type: 'u64',
		descEn: 'Least-privilege sandbox bitmask: 0x00 CAP_NONE up to 0x400 CAP_FFI (12 hardware & OS permission bits)',
		descVi: 'Mặt nạ quyền tối thiểu: từ 0x00 CAP_NONE đến 0x400 CAP_FFI (12 bit quyền phần cứng và OS)'
	},
	{
		offset: '24..28',
		field: 'arena_count',
		type: 'u32',
		descEn: 'Number of 16-byte ArenaDescriptor entries (max 1,000,000)',
		descVi: 'Số mục khai báo ArenaDescriptor 16-byte (tối đa 1.000.000)'
	},
	{
		offset: '28..32',
		field: 'proof_count',
		type: 'u32',
		descEn: 'Number of 16-byte ProofEntry records across 14 ProofRuleKinds (max 1,000,000)',
		descVi: 'Số bản ghi ProofEntry 16-byte thuộc 14 loại ProofRuleKind (tối đa 1.000.000)'
	},
	{
		offset: '32..36',
		field: 'node_count',
		type: 'u32',
		descEn: 'Number of 128-bit (16-byte) NodeFrame instructions (max 1,000,000)',
		descVi: 'Số khung lệnh NodeFrame 128-bit (16-byte, tối đa 1.000.000)'
	},
	{
		offset: '36..40',
		field: 'output_node',
		type: 'u32',
		descEn: '0-based index of the primary output SSA node or entry Func node',
		descVi: 'Chỉ số (từ 0) của node SSA đầu ra chính hoặc hàm Func khởi chạy'
	},
	{
		offset: '40..44',
		field: 'const_data_bytes',
		type: 'u32',
		descEn: 'Section 5a read-only constant data payload length (max 8 MiB, W^X PF_R)',
		descVi: 'Độ dài dữ liệu hằng chỉ đọc Section 5a const_data (tối đa 8 MiB, W^X PF_R)'
	},
	{
		offset: '44..48',
		field: 'link_meta_bytes',
		type: 'u32',
		descEn: 'Section 5b RLMK v1 module export/import symbol table length (max 2 MiB)',
		descVi: 'Độ dài bảng ký hiệu liên kết mô-đun Section 5b RLMK v1 (tối đa 2 MiB)'
	},
	{
		offset: '48..52',
		field: 'ffi_meta_bytes',
		type: 'u32',
		descEn: 'Section 5c RLFF v1/v2 C-ABI foreign function import table length (max 2 MiB)',
		descVi: 'Độ dài bảng nhập hàm C-ABI Section 5c RLFF v1/v2 (tối đa 2 MiB)'
	},
	{
		offset: '52..56',
		field: 'export_meta_bytes',
		type: 'u32',
		descEn: 'Section 5d RLFX v1 C-ABI shared library export table length (.so/.dylib/.dll, minor=1, max 2 MiB)',
		descVi: 'Độ dài bảng xuất thư viện chia sẻ C-ABI Section 5d RLFX v1 (.so/.dylib/.dll, minor=1, tối đa 2 MiB)'
	},
	{
		offset: '56..64',
		field: 'reserved',
		type: '[u8; 8]',
		descEn: 'Zero-filled padding aligning RulHeader to a 64-byte cache line (non-zero fails closed)',
		descVi: 'Đệm toàn 0 căn chỉnh RulHeader đúng 64-byte cache line (khác 0 bị từ chối ngay)'
	}
];

export const ARENA_DESCRIPTOR_16B_FIELDS: BinarySectionField[] = [
	{
		offset: '0..4',
		field: 'arena_id',
		type: 'u32',
		descEn: 'Dense columnar Arena identifier (0 .. arena_count - 1)',
		descVi: 'Định danh cột Arena liên tiếp (0 .. arena_count - 1)'
	},
	{
		offset: '4..8',
		field: 'element_count',
		type: 'u32',
		descEn: 'Homogeneous column element count (Shape Length)',
		descVi: 'Số phần tử đồng nhất của cột (Chiều dài Shape)'
	},
	{
		offset: '8',
		field: 'type_lane',
		type: 'u8',
		descEn: 'Element type (F64/I64/Mask/U8) and SIMD width (1/4/8 lanes)',
		descVi: 'Kiểu phần tử (F64/I64/Mask/U8) và độ rộng làn SIMD (1/4/8 làn)'
	},
	{
		offset: '9',
		field: 'mutability',
		type: 'u8',
		descEn: '0 = Immutable Input | 1 = Linear Mutable Arena',
		descVi: '0 = Đầu vào bất biến | 1 = Vùng khả biến tuyến tính'
	},
	{
		offset: '10..12',
		field: 'alignment',
		type: 'u16',
		descEn: 'Byte alignment requirement (64 bytes for cache line / SIMD)',
		descVi: 'Yêu cầu căn chỉnh bộ nhớ (64 byte cho cache line / SIMD)'
	},
	{
		offset: '12..16',
		field: 'initial_version',
		type: 'u32',
		descEn: 'Initial AffineToken version (u16 lower bits, starts at 1)',
		descVi: 'Phiên bản AffineToken khởi tạo (16 bit thấp, bắt đầu từ 1)'
	}
];

export const PROOF_ENTRY_16B_FIELDS: BinarySectionField[] = [
	{
		offset: '0..2',
		field: 'rule_kind',
		type: 'u16',
		descEn: '1..=13 frozen v1.0 ProofRuleKinds + 14 FuncProofBase (v1.1 per-function proof window)',
		descVi: '1..=13 loại ProofRuleKind đóng băng v1.0 + 14 FuncProofBase (cửa sổ chứng chỉ theo hàm v1.1)'
	},
	{
		offset: '2..4',
		field: 'target_arena',
		type: 'u16',
		descEn: 'Target Arena, Region slot, Func ID, Segment ID, or Channel slot',
		descVi: 'Chỉ số Arena, Region slot, Func ID, Segment ID hoặc Channel slot đích'
	},
	{
		offset: '4..8',
		field: 'bound_lo',
		type: 'u32',
		descEn: 'Lower bound, arity, min_len, byte offset, channel capacity, or proof_base',
		descVi: 'Cận dưới, số tham số, min_len, vị trí byte, sức chứa kênh hoặc proof_base'
	},
	{
		offset: '8..12',
		field: 'bound_hi',
		type: 'u32',
		descEn: 'Upper bound, max_len, max_iters, packed param types, or window_len',
		descVi: 'Cận trên, max_len, số vòng lặp tối đa, kiểu tham số hoặc window_len'
	},
	{
		offset: '12..16',
		field: 'witness_node',
		type: 'u32',
		descEn: 'Witness node index, return/element metadata, or post typestate',
		descVi: 'Chỉ số node nhân chứng, siêu dữ liệu kiểu trả về hoặc trạng thái typestate sau'
	}
];

export const PROOF_RULES_14: ProofRuleSpec[] = [
	{ id: 1, name: 'SliceBounds', directive: 'rule=slice_bounds', since: 'v0.1', purposeEn: 'Proves ArenaSlice [lo..hi] stays inside target arena length.' },
	{ id: 2, name: 'GatherIndexInBounds', directive: 'rule=gather_bounds', since: 'v0.3', purposeEn: 'Certifies Gather index column stays below target arena length.' },
	{ id: 3, name: 'BlockSig', directive: 'rule=block_sig', since: 'v0.5', purposeEn: 'Declares structured block arena version transition and optional scalar result.' },
	{ id: 4, name: 'LoopBound', directive: 'rule=loop_bound', since: 'v0.5', purposeEn: 'Caps Loop back-edge iterations (1..=1,000,000) when CAP_DIVERGE is unset.' },
	{ id: 5, name: 'FuncSig', directive: 'rule=func_sig', since: 'v0.5', purposeEn: 'Declares function arity (0..=4), parameter types, and return type.' },
	{ id: 6, name: 'RegionDecl', directive: 'rule=region_decl', since: 'v0.5', purposeEn: 'Declares bounded growable region slot (0..63, up to 256 MiB, plain/input/output).' },
	{ id: 7, name: 'RegionIndexInBounds', directive: 'rule=region_index_in_bounds', since: 'v0.5', purposeEn: 'Elides runtime bounds check on RegionLoad/RegionStore when hi <= min_len.' },
	{ id: 8, name: 'FuncRegionEffect', directive: 'rule=func_region_effect', since: 'v0.6', purposeEn: 'Frame-rule region footprint and Owned/Leased/Moved typestate transition.' },
	{ id: 9, name: 'ConstDataSeg', directive: 'data seg', since: 'v0.6', purposeEn: 'Maps read-only Section 5a byte slice for ConstDataLen and ConstDataLoad.' },
	{ id: 10, name: 'ConstDataInBounds', directive: 'rule=const_data_in_bounds', since: 'v0.6', purposeEn: 'Elides bounds check on ConstDataLoad when offset < hi <= seg_len.' },
	{ id: 11, name: 'BrTableSpec', directive: 'br_table', since: 'v0.6', purposeEn: 'Defines dense switch target depths stored in Section 5a.' },
	{ id: 12, name: 'CallTable', directive: 'call_table', since: 'v0.6', purposeEn: 'Declares typed indirect-call table sharing identical FuncSig and effects.' },
	{ id: 13, name: 'ChanDecl', directive: 'chan', since: 'v0.8', purposeEn: 'Declares bounded MPMC scalar or linear-Region channel (capacity 1..=65,536).' },
	{ id: 14, name: 'FuncProofBase', directive: 'rule=func_proof_base', since: 'v1.1', purposeEn: 'Binds a per-function proof window (1..=255) scaling linked modules past 1,000 proofs.' }
];

export const CAPABILITY_BITS_12: CapabilityBitSpec[] = [
	{ hex: '0x000', name: 'CAP_NONE', scopeEn: 'Pure compute sandbox: zero network, zero disk, zero unbounded loops; enables StaticCostSummary.' },
	{ hex: '0x001', name: 'CAP_NET_RING', scopeEn: 'Hardware NIC ring output (RingEnqueue).' },
	{ hex: '0x002', name: 'CAP_STORAGE_DMA', scopeEn: 'Direct storage DMA reservation bit.' },
	{ hex: '0x004', name: 'CAP_GPU_DISPATCH', scopeEn: 'Heterogeneous GPU/NPU dispatch reservation bit.' },
	{ hex: '0x008', name: 'CAP_DIVERGE', scopeEn: 'Permits unbounded Loop, recursion, blocking channels, and worker joins.' },
	{ hex: '0x010', name: 'CAP_FS_READ', scopeEn: 'Read-only filesystem syscalls (SysOpenAt read modes, SysRead, SysStat, SysClose).' },
	{ hex: '0x020', name: 'CAP_FS_WRITE', scopeEn: 'Mutating filesystem syscalls (SysOpenAt write modes, SysWrite, SysClose).' },
	{ hex: '0x040', name: 'CAP_NET', scopeEn: 'TCP/UDP sockets, epoll/kqueue/WSAPoll/io_uring multiplexing, and SysEventfd.' },
	{ hex: '0x080', name: 'CAP_CLOCK', scopeEn: 'OS realtime and monotonic clock reads (vDSO fast path on Linux).' },
	{ hex: '0x100', name: 'CAP_STDIO', scopeEn: 'Standard streams (fd 0/1/2), CLI args (SysArgc/SysArgv), and clean SysExit(0..=63).' },
	{ hex: '0x200', name: 'CAP_TASK', scopeEn: 'Bounded MPMC channels and share-nothing 1:1 OS worker threads (TaskSpawn/TaskJoin).' },
	{ hex: '0x400', name: 'CAP_FFI', scopeEn: 'Bounds- and typestate-checked C ABI foreign calls (FfiBuf, FfiCall, worker_safe TLS).' }
];

export const KANI_PROOFS_9: KaniProofSpec[] = [
	{ name: 'proof_rl_header_deser_no_overflow_or_panic', propertyEn: 'RulProgram::from_rl_bytes and 16B decoders never panic or overflow section length arithmetic.' },
	{ name: 'proof_affine_token_linear_ownership_and_version_cap', propertyEn: 'ReadLease and AffineConsume conserve linear ownership and fail closed at u16::MAX.' },
	{ name: 'proof_region_typestate_transitions_and_branch_join', propertyEn: 'Owned/Leased/Moved bitmask transitions and branch joins forbid mutation under live leases.' },
	{ name: 'proof_slice_and_ffi_buf_bounds_arithmetic_soundness', propertyEn: 'SliceBounds, RegionIndexInBounds, and FfiBuf (including C NULL) never overflow or permit OOB slices.' },
	{ name: 'proof_capability_mask_sandboxing_fail_closed', propertyEn: 'Every OS, channel, task, and FFI opcode fails closed when its header capability bit is absent.' },
	{ name: 'kani_verify_rlfx_codec_and_abi_slice_bounds', propertyEn: 'Section 5d RLFX v1 codec and caller-pinned shared-library ABI slices reject malformed metadata and overflows.' },
	{ name: 'kani_verify_rlff_v2_codec', propertyEn: 'Section 5c RLFF v2 codec enforces canonical minimal-minor encoding and rejects unknown import flag bits.' },
	{ name: 'kani_verify_worker_safe_ffi_reachability_split', propertyEn: 'Verifier rejects main-only FFI inside TaskSpawn workers while admitting explicit worker_safe=true imports.' },
	{ name: 'kani_verify_func_proof_base_resolution', propertyEn: 'Per-function FuncProofBase window lookups stay strictly in bounds with zero integer wraparound.' }
];

export const OPCODE_CATEGORIES_105: OpcodeCategory105[] = [
	'Data & Locals',
	'Arithmetic & Bitwise',
	'Predicates & Reductions',
	'Hardware & Contract',
	'Control Flow & Dispatch',
	'Regions & Bridge',
	'OS I/O & Sockets',
	'Concurrency & FFI'
];

export const OPCODES_105: OpcodeSpec[] = [
	// 1. Data & Locals (9)
	{ hex: '0x01', name: 'ArenaInput', category: 'Data & Locals', introducedIn: 'v0.1', signature: 'Arena[in_a] -> Column', descriptionEn: 'Load columnar slice from ArenaDescriptor[in_a] with ReadLease.' },
	{ hex: '0x02', name: 'ConstF64', category: 'Data & Locals', introducedIn: 'v0.1', signature: 'in_a | (in_b << 32) -> f64', descriptionEn: 'Immediate 64-bit IEEE-754 floating-point constant.' },
	{ hex: '0x03', name: 'ArenaSlice', category: 'Data & Locals', introducedIn: 'v0.1', signature: 'Slice(in_a, Proof[p]) -> Column', descriptionEn: 'Zero-copy sub-slice certified by SliceBounds.' },
	{ hex: '0x04', name: 'ArenaMutate', category: 'Data & Locals', introducedIn: 'v0.1', signature: 'Mutate(Arena[in_a], in_b) -> ver+1', descriptionEn: 'Linear in-place mutation consuming AffineToken.' },
	{ hex: '0x05', name: 'ConstI64', category: 'Data & Locals', introducedIn: 'v0.5', signature: 'in_a | (in_b << 32) -> i64', descriptionEn: 'Immediate 64-bit signed two-complement integer constant.' },
	{ hex: '0x06', name: 'LocalGet', category: 'Data & Locals', introducedIn: 'v0.5', signature: 'local[in_a] -> Scalar', descriptionEn: 'Read definitely-initialized scalar local slot (0..63).' },
	{ hex: '0x07', name: 'LocalSet', category: 'Data & Locals', introducedIn: 'v0.5', signature: 'local[in_a] = in_b', descriptionEn: 'Write scalar value to typed local slot (0..63).' },
	{ hex: '0x08', name: 'ConstDataLen', category: 'Data & Locals', introducedIn: 'v0.6', signature: 'len(ConstDataSeg[in_a]) -> i64', descriptionEn: 'Byte length of read-only Section 5a constant segment.' },
	{ hex: '0x09', name: 'ConstDataLoad', category: 'Data & Locals', introducedIn: 'v0.6', signature: 'ConstDataSeg[in_a][in_b] -> u8|i64', descriptionEn: 'Load u8 or little-endian i64 from read-only const_data.' },

	// 2. Arithmetic & Bitwise (21)
	{ hex: '0x10', name: 'Add', category: 'Arithmetic & Bitwise', introducedIn: 'v0.1', signature: 'a + b', descriptionEn: 'Elementwise SIMD or scalar addition (wrapping for i64/u8).' },
	{ hex: '0x11', name: 'Sub', category: 'Arithmetic & Bitwise', introducedIn: 'v0.1', signature: 'a - b', descriptionEn: 'Elementwise SIMD or scalar subtraction (wrapping for i64/u8).' },
	{ hex: '0x12', name: 'Mul', category: 'Arithmetic & Bitwise', introducedIn: 'v0.1', signature: 'a * b', descriptionEn: 'Elementwise SIMD or scalar multiplication (wrapping for i64/u8).' },
	{ hex: '0x13', name: 'Div', category: 'Arithmetic & Bitwise', introducedIn: 'v0.1', signature: 'a / b', descriptionEn: 'IEEE-754 f64 division or checked i64/u8 division (trap 72).' },
	{ hex: '0x16', name: 'Min', category: 'Arithmetic & Bitwise', introducedIn: 'v0.2', signature: 'min(a, b)', descriptionEn: 'Branchless elementwise f64 minimum.' },
	{ hex: '0x17', name: 'Max', category: 'Arithmetic & Bitwise', introducedIn: 'v0.2', signature: 'max(a, b)', descriptionEn: 'Branchless elementwise f64 maximum.' },
	{ hex: '0x1A', name: 'Abs', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: '|a|', descriptionEn: 'Branchless IEEE-754 sign-bit clear absolute value.' },
	{ hex: '0x1B', name: 'Sqrt', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: 'sqrt(a)', descriptionEn: 'Hardware SIMD square root.' },
	{ hex: '0x1C', name: 'Floor', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: 'floor(a)', descriptionEn: 'Branchless rounding toward -Infinity.' },
	{ hex: '0x1D', name: 'Ceil', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: 'ceil(a)', descriptionEn: 'Branchless rounding toward +Infinity.' },
	{ hex: '0x1E', name: 'Ln', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: 'ln(a)', descriptionEn: 'Vectorized elementwise natural logarithm.' },
	{ hex: '0x1F', name: 'Exp', category: 'Arithmetic & Bitwise', introducedIn: 'v0.3', signature: 'exp(a)', descriptionEn: 'Vectorized elementwise natural exponential.' },
	{ hex: '0x27', name: 'Fma', category: 'Arithmetic & Bitwise', introducedIn: 'v0.4', signature: 'a * b + c', descriptionEn: 'Single-rounded IEEE-754 fused multiply-add with runtime FMA3 check.' },
	{ hex: '0x29', name: 'Cast', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'cast<dst>(a)', descriptionEn: 'Explicit scalar cast (float-to-int NaN/OOB traps exit 73).' },
	{ hex: '0x2A', name: 'BitAnd', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a & b', descriptionEn: 'Scalar i64/u8 bitwise AND.' },
	{ hex: '0x2B', name: 'BitOr', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a | b', descriptionEn: 'Scalar i64/u8 bitwise OR (rotates lower to hardware ROR).' },
	{ hex: '0x2C', name: 'BitXor', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a ^ b', descriptionEn: 'Scalar i64/u8 bitwise XOR.' },
	{ hex: '0x2D', name: 'Shl', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a << (b & mask)', descriptionEn: 'Scalar i64/u8 shift left.' },
	{ hex: '0x2E', name: 'ShrU', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a >>> (b & mask)', descriptionEn: 'Scalar i64/u8 logical shift right.' },
	{ hex: '0x2F', name: 'Rem', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a % b', descriptionEn: 'Checked scalar i64/u8 remainder (trap 72 on zero/overflow).' },
	{ hex: '0x38', name: 'ShrS', category: 'Arithmetic & Bitwise', introducedIn: 'v0.5', signature: 'a >> (b & 63)', descriptionEn: 'Scalar i64 arithmetic shift right.' },

	// 3. Predicates & Reductions (13)
	{ hex: '0x14', name: 'CmpGt', category: 'Predicates & Reductions', introducedIn: 'v0.1', signature: 'a > b -> Mask', descriptionEn: 'Branchless greater-than predicate mask.' },
	{ hex: '0x15', name: 'SelectZero', category: 'Predicates & Reductions', introducedIn: 'v0.1', signature: 'mask ? val : 0', descriptionEn: 'Branchless predicated blend zeroing masked-out lanes.' },
	{ hex: '0x18', name: 'CmpLt', category: 'Predicates & Reductions', introducedIn: 'v0.2', signature: 'a < b -> Mask', descriptionEn: 'Branchless less-than predicate mask (fused in Tier 2).' },
	{ hex: '0x19', name: 'CmpEq', category: 'Predicates & Reductions', introducedIn: 'v0.2', signature: 'a == b -> Mask', descriptionEn: 'Branchless equality predicate mask (supports Bloom pruning).' },
	{ hex: '0x20', name: 'FilterCompact', category: 'Predicates & Reductions', introducedIn: 'v0.2', signature: 'Compact(mask, vals)', descriptionEn: 'Stream compaction packing matching elements contiguously.' },
	{ hex: '0x21', name: 'ReduceSum', category: 'Predicates & Reductions', introducedIn: 'v0.1', signature: 'sum(in_a) -> f64', descriptionEn: 'Canonical 8-lane left-paired horizontal sum reduction (Spec 4.1).' },
	{ hex: '0x22', name: 'ReduceMax', category: 'Predicates & Reductions', introducedIn: 'v0.2', signature: 'max(in_a) -> f64', descriptionEn: 'Horizontal maximum reduction to scalar f64.' },
	{ hex: '0x23', name: 'Gather', category: 'Predicates & Reductions', introducedIn: 'v0.3', signature: 'target[idx[i]]', descriptionEn: 'Certified indirect gather backed by GatherIndexInBounds.' },
	{ hex: '0x24', name: 'ReduceMin', category: 'Predicates & Reductions', introducedIn: 'v0.3', signature: 'min(in_a) -> f64', descriptionEn: 'Horizontal minimum reduction to scalar f64.' },
	{ hex: '0x25', name: 'MaskAnd', category: 'Predicates & Reductions', introducedIn: 'v0.3', signature: 'm1 && m2', descriptionEn: 'Bitwise boolean mask conjunction.' },
	{ hex: '0x26', name: 'MaskOr', category: 'Predicates & Reductions', introducedIn: 'v0.3', signature: 'm1 || m2', descriptionEn: 'Bitwise boolean mask disjunction (>= and <= fuse in Tier 2).' },
	{ hex: '0x28', name: 'MaskNot', category: 'Predicates & Reductions', introducedIn: 'v0.5', signature: '!mask', descriptionEn: 'Scalar boolean mask negation.' },
	{ hex: '0x39', name: 'CmpLtU', category: 'Predicates & Reductions', introducedIn: 'v0.5', signature: '(u64)a < (u64)b -> Mask', descriptionEn: 'Scalar unsigned 64-bit less-than comparison.' },

	// 4. Hardware & Contract (2)
	{ hex: '0x30', name: 'RingEnqueue', category: 'Hardware & Contract', introducedIn: 'v0.1', signature: 'Enqueue(in_a) [CAP_NET_RING]', descriptionEn: 'Capability-gated hardware NIC ring output.' },
	{ hex: '0x40', name: 'AssertContract', category: 'Hardware & Contract', introducedIn: 'v0.1', signature: 'Assert(finite(in_a))', descriptionEn: 'Runtime domain contract asserting finite non-NaN output (trap 70).' },

	// 5. Control Flow & Dispatch (13)
	{ hex: '0x50', name: 'Block', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Block [BlockSig]', descriptionEn: 'Structured forward-exit block scope.' },
	{ hex: '0x51', name: 'Loop', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Loop [LoopBound|DIVERGE]', descriptionEn: 'Structured backward-branch loop scope.' },
	{ hex: '0x52', name: 'If', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'If(cond) [BlockSig]', descriptionEn: 'Structured conditional branch header.' },
	{ hex: '0x53', name: 'Else', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Else', descriptionEn: 'Alternate branch delimiter of enclosing If.' },
	{ hex: '0x54', name: 'End', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'End [result]', descriptionEn: 'Terminates innermost Func, Block, Loop, or If scope.' },
	{ hex: '0x55', name: 'Br', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Br(depth)', descriptionEn: 'Unconditional relative structured branch.' },
	{ hex: '0x56', name: 'BrIf', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'BrIf(cond, depth)', descriptionEn: 'Conditional relative structured branch (non-adjacent fusion in AOT).' },
	{ hex: '0x57', name: 'Func', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Func(func_id)', descriptionEn: 'Position-independent function scope header (up to 65,535 nodes).' },
	{ hex: '0x58', name: 'Return', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Return [val]', descriptionEn: 'Return from enclosing function.' },
	{ hex: '0x59', name: 'Call', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'Call(fid, a0, a1)', descriptionEn: 'Direct function call guarded by MAX_CALL_DEPTH and stack units.' },
	{ hex: '0x5A', name: 'CallArg', category: 'Control Flow & Dispatch', introducedIn: 'v0.5', signature: 'CallArg(extra_args)', descriptionEn: 'Supplies extra arguments for Call, CallIndirect, Sys*, TaskSpawn, or FfiCall.' },
	{ hex: '0x5B', name: 'BrTable', category: 'Control Flow & Dispatch', introducedIn: 'v0.6', signature: 'BrTable(sel, table_id)', descriptionEn: 'Dense PC-relative multi-way switch over nested Blocks.' },
	{ hex: '0x5C', name: 'CallIndirect', category: 'Control Flow & Dispatch', introducedIn: 'v0.6', signature: 'CallIndirect(tbl, idx, ...)', descriptionEn: 'Bounds-checked typed indirect call via CallTable (trap 76 on OOB).' },

	// 6. Regions & Bridge (12)
	{ hex: '0x60', name: 'RegionNew', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'RegionNew(slot, len)', descriptionEn: 'Reset declared region slot to len zeroed elements (Owned).' },
	{ hex: '0x61', name: 'RegionGrow', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'RegionGrow(slot, delta) -> len', descriptionEn: 'Append zeroed elements up to declared max_len (trap 74 on overflow).' },
	{ hex: '0x62', name: 'RegionLen', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'RegionLen(slot) -> i64', descriptionEn: 'Query current element length of Owned or Leased region.' },
	{ hex: '0x63', name: 'RegionLoad', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'region[slot][idx]', descriptionEn: 'Bounds-checked element load (elided with RegionIndexInBounds).' },
	{ hex: '0x64', name: 'RegionStore', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'region[slot][idx] = val', descriptionEn: 'Bounds-checked element store into Owned region (trap 71 on OOB).' },
	{ hex: '0x65', name: 'RegionFree', category: 'Regions & Bridge', introducedIn: 'v0.5', signature: 'RegionFree(slot)', descriptionEn: 'Unmap backing memory for min_len==0 region, setting length to 0.' },
	{ hex: '0x66', name: 'RegionLease', category: 'Regions & Bridge', introducedIn: 'v0.6', signature: 'Owned -> Leased', descriptionEn: 'Zero-cost compile-time read lease preventing mutation.' },
	{ hex: '0x67', name: 'RegionEndLease', category: 'Regions & Bridge', introducedIn: 'v0.6', signature: 'Leased -> Owned', descriptionEn: 'Zero-cost compile-time end of read lease.' },
	{ hex: '0x68', name: 'RegionMove', category: 'Regions & Bridge', introducedIn: 'v0.6', signature: 'src(Owned->Moved), dst(Moved->Owned)', descriptionEn: 'Zero-copy linear descriptor move between compatible region slots.' },
	{ hex: '0x69', name: 'RegionDrop', category: 'Regions & Bridge', introducedIn: 'v0.6', signature: 'Owned -> Moved', descriptionEn: 'Release Plain min_len==0 region and transition to Moved state.' },
	{ hex: '0x6A', name: 'RegionColumn', category: 'Regions & Bridge', introducedIn: 'v0.7', signature: 'Region -> SIMD Column', descriptionEn: 'Zero-copy AVX2/NEON columnar view over F64/BoolMask region.' },
	{ hex: '0x6B', name: 'RegionColumnStore', category: 'Regions & Bridge', introducedIn: 'v0.7', signature: 'SIMD Column -> Region', descriptionEn: 'In-place AVX2/NEON columnar write into Owned region.' },

	// 7. OS I/O & Sockets (22)
	{ hex: '0x70', name: 'SysArgc', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'argc - 1 -> i64 [STDIO]', descriptionEn: 'Query process guest argument count.' },
	{ hex: '0x71', name: 'SysArgv', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'argv[idx] -> Region [STDIO]', descriptionEn: 'Copy process CLI argument into Owned U8 region.' },
	{ hex: '0x72', name: 'SysOpenAt', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'openat(dirfd, path, flags) -> vfd', descriptionEn: 'Open file or directory into isolated 1,024-entry Virtual FD Table.' },
	{ hex: '0x73', name: 'SysRead', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'read(vfd, region, off, len) -> n', descriptionEn: 'Read bytes from stdin, file, socket, or eventfd (io_uring aware).' },
	{ hex: '0x74', name: 'SysWrite', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'write(vfd, region, off, len) -> n', descriptionEn: 'Write bytes from Owned/Leased U8 region (MSG_NOSIGNAL safe).' },
	{ hex: '0x75', name: 'SysClose', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'close(vfd) -> i64', descriptionEn: 'Close open VFD >= 3 and flush staged io_uring writes.' },
	{ hex: '0x76', name: 'SysStat', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'stat(fd|path) -> 8 x i64 [FS_READ]', descriptionEn: 'Populate 8 canonical file metadata fields into I64 region.' },
	{ hex: '0x77', name: 'SysClockGettime', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'clock(id) -> ns [CLOCK]', descriptionEn: 'Query realtime or monotonic nanoseconds (Linux vDSO ~12.2 ns).' },
	{ hex: '0x78', name: 'SysExit', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'exit(0..=63) [STDIO]', descriptionEn: 'Terminate cleanly with exit code clamped 0..=63 (disjoint from traps 70..=76).' },
	{ hex: '0x79', name: 'SysSocket', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'socket(dom, type, flags) -> vfd [NET]', descriptionEn: 'Create IPv4/IPv6 TCP/UDP socket with CLOEXEC.' },
	{ hex: '0x7A', name: 'SysSetsockopt', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'setsockopt(vfd, opt, val) [NET]', descriptionEn: 'Set portable SO_REUSEADDR, TCP_NODELAY, or SO_REUSEPORT.' },
	{ hex: '0x7B', name: 'SysBind', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'bind(vfd, addr) [NET]', descriptionEn: 'Bind socket VFD to POSIX sockaddr_in or sockaddr_in6.' },
	{ hex: '0x7C', name: 'SysListen', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'listen(vfd, backlog) [NET]', descriptionEn: 'Mark bound TCP socket as passive listener.' },
	{ hex: '0x7D', name: 'SysAccept', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'accept(vfd, addr, flags) -> vfd [NET]', descriptionEn: 'Accept incoming TCP socket connection into VFD table.' },
	{ hex: '0x7E', name: 'SysConnect', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'connect(vfd, addr) [NET]', descriptionEn: 'Connect socket VFD (returns -115 EINPROGRESS immediately on non-blocking).' },
	{ hex: '0x7F', name: 'SysGetsockname', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'getsockname(vfd, out) [NET]', descriptionEn: 'Query local bound socket address into Owned U8 region.' },
	{ hex: '0x80', name: 'SysSendTo', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'sendto(vfd, buf, addr) -> n [NET]', descriptionEn: 'Send datagram or stream bytes with optional peer address.' },
	{ hex: '0x81', name: 'SysRecvFrom', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'recvfrom(vfd, buf, addr) -> n [NET]', descriptionEn: 'Receive datagram or stream bytes with optional peer address.' },
	{ hex: '0x82', name: 'SysEpollCreate', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'epoll_create(flags) -> vfd [NET]', descriptionEn: 'Create portable readiness multiplexer (io_uring/epoll/kqueue/WSAPoll).' },
	{ hex: '0x83', name: 'SysEpollCtl', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'epoll_ctl(ep, op, fd, ev, tok) [NET]', descriptionEn: 'Add, modify, or remove socket/eventfd readiness watches.' },
	{ hex: '0x84', name: 'SysEpollWait', category: 'OS I/O & Sockets', introducedIn: 'v0.7', signature: 'epoll_wait(ep, out, max, ms) -> n [NET]', descriptionEn: 'Wait for ready events unpacked into portable [events, token] pairs.' },
	{ hex: '0x8B', name: 'SysEventfd', category: 'OS I/O & Sockets', introducedIn: 'v0.8', signature: 'eventfd(init, flags) -> vfd [NET]', descriptionEn: 'Create cross-thread wakeup notification VFD.' },

	// 8. Concurrency & FFI (13)
	{ hex: '0x85', name: 'ChanSend', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'send(chan, val|region) [TASK|DIVERGE]', descriptionEn: 'Blocking MPMC send; transfers linear Region ownership Owned -> Moved.' },
	{ hex: '0x86', name: 'ChanTrySend', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'try_send(chan, val|region) [TASK]', descriptionEn: 'Non-blocking MPMC send returning 0, -EAGAIN, or -EPIPE.' },
	{ hex: '0x87', name: 'ChanRecv', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'recv(chan, dst_slot) [TASK|DIVERGE]', descriptionEn: 'Blocking MPMC receive; transfers linear Region Moved -> Owned.' },
	{ hex: '0x88', name: 'ChanTryRecv', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'try_recv(chan, dst_slot) [TASK]', descriptionEn: 'Non-blocking MPMC receive returning 1, 0 (closed), or -EAGAIN.' },
	{ hex: '0x89', name: 'ChanRecvVal', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'recv_val() -> i64 [TASK]', descriptionEn: 'Read thread-private last received scalar i64 payload.' },
	{ hex: '0x8A', name: 'ChanClose', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'close(chan) [TASK]', descriptionEn: 'Idempotently close channel and wake all waiting threads.' },
	{ hex: '0x8C', name: 'ChanBindEventfd', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'bind_eventfd(chan, evfd) [TASK|NET]', descriptionEn: 'Bridge MPMC channel sends/closes to epoll/kqueue/WSAPoll wakeups.' },
	{ hex: '0x8D', name: 'TaskSpawn', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'spawn(fid, args...) -> handle [TASK|DIVERGE]', descriptionEn: 'Spawn share-nothing 1:1 OS worker thread with O(1) region isolation.' },
	{ hex: '0x8E', name: 'TaskJoin', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'join(handle) -> i64 [TASK|DIVERGE]', descriptionEn: 'Join worker thread, reclaim guarded stack and regions, return exit value.' },
	{ hex: '0x8F', name: 'TaskSelf', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'self() -> handle [TASK]', descriptionEn: 'Return current thread handle (0 on main thread, > 0 on workers).' },
	{ hex: '0x90', name: 'SysCpuCount', category: 'Concurrency & FFI', introducedIn: 'v0.8', signature: 'cpu_count() -> i64 [TASK]', descriptionEn: 'Query available hardware CPU threads (>= 1).' },
	{ hex: '0x91', name: 'FfiBuf', category: 'Concurrency & FFI', introducedIn: 'v0.9', signature: 'ffi_buf(slot, kind, off, len) [FFI]', descriptionEn: 'Build non-escaping epoch- and bounds-checked C pointer (PtrRo/PtrNul/PtrMut).' },
	{ hex: '0x92', name: 'FfiCall', category: 'Concurrency & FFI', introducedIn: 'v0.9', signature: 'ffi_call(id, a0..a5) [FFI]', descriptionEn: 'Call Section 5c C ABI import with anti-aliasing and worker_safe enforcement.' }
];
