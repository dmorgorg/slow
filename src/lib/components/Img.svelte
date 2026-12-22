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
	let isCarouselOpen = false;

	function carousel() {
		isCarouselOpen = true;
	}
</script>

<button type="button" onclick={carousel} aria-label={alt}>
	<figure>
		<img {src} {alt} />
		{#if caption}
			<figcaption class="caption">{@html caption}</figcaption>
		{/if}
	</figure>
</button>

<style lang="scss">
	.caption {
		line-height: 1.25;
		margin-block-start: -0.25em;
		margin-block-end: 0;
		max-width: 100%;
	}
	button {
		border: none;
		cursor: pointer;
		background: none;
		box-shadow: none;
		font-weight: normal;
		margin-block: 1rem;
		outline: 0;
		padding: 0;

		figure {
			margin: 0;
			img {
				border: 2px solid #aaa;
				padding: 0;
				margin: 0;
				&:hover {
					border: 2px solid black;
					box-shadow: 1px 1px 8px 3px #aaa;
				}
				transition: border 0.5s;
			}
		}
	}
</style>
