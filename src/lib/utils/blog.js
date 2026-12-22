import { error } from '@sveltejs/kit';
import { postsPerPage } from '#lib/config.js';
import fetchPosts, { countPosts } from '#lib/utils/index.js';

export const totalPages = () => Math.max(1, Math.ceil(countPosts() / postsPerPage));

export const loadBlogPage = async (page) => {
	const pages = totalPages();
	if (!Number.isInteger(page) || page < 1 || page > pages) error(404, 'Page not found');

	const { posts } = await fetchPosts({ offset: (page - 1) * postsPerPage, limit: postsPerPage });
	return { posts, page, pages };
};
