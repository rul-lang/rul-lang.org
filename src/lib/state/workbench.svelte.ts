import { BYTE_FIELDS_16, byteToBits8, byteToHex, PIPELINE_7_NODES } from '#lib/data/pipeline7Nodes.js';
import { SCHEDULE_POLICIES } from '#lib/data/benchmarks80MB.js';
import type { ByteFieldMeta, RulNodeSpec, SchedulePolicyId, SchedulePolicySpec } from '#lib/types/rul.js';

class WorkbenchStore {
	selectedNodeIdx = $state<number>(3);
	selectedByteIdx = $state<number>(2);
	schedulePolicyId = $state<SchedulePolicyId>('zonemap');
	theme = $state<'dark' | 'light'>('light');

	activeNode: RulNodeSpec = $derived(PIPELINE_7_NODES[this.selectedNodeIdx] ?? PIPELINE_7_NODES[0]);

	activePolicy: SchedulePolicySpec = $derived(
		SCHEDULE_POLICIES.find((p) => p.id === this.schedulePolicyId) ?? SCHEDULE_POLICIES[3]
	);

	activeBytes16: number[] = $derived.by(() => {
		const copy = [...this.activeNode.bytes16];
		copy[2] = this.activePolicy.byteValue;
		return copy;
	});

	activeByteMeta: ByteFieldMeta = $derived(
		BYTE_FIELDS_16[this.selectedByteIdx] ?? BYTE_FIELDS_16[0]
	);

	activeByteValue: number = $derived(this.activeBytes16[this.selectedByteIdx] ?? 0);

	activeByteHex: string = $derived(byteToHex(this.activeByteValue));

	activeByteBits8: (0 | 1)[] = $derived(byteToBits8(this.activeByteValue));

	selectNode(idx: number) {
		if (idx >= 0 && idx < PIPELINE_7_NODES.length) {
			this.selectedNodeIdx = idx;
		}
	}

	selectByte(idx: number) {
		if (idx >= 0 && idx < 16) {
			this.selectedByteIdx = idx;
		}
	}

	stepByte(delta: number) {
		this.selectedByteIdx = (this.selectedByteIdx + delta + 16) % 16;
	}

	selectPolicy(id: SchedulePolicyId) {
		this.schedulePolicyId = id;
		this.selectedByteIdx = 2;
	}

	initTheme() {
		if (typeof window === 'undefined') return;
		// Clean up legacy dark-default localStorage & cookie keys so defaults (EN + Light Mode) take effect cleanly
		localStorage.removeItem('rul_theme');
		document.cookie = 'PARAGLIDE_LOCALE=; Path=/; Max-Age=0';

		const saved = localStorage.getItem('rul_theme_mode');
		if (saved === 'light' || saved === 'dark') {
			this.setTheme(saved, false);
		} else {
			this.setTheme('light', false);
		}
	}

	setTheme(next: 'dark' | 'light', persist = true) {
		this.theme = next;
		if (typeof document !== 'undefined') {
			document.documentElement.classList.toggle('dark', next === 'dark');
			if (persist) {
				localStorage.setItem('rul_theme_mode', next);
			}
		}
	}

	toggleTheme() {
		this.setTheme(this.theme === 'dark' ? 'light' : 'dark', true);
	}
}

export const workbench = new WorkbenchStore();
