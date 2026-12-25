<script>
	import PostsList from '#lib/components/PostsList.svelte';

	let { data } = $props();
</script>

<main class="main">
	<h3>Posts in {@html data.category}</h3>
	<PostsList {data} />
</main>
