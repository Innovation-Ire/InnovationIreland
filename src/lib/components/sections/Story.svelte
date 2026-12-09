<script lang="ts">
	import ScrollText from '../ScrollText.svelte';
	import Button from '../Button.svelte';
	import Sticker from '../Sticker.svelte';
	import { photos } from '$lib/data/photos';
	import { reveal, tilt } from '$lib/motion';
	import Photo from '../Photo.svelte';
</script>

<section class="section story">
	<div class="wrap">
		<ScrollText
			tag="h2"
			text="Our school robotics team got shut down. So we crossed the road, asked the local football club for a room, and kept building every week. That group became Innovation Ireland."
		/>

		<div class="below">
			<div class="print" use:reveal>
				<figure class="card" use:tilt={6}>
					<Photo photo={photos.dayOneHeadford} sizes="(max-width: 760px) 100vw, 600px" />
					<figcaption>Day one in Headford.</figcaption>
				</figure>
				<span class="sticker"><Sticker rotate={8} shape="circle" color="#ffd23f">Where it all started</Sticker></span>
			</div>
			<div class="side" use:reveal={1}>
				<p>
					One room in the Moyne Villa clubhouse turned into a weekly build night, then a second
					town, then a hackathon. Now young people run Innovation Ireland communities across the
					country, and the next one could be yours.
				</p>
				<Button href="/about" variant="outline">Read the full story</Button>
			</div>
		</div>
	</div>
</section>

<style>
	.story :global(.scroll-text) {
		max-width: 24ch;
	}

	.below {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
		align-items: end;
		margin-top: clamp(3rem, 6vw, 5rem);
	}

	.print {
		position: relative;
	}

	.sticker {
		position: absolute;
		top: -1.75rem;
		right: -1rem;
	}

	.card {
		margin: 0;
		padding: 0.75rem 0.75rem 1rem;
		background: #fff;
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(0, 0, 0, 0.05),
			0 18px 34px -18px rgba(0, 0, 0, 0.4);
		rotate: -1.5deg;
		transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.4s var(--ease);
	}

	.card :global(img) {
		border-radius: 2px;
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
	}

	figcaption {
		margin-top: 0.75rem;
		font-size: 0.9rem;
		color: var(--ink-3);
	}

	.side p {
		color: var(--ink-2);
		font-size: var(--fs-lg);
		max-width: 38ch;
		margin-bottom: 1.75rem;
	}

	@media (max-width: 760px) {
		.below {
			grid-template-columns: 1fr;
		}

		.sticker {
			top: -2.25rem;
			right: 0.25rem;
		}
	}
</style>
