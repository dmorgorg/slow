<script>
	import { siteAuthor, email } from '#lib/config';
</script>

<footer>
	<div>
		&copy; {new Date().getFullYear()} &nbsp; {siteAuthor} &nbsp;
		<a href="mailto:{email}">{email}</a>
	</div>
</footer>

<style lang="scss">
	footer {
		align-items: center;
		background-color: var(--bg-color);
		display: flex;
		flex-wrap: wrap;
		font-family: sans-serif;
		// font-size: 1rem;
		font-size: 0.75em;
		justify-content: space-around;

		div {
			margin: 0 1rem;
			padding: 0.5rem;

			a {
				color: var(--text);
				text-decoration: none;
				transition: color 0.5s;

				&:hover {
					color: var(--text-light);
					text-decoration: underline;
				}
			}
		}
	}
</style>
