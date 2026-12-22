<script>
	import { getGallery } from '#lib/gallery.svelte.js';

	/**
	 * @typedef {Object} Props
	 * @property {any} src
	 * @property {any} [alt]
	 * @property {string} [caption]
	 */

	/** @type {Props} */
	let { src, alt = '', caption = '' } = $props();

	const gallery = getGallery();
	let figure = $state();

	const item = {
		el: undefined,
		get image() {
			return src;
		},
		get alt() {
			return alt;
		},
		get caption() {
			return caption;
		}
	};

	// Registers with the post's gallery so the modal can step through every image in the post
	$effect(() => {
		if (!gallery || !figure) return;
		item.el = figure;
		return gallery.register(item);
	});
</script>

{#snippet picture()}
	<enhanced:img
		{src}
		{alt}
		sizes="(min-width:1920px) 1800px, (min-width:1080px) 1080px, (min-width:768px) 768px"
	/>
{/snippet}

<figure bind:this={figure}>
	{#if gallery}
		<button
			type="button"
			class="zoom"
			onclick={() => gallery.open(item)}
			aria-label="View larger: {alt || caption}"
		>
			{@render picture()}
		</button>
	{:else}
		{@render picture()}
	{/if}
	{#if caption}
		<figcaption class="caption">{@html caption}</figcaption>
	{/if}
</figure>

<style lang="scss">
	.caption {
		line-height: 1.25;
		margin-block-start: -0.25em;
		margin-block-end: 0;
		max-width: 100%;
		text-align: center;
	}
	.zoom {
		background: none;
		border: 0;
		cursor: zoom-in;
		display: block;
		padding: 0;
		width: 100%;
	}

	figure {
		margin: 0;

		enhanced\:img {
			/* border: 2px solid #aaa; */
			margin-block: 1em;
			padding: 0;
			width: 100%;
			height: auto;

			&:hover {
				box-shadow: 0.05em 0.05em 0.1em gray;
			}
		}

		.caption {
			color: var(--text);
			font-family: italicText;
			font-size: 80%;
			font-style: italic;
			/* font-weight: bold; */
			/* letter-spacing: 0.1em; */
			margin-block-start: -1em;
			margin-block-end: 1em;
			margin-inline: auto;
			width: fit-content;
		}
	}
</style>
