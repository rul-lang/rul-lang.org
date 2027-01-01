export {
	ARENA_DESCRIPTOR_16B_FIELDS,
	CAPABILITY_BITS_12,
	KANI_PROOFS_9,
	OPCODE_CATEGORIES_105,
	OPCODES_105,
	PROOF_ENTRY_16B_FIELDS,
	PROOF_RULES_14,
	RUL_HEADER_64B_FIELDS
} from './opcodes105.js';

import { OPCODES_105 } from './opcodes105.js';

/** Legacy alias pointing to the full 105-opcode frozen v1.0 catalog */
export const OPCODES_29 = OPCODES_105;
