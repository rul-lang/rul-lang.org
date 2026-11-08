import type { BinarySectionField, OpcodeSpec } from '#lib/types/rul.js';

export const RUL_HEADER_64B_FIELDS: BinarySectionField[] = [
	{ offset: '0..8', field: 'magic', type: '[u8; 8]', descEn: 'Canonical magic signature: b"RUL\\x00\\x01\\x00\\x00\\x00"', descVi: 'Chữ ký định danh chuẩn: b"RUL\\x00\\x01\\x00\\x00\\x00"' },
	{ offset: '8..16', field: 'graph_hash', type: 'u64', descEn: '64-bit FNV-1a integrity hash over Arena, Proof, and Node sections', descVi: 'Mã băm toàn vẹn FNV-1a 64-bit trên toàn bộ bảng Arena, Proof và Node' },
	{ offset: '16..24', field: 'capability_mask', type: 'u64', descEn: 'Hardware I/O sandbox mask (0x00 = Pure Compute, 0x01 = NetRing, 0x02 = StorageDMA, 0x04 = GpuDispatch)', descVi: 'Mặt nạ quyền phần cứng (0x00 = Tính toán thuần túy, 0x01 = NetRing, 0x02 = StorageDMA, 0x04 = GpuDispatch)' },
	{ offset: '24..28', field: 'arena_count', type: 'u32', descEn: 'Number of 16-byte ArenaDescriptor entries', descVi: 'Số lượng mục khai báo vùng nhớ ArenaDescriptor (16 byte/mục)' },
	{ offset: '28..32', field: 'proof_count', type: 'u32', descEn: 'Number of 16-byte ProofEntry bounds certificates', descVi: 'Số lượng chứng chỉ biên trong bảng phụ ProofEntry (16 byte/mục)' },
	{ offset: '32..36', field: 'node_count', type: 'u32', descEn: 'Number of 128-bit (16-byte) NodeFrame instructions', descVi: 'Số lượng khung lệnh 128-bit (16-byte) trong bảng NodeFrame' },
	{ offset: '36..40', field: 'output_node', type: 'u32', descEn: '0-based index of the primary output SSA node', descVi: 'Chỉ số (từ 0) của node SSA đầu ra chính' },
	{ offset: '40..64', field: 'reserved', type: '[u8; 24]', descEn: 'Zero-filled padding aligning header to 64-byte CPU cache line', descVi: 'Vùng đệm toàn 0 căn chỉnh đúng ranh giới dòng cache CPU 64-byte' }
];

export const ARENA_DESCRIPTOR_16B_FIELDS: BinarySectionField[] = [
	{ offset: '0..4', field: 'arena_id', type: 'u32', descEn: 'Columnar Arena identifier (0 .. arena_count - 1)', descVi: 'Định danh vùng nhớ cột Arena (0 .. arena_count - 1)' },
	{ offset: '4..8', field: 'element_count', type: 'u32', descEn: 'Homogeneous column length (Shape Length)', descVi: 'Số phần tử của cột đồng nhất (Độ dài hình học Shape)' },
	{ offset: '8', field: 'type_lane', type: 'u8', descEn: 'Element type & SIMD lane width (e.g. 0x18 = f64x8)', descVi: 'Kiểu dữ liệu & số làn SIMD (ví dụ 0x18 = f64x8)' },
	{ offset: '9', field: 'mutability', type: 'u8', descEn: '0 = Immutable Input | 1 = Linear Mutable Region', descVi: '0 = Đầu vào bất biến | 1 = Vùng khả biến tuyến tính' },
	{ offset: '10..12', field: 'alignment', type: 'u16', descEn: 'Byte alignment requirement (64 bytes for AVX-512 / cache line)', descVi: 'Yêu cầu căn chỉnh bộ nhớ (64 bytes cho AVX-512 / cache line)' },
	{ offset: '12..16', field: 'initial_version', type: 'u32', descEn: 'Initial AffineToken version (starts at 1)', descVi: 'Phiên bản AffineToken khởi tạo của vùng nhớ (bắt đầu từ 1)' }
];

export const PROOF_ENTRY_16B_FIELDS: BinarySectionField[] = [
	{ offset: '0..2', field: 'rule_kind', type: 'u16', descEn: '1 = SliceBounds (lo <= hi <= len) | 2 = GatherIndexInBounds (max_idx <= target_len)', descVi: '1 = SliceBounds (lo <= hi <= len) | 2 = GatherIndexInBounds (max_idx <= target_len)' },
	{ offset: '2..4', field: 'target_arena', type: 'u16', descEn: 'Target Arena ID strictly bound to operand origin_arena', descVi: 'ID của Arena đích, bắt buộc khớp với origin_arena của toán hạng' },
	{ offset: '4..8', field: 'bound_lo', type: 'u32', descEn: 'Non-negative lower index bound', descVi: 'Cận dưới không âm của lát cắt' },
	{ offset: '8..12', field: 'bound_hi', type: 'u32', descEn: 'Upper bound <= effective_target_len', descVi: 'Cận trên <= chiều dài hiệu dụng của cột đích' },
	{ offset: '12..16', field: 'witness_node', type: 'u32', descEn: 'Witness SSA index node (in_b for Gather)', descVi: 'Node SSA nhân chứng chứa mảng chỉ số (in_b cho lệnh Gather)' }
];

export const OPCODES_29: OpcodeSpec[] = [
	{ hex: '0x01', name: 'ArenaInput', category: 'Memory & Arena', signature: 'ArenaDescriptor[in_a] -> Column', descriptionEn: 'Load columnar slice from ArenaDescriptor[in_a] with ReadLease.', descriptionVi: 'Nạp cột dữ liệu từ ArenaDescriptor[in_a] kèm khóa đọc ReadLease.' },
	{ hex: '0x02', name: 'ConstF64', category: 'Memory & Arena', signature: 'in_a | (in_b << 32) -> Scalar f64', descriptionEn: 'Immediate 64-bit IEEE-754 floating-point scalar constant.', descriptionVi: 'Hằng số thực vô hướng IEEE-754 64-bit nhúng trực tiếp trong khung lệnh.' },
	{ hex: '0x03', name: 'ArenaSlice', category: 'Memory & Arena', signature: 'Slice(in_a, ProofEntry[proof_idx]) -> Column', descriptionEn: 'Zero-copy sub-slice of column in_a certified by ProofEntry.', descriptionVi: 'Cắt lát con zero-copy từ cột in_a được chứng thực bởi ProofEntry.' },
	{ hex: '0x04', name: 'ArenaMutate', category: 'Memory & Arena', signature: 'Mutate(Arena[in_a], in_b) -> ver + 1', descriptionEn: 'Linear in-place mutation consuming AffineToken (ver -> ver + 1).', descriptionVi: 'Ghi đè tại chỗ tuyến tính, tiêu thụ AffineToken và nâng phiên bản (ver -> ver + 1).' },
	{ hex: '0x10', name: 'Add', category: 'Arithmetic & Math', signature: 'out[i] = a[i] + b[i]', descriptionEn: 'Elementwise SIMD addition (VADDPD).', descriptionVi: 'Cộng từng phần tử theo làn SIMD (VADDPD).' },
	{ hex: '0x11', name: 'Sub', category: 'Arithmetic & Math', signature: 'out[i] = a[i] - b[i]', descriptionEn: 'Elementwise SIMD subtraction (VSUBPD).', descriptionVi: 'Trừ từng phần tử theo làn SIMD (VSUBPD).' },
	{ hex: '0x12', name: 'Mul', category: 'Arithmetic & Math', signature: 'out[i] = a[i] * b[i]', descriptionEn: 'Elementwise SIMD multiplication (VMULPD).', descriptionVi: 'Nhân từng phần tử theo làn SIMD (VMULPD).' },
	{ hex: '0x13', name: 'Div', category: 'Arithmetic & Math', signature: 'out[i] = a[i] / b[i]', descriptionEn: 'Elementwise IEEE-754 SIMD division (VDIVPD).', descriptionVi: 'Chia từng phần tử chuẩn IEEE-754 theo làn SIMD (VDIVPD).' },
	{ hex: '0x14', name: 'CmpGt', category: 'Predicate & Mask', signature: 'mask[i] = a[i] > b[i]', descriptionEn: 'Branchless greater-than predicate mask (VCMPPD).', descriptionVi: 'Mặt nạ so sánh lớn hơn không rẽ nhánh (VCMPPD).' },
	{ hex: '0x15', name: 'SelectZero', category: 'Predicate & Mask', signature: 'out[i] = mask[i] ? val[i] : 0.0', descriptionEn: 'Branchless predicated selection zeroing masked-out lanes (VANDPD).', descriptionVi: 'Chọn lọc không rẽ nhánh theo mặt nạ bit (VANDPD).' },
	{ hex: '0x16', name: 'Min', category: 'Arithmetic & Math', signature: 'out[i] = min(a[i], b[i])', descriptionEn: 'Branchless elementwise minimum (VMINPD).', descriptionVi: 'Tìm giá trị nhỏ nhất từng phần tử không rẽ nhánh (VMINPD).' },
	{ hex: '0x17', name: 'Max', category: 'Arithmetic & Math', signature: 'out[i] = max(a[i], b[i])', descriptionEn: 'Branchless elementwise maximum (VMAXPD).', descriptionVi: 'Tìm giá trị lớn nhất từng phần tử không rẽ nhánh (VMAXPD).' },
	{ hex: '0x18', name: 'CmpLt', category: 'Predicate & Mask', signature: 'mask[i] = a[i] < b[i]', descriptionEn: 'Branchless less-than predicate mask.', descriptionVi: 'Mặt nạ so sánh nhỏ hơn không rẽ nhánh.' },
	{ hex: '0x19', name: 'CmpEq', category: 'Predicate & Mask', signature: 'mask[i] = a[i] == b[i]', descriptionEn: 'Branchless equality predicate mask.', descriptionVi: 'Mặt nạ so sánh bằng không rẽ nhánh.' },
	{ hex: '0x1A', name: 'Abs', category: 'Arithmetic & Math', signature: 'out[i] = |a[i]|', descriptionEn: 'Branchless IEEE-754 sign-bit clear absolute value.', descriptionVi: 'Giá trị tuyệt đối không rẽ nhánh bằng cách xóa bit dấu IEEE-754.' },
	{ hex: '0x1B', name: 'Sqrt', category: 'Arithmetic & Math', signature: 'out[i] = sqrt(a[i])', descriptionEn: 'Hardware SIMD square root (VSQRTPD).', descriptionVi: 'Căn bậc hai phần cứng SIMD (VSQRTPD).' },
	{ hex: '0x1C', name: 'Floor', category: 'Arithmetic & Math', signature: 'out[i] = floor(a[i])', descriptionEn: 'Branchless rounding toward -Infinity (VROUNDPD).', descriptionVi: 'Làm tròn xuống về -Infinity không rẽ nhánh (VROUNDPD).' },
	{ hex: '0x1D', name: 'Ceil', category: 'Arithmetic & Math', signature: 'out[i] = ceil(a[i])', descriptionEn: 'Branchless rounding toward +Infinity (VROUNDPD).', descriptionVi: 'Làm tròn lên về +Infinity không rẽ nhánh (VROUNDPD).' },
	{ hex: '0x1E', name: 'Ln', category: 'Arithmetic & Math', signature: 'out[i] = ln(a[i])', descriptionEn: 'Elementwise natural logarithm stencil.', descriptionVi: 'Logarit tự nhiên từng phần tử.' },
	{ hex: '0x1F', name: 'Exp', category: 'Arithmetic & Math', signature: 'out[i] = exp(a[i])', descriptionEn: 'Elementwise natural exponential stencil.', descriptionVi: 'Hàm mũ tự nhiên e^x từng phần tử.' },
	{ hex: '0x20', name: 'FilterCompact', category: 'Reduction & Compaction', signature: 'Compact(mask=in_a, vals=in_b)', descriptionEn: 'Stream compaction packing matching elements contiguously.', descriptionVi: 'Nén dòng dữ liệu, gom liên tiếp các phần tử thỏa mặt nạ in_a.' },
	{ hex: '0x21', name: 'ReduceSum', category: 'Reduction & Compaction', signature: 'sum(in_a) -> Scalar f64', descriptionEn: '8-accumulator horizontal sum reduction to scalar.', descriptionVi: 'Cộng dồn ngang 8 bộ tích lũy về giá trị vô hướng f64.' },
	{ hex: '0x22', name: 'ReduceMax', category: 'Reduction & Compaction', signature: 'max(in_a) -> Scalar f64', descriptionEn: 'Horizontal maximum reduction to scalar.', descriptionVi: 'Thu gọn tìm cực đại toàn cột về vô hướng f64.' },
	{ hex: '0x23', name: 'Gather', category: 'Reduction & Compaction', signature: 'target[indices[i]] (proof_idx > 0)', descriptionEn: 'Certified indirect indexed gather backed by ProofEntry.', descriptionVi: 'Truy cập gián tiếp theo mảng chỉ số được chứng thực bởi ProofEntry.' },
	{ hex: '0x24', name: 'ReduceMin', category: 'Reduction & Compaction', signature: 'min(in_a) -> Scalar f64', descriptionEn: 'Horizontal minimum reduction to scalar.', descriptionVi: 'Thu gọn tìm cực tiểu toàn cột về vô hướng f64.' },
	{ hex: '0x25', name: 'MaskAnd', category: 'Predicate & Mask', signature: 'mask[i] = a[i] && b[i]', descriptionEn: 'Bitwise boolean mask conjunction.', descriptionVi: 'Phép hội (AND) hai mặt nạ boolean.' },
	{ hex: '0x26', name: 'MaskOr', category: 'Predicate & Mask', signature: 'mask[i] = a[i] || b[i]', descriptionEn: 'Bitwise boolean mask disjunction.', descriptionVi: 'Phép tuyển (OR) hai mặt nạ boolean.' },
	{ hex: '0x30', name: 'RingEnqueue', category: 'Hardware & Contract', signature: 'Enqueue(in_a) [Requires CAP_NET_RING]', descriptionEn: 'Capability-gated hardware ring buffer output.', descriptionVi: 'Đẩy kết quả ra ring buffer phần cứng (yêu cầu quyền CAP_NET_RING).' },
	{ hex: '0x40', name: 'AssertContract', category: 'Hardware & Contract', signature: 'Assert(!is_nan(in_a) && is_finite(in_a))', descriptionEn: 'Runtime domain contract verifying finite, non-NaN output.', descriptionVi: 'Kiểm định hợp đồng miền giá trị: đảm bảo đầu ra hữu hạn và không phải NaN.' }
];
