<script>
	import { siteTitle } from '#lib/config.js';
	import MainNav from './MainNav.svelte';
</script>

<header>
	<div class="title">
		<a href="/" class="site-title">
			{siteTitle}
		</a>
	</div>
	<div class="nav">
		<MainNav />
	</div>
</header>
