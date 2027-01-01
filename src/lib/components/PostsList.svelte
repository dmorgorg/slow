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
		display: flex;
		flex-wrap: wrap;
		gap: 2em;
		justify-content: center;
		list-style-type: none;
		padding: 0;
	}

	.post {
		flex: 0 1 14rem;
	}

	a {
		text-decoration: none;
		color: inherit;
	}
</style>
