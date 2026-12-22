<script>
	let { href, children } = $props();
</script>

<li>
	<a {href}>{@render children?.()}</a>
</li>

<style>
	li {
		color: inherit;
		display: inline;
	}
</style>
