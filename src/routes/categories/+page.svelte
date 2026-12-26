<script>
	import CategoryCloud from '#lib/components/CategoryCloud.svelte';
	import PostsList from '#lib/components/PostsList.svelte';
	import * as config from '#lib/config';

	let { data } = $props();
	let selected = $state([]);
	let matches = $derived(
		data.posts.filter((post) => selected.every((c) => post.categories.includes(c)))
	);

	// keeps the selection when you come back from a post
	export const snapshot = {
		capture: () => $state.snapshot(selected),
		restore: (value) => (selected = value)
	};
</script>

<svelte:head>
	<title>{config.siteTitle}</title>
</svelte:head>
<div class="wrapper">
	<main class="main">
		<!-- <Banner /> -->
		<h3>Blog Categories:</h3>
		<!-- <p>Ctrl+Click to combine tags.</p> -->
		<CategoryCloud {data} bind:selected />

		{#if selected.length}
			<!-- <p>
				{matches.length} matching {matches.length === 1 ? 'post' : 'posts'} for {@html selected.join(
					' + '
				)}
				<button onclick={() => (selected = [])}>Clear</button>
			</p> -->
			<PostsList data={{ posts: matches }} />
		{/if}
	</main>
</div>

<style>
	h3 {
		color: var(--brand-3);
		font-family: HeaderTitle, serif;
		font-size: 300%;
		letter-spacing: 0.25rem;
		margin-inline: auto;
		text-shadow: 0.05rem 0.05rem 0.05rem black;
	}
</style>
