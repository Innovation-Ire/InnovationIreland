<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Photo from '$lib/components/Photo.svelte';
	import { photos } from '$lib/data/photos';

	const photo = photos.elevenlabsHackathon;
</script>

<svelte:head>
	<title>ElevenLabs Hackathon | Innovation Galway | Innovation Ireland</title>
	<meta
		name="description"
		content="Innovation Galway's ElevenLabs hackathon: young builders from the west of Ireland, the projects they built, and the prizes."
	/>
</svelte:head>

<article class="story wrap">
	<header class="story-head">
		<a class="back mono-label" href="/events#recent">Back to events</a>
		<h1>ElevenLabs Hackathon</h1>
		<p class="details"><span>Innovation Galway</span><span>21 November</span></p>
	</header>

	<div class="story-opening">
		<p class="intro">
			Another hackathon in the books! Innovation Galway is really on a roll. This one was a
			little different, though, with backing from ElevenLabs, one of the leading names in
			AI-powered audio and speech technology. A huge thanks to them for their contribution to
			the day. The goal of this hackathon was to support young developers and builders from the
			west of Ireland as they experiment and build.
		</p>
		<div class="story-photo">
			<Photo {photo} sizes="(max-width: 900px) 100vw, 680px" priority />
		</div>
	</div>

	<div class="story-body">
		<section aria-labelledby="projects-title">
			<h2 id="projects-title">What people built</h2>
			<p>
				We had a wide range of projects on the day, ranging from a real-time inappropriate
				language filter for online games to software that uses voice recognition to suggest
				jobs and college courses to users. But in my opinion (which we all know is dodgy at the
				best of times), the best project of all was StudyBuddy.
			</p>
			<p>
				I think all the projects were insanely impressive for such a young cohort, and it
				really shows how bright the future of tech is in the west of Ireland.
			</p>
		</section>

		<section aria-labelledby="prizes-title">
			<h2 id="prizes-title">Prizes and thanks</h2>
			<p>
				A special shoutout to our winners, Daniel Hyland and Cahal David, with their StudyBuddy
				idea. They created a study platform that generates custom AI videos tailored to teach
				students in whatever way they learn best. This project really tied together two aspects
				very well: the use of audio and speech technology and solving a real problem faced by
				young people.
			</p>
			<p>
				All attendees received a free month of the Creator tier on ElevenLabs, while the
				overall winning team won three months of the Pro tier and a pair of AirPods.
			</p>
			<p>
				A huge thanks to ElevenLabs for offering these subscriptions to our attendees and for
				backing the event!
			</p>
		</section>

		<footer class="story-end">
			<Button href="/events#recent" variant="outline">Back to events</Button>
		</footer>
	</div>
</article>

<style>
	.story {
		--story-space: clamp(2rem, 4vw, 3.5rem);
		max-width: 1160px;
		padding-block: calc(68px + clamp(2rem, 4vw, 3.5rem)) var(--space);
	}

	.back {
		display: inline-block;
		padding-block: 0.6rem;
		font-size: 0.8rem;
		color: var(--green-deep);
		text-decoration: none;
		margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
	}

	.back:hover { text-decoration: underline; }

	h1 {
		font-size: clamp(2.4rem, 1.4rem + 4.5vw, 4.8rem);
		line-height: 1;
		max-width: 19ch;
		text-wrap: initial;
	}

	.details {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		font-family: var(--sans);
		font-size: 0.875rem;
		color: var(--green-deep);
		margin: 1.25rem 0 0;
	}

	.story-opening {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
		gap: clamp(2rem, 4vw, 3.5rem);
		align-items: start;
		margin-block: var(--story-space);
	}

	.intro {
		font-size: clamp(1.1rem, 1rem + 0.3vw, 1.25rem);
		line-height: 1.65;
		margin: 0;
	}

	.story-photo { padding-top: 0.5rem; }

	.story-photo :global(img) {
		width: 100%;
		height: auto;
		border-radius: var(--radius);
	}

	.story-body {
		max-width: 42rem;
		font-size: clamp(1.05rem, 1rem + 0.2vw, 1.15rem);
		line-height: 1.75;
	}

	.story-body p { max-width: none; }
	section + section { margin-top: var(--story-space); }

	h2 {
		font-size: clamp(1.4rem, 1.2rem + 0.5vw, 1.75rem);
		line-height: 1.15;
		margin-bottom: 1rem;
	}

	.story-end {
		margin-top: var(--story-space);
		padding-top: 1.5rem;
	}

	@media (max-width: 760px) {
		.story-opening { grid-template-columns: 1fr; gap: 2rem; }
	}
</style>
