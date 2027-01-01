import { RELEASE_META, SITE_META } from '#lib/data/siteMeta.js';
import { isSafeGithubAssetUrl, isSafeHttpsUrl } from '#lib/utils/safeReleaseMarkdown.js';
import type { ReleaseAsset, ReleaseEntry } from '#lib/types/rul.js';

interface CachedReleasesPayload {
	releases: ReleaseEntry[];
	fetchedAt: number;
}

const CACHE_KEY = 'rul_github_releases_list_v2';
const CACHE_TTL_MS = 15 * 60 * 1000;

export type ReleaseSyncStatus = 'static' | 'loading' | 'live' | 'error';

interface GitHubRawRelease {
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

function normalizeClientRelease(raw: GitHubRawRelease): ReleaseEntry | null {
	if (raw.draft === true) return null;
	if (typeof raw.tag_name !== 'string' || !raw.tag_name.trim()) return null;

	const tag = raw.tag_name.trim();
	const publishedRaw =
		typeof raw.published_at === 'string' && raw.published_at
			? raw.published_at
			: typeof raw.created_at === 'string' && raw.created_at
				? raw.created_at
				: SITE_META.defaultPublishedAt;

	const htmlUrl =
		typeof raw.html_url === 'string' && isSafeHttpsUrl(raw.html_url)
			? raw.html_url
			: `${SITE_META.githubRepo}/releases/tag/${encodeURIComponent(tag)}`;

	const assets: ReleaseAsset[] = [];
	if (Array.isArray(raw.assets)) {
		for (const item of raw.assets as Array<Record<string, unknown>>) {
			if (
				typeof item?.name === 'string' &&
				item.name.trim() &&
				typeof item?.browser_download_url === 'string' &&
				isSafeGithubAssetUrl(item.browser_download_url)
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

class ReleaseStore {
	tag = $state<string>(SITE_META.defaultTag);
	version = $state<string>(SITE_META.defaultVersion);
	url = $state<string>(SITE_META.defaultReleaseUrl);
	publishedAt = $state<string>(SITE_META.defaultPublishedAt);
	isLive = $state<boolean>(false);

	releases = $state<ReleaseEntry[]>([]);
	syncStatus = $state<ReleaseSyncStatus>('static');
	syncError = $state<string | null>(null);
	lastSyncedAt = $state<string>(RELEASE_META.generatedAt);

	private inflight: Promise<void> | null = null;

	seedStaticReleases(items: ReleaseEntry[], generatedAt?: string) {
		if (this.releases.length === 0 && items.length > 0) {
			this.releases = items;
			if (generatedAt) {
				this.lastSyncedAt = generatedAt;
			}
		}
	}

	applyRelease(tagRaw: string, htmlUrl?: string, publishedIso?: string) {
		const cleanTag = tagRaw.trim().startsWith('v') ? tagRaw.trim() : `v${tagRaw.trim()}`;
		const cleanVersion = cleanTag.replace(/^v/i, '');
		this.tag = cleanTag;
		this.version = cleanVersion;
		this.url =
			htmlUrl && isSafeHttpsUrl(htmlUrl)
				? htmlUrl
				: `${SITE_META.githubRepo}/releases/tag/${cleanTag}`;
		if (publishedIso) {
			this.publishedAt = publishedIso.slice(0, 10);
		}
		this.isLive = true;
	}

	applyReleasesList(items: ReleaseEntry[], syncedIso?: string) {
		if (items.length === 0) return;
		this.releases = items;
		const latest = items.find((r) => !r.prerelease) ?? items[0];
		this.applyRelease(latest.tag_name, latest.html_url, latest.published_at);
		this.syncStatus = 'live';
		this.syncError = null;
		if (syncedIso) {
			this.lastSyncedAt = syncedIso;
		}
	}

	async initReleaseFetch(force = false): Promise<void> {
		if (typeof window === 'undefined') return;
		if (this.inflight && !force) return this.inflight;

		if (!force) {
			try {
				const cachedRaw = sessionStorage.getItem(CACHE_KEY);
				if (cachedRaw) {
					const parsed = JSON.parse(cachedRaw) as CachedReleasesPayload;
					if (
						Date.now() - parsed.fetchedAt < CACHE_TTL_MS &&
						Array.isArray(parsed.releases) &&
						parsed.releases.length > 0
					) {
						this.applyReleasesList(parsed.releases, new Date(parsed.fetchedAt).toISOString());
						return;
					}
				}
			} catch {
				// Ignore storage errors
			}
		}

		this.syncStatus = 'loading';
		this.syncError = null;

		const run = async () => {
			try {
				const res = await fetch(SITE_META.githubReleasesListApi, {
					headers: { Accept: 'application/vnd.github+json' }
				});
				if (!res.ok) {
					throw new Error(`HTTP ${res.status}`);
				}
				const data = (await res.json()) as unknown;
				if (!Array.isArray(data)) {
					throw new Error('Unexpected GitHub API payload');
				}
				const normalized = data
					.map((item) => normalizeClientRelease(item as GitHubRawRelease))
					.filter((item): item is ReleaseEntry => item !== null);

				if (normalized.length > 0) {
					const nowIso = new Date().toISOString();
					this.applyReleasesList(normalized, nowIso);
					this.saveCache(normalized);
				} else {
					this.syncStatus = 'static';
				}
			} catch (err) {
				this.syncStatus = 'error';
				this.syncError = err instanceof Error ? err.message : 'Network error';
			} finally {
				this.inflight = null;
			}
		};

		this.inflight = run();
		return this.inflight;
	}

	private saveCache(releases: ReleaseEntry[]) {
		try {
			const payload: CachedReleasesPayload = {
				releases,
				fetchedAt: Date.now()
			};
			sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
		} catch {
			// Ignore storage errors
		}
	}
}

export const releaseStore = new ReleaseStore();
