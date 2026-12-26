<script>
	let { data, selected = $bindable([]) } = $props();
	let uniqueCategories = $derived(data.uniqueCategories);
	let sortedUniqueCategories = $derived(
		Object.values(uniqueCategories).sort((a, b) => a.title.localeCompare(b.title))
	);
	function getSize(count) {
		if (count <= 3) return '1em';
		if (count <= 7) return '1.125em';
		if (count <= 12) return '1.25em';
		if (count <= 20) return '1.375em';
		if (count <= 30) return '1.5em';
		if (count <= 40) return '1.675em';
		if (count > 40) return '1.75em';
	}
	let sizedCategories = $derived(
		Object.values(sortedUniqueCategories).map((category) => {
			return {
				title: category.title,
				count: category.count,
				size: getSize(category.count)
			};
		})
	);
	function toggle(event, title) {
		if (!event.ctrlKey && !event.metaKey) return;
		event.preventDefault();
		selected = selected.includes(title)
			? selected.filter((t) => t !== title)
			: [...selected, title];
	}
</script>

<!-- <div class="wrapper">
	<main class="main"> -->
<div class="cloud">
	{#each sizedCategories as category}
		<div class="tag">
			<a
				href="/categories/{category.title}"
				class:selected={selected.includes(category.title)}
				onclick={(event) => toggle(event, category.title)}
			>
				<span style={`font-size: ${category.size}`}>
					{@html category.title}
					({category.count})
				</span>
			</a>
		</div>
	{/each}
</div>

<!-- </main>
</div> -->

<style lang="scss">
	.cloud {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		margin-block: 2.5em;

		.tag {
			border-radius: 0.2em;
			color: var(--text);
			padding-inline: 0.5em;
			// padding-block-start: 0.35em;
			text-align: center;
			// line-height: 1;
		}

		a {
			color: var(--text);
			display: flex;
			margin-block: 0.125rem;
			padding-inline: 0.5rem;
			padding-block-start: 0.25em;
			padding-block-end: 0.25rem;
			text-decoration: none;
			line-height: 1;

			&:hover {
				background: var(--bg-card);
				border-radius: 0.5em;
				box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
				color: var(--brand-5);
			}
			&.selected {
				background: var(--brand-1);
				border-radius: 0.5em;
				color: white;
			}
		}
	}

	@media (max-width: 768px) {
		.cloud {
			width: 100%;
			margin-inline-start: 0;
			margin-block-start: 1.5rem;
		}
	}
</style>
