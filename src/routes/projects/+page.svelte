<script lang="ts">
	import PageHero from '$lib/components/PageHero.svelte';
	import ProjectWall from '$lib/components/ProjectWall.svelte';
	import Cta from '$lib/components/sections/Cta.svelte';
</script>

<svelte:head>
	<title>Projects - Innovation Ireland</title>
	<meta
		name="description"
		content="Projects and competition results from Innovation Ireland members, including VEX Robotics, SciFest, TECS and Stripe Young Scientist."
	/>
</svelte:head>

<PageHero
	title="Projects and competition results."
	lede="Members' work at VEX Robotics, SciFest, TECS and Stripe Young Scientist."
/>

<section class="section">
	<div class="wrap">
		<ProjectWall />
	</div>
</section>

<Cta />
