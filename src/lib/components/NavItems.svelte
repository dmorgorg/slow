<script>
	import { navItems } from '#lib/config.js';
	import NavItem from '#lib/components/NavItem.svelte';
</script>

<ul>
	{#each navItems as page}
		<NavItem href={page.route}>
			{page.title}
		</NavItem>
	{/each}
</ul>
