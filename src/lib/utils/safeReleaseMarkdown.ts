export type InlineToken =
	| { type: 'text'; text: string }
	| { type: 'bold'; text: string }
	| { type: 'italic'; text: string }
	| { type: 'code'; text: string }
	| { type: 'link'; text: string; href: string };

export type ReleaseBlock =
	| { type: 'heading'; level: 1 | 2 | 3 | 4; tokens: InlineToken[] }
	| { type: 'paragraph'; tokens: InlineToken[] }
	| { type: 'list'; ordered: boolean; items: InlineToken[][] }
	| { type: 'code'; lang: string; content: string }
	| { type: 'blockquote'; tokens: InlineToken[] }
	| { type: 'table'; headers: InlineToken[][]; rows: InlineToken[][][] }
	| { type: 'hr' };

/**
 * Validates that a URL uses strictly the https:// scheme without control characters.
 * Rejects javascript:, data:, vbscript:, http:, file:, and malformed URLs.
 */
export function isSafeHttpsUrl(raw: string): boolean {
	const trimmed = raw.trim();
	if (!trimmed || /[\u0000-\u001F\u007F\s]/.test(trimmed)) {
		return false;
	}
	try {
		const parsed = new URL(trimmed);
		return parsed.protocol === 'https:';
	} catch {
		return false;
	}
}

/**
 * Validates that a release download asset points strictly to https://github.com/.
 */
export function isSafeGithubAssetUrl(raw: string): boolean {
	if (!isSafeHttpsUrl(raw)) return false;
	try {
		const parsed = new URL(raw.trim());
		return parsed.hostname === 'github.com';
	} catch {
		return false;
	}
}

function stripWrappingFormatting(label: string): string {
	return label.replace(/^(`+|\*\*|__|\*|_)/, '').replace(/(`+|\*\*|__|\*|_)$/, '').trim();
}

export function parseInlineTokens(input: string): InlineToken[] {
	const tokens: InlineToken[] = [];
	// Order: inline code, markdown link, bold, italic, bare https URL
	// As on GitHub, an underscore between letters or digits (hash_join_sum_i64) is never emphasis.
	const pattern =
		/(`[^`\n]+`)|(\[([^\]]+)\]\(([^)\s]+(?:\s+"[^"]*")?)\))|(\*\*([^*]+)\*\*)|((?<![\p{L}\p{N}_])__((?:[^_\n]|(?<=[\p{L}\p{N}])_(?=[\p{L}\p{N}]))+)__(?![\p{L}\p{N}_]))|(\*([^*\n]+)\*)|((?<![\p{L}\p{N}_])_((?:[^_\n]|(?<=[\p{L}\p{N}])_(?=[\p{L}\p{N}]))+)_(?![\p{L}\p{N}_]))|(https:\/\/[^\s<>)\]]+)/gu;

	let lastIndex = 0;
	let match: RegExpExecArray | null;

	while ((match = pattern.exec(input)) !== null) {
		if (match.index > lastIndex) {
			tokens.push({ type: 'text', text: input.slice(lastIndex, match.index) });
		}

		if (match[1]) {
			tokens.push({ type: 'code', text: match[1].slice(1, -1) });
		} else if (match[2]) {
			const rawLabel = match[3] ?? '';
			const rawTarget = (match[4] ?? '').replace(/\s+"[^"]*"$/, '').trim();
			const cleanLabel = stripWrappingFormatting(rawLabel) || rawLabel;
			if (isSafeHttpsUrl(rawTarget)) {
				tokens.push({ type: 'link', text: cleanLabel, href: rawTarget });
			} else {
				// Unsafe protocol (javascript:, data:, vbscript:, etc.) degrades to plain text
				tokens.push({ type: 'text', text: cleanLabel });
			}
		} else if (match[5]) {
			tokens.push({ type: 'bold', text: match[6] ?? '' });
		} else if (match[7]) {
			tokens.push({ type: 'bold', text: match[8] ?? '' });
		} else if (match[9]) {
			tokens.push({ type: 'italic', text: match[10] ?? '' });
		} else if (match[11]) {
			tokens.push({ type: 'italic', text: match[12] ?? '' });
		} else if (match[13]) {
			let url = match[13];
			let trailing = '';
			while (/[.,;:!?]$/.test(url)) {
				trailing = url.slice(-1) + trailing;
				url = url.slice(0, -1);
			}
			if (isSafeHttpsUrl(url)) {
				tokens.push({ type: 'link', text: url, href: url });
			} else {
				tokens.push({ type: 'text', text: url });
			}
			if (trailing) {
				tokens.push({ type: 'text', text: trailing });
			}
		}

		lastIndex = pattern.lastIndex;
	}

	if (lastIndex < input.length) {
		tokens.push({ type: 'text', text: input.slice(lastIndex) });
	}

	return tokens.length > 0 ? tokens : [{ type: 'text', text: '' }];
}

function splitTableRow(line: string): string[] {
	const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
	return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
	const trimmed = line.trim();
	if (!trimmed.includes('|')) return false;
	const cells = splitTableRow(trimmed);
	return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function isBlockBoundary(line: string): boolean {
	const t = line.trim();
	if (!t) return true;
	if (/^```/.test(t)) return true;
	if (/^#{1,6}\s+/.test(t)) return true;
	if (/^(-{3,}|\*{3,}|_{3,})$/.test(t)) return true;
	if (/^>\s?/.test(t)) return true;
	if (/^[-*+]\s+/.test(t)) return true;
	if (/^\d+\.\s+/.test(t)) return true;
	return false;
}

/**
 * Parses GitHub Release Markdown into a typed AST safe to render with Svelte templates
 * without using {@html}. Raw HTML tags remain literal escaped text nodes.
 */
export function parseSafeReleaseMarkdown(markdown: string): ReleaseBlock[] {
	if (!markdown || !markdown.trim()) return [];

	const lines = markdown.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
	const blocks: ReleaseBlock[] = [];
	let i = 0;

	while (i < lines.length) {
		const rawLine = lines[i] ?? '';
		const trimmed = rawLine.trim();

		if (!trimmed) {
			i++;
			continue;
		}

		// Fenced code block
		const fenceMatch = trimmed.match(/^```([A-Za-z0-9_+-]*)/);
		if (fenceMatch) {
			const lang = fenceMatch[1] ?? '';
			const codeLines: string[] = [];
			i++;
			while (i < lines.length && !/^```/.test((lines[i] ?? '').trim())) {
				codeLines.push(lines[i] ?? '');
				i++;
			}
			if (i < lines.length) i++; // skip closing fence
			blocks.push({ type: 'code', lang, content: codeLines.join('\n') });
			continue;
		}

		// Horizontal rule
		if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
			blocks.push({ type: 'hr' });
			i++;
			continue;
		}

		// Heading (#..####)
		const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
		if (headingMatch) {
			const rawLevel = headingMatch[1].length;
			const level = (rawLevel > 4 ? 4 : rawLevel) as 1 | 2 | 3 | 4;
			blocks.push({
				type: 'heading',
				level,
				tokens: parseInlineTokens(headingMatch[2].trim())
			});
			i++;
			continue;
		}

		// Blockquote
		if (/^>\s?/.test(trimmed)) {
			const quoteLines: string[] = [];
			while (i < lines.length && /^>\s?/.test((lines[i] ?? '').trim())) {
				quoteLines.push((lines[i] ?? '').trim().replace(/^>\s?/, ''));
				i++;
			}
			blocks.push({
				type: 'blockquote',
				tokens: parseInlineTokens(quoteLines.join(' ').trim())
			});
			continue;
		}

		// Markdown table (header line + separator line)
		if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? '')) {
			const headers = splitTableRow(trimmed).map((cell) => parseInlineTokens(cell));
			i += 2;
			const rows: InlineToken[][][] = [];
			while (i < lines.length) {
				const rowLine = (lines[i] ?? '').trim();
				if (!rowLine || !rowLine.includes('|')) break;
				rows.push(splitTableRow(rowLine).map((cell) => parseInlineTokens(cell)));
				i++;
			}
			blocks.push({ type: 'table', headers, rows });
			continue;
		}

		// Unordered list
		if (/^[-*+]\s+/.test(trimmed)) {
			const items: InlineToken[][] = [];
			while (i < lines.length) {
				const cur = lines[i] ?? '';
				const curTrimmed = cur.trim();
				const itemMatch = curTrimmed.match(/^[-*+]\s+(.+)$/);
				if (itemMatch) {
					let itemText = itemMatch[1].trim();
					i++;
					// Continuation indented lines
					while (
						i < lines.length &&
						/^\s{2,}\S/.test(lines[i] ?? '') &&
						!/^\s*[-*+]\s+/.test(lines[i] ?? '') &&
						!/^\s*\d+\.\s+/.test(lines[i] ?? '')
					) {
						itemText += ' ' + (lines[i] ?? '').trim();
						i++;
					}
					items.push(parseInlineTokens(itemText));
				} else if (/^\s+[-*+]\s+(.+)$/.test(cur)) {
					const nested = cur.trim().replace(/^[-*+]\s+/, '');
					items.push(parseInlineTokens(nested));
					i++;
				} else {
					break;
				}
			}
			blocks.push({ type: 'list', ordered: false, items });
			continue;
		}

		// Ordered list
		if (/^\d+\.\s+/.test(trimmed)) {
			const items: InlineToken[][] = [];
			while (i < lines.length) {
				const curTrimmed = (lines[i] ?? '').trim();
				const itemMatch = curTrimmed.match(/^\d+\.\s+(.+)$/);
				if (!itemMatch) break;
				let itemText = itemMatch[1].trim();
				i++;
				while (
					i < lines.length &&
					/^\s{2,}\S/.test(lines[i] ?? '') &&
					!/^\s*\d+\.\s+/.test(lines[i] ?? '')
				) {
					itemText += ' ' + (lines[i] ?? '').trim();
					i++;
				}
				items.push(parseInlineTokens(itemText));
			}
			blocks.push({ type: 'list', ordered: true, items });
			continue;
		}

		// Paragraph
		const paraLines: string[] = [trimmed];
		i++;
		while (i < lines.length && !isBlockBoundary(lines[i] ?? '')) {
			const nextLine = (lines[i] ?? '').trim();
			if (nextLine.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? '')) {
				break;
			}
			paraLines.push(nextLine);
			i++;
		}
		blocks.push({
			type: 'paragraph',
			tokens: parseInlineTokens(paraLines.join(' '))
		});
	}

	return blocks;
}
