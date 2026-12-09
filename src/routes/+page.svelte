<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import PhotoRail from '$lib/components/sections/PhotoRail.svelte';
	import Story from '$lib/components/sections/Story.svelte';
	import Cta from '$lib/components/sections/Cta.svelte';
	import CommunityCards from '$lib/components/CommunityCards.svelte';
	import EventList from '$lib/components/EventList.svelte';
	import RecentEvents from '$lib/components/RecentEvents.svelte';
	import ProjectWall from '$lib/components/ProjectWall.svelte';
	import PartnerLogos from '$lib/components/PartnerLogos.svelte';
	import Button from '$lib/components/Button.svelte';
	import { reveal } from '$lib/motion';
</script>

<svelte:head>
	<title>Innovation Ireland - Ireland's community for young people who build</title>
	<meta
		name="description"
		content="Innovation Ireland is a nonprofit community of 100+ young builders across Ireland. Local communities, hackathons, workshops and student-led projects."
	/>
</svelte:head>

<Hero />
<PhotoRail />
<Story />

<section class="section">
	<div class="wrap">
		<div class="head">
			<div use:reveal>
				<h2>Local communities.</h2>
			</div>
			<p class="lede" use:reveal={1}>
				Young people run local groups across Ireland.
			</p>
		</div>
		<CommunityCards />
	</div>
</section>

<section class="section tint">
	<div class="wrap">
		<div class="head">
			<div use:reveal>
				<h2>Events.</h2>
			</div>
			<div class="head-side" use:reveal={1}>
				<p class="lede">Hackathons, workshops and build days, open to anyone who wants to make things.</p>
				<Button href="/events" variant="outline">All events</Button>
			</div>
		</div>
		<EventList />
		<h3 class="sub" use:reveal>Recently</h3>
		<RecentEvents limit={2} />
	</div>
</section>

<section class="section">
	<div class="wrap">
		<div class="head">
			<div use:reveal>
				<h2>What our members are building.</h2>
			</div>
			<div class="head-side" use:reveal={1}>
				<p class="lede">
					Projects and competition results from VEX Robotics, SciFest and more.
				</p>
				<Button href="/projects" variant="outline">See the projects</Button>
			</div>
		</div>
		<ProjectWall limit={3} />
	</div>
</section>

<section class="section">
	<div class="wrap">
		<div class="head">
			<div use:reveal>
				<h2>Our supporters.</h2>
			</div>
			<div class="head-side" use:reveal={1}>
				<p class="lede">Our partners provide venues, equipment, mentoring and event funding.</p>
				<Button href="/partners" variant="outline">Partner with us</Button>
			</div>
		</div>
		<PartnerLogos />
	</div>
</section>

<Cta />

<style>
	.sub {
		margin: clamp(2.5rem, 5vw, 3.5rem) 0 1.25rem;
		font-size: var(--fs-h3);
	}

	.head-side {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 1.25rem;
	}
</style>
