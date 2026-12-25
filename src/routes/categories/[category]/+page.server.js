import { error } from '@sveltejs/kit';
import fetchPosts from '#lib/utils/index.js';

export const load = async ({ params }) => {
	const { posts } = await fetchPosts({ category: params.category, limit: -1 });
	if (!posts.length) error(404, 'Category not found');
	return { posts, category: params.category };
};
