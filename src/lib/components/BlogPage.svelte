<script>
	import Banner from '#lib/components/Banner.svelte';
	import PostsList from '#lib/components/PostsList.svelte';
	import Pagination from '#lib/components/Pagination.svelte';

	let { data } = $props();
</script>

<div class="wrapper">
	<main class="main">
		<Banner />
		<PostsList {data} />
		<Pagination page={data.page} pages={data.pages} />
	</main>
</div>
