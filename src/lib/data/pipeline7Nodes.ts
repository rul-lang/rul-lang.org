import type { ByteFieldMeta, RulNodeSpec } from '#lib/types/rul.js';

export const RUL_HEADER_LINES = [
	'cap 0x0',
	'arena 0 len=4096 lane=f64x8 mut=false align=64 ver=1'
] as const;

export const RUL_FOOTER_LINE = 'output $n6';

/**
 * Canonical 7-Instruction Pipeline from src/main.rul (7 * 16B = 112B nodes + 64B header + 16B arena + 16B proof = 208B .rl)
 */
export const PIPELINE_7_NODES: RulNodeSpec[] = [
	{
		idx: 0,
		id: '$n0',
		opcodeHex: '0x01',
		opcodeName: 'ArenaInput',
		typeLane: 'f64x8',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'read(0,1)',
		operandsLabel: 'a=0 b=0',
		rulLine: 'node $n0 = ArenaInput f64x8 fg=1 pol=simd proof=0 tok=read(0,1) a=0 b=0',
		// [opcode=0x01, lane=0x18, sched=0x11, proof=0x00, token_op=0x40000001 (LE: 01,00,00,40), in_a=0, in_b=0]
		bytes16: [0x01, 0x18, 0x11, 0x00, 0x01, 0x00, 0x00, 0x40, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
		inA: null,
		inB: null,
		trace: {
			live: 'yes',
			kind: 'ColumnF64',
			len: 4096,
			min: '0.5000',
			max: '249.5000',
			sumOrTrues: '504608.0000',
			nanInf: 0,
			sample: '[0.500, 1.500, 2.500, 3.500]'
		},
		descriptionEn: 'Zero-copy columnar load from 64-byte-aligned Arena 0 holding a shared ReadLease (0b01) at version 1.',
		descriptionVi: 'Nạp cột zero-copy từ Arena 0 căn chỉnh 64-byte với khóa đọc chia sẻ ReadLease (0b01) ở phiên bản 1.'
	},
	{
		idx: 1,
		id: '$n1',
		opcodeHex: '0x02',
		opcodeName: 'ConstF64',
		typeLane: 'f64x1',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'const=100.0',
		rulLine: 'node $n1 = ConstF64   f64x1 fg=1 pol=simd proof=0 tok=pure const=100.0',
		// IEEE-754 100.0 = 0x4059000000000000 -> in_a=0x00000000, in_b=0x40590000 (LE: 00,00,59,40)
		bytes16: [0x02, 0x11, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x59, 0x40],
		inA: null,
		inB: null,
		trace: {
			live: 'yes',
			kind: 'Scalar',
			len: 1,
			min: '100.0000',
			max: '100.0000',
			sumOrTrues: '100.0000',
			nanInf: 0,
			sample: '[100.000]'
		},
		descriptionEn: 'Immediate 64-bit IEEE-754 scalar constant 100.0 embedded directly inside in_a | (in_b << 32).',
		descriptionVi: 'Hằng số vô hướng IEEE-754 64-bit (100.0) được nhúng trực tiếp vào 8 byte toán hạng in_a | (in_b << 32).'
	},
	{
		idx: 2,
		id: '$n2',
		opcodeHex: '0x14',
		opcodeName: 'CmpGt',
		typeLane: 'maskx8',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'a=$n0 b=$n1',
		rulLine: 'node $n2 = CmpGt      maskx8 fg=1 pol=simd proof=0 tok=pure a=$n0 b=$n1',
		bytes16: [0x14, 0x38, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00],
		inA: 0,
		inB: 1,
		trace: {
			live: 'yes',
			kind: 'ColumnMask',
			len: 4096,
			min: '0.0000',
			max: '1.0000',
			sumOrTrues: '2400.0000',
			nanInf: 0,
			sample: '[0.000, 0.000, 0.000, 0.000]'
		},
		descriptionEn: 'Branchless 8-lane SIMD greater-than predicate (VCMPPD) comparing column $n0 against scalar threshold $n1 (100.0).',
		descriptionVi: 'Phép so sánh lớn hơn không rẽ nhánh 8 làn SIMD (VCMPPD) giữa cột $n0 và ngưỡng vô hướng $n1 (100.0).'
	},
	{
		idx: 3,
		id: '$n3',
		opcodeHex: '0x12',
		opcodeName: 'Mul',
		typeLane: 'f64x8',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'a=$n0 b=$n0',
		rulLine: 'node $n3 = Mul        f64x8 fg=1 pol=simd proof=0 tok=pure a=$n0 b=$n0',
		bytes16: [0x12, 0x18, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
		inA: 0,
		inB: 0,
		trace: {
			live: 'yes',
			kind: 'ColumnF64',
			len: 4096,
			min: '0.2500',
			max: '62250.2500',
			sumOrTrues: '83627904.0000',
			nanInf: 0,
			sample: '[0.250, 2.250, 6.250, 12.250]'
		},
		descriptionEn: 'Elementwise 8-lane vector square ($n0 * $n0) fused in L1 cache registers with zero intermediate heap allocation.',
		descriptionVi: 'Nhân bình phương từng phần tử 8 làn vector ($n0 * $n0) hợp nhất ngay trong thanh ghi L1, không cấp phát bộ nhớ trung gian.'
	},
	{
		idx: 4,
		id: '$n4',
		opcodeHex: '0x15',
		opcodeName: 'SelectZero',
		typeLane: 'f64x8',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'a=$n2 b=$n3',
		rulLine: 'node $n4 = SelectZero f64x8 fg=1 pol=simd proof=0 tok=pure a=$n2 b=$n3',
		bytes16: [0x15, 0x18, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x02, 0x00, 0x00, 0x00, 0x03, 0x00, 0x00, 0x00],
		inA: 2,
		inB: 3,
		trace: {
			live: 'yes',
			kind: 'ColumnF64',
			len: 4096,
			min: '0.0000',
			max: '62250.2500',
			sumOrTrues: '77999800.0000',
			nanInf: 0,
			sample: '[0.000, 0.000, 0.000, 0.000]'
		},
		descriptionEn: 'Branchless bitwise SIMD blend (VANDPD) keeping squared values where mask $n2 is true and zeroing filtered lanes.',
		descriptionVi: 'Chọn lọc không rẽ nhánh bằng mặt nạ bit SIMD (VANDPD): giữ giá trị bình phương nơi mask $n2 đúng và đưa phần còn lại về 0.0.'
	},
	{
		idx: 5,
		id: '$n5',
		opcodeHex: '0x21',
		opcodeName: 'ReduceSum',
		typeLane: 'f64x1',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'a=$n4 b=0',
		rulLine: 'node $n5 = ReduceSum  f64x1 fg=1 pol=simd proof=0 tok=pure a=$n4 b=0',
		bytes16: [0x21, 0x11, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x04, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
		inA: 4,
		inB: null,
		trace: {
			live: 'yes',
			kind: 'Scalar',
			len: 1,
			min: '77999800.0000',
			max: '77999800.0000',
			sumOrTrues: '77999800.0000',
			nanInf: 0,
			sample: '[77999800.000]'
		},
		descriptionEn: '8-accumulator horizontal SIMD reduction collapsing the fused 4,096-element column into a single scalar f64.',
		descriptionVi: 'Thu gọn ngang SIMD 8 bộ tích lũy, gộp toàn bộ cột 4.096 phần tử thành một giá trị vô hướng f64 duy nhất.'
	},
	{
		idx: 6,
		id: '$n6',
		opcodeHex: '0x40',
		opcodeName: 'AssertContract',
		typeLane: 'f64x1',
		scheduleHint: 'fg=1 pol=simd',
		proofIdx: 0,
		tokenOpLabel: 'pure',
		operandsLabel: 'a=$n5 b=0',
		rulLine: 'node $n6 = AssertContract f64x1 fg=1 pol=simd proof=0 tok=pure a=$n5 b=0',
		bytes16: [0x40, 0x11, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00, 0x05, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00],
		inA: 5,
		inB: null,
		trace: {
			live: 'yes',
			kind: 'Scalar',
			len: 1,
			min: '77999800.0000',
			max: '77999800.0000',
			sumOrTrues: '77999800.0000',
			nanInf: 0,
			sample: '[77999800.000]'
		},
		descriptionEn: 'Intent & numerical contract assertion proving output scalar $n5 is finite and non-NaN (!is_nan() && is_finite()).',
		descriptionVi: 'Khẳng định hợp đồng đầu ra: chứng thực kết quả vô hướng $n5 hữu hạn và không phải NaN (!is_nan() && is_finite()).'
	}
];

export const BYTE_FIELDS_16: ByteFieldMeta[] = [
	{
		byteIdx: 0,
		bitRange: 'b0..b7',
		shortLabel: 'OPCODE',
		fieldName: 'opcode',
		rustType: 'u8',
		lane: 'algorithm',
		formula: 'NodeFrame.opcode (0x01..0x92)',
		verifierRuleEn: 'Validates instruction opcode is in the 105-opcode frozen v1.0 ISA and checks CapabilityMask for OS, channel, task, and FFI opcodes.',
		verifierRuleVi: 'Kiểm tra mã lệnh thuộc tập 105 opcode đóng băng v1.0 và đối chiếu CapabilityMask cho các lệnh OS, kênh, tác vụ và FFI.'
	},
	{
		byteIdx: 1,
		bitRange: 'b8..b15',
		shortLabel: 'LANE',
		fieldName: 'type_lane',
		rustType: 'u8',
		lane: 'algorithm',
		formula: '(ElemType << 4) | SimdWidth',
		verifierRuleEn: 'Unifies operand element types (0x1=F64, 0x2=I64, 0x3=Mask) and SIMD lane width (0x1=Scalar, 0x4=AVX2, 0x8=8-Way).',
		verifierRuleVi: 'Đồng nhất kiểu phần tử (0x1=F64, 0x2=I64, 0x3=Mask) và độ rộng làn SIMD (0x1=Scalar, 0x4=AVX2, 0x8=8-Way).'
	},
	{
		byteIdx: 2,
		bitRange: 'b16..b23',
		shortLabel: 'SCHED',
		fieldName: 'schedule_hint',
		rustType: 'u8',
		lane: 'schedule',
		formula: '(fusion_group << 4) | exec_policy',
		verifierRuleEn: 'Orthogonal hardware schedule byte: mutating 0x11 (SimdStream) -> 0x12 (MultiCore) changes CPU execution without altering safety proofs.',
		verifierRuleVi: 'Byte lịch trình phần cứng độc lập: đổi 0x11 (SimdStream) -> 0x12 (MultiCore) giúp tăng tốc đa nhân mà không làm đổi bằng chứng an toàn.'
	},
	{
		byteIdx: 3,
		bitRange: 'b24..b31',
		shortLabel: 'PROOF',
		fieldName: 'proof_idx',
		rustType: 'u8',
		lane: 'proof',
		formula: '0 = TRIVIAL_BY_SHAPE | 1..P = ProofEntry[idx-1]',
		verifierRuleEn: 'O(1) bounds certificate check: 0 proves equal column length by construction; >0 verifies SliceBounds or GatherIndexInBounds.',
		verifierRuleVi: 'Kiểm chứng biên O(1): 0 chứng minh hai cột có cùng độ dài; >0 đối chiếu chứng chỉ SliceBounds hoặc GatherIndexInBounds.'
	},
	{
		byteIdx: 4,
		bitRange: 'b32..b39',
		shortLabel: 'TOK[0]',
		fieldName: 'token_op (ver_lo)',
		rustType: 'u32 [7:0]',
		lane: 'proof',
		formula: 'token_op & 0xFF (Live Arena Version LSB)',
		verifierRuleEn: 'Checks live_version[arena_id] == token_version (1). Rejects stale versions immediately with StaleOrConsumedToken.',
		verifierRuleVi: 'Kiểm tra live_version[arena_id] == token_version (1). Từ chối ngay lập tức nếu phiên bản bộ nhớ đã cũ (StaleOrConsumedToken).'
	},
	{
		byteIdx: 5,
		bitRange: 'b40..b47',
		shortLabel: 'TOK[1]',
		fieldName: 'token_op (ver_hi)',
		rustType: 'u32 [15:8]',
		lane: 'proof',
		formula: '(token_op >> 8) & 0xFF (Version MSB)',
		verifierRuleEn: 'Guards 16-bit version counter against wraparound on AffineConsume via checked_add(1) <= u16::MAX (TokenVersionOverflow).',
		verifierRuleVi: 'Bảo vệ bộ đếm phiên bản 16-bit chống tràn số khi AffineConsume qua checked_add(1) <= u16::MAX (TokenVersionOverflow).'
	},
	{
		byteIdx: 6,
		bitRange: 'b48..b55',
		shortLabel: 'TOK[2]',
		fieldName: 'token_op (arena_lo)',
		rustType: 'u32 [23:16]',
		lane: 'proof',
		formula: 'arena_id [7:0] (Target Arena Index)',
		verifierRuleEn: 'Verifies target arena_id < RulHeader.arena_count and checks ArenaDescriptor[id].mutability == 1 for AffineConsume.',
		verifierRuleVi: 'Xác thực arena_id < RulHeader.arena_count và kiểm tra cờ khả biến mutability == 1 nếu lệnh ghi đè AffineConsume.'
	},
	{
		byteIdx: 7,
		bitRange: 'b56..b63',
		shortLabel: 'TOK[3]',
		fieldName: 'token_op (mode)',
		rustType: 'u32 [31:24]',
		lane: 'proof',
		formula: 'mode: 0b00=Pure | 0b01=ReadLease | 0b10=AffineConsume',
		verifierRuleEn: 'Enforces linear ownership conservation in a single forward scan without Rust borrow-checker constraint solving.',
		verifierRuleVi: 'Thực thi bảo toàn quyền sở hữu bộ nhớ tuyến tính trong 1 lượt quét mà không cần giải hệ ràng buộc Borrow Checker.'
	},
	{
		byteIdx: 8,
		bitRange: 'b64..b71',
		shortLabel: 'INA[0]',
		fieldName: 'in_a (byte 0)',
		rustType: 'u32 [7:0]',
		lane: 'algorithm',
		formula: 'in_a & 0xFF (Primary SSA Operand LSB)',
		verifierRuleEn: 'Topological SSA-DAG invariant: strictly enforces in_a < current_node_idx, mathematically preventing cycles and infinite loops.',
		verifierRuleVi: 'Bất biến SSA-DAG topo: bắt buộc in_a < current_node_idx, loại bỏ hoàn toàn chu trình và vòng lặp vô hạn bằng toán học.'
	},
	{
		byteIdx: 9,
		bitRange: 'b72..b79',
		shortLabel: 'INA[1]',
		fieldName: 'in_a (byte 1)',
		rustType: 'u32 [15:8]',
		lane: 'algorithm',
		formula: '(in_a >> 8) & 0xFF',
		verifierRuleEn: 'Resolves upstream node shape and origin_arena in O(1) array lookup from verified_nodes[in_a].',
		verifierRuleVi: 'Tra cứu kích thước cột và origin_arena của node nguồn trong O(1) trực tiếp từ mảng verified_nodes[in_a].'
	},
	{
		byteIdx: 10,
		bitRange: 'b80..b87',
		shortLabel: 'INA[2]',
		fieldName: 'in_a (byte 2)',
		rustType: 'u32 [23:16]',
		lane: 'algorithm',
		formula: '(in_a >> 16) & 0xFF',
		verifierRuleEn: 'Part of 32-bit operand index in_a (or lower 32 bits of IEEE-754 f64 payload for ConstF64).',
		verifierRuleVi: 'Thuộc chỉ số toán hạng 32-bit in_a (hoặc 32 bit thấp của hằng số thực IEEE-754 f64 đối với lệnh ConstF64).'
	},
	{
		byteIdx: 11,
		bitRange: 'b88..b95',
		shortLabel: 'INA[3]',
		fieldName: 'in_a (byte 3)',
		rustType: 'u32 [31:24]',
		lane: 'algorithm',
		formula: '(in_a >> 24) & 0xFF',
		verifierRuleEn: 'High byte of in_a: guarantees zero out-of-range node references before code generation begins.',
		verifierRuleVi: 'Byte cao của in_a: đảm bảo không có tham chiếu node vượt biên trước khi trình biên dịch mã máy AOT chạy.'
	},
	{
		byteIdx: 12,
		bitRange: 'b96..b103',
		shortLabel: 'INB[0]',
		fieldName: 'in_b (byte 0)',
		rustType: 'u32 [7:0]',
		lane: 'algorithm',
		formula: 'in_b & 0xFF (Secondary SSA Operand LSB)',
		verifierRuleEn: 'Topological SSA-DAG invariant: strictly enforces in_b < current_node_idx and verifies shape compatibility with in_a.',
		verifierRuleVi: 'Bất biến SSA-DAG topo: bắt buộc in_b < current_node_idx và kiểm tra tương thích chiều dài cột với toán hạng in_a.'
	},
	{
		byteIdx: 13,
		bitRange: 'b104..b111',
		shortLabel: 'INB[1]',
		fieldName: 'in_b (byte 1)',
		rustType: 'u32 [15:8]',
		lane: 'algorithm',
		formula: '(in_b >> 8) & 0xFF',
		verifierRuleEn: 'For Gather (0x23), binds witness_node = in_b to ProofEntry[proof_idx - 1] bounds certificate.',
		verifierRuleVi: 'Với lệnh Gather (0x23), ràng buộc witness_node = in_b vào chứng chỉ biên trong bảng ProofEntry[proof_idx - 1].'
	},
	{
		byteIdx: 14,
		bitRange: 'b112..b119',
		shortLabel: 'INB[2]',
		fieldName: 'in_b (byte 2)',
		rustType: 'u32 [23:16]',
		lane: 'algorithm',
		formula: '(in_b >> 16) & 0xFF',
		verifierRuleEn: 'For ConstF64 (0x02), stores bits 48..55 of the 64-bit IEEE-754 floating-point constant (0x59 for 100.0).',
		verifierRuleVi: 'Với lệnh ConstF64 (0x02), lưu các bit 48..55 của hằng số dấu phẩy động IEEE-754 64-bit (0x59 cho giá trị 100.0).'
	},
	{
		byteIdx: 15,
		bitRange: 'b120..b127',
		shortLabel: 'INB[3]',
		fieldName: 'in_b (byte 3)',
		rustType: 'u32 [31:24]',
		lane: 'algorithm',
		formula: '(in_b >> 24) & 0xFF (Frame MSB)',
		verifierRuleEn: 'Completes the 16-byte (128-bit) cache-aligned NodeFrame; for ConstF64, verifies constant is finite (!is_nan() && is_finite()).',
		verifierRuleVi: 'Hoàn tất khung lệnh 16-byte (128-bit) căn chỉnh cache; với ConstF64, kiểm chứng hằng số hữu hạn (!is_nan() && is_finite()).'
	}
];

export function byteToHex(b: number): string {
	return '0x' + (b & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

export function byteToHexBare(b: number): string {
	return (b & 0xff).toString(16).toUpperCase().padStart(2, '0');
}

export function byteToBits8(b: number): (0 | 1)[] {
	const bits: (0 | 1)[] = [];
	for (let i = 7; i >= 0; i--) {
		bits.push(((b >> i) & 1) as 0 | 1);
	}
	return bits;
}
