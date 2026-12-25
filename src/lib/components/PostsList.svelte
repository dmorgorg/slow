<script>
	import PostCard from '#lib/components/PostCard.svelte';
	/**
	 * @typedef {Object} Props
	 * @property {any} data
	 */
	/** @type {Props} */
	let { data } = $props();
</script>

<ul class="posts-list">
	{#each data.posts as post, index}
		<li class="post">
			<a href="/{post.slug}">
				<PostCard
					img={post.coverImage}
					title={post.title}
					date={post.date}
					description={post.description}
				/>
			</a>
		</li>
	{/each}
</ul>

<style>
	.posts-list {
		display: grid;
		gap: 2em;
		grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
		grid-template-rows: repeat(auto-fit);
		list-style-type: none;
		padding: 0;
	}

	a {
		text-decoration: none;
		color: inherit;
	}
</style>
