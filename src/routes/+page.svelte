<script lang="ts">
	import NodeFrameInspector from '#lib/components/interactive/NodeFrameInspector.svelte';
	import ScheduleBenchmarkLab from '#lib/components/interactive/ScheduleBenchmarkLab.svelte';
	import WhiteBoxTraceWorkbench from '#lib/components/interactive/WhiteBoxTraceWorkbench.svelte';
	import SectionFrame from '#lib/components/layout/SectionFrame.svelte';
	import AeoFaqSection from '#lib/components/sections/AeoFaqSection.svelte';
	import ComparisonAndMcp from '#lib/components/sections/ComparisonAndMcp.svelte';
	import HeroSection from '#lib/components/sections/HeroSection.svelte';
	import MechanismsBento from '#lib/components/sections/MechanismsBento.svelte';
	import RoadmapTimeline from '#lib/components/sections/RoadmapTimeline.svelte';
	import TelemetryStrip from '#lib/components/sections/TelemetryStrip.svelte';
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import * as m from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	const locale = $derived(getLocale());
</script>

<SeoHead
	title={m.site_title()}
	description={m.site_description()}
	path="/"
	{locale}
	includeFaqSchema={true}
/>

<!-- S1: Pareto 60/40 Hero Section -->
<HeroSection />

<!-- S2: 4-Cell Cache-Aligned Telemetry Strip -->
<TelemetryStrip />

<!-- S3: The 20% Focal Interactive 128-Bit Workbench (NodeFrame + .rls + rul trace) -->
<SectionFrame id="workbench" hexOffset="0x80" tag={m.wb_section_tag()} lane="algorithm">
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

<!-- S4: Interactive 1-Byte ScheduleHint Mutator & 80 MB Speed Benchmark Lab -->
<SectionFrame id="benchmarks" hexOffset="0x100" tag={m.bench_section_tag()} lane="schedule">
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

<!-- S5: Four Core Mechanisms Bento Grid -->
<MechanismsBento />

<!-- S6: C vs Go vs Rust vs Rul Comparison Matrix + rul-mcp 6-Tool Showcase -->
<ComparisonAndMcp />

<!-- S7: Six-Month Roadmap from v0.4.0 to v1.0 General-Purpose Systems Language -->
<RoadmapTimeline />

<!-- S8: Direct Technical Answers (AEO / FAQPage Schema) -->
<AeoFaqSection />
