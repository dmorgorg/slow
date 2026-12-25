import fetchPosts from '#lib/utils/index.js';

export const load = async () => {
	const { posts } = await fetchPosts({ limit: -1 });
	const counts = {};
	for (const post of posts) {
		for (const category of post.categories) {
			counts[category] = (counts[category] ?? 0) + 1;
		}
	}
	return {
		posts,
		uniqueCategories: Object.entries(counts).map(([title, count]) => ({ title, count }))
	};
};
