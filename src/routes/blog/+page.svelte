<!-- src/routes/blog/+page.svelte -->
<script>
	import Banner from '#lib/components/Banner.svelte';
	import PostsList from '#lib/components/PostsList.svelte';
	let { data } = $props();
</script>

<main class="main">
	<Banner />
	<h1>Blog Entries</h1>
	<PostsList {data} />
</main>
