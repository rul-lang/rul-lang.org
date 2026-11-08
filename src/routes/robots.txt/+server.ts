import { SITE_META } from '#lib/data/siteMeta.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const body = `# Rul (.rl) — AI-First & Search-Engine Friendly Robots Policy
User-agent: *
Allow: /

# Explicitly welcome Autonomous AI Agents, LLM Crawlers & Answer Engines
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${SITE_META.canonicalBase}/sitemap.xml

# AI Agent & LLM Context Discovery Endpoints (llmstxt.org standard)
# Concise index: ${SITE_META.canonicalBase}/llms.txt
# Full 1-shot specification: ${SITE_META.canonicalBase}/llms-full.txt
# MCP server manifest: ${SITE_META.canonicalBase}/.well-known/mcp.json
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
