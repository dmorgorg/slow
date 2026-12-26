<script>
	import InterPostNav from '#lib/components/InterPostNav.svelte';
	import { formattedDate } from '#lib/utils.js';
	import { setGallery } from '#lib/gallery.svelte.js';
	import ImageModal from '#lib/components/ImageModal.svelte';

	let { data } = $props();

	const gallery = setGallery();

	let title = $derived(data.meta.title);
	let date = $derived(data.meta.date);
	let coverImage = $derived(data.coverImage);
	let categories = $derived(data.categories);
	let PostContent = $derived(data.PostContent);
</script>

<svelte:head>
	<!-- entities not allowed in title so for those titles with accents, add a headTitle property to the meta object -->
	<title>{data.meta.headTitle ? data.meta.headTitle : data.meta.title}</title>
	<meta data-key="description" name="description" content={data.meta.description} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
	<meta property="og:description" content={data.meta.description} />
	<meta property="twitter:title" content={data.meta.title} />
	<meta property="twitter:description" content={data.meta.description} />
	<!-- investigate and add more tags - open graph, ... -->
</svelte:head>

<div class="wrapper">
	<main class="post">
		<hgroup class="title-date">
			<h1 class="title">{@html title}</h1>
			<p class="published">Published on {@html formattedDate(date)}</p>
		</hgroup>
		<InterPostNav thisSlug={data.meta.slug} />
		<PostContent />
		<InterPostNav thisSlug={data.meta.slug} />

		<div class="tags">
			{#each data.meta.categories as category}
				<span class="tag">{@html category}</span>
			{/each}
		</div>
	</main>
</div>

<ImageModal {gallery} />

<style class="scss">
	main {
		padding-bottom: 2rem;
	}
	hgroup.title-date {
		align-items: center;
		background-color: var(--bg-card);
		box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
		color: var(--brand-2);
		display: flex;
		font-family: HeaderTitle;
		font-size: 150%;
		font-style: italic;
		flex-direction: column;
		letter-spacing: 0.15em;
		line-height: 1.1;
		margin-bottom: 2em;
		padding-bottom: 0;
		text-align: center;
		h1.title {
			margin-block: 0;
			text-shadow: 0.05rem 0.05rem 0.05rem black;
		}
		p.published {
			color: var(--text);
			font-family: italicText;
			font-size: 70%;
			font-style: italic;
			letter-spacing: 0.025em;
			margin-block: 0.5em;
		}
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		margin-block-start: 5em;
		margin-block-end: 1em;
	}
	.tag {
		background-color: var(--bg-card);
		border-radius: 0.25em;
		box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
		color: var(--text);
		font-size: 90%;
		padding-block: 0.25em;
		padding-inline: 0.75rem;
		margin-inline: 0.5em;
		margin-block: 0.35em;

		&:hover {
			box-shadow: var(--box-shadow-hover);
		}
	}
</style>
