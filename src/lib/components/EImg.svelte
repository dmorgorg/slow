<script>
	// import Embla from '$lib/components/Embla.svelte';

	/**
	 * @typedef {Object} Props
	 * @property {any} src
	 * @property {any} [alt]
	 * @property {string} [caption]
	 */

	/** @type {Props} */
	let { src, alt = src, caption = '' } = $props();
	// let isCarouselOpen = false;

	// function carousel() {
	// 	isCarouselOpen = true;
	// }
</script>

<!-- <button type="button" onclick={carousel} aria-label={alt}> -->
<figure>
	<enhanced:img
		{src}
		{alt}
		sizes="(min-width:1920px) 1800px, (min-width:1080px) 1080px, (min-width:768px) 768px"
	/>
	{#if caption}
		<figcaption class="caption">{@html caption}</figcaption>
	{/if}
</figure>

<!-- </button> -->

<style lang="scss">
	.caption {
		line-height: 1.25;
		margin-block-start: -0.25em;
		margin-block-end: 0;
		max-width: 100%;
	}
	/* 	button {
		border: none;
		cursor: pointer;
		background: none;
		box-shadow: none;
		font-weight: normal;
		margin-block: 1rem;
		outline: 0;
		padding: 0;	
	} */

	figure {
		margin: 0;

		enhanced\:img {
			/* border: 2px solid #aaa; */
			margin: 0;
			padding: 0;
			width: 100%;
			height: auto;
		}

		.caption {
			color: var(--text);
			font-family: HeaderTitle;
			font-size: 90%;
			font-style: italic;
			font-weight: bold;
			letter-spacing: 0.1em;
			margin-block-start: 0;
			margin-block-end: 1em;
			margin-inline: auto;
			width: fit-content;
		}
	}
</style>
