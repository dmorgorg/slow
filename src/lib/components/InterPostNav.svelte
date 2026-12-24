<script>
	// @ts-nocheck

	/**
	 * @typedef {Object} Props
	 * @property {any} thisSlug - data.slug is passed in as a prop
	 */

	/** @type {Props} */
	let { thisSlug } = $props();

	const posts = Object.entries(
		import.meta.glob('/src/lib/posts/*/*.md', { eager: true, import: 'metadata' })
	)
		.map(([path, meta]) => ({ ...meta, slug: path.split('/').at(-1).replace('.md', '') }))
		.filter((post) => post.published)
		.sort((a, b) => new Date(a.date) - new Date(b.date));

	let index = $derived(posts.findIndex((post) => post.slug === thisSlug));
	let prev = $derived(posts[index - 1]);
	let next = $derived(index >= 0 ? posts[index + 1] : undefined);
</script>

<div class="navbar" data-sveltekit-reload>
	<div class="row">
		<div class="col left">
			<div>
				{#if prev}
					<a href={prev.slug}>
						<button>
							<img width="30" height="30" src="/icons/leftArrow.svg" alt="Previous post" />
						</button>
					</a><br />
					<a class="title" href={prev.slug}>{@html prev.title}</a>
				{/if}
			</div>
		</div>

		<div class="col right">
			<div>
				{#if next}
					<a href={next.slug}>
						<button>
							<img width="30" height="30" src="/icons/rightArrow.svg" alt="Next post" />
						</button>
					</a><br />
					<a class="title" href={next.slug}>{@html next.title}</a>
				{/if}
			</div>
		</div>
	</div>
</div>

<!-- {window.scrollY}, {window.scrollX} -->

<style lang="scss">
	.row {
		display: flex;
		justify-content: space-between;
		margin-block-end: 1.5rem;
		padding-block-start: 1.25rem;
	}

	.col {
		display: flex;
		flex-direction: column;
		align-items: center;
		line-height: 1.5;

		&.right {
			text-align: right;
		}
		&.left {
			text-align: left;
		}
	}
	button {
		background-color: var(--bg-card);
		border-radius: var(--radius-3);
		border: 1px solid var(--border-light);
		box-shadow: var(--box-shadow);
		margin-block: 0;
		padding: 0.25rem 1rem;

		&:hover {
			border: 1px solid var(--border-dark);
			box-shadow: var(--box-shadow-hover);
		}
	}
	a {
		text-decoration: none;

		&.title {
			color: var(--text);
			display: block;
			font-weight: 500;
			padding-block-start: 0.25rem;
		}
	}
</style>
