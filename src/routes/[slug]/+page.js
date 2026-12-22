// src/routes/blog/[slug]/+page.js

import { error } from '@sveltejs/kit';

const posts = import.meta.glob('/src/lib/posts/*/*.md');

export const load = async ({ params }) => {
	// console.log(params) //  { slug: '2024-06-26-Porto' }
	const path = Object.keys(posts).find((p) => p.endsWith(`/${params.slug}.md`));
	if (!path) throw error(404, `Could not find ${params.slug}.md`);

	const post = await posts[path]();
	return {
		meta: { ...post.metadata, slug: params.slug },
		PostContent: post.default
	};
};
