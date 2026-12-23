<script>
	import { formattedDate } from '#lib/utils.js';
	/**
	 * @typedef {Object} Props
	 * @property {any} img
	 * @property {any} title
	 * @property {any} date
	 * @property {string} [description]
	 */

	/** @type {Props} */
	let { img, title, date, description = '' } = $props();
</script>

<div class="card">
	{#if img}
		<enhanced:img src={img} alt="" sizes="(min-width: 40rem) 25rem, 100vw" />
	{/if}
	<div class="pad">
		<div>
			<div class="title">{@html title}</div>
			<div class="date">{formattedDate(date)}</div>
		</div>
		{#if description}
			<div class="description">{@html description}</div>
		{/if}
	</div>
</div>

<style lang="scss">
	.card {
		background-color: var(--bg-card);
		box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
		display: flex;
		flex-direction: column;
		height: 100%;
		&:hover {
			box-shadow: 0.05em 0.05em 0.5em var(--brand-5);
		}
	}

	enhanced\:img {
		height: auto;
		width: 100%;
	}

	.pad {
		display: flex;
		flex-direction: column;
		height: 100%;
		justify-content: space-between;
		line-height: normal;
		padding-block-end: 0.75rem;
		padding-inline: 1rem;
	}
	.title {
		color: var(--brand-1);
		font-family: 'HeaderTitle', sans-serif;
		font-size: 125%;
		font-style: italic;
		font-weight: bold;
		letter-spacing: 0.125rem;
		line-height: 1.125;
		padding-block: 0.25em;
		margin-block: 0;
		text-decoration: none;
	}
	.date {
		font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
		font-size: 70%;
		// font-weight: bold;
		padding-block: 0;
		margin-block-end: 1rem;
	}
	.description {
		color: var(--text-light);
		font-family: 'italicText', italic;
		font-size: 60%;
	}
	.card:hover {
		.title {
			text-shadow: 0.5px 0.5px 0.25px black;
		}
	}
</style>
