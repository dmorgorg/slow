<script>
	import favicon from '#lib/assets/bike.png';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import '#lib/styles/styles.css';
	import '#lib/styles/fonts.css';

	import { afterNavigate } from '$app/navigation';

	/** @type {HTMLDivElement} */
	let wrapper;

	// the wrapper now persists between pages, so reset its scroll position
	afterNavigate(({ from, to }) => {
		if (from?.url.pathname !== to?.url.pathname) wrapper.scrollTop = 0;
	});

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
<div class="wrapper">
	{@render children()}
	<Footer />
</div>
