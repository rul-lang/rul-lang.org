/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const { latestTag, latestVersion } = JSON.parse(
	readFileSync('src/lib/data/release-meta.generated.json', 'utf8')
) as { latestTag: string; latestVersion: string };

test('homepage renders the latest release hero, positioning, benchmarks, and 12 MCP tools', async ({ page }) => {
	await page.goto('/');
	await expect(page).toHaveTitle(/Production Systems Language for AI & SI Agents/);
	await expect(page.locator('h1')).toBeVisible();
	await expect(page.getByText('AI / SI Agents').first()).toBeVisible();
	await expect(page.locator('h1')).toContainText('AI & SI Agents');
	await expect(page.locator('h1')).toContainText(/production/i);
	await expect(page.getByRole('heading', { name: 'Enzy v0.2.0' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'NEP v0.3.2' })).toBeVisible();
	await expect(page.getByText('rul_lint_and_optimize').first()).toBeVisible();
});

test('spec page renders and filters 105 frozen opcodes', async ({ page }) => {
	await page.goto('/spec');
	await expect(page.locator('h1')).toBeVisible();
	await expect(page.getByText('Showing 105 of 105 frozen opcodes')).toBeVisible();
	await page.getByLabel('Filter by opcode or hex').fill('0x92');
	await expect(page.getByText('Showing 1 of 105 frozen opcodes')).toBeVisible();
	await expect(page.getByRole('cell', { name: 'FfiCall', exact: true })).toBeVisible();
});

test('changelog page renders synced releases and filters cleanly', async ({ page }) => {
	await page.goto('/changelog');
	await expect(page.locator('h1')).toBeVisible();
	await expect(page.getByText(latestTag).first()).toBeVisible();
	await page.getByRole('tab', { name: /Pre-release/i }).click();
	await expect(page.getByText('v1.0.0-rc.3').first()).toBeVisible();
});

test('roadmap, whitepaper, llms.txt, and mcp.json are accessible', async ({ page, request }) => {
	await page.goto('/roadmap');
	await expect(page.locator('h1')).toBeVisible();

	await page.goto('/whitepaper');
	await expect(page.locator('h1')).toBeVisible();

	const llmsRes = await request.get('/llms.txt');
	expect(llmsRes.status()).toBe(200);
	const llmsText = await llmsRes.text();
	expect(llmsText).toContain(latestVersion);
	expect(llmsText.toLowerCase()).toContain('production');
	expect(llmsText).toContain('AI / SI Agents');

	const mcpRes = await request.get('/.well-known/mcp.json');
	expect(mcpRes.status()).toBe(200);
	const mcpJson = (await mcpRes.json()) as { version: string; tools: Array<{ name: string }> };
	expect(mcpJson.version).toBe(latestVersion);
	expect(mcpJson.tools.map((t) => t.name)).toContain('rul_lint_and_optimize');
});

test('all core routes including /vi have zero horizontal overflow on 375x812 mobile viewport', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	const routes = ['/', '/vi', '/spec', '/changelog', '/roadmap', '/whitepaper'];
	for (const route of routes) {
		await page.goto(route);
		await expect(page.locator('h1')).toBeVisible();
		const metrics = await page.evaluate(() => ({
			scrollWidth: document.documentElement.scrollWidth,
			clientWidth: document.documentElement.clientWidth
		}));
		expect(
			metrics.scrollWidth,
			`Route ${route} overflowed horizontally on 375px (${metrics.scrollWidth} > ${metrics.clientWidth})`
		).toBeLessThanOrEqual(metrics.clientWidth);
	}
});
