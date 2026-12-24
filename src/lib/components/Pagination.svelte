<script>
	let { page, pages } = $props();

	const href = (n) => (n === 1 ? '/blog' : `/blog/page/${n}`);
</script>

{#if pages > 1}
	<nav class="pagination" aria-label="Blog pages">
		{#if page > 1}
			<a href={href(page - 1)} rel="prev">&larr; Newer</a>
		{/if}

		{#each Array.from({ length: pages }, (_, i) => i + 1) as n}
			{#if n === page}
				<span aria-current="page">{n}</span>
			{:else}
				<a href={href(n)}>{n}</a>
			{/if}
		{/each}

		{#if page < pages}
			<a href={href(page + 1)} rel="next">Older &rarr;</a>
		{/if}
	</nav>
{/if}

<style class="scss">
	.pagination {
		align-items: center;
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		justify-content: center;
		margin-block: 2rem;

		a {
			color: inherit;
			font-family: Arial, Helvetica, sans-serif;
			font-size: 80%;
		}
	}

	[aria-current='page'] {
		font-weight: bold;
	}
</style>
