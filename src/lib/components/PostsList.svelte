<script>
	import PostCard from '#lib/components/PostCard.svelte';
	/**
	 * @typedef {Object} Props
	 * @property {any} data
	 * @property {string} [limit]
	 */
	/** @type {Props} */
	let { data, limit = '' } = $props();
</script>

<ul class="posts-list">
	{#each data.posts as post, index}
		<!-- {#if !limit || index <= limit - 1} -->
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
		<!-- {/if} -->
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
