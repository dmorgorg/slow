<script>
	import Banner from '#lib/components/Banner.svelte';
	import PostsList from '#lib/components/PostsList.svelte';
	import Pagination from '#lib/components/Pagination.svelte';

	let { data } = $props();
</script>

<main class="main">
	<Banner />
	<h1>Blog Entries</h1>
	<PostsList {data} />
	<Pagination page={data.page} pages={data.pages} />
</main>
