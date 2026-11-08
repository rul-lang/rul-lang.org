import { SITE_META } from '#lib/data/siteMeta.js';

interface CachedRelease {
	tag: string;
	version: string;
	url: string;
	publishedAt: string;
	fetchedAt: number;
}

const CACHE_KEY = 'rul_github_release_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

class ReleaseStore {
	tag = $state<string>(SITE_META.defaultTag);
	version = $state<string>(SITE_META.defaultVersion);
	url = $state<string>(`${SITE_META.githubRepo}/releases/tag/${SITE_META.defaultTag}`);
	publishedAt = $state<string>('2026-11-07');
	isLive = $state<boolean>(false);

	applyRelease(tagRaw: string, htmlUrl?: string, publishedIso?: string) {
		const cleanTag = tagRaw.trim().startsWith('v') ? tagRaw.trim() : `v${tagRaw.trim()}`;
		const cleanVersion = cleanTag.replace(/^v/i, '');
		this.tag = cleanTag;
		this.version = cleanVersion;
		this.url = htmlUrl || `${SITE_META.githubRepo}/releases/tag/${cleanTag}`;
		if (publishedIso) {
			this.publishedAt = publishedIso.slice(0, 10);
		}
		this.isLive = true;
	}

	async initReleaseFetch() {
		if (typeof window === 'undefined') return;

		try {
			const cachedRaw = sessionStorage.getItem(CACHE_KEY);
			if (cachedRaw) {
				const parsed = JSON.parse(cachedRaw) as CachedRelease;
				if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS && parsed.tag) {
					this.applyRelease(parsed.tag, parsed.url, parsed.publishedAt);
					return;
				}
			}
		} catch {
			// Ignore storage errors
		}

		try {
			const res = await fetch(SITE_META.githubReleasesApi, {
				headers: { Accept: 'application/vnd.github+json' }
			});
			if (res.ok) {
				const data = (await res.json()) as {
					tag_name?: string;
					html_url?: string;
					published_at?: string;
				};
				if (data.tag_name) {
					this.applyRelease(data.tag_name, data.html_url, data.published_at);
					this.saveCache();
					return;
				}
			}

			// Fallback to /tags if latest release endpoint returns 404
			const tagsRes = await fetch(SITE_META.githubTagsApi, {
				headers: { Accept: 'application/vnd.github+json' }
			});
			if (tagsRes.ok) {
				const tags = (await tagsRes.json()) as Array<{ name?: string }>;
				if (Array.isArray(tags) && tags[0]?.name) {
					const tagName = tags[0].name;
					this.applyRelease(tagName, `${SITE_META.githubRepo}/releases/tag/${tagName}`);
					this.saveCache();
				}
			}
		} catch {
			// Retain v0.4.0 baseline fallback if offline or rate-limited
		}
	}

	private saveCache() {
		try {
			const payload: CachedRelease = {
				tag: this.tag,
				version: this.version,
				url: this.url,
				publishedAt: this.publishedAt,
				fetchedAt: Date.now()
			};
			sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
		} catch {
			// Ignore storage errors
		}
	}
}

export const releaseStore = new ReleaseStore();
