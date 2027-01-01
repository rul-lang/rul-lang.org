import base from './mcp.manifest.json';
import { SITE_META } from './siteMeta.js';

/** The published /.well-known/mcp.json: static description plus the current release version. */
export function buildMcpManifest(version: string = SITE_META.defaultVersion) {
	const { schemaVersion, name, title, ...rest } = base;
	return { schemaVersion, name, title, version, ...rest };
}
