import { loadBlogPage, totalPages } from '#lib/utils/blog.js';

export const entries = () =>
	Array.from({ length: totalPages() - 1 }, (_, i) => ({ page: String(i + 2) }));

export const load = ({ params }) => loadBlogPage(Number(params.page));
