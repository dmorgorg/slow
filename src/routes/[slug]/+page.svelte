<script>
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

<main class="main">
	<hgroup class="title-date">
		<h1 class="title">{@html title}</h1>
		<p class="published">Published on {@html formattedDate(date)}</p>
	</hgroup>
	<PostContent />
</main>

<ImageModal {gallery} />

<style>
	/* main {
		margin-inline: auto;
		width: 50%;
	} */
	hgroup.title-date {
		align-items: center;
		background-color: var(--bg-card);
		box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
		color: var(--brand-2);
		display: flex;
		font-family: HeaderTitle;
		font-style: italic;
		flex-direction: column;
		letter-spacing: 0.1em;
		margin-block: 2em;
		padding-bottom: 0;
		h1.title {
			margin-block: 0;
			text-shadow: 0.05rem 0.05rem 0.05rem black;
			/* background: pink; */
		}
		p.published {
			color: var(--text);
			font-style: italic;
			font-weight: bold;
			margin-block: 0.5em;
			/* background: yellow; */
		}
	}
</style>
