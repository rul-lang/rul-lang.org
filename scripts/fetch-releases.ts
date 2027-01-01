/// <reference types="node" />
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface ReleaseAsset {
	name: string;
	size: number;
	download_count: number;
	browser_download_url: string;
}

export interface ReleaseEntry {
	id: number;
	tag_name: string;
	name: string;
	published_at: string;
	prerelease: boolean;
	html_url: string;
	body: string;
	assets: ReleaseAsset[];
}

export interface ReleaseMeta {
	source: string;
	generatedAt: string;
	latestTag: string;
	latestVersion: string;
	latestPublishedAt: string;
	latestUrl: string;
	releaseCount: number;
}

export interface ReleasesSnapshot {
	source: string;
	generatedAt: string;
	latestTag: string;
	latestVersion: string;
	latestPublishedAt: string;
	latestUrl: string;
	releases: ReleaseEntry[];
}

interface GitHubReleaseApiItem {
	id?: unknown;
	tag_name?: unknown;
	name?: unknown;
	published_at?: unknown;
	created_at?: unknown;
	draft?: unknown;
	prerelease?: unknown;
	html_url?: unknown;
	body?: unknown;
	assets?: unknown;
}

interface GitHubAssetApiItem {
	name?: unknown;
	size?: unknown;
	download_count?: unknown;
	browser_download_url?: unknown;
}

const API_URL = 'https://api.github.com/repos/rul-lang/rul/releases?per_page=30';
const REPO_URL = 'https://github.com/rul-lang/rul';
const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, '../src/lib/data/releases.generated.json');
const META_OUTPUT_PATH = resolve(__dirname, '../src/lib/data/release-meta.generated.json');

export function buildReleaseMeta(snapshot: ReleasesSnapshot): ReleaseMeta {
	return {
		source: snapshot.source,
		generatedAt: snapshot.generatedAt,
		latestTag: snapshot.latestTag,
		latestVersion: snapshot.latestVersion,
		latestPublishedAt: snapshot.latestPublishedAt,
		latestUrl: snapshot.latestUrl,
		releaseCount: snapshot.releases.length
	};
}

function isValidGithubUrl(raw: unknown): raw is string {
	if (typeof raw !== 'string') return false;
	try {
		const parsed = new URL(raw);
		return parsed.protocol === 'https:' && parsed.hostname === 'github.com';
	} catch {
		return false;
	}
}

function normalizeRelease(raw: GitHubReleaseApiItem): ReleaseEntry | null {
	if (raw.draft === true) return null;
	if (typeof raw.tag_name !== 'string' || !raw.tag_name.trim()) return null;

	const tag = raw.tag_name.trim();
	const publishedRaw =
		typeof raw.published_at === 'string' && raw.published_at
			? raw.published_at
			: typeof raw.created_at === 'string' && raw.created_at
				? raw.created_at
				: '2027-01-01T00:00:00Z';

	const htmlUrl = isValidGithubUrl(raw.html_url)
		? raw.html_url
		: `${REPO_URL}/releases/tag/${encodeURIComponent(tag)}`;

	const assets: ReleaseAsset[] = [];
	if (Array.isArray(raw.assets)) {
		for (const item of raw.assets as GitHubAssetApiItem[]) {
			if (
				typeof item?.name === 'string' &&
				item.name.trim() &&
				isValidGithubUrl(item.browser_download_url)
			) {
				assets.push({
					name: item.name.trim(),
					size: typeof item.size === 'number' && Number.isFinite(item.size) ? item.size : 0,
					download_count:
						typeof item.download_count === 'number' && Number.isFinite(item.download_count)
							? item.download_count
							: 0,
					browser_download_url: item.browser_download_url
				});
			}
		}
	}

	return {
		id: typeof raw.id === 'number' ? raw.id : 0,
		tag_name: tag,
		name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : tag,
		published_at: publishedRaw,
		prerelease: raw.prerelease === true,
		html_url: htmlUrl,
		body: typeof raw.body === 'string' ? raw.body : '',
		assets
	};
}

function readExistingSnapshot(): ReleasesSnapshot | null {
	if (!existsSync(OUTPUT_PATH)) return null;
	try {
		const parsed = JSON.parse(readFileSync(OUTPUT_PATH, 'utf8')) as ReleasesSnapshot;
		if (parsed && Array.isArray(parsed.releases) && parsed.releases.length > 0 && parsed.latestTag) {
			return parsed;
		}
	} catch {
		return null;
	}
	return null;
}

/** A deploy must never publish a stale snapshot: in CI only pull requests may fall back to it. */
export function canUseSnapshot(env: Record<string, string | undefined>): boolean {
	return !env.CI || env.GITHUB_EVENT_NAME === 'pull_request';
}

async function fetchReleases(): Promise<void> {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'rul-lang-org-release-sync'
	};
	const token = process.env.GITHUB_TOKEN?.trim();
	if (token) {
		headers.Authorization = `Bearer ${token}`;
	}

	try {
		const res = await fetch(API_URL, {
			headers,
			signal: AbortSignal.timeout(15_000)
		});

		if (!res.ok) {
			throw new Error(`GitHub API HTTP ${res.status} ${res.statusText}`);
		}

		const data = (await res.json()) as unknown;
		if (!Array.isArray(data)) {
			throw new Error('GitHub API response is not an array');
		}

		const releases = data
			.map((item) => normalizeRelease(item as GitHubReleaseApiItem))
			.filter((item): item is ReleaseEntry => item !== null);

		if (releases.length === 0) {
			throw new Error('GitHub API returned 0 published releases');
		}

		const latest = releases.find((r) => !r.prerelease) ?? releases[0];
		const latestTag = latest.tag_name.startsWith('v') ? latest.tag_name : `v${latest.tag_name}`;
		const latestVersion = latestTag.replace(/^v/i, '');
		const latestPublishedAt = latest.published_at.slice(0, 10);

		const snapshot: ReleasesSnapshot = {
			source: API_URL,
			generatedAt: new Date().toISOString(),
			latestTag,
			latestVersion,
			latestPublishedAt,
			latestUrl: latest.html_url,
			releases
		};

		const meta = buildReleaseMeta(snapshot);

		mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
		writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
		writeFileSync(META_OUTPUT_PATH, `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
		console.log(
			`[fetch-releases] Synced ${releases.length} releases (latest: ${latestTag}, ${latestPublishedAt}) -> ${OUTPUT_PATH} & ${META_OUTPUT_PATH}`
		);
	} catch (err) {
		const existing = canUseSnapshot(process.env) ? readExistingSnapshot() : null;
		if (existing) {
			mkdirSync(dirname(META_OUTPUT_PATH), { recursive: true });
			writeFileSync(META_OUTPUT_PATH, `${JSON.stringify(buildReleaseMeta(existing), null, 2)}\n`, 'utf8');
			console.warn(
				`[fetch-releases] Warning: live sync failed (${err instanceof Error ? err.message : String(err)}). Using committed snapshot (${existing.latestTag}, ${existing.releases.length} releases).`
			);
			return;
		}
		console.error(
			`[fetch-releases] Error: live sync failed and this build may not use the snapshot at ${OUTPUT_PATH}:`,
			err
		);
		process.exit(1);
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	await fetchReleases();
}
