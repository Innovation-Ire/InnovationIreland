<script lang="ts">
	import PageHero from '$lib/components/PageHero.svelte';
	import ScrollText from '$lib/components/ScrollText.svelte';
	import PhotoRail from '$lib/components/sections/PhotoRail.svelte';
	import Cta from '$lib/components/sections/Cta.svelte';
	import { timeline } from '$lib/data/site';
	import { photos } from '$lib/data/photos';
	import { reveal, scrollProgress, tilt } from '$lib/motion';
	import Photo from '$lib/components/Photo.svelte';
</script>

<svelte:head>
	<title>About - Innovation Ireland</title>
	<meta
		name="description"
		content="Our school robotics team got shut down, so we crossed the road. How a weekly group in a Headford clubhouse became a national community of young builders."
	/>
</svelte:head>

<PageHero
	title="We weren't supposed to start this."
	lede="Innovation Ireland is a nonprofit community for ambitious young people across Ireland who want to build things. It started with a room we had to ask for."
/>

<section class="section story">
	<div class="wrap grid">
		<div class="prose">
			<p>Our school robotics team got shut down.</p>
			<p class="beat">So we crossed the road.</p>
			<p>
				We asked the local football club if we could use their clubhouse, brought our projects with
				us and started meeting every week.
			</p>
			<p>That little group in Headford became Innovation Ireland.</p>
			<p class="beat">Now we're building communities across the country.</p>
		</div>

		<div class="timeline" use:scrollProgress>
			<span class="track" aria-hidden="true"><span class="fill"></span></span>
			<ol>
			{#each timeline as item, i (item.step)}
				<li use:reveal={i}>
					<span class="step">{item.step}</span>
					{#if item.note}<span class="note">{item.note}</span>{/if}
				</li>
			{/each}
			</ol>
		</div>
	</div>

	<div class="wrap photos">
		<figure use:reveal>
			<div class="photo" use:tilt={6}>
				<Photo photo={photos.dayOneBuilding} sizes="(max-width: 820px) 100vw, 520px" />
			</div>
			<figcaption>The first few weeks.</figcaption>
		</figure>
		<figure use:reveal={1}>
			<div class="photo" use:tilt={6}>
				<Photo photo={photos.moyneVilla} sizes="(max-width: 820px) 100vw, 720px" />
			</div>
			<figcaption>Moyne Villa, the club that gave us a room.</figcaption>
		</figure>
	</div>
</section>

<PhotoRail />

<section class="section philosophy">
	<div class="wrap">
		<ScrollText
			tag="h2"
			text="You don't need to be good at tech. You just need to want to make something."
		/>
		<div class="cols">
			<p use:reveal>
				Some people here have been building since they were ten. Some turned up having never written
				a line of code and spent the first night asking what everyone else was doing. Both are
				completely normal.
			</p>
			<p use:reveal={1}>
				Nobody tests you at the door. You show up, you get shown how things work, and fairly soon
				you're the one showing somebody else. Everyone is figuring it out.
			</p>
		</div>
	</div>
</section>

<Cta />

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
		gap: clamp(2.5rem, 7vw, 6rem);
		align-items: start;
	}

	.prose p {
		font-size: var(--fs-lg);
		color: var(--ink-2);
		max-width: 44ch;
	}

	.prose .beat {
		margin-block: 1.5rem;
		font-size: clamp(1.6rem, 1.2rem + 1.6vw, 2.5rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1.1;
		color: var(--ink);
	}

	.timeline {
		--p: 0;
		position: relative;
		padding-left: 2rem;
	}

	.timeline ol {
		display: grid;
		gap: 2rem;
	}

	/* the line fills in as the timeline scrolls past */
	.track {
		position: absolute;
		left: 5px;
		top: 0.4rem;
		bottom: 0.4rem;
		width: 2px;
		background: var(--line);
	}

	.fill {
		position: absolute;
		inset: 0;
		background: var(--green);
		transform-origin: top;
		transform: scaleY(clamp(0, calc((var(--p) - 0.2) * 2.2), 1));
	}

	.timeline li {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.timeline li::before {
		content: '';
		position: absolute;
		left: calc(-2rem + 1px);
		top: 0.4rem;
		width: 10px;
		height: 10px;
		border-radius: 50%;
		background: #fff;
		border: 2px solid var(--green);
	}

	.step {
		font-size: 1.2rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.note {
		color: var(--ink-3);
	}

	.photos {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
		gap: 1.25rem;
		margin-top: clamp(3rem, 6vw, 5rem);
	}

	figure {
		margin: 0;
	}

	.photo {
		height: clamp(240px, 30vw, 400px);
		border-radius: var(--radius);
		overflow: hidden;
		transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.35s var(--ease);
	}

	.photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	figcaption {
		margin-top: 0.75rem;
		font-size: 0.9rem;
		color: var(--ink-3);
	}

	.philosophy :global(.scroll-text) {
		max-width: 20ch;
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 2rem clamp(2rem, 6vw, 5rem);
		margin-top: clamp(2.5rem, 5vw, 4rem);
		max-width: 64rem;
	}

	.cols p {
		font-size: var(--fs-lg);
		color: var(--ink-2);
		margin: 0;
	}

	@media (max-width: 820px) {
		.grid,
		.photos,
		.cols {
			grid-template-columns: 1fr;
		}
	}
</style>
