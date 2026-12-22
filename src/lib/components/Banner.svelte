<script>
	import { siteDescription, siteTitle } from '#lib/config';
</script>

<section>
	<h3>{@html siteTitle}</h3>
	<div>{@html siteDescription}</div>
</section>

<style lang="scss">
	section {
		align-items: center;
		background-color: var(--bg-card);
		box-shadow: 0.05em 0.05em 0.5em var(--brand-1);
		display: flex;
		flex-direction: column;
		font-style: italic;
		justify-content: space-between;
		padding: 1.5em;
		padding-bottom: 1em;

		h3 {
			color: var(--brand-1);
			text-shadow: 0.05rem 0.05rem 0.05rem black;
			font-family: 'SCSHeaders', serif;
			font-size: 150%;
			letter-spacing: 0.075em;
			margin: -0.5em auto 0 auto;
			padding: 0;
		}

		div {
			text-align: center;
			font-size: 90%;
		}
	}
	/* @media (max-width: 675px) {
		h3 {
			font-size: 10vw !important	;
			background: yellow;
		}
	} */
</style>
