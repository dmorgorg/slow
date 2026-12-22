export const load = async ({ url, fetch }) => {
	const postResponse = await fetch(`${url.origin}/api/posts.json`);
	const posts = await postResponse.json();

	// const totalRes = await fetch(`${url.origin}/api/posts/count`);
	// const total = await totalRes.json();

	return { posts };
};
