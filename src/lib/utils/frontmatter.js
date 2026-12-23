const unquote = (value) => {
	const v = value.trim();
	if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replaceAll("''", "'");
	if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) return v.slice(1, -1);
	if (v === 'true') return true;
	if (v === 'false') return false;
	return v;
};

/**
 * Reads the YAML frontmatter of a post: scalars and `- item` lists, which is all the posts use.
 * Lets the post list read metadata without compiling the post and processing its images.
 */
export function parseFrontmatter(raw) {
	const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
	const data = {};
	if (!match) return data;

	let listKey = null;
	for (const line of match[1].split(/\r?\n/)) {
		if (!line.trim() || line.trimStart().startsWith('#')) continue;

		const item = /^\s+-\s+(.*)$/.exec(line);
		if (item && listKey) {
			data[listKey].push(unquote(item[1]));
			continue;
		}

		const pair = /^([\w-]+):\s*(.*)$/.exec(line);
		if (!pair) continue;
		const [, key, value] = pair;
		if (value === '') {
			listKey = key;
			data[key] = [];
		} else {
			listKey = null;
			data[key] = unquote(value);
		}
	}
	return data;
}
