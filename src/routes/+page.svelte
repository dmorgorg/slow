<script>
	import * as config from '#lib/config';
	import Banner from '#lib/components/Banner.svelte';
	import PostsList from '#lib/components/PostsList.svelte';
	let { data } = $props();
</script>

<svelte:head>
	<title>{config.siteTitle}</title>
	<meta data-key="description" name="description" content={config.siteDescription} />
</svelte:head>

<div class="wrapper">
	<main class="main">
		<Banner />
		<h3>Most recent posts:</h3>
		<PostsList {data} limit="6" />
		<h5><a href="/blog">All posts...</a></h5>
	</main>
</div>

<style>
	h3 {
		color: var(--brand-1);
		text-shadow: 0.05rem 0.05rem 0.05rem black;
		font-family: HeaderTitle, serif;
		font-size: 250%;
		font-style: italic;
		/* font-weight: bold; */
		letter-spacing: 0.125rem;
		margin-inline: auto;
		text-shadow: 0.05rem 0.05rem 0.05rem black;
	}
	h5 {
		color: var(--brand-7);
		font-family: 'italicText', serif;
		font-size: 90%;
		font-weight: normal;
		letter-spacing: 0.025rem;
		margin-inline: auto;
		padding-block-start: 1rem;
		width: fit-content;

		a:link,
		a:visited {
			color: inherit;
			color: var(--brand-7);
			text-decoration: underline;
		}
	}
</style>
