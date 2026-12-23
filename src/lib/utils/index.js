import { postsPerPage } from '#lib/config.js';
import { parseFrontmatter } from '#lib/utils/frontmatter.js';

// Posts are read as raw text: importing them would compile each one and process all its images
const postSources = import.meta.glob('/src/lib/posts/*/*.md', {
	query: '?raw',
	import: 'default'
});

// Lazy so only the covers of the posts actually returned are processed
const coverLoaders = Object.fromEntries(
	Object.entries(
		import.meta.glob('/src/lib/images/covers/*.{jpg,jpeg,png}', {
			import: 'default',
			query: '?enhanced&w=640;1280'
		})
	).map(([path, load]) => [path.split('/').pop(), load])
);

const loadCover = (coverImage) => coverLoaders[coverImage?.split('/').pop()]?.() ?? null;

const fetchPosts = async ({ offset = 0, limit = postsPerPage, category = '' } = {}) => {
	const posts = await Promise.all(
		Object.entries(postSources).map(async ([path, load]) => {
			const metadata = parseFrontmatter(await load());
			const slug = path.split('/').pop().slice(0, -3);
			return { ...metadata, slug };
		})
	);

	let sortedPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date));

	if (category) {
		sortedPosts = sortedPosts.filter((post) => post.categories.includes(category));
	}

	if (offset) {
		sortedPosts = sortedPosts.slice(offset);
	}

	if (limit && limit < sortedPosts.length && limit != -1) {
		sortedPosts = sortedPosts.slice(0, limit);
	}

	sortedPosts = await Promise.all(
		sortedPosts.map(async (post) => ({
			title: post.title,
			slug: post.slug,
			description: post.description,
			coverImage: await loadCover(post.coverImage),
			// coverWidth: post.coverWidth,
			// coverHeight: post.coverHeight,
			date: post.date,
			categories: post.categories
		}))
	);

	return {
		posts: sortedPosts
	};
};

export const countPosts = () => Object.keys(postSources).length;

export default fetchPosts;
