<script lang="ts">
	import PageHero from '$lib/components/PageHero.svelte';
	import ProjectWall from '$lib/components/ProjectWall.svelte';
	import Cta from '$lib/components/sections/Cta.svelte';
</script>

<svelte:head>
	<title>Projects - Innovation Ireland</title>
	<meta
		name="description"
		content="A wall of things members of Innovation Ireland have built: robots, apps, games and machines that only work at the right angle."
	/>
</svelte:head>

<PageHero
	title="People here actually make stuff."
	lede="Robots, apps, games, machines that only work if you hold them at the right angle. Some of it is genuinely impressive. Some of it is held together with tape. Not everything works, and that's allowed."
/>

<section class="section">
	<div class="wrap">
		<ProjectWall />
	</div>
</section>

<Cta />
