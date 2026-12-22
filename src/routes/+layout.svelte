<script>
	import favicon from '#lib/assets/bike.png';
	import Header from '#lib/components/Header.svelte';
	import '#lib/styles/styles.css';
	import '#lib/styles/fonts.css';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
{@render children()}
