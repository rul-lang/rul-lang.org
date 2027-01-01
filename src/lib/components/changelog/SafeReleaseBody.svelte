<script lang="ts">
	import {
		parseSafeReleaseMarkdown,
		type InlineToken
	} from '#lib/utils/safeReleaseMarkdown.js';

	interface Props {
		markdown: string;
	}

	let { markdown }: Props = $props();
	const blocks = $derived(parseSafeReleaseMarkdown(markdown));
</script>

{#snippet renderInline(tokens: InlineToken[])}
	{#each tokens as tok, idx (idx)}
		{#if tok.type === 'code'}
			<code class="font-binary break-all rounded bg-surface-2 px-1.5 py-0.5 text-[11px] text-fg-primary">
				{tok.text}
			</code>
		{:else if tok.type === 'bold'}
			<strong class="font-bold text-fg-primary">{tok.text}</strong>
		{:else if tok.type === 'italic'}
			<em class="italic">{tok.text}</em>
		{:else if tok.type === 'link'}
			<a
				href={tok.href}
				target="_blank"
				rel="noopener noreferrer"
				class="text-lane-algorithm underline decoration-lane-algorithm/40 hover:decoration-lane-algorithm break-words"
			>
				{tok.text}
			</a>
		{:else}
			{tok.text}
		{/if}
	{/each}
{/snippet}

<div class="min-w-0 space-y-3 break-words text-xs leading-relaxed text-fg-secondary sm:text-sm">
	{#each blocks as block, bIdx (bIdx)}
		{#if block.type === 'heading'}
			{#if block.level === 1 || block.level === 2}
				<h4 class="pt-2 text-sm font-extrabold text-fg-primary sm:text-base">
					{@render renderInline(block.tokens)}
				</h4>
			{:else}
				<h5 class="pt-1.5 text-xs font-bold text-fg-primary sm:text-sm">
					{@render renderInline(block.tokens)}
				</h5>
			{/if}
		{:else if block.type === 'paragraph'}
			<p class="leading-relaxed">
				{@render renderInline(block.tokens)}
			</p>
		{:else if block.type === 'blockquote'}
			<blockquote class="border-l-2 border-lane-algorithm bg-canvas px-3 py-2 text-fg-muted">
				{@render renderInline(block.tokens)}
			</blockquote>
		{:else if block.type === 'code'}
			<pre class="font-binary overflow-x-auto rounded-lg border border-grid bg-canvas p-3 text-xs text-fg-primary"><code>{block.content}</code></pre>
		{:else if block.type === 'hr'}
			<hr class="border-grid" />
		{:else if block.type === 'list'}
			{#if block.ordered}
				<ol class="list-decimal space-y-1.5 pl-5">
					{#each block.items as item, iIdx (iIdx)}
						<li class="leading-relaxed">{@render renderInline(item)}</li>
					{/each}
				</ol>
			{:else}
				<ul class="list-disc space-y-1.5 pl-5">
					{#each block.items as item, iIdx (iIdx)}
						<li class="leading-relaxed">{@render renderInline(item)}</li>
					{/each}
				</ul>
			{/if}
		{:else if block.type === 'table'}
			<div class="overflow-x-auto rounded-lg border border-grid bg-canvas">
				<table class="font-binary w-full border-collapse text-left text-xs">
					<thead>
						<tr class="border-b border-grid bg-surface-2 text-fg-muted">
							{#each block.headers as head, hIdx (hIdx)}
								<th scope="col" class="px-3 py-2 font-bold">
									{@render renderInline(head)}
								</th>
							{/each}
						</tr>
					</thead>
					<tbody class="divide-y divide-grid">
						{#each block.rows as row, rIdx (rIdx)}
							<tr>
								{#each row as cell, cIdx (cIdx)}
									<td class="px-3 py-2 font-sans text-fg-secondary">
										{@render renderInline(cell)}
									</td>
								{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	{/each}
</div>
