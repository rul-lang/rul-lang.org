<script lang="ts">
	import { releaseStore } from '#lib/state/release.svelte.js';
	import NodeFrameInspector from '#lib/components/interactive/NodeFrameInspector.svelte';
	import ScheduleBenchmarkLab from '#lib/components/interactive/ScheduleBenchmarkLab.svelte';
	import WhiteBoxTraceWorkbench from '#lib/components/interactive/WhiteBoxTraceWorkbench.svelte';
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import AeoFaqSection from '#lib/components/sections/AeoFaqSection.svelte';
	import ComparisonAndMcp from '#lib/components/sections/ComparisonAndMcp.svelte';
	import HeroSection from '#lib/components/sections/HeroSection.svelte';
	import MechanismsBento from '#lib/components/sections/MechanismsBento.svelte';
	import ProductionProofSection from '#lib/components/sections/ProductionProofSection.svelte';
	import RoadmapTimeline from '#lib/components/sections/RoadmapTimeline.svelte';
	import TelemetryStrip from '#lib/components/sections/TelemetryStrip.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const locale = $derived(getLocale());
</script>

<SeoHead
	title={m.site_title({ version: releaseStore.version })}
	description={m.site_description({ version: releaseStore.version })}
	path="/"
	{locale}
	includeFaqSchema={true}
/>

<!-- S1: Asymmetric Split Hero (Eyebrow #1) -->
<HeroSection />

<!-- S2: 4-Cell Toolchain Telemetry Strip -->
<TelemetryStrip />

<!-- S3: Public OSS Production Workloads (Eyebrow #2) -->
<ProductionProofSection />

<!-- S4: Safety by Construction & Enterprise Platform (Eyebrow #3) -->
<MechanismsBento />

<!-- S5: Interactive 128-Bit Workbench -->
<SectionFrame id="workbench" lane="algorithm">
	<div class="mb-6 max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.wb_title()}
		</h2>
		<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.wb_subtitle()}
		</p>
	</div>

	<NodeFrameInspector />
	<WhiteBoxTraceWorkbench />
</SectionFrame>

<!-- S6: Interactive 1-Byte ScheduleHint Lab -->
<SectionFrame id="benchmarks" lane="schedule">
	<div class="mb-6 max-w-3xl">
		<h2 class="text-2xl font-black tracking-tight text-fg-primary sm:text-3xl lg:text-4xl">
			{m.bench_title()}
		</h2>
		<p class="mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
			{m.bench_subtitle()}
		</p>
	</div>

	<ScheduleBenchmarkLab />
</SectionFrame>

<!-- S7: C vs Go vs Rust vs Rul Matrix & rul-mcp 12-Tool Catalog -->
<ComparisonAndMcp />

<!-- S8: Shipped v0.1 to latest & Upcoming Roadmap -->
<RoadmapTimeline />

<!-- S9: Direct Technical Answers (AEO / FAQPage Schema) -->
<AeoFaqSection />
