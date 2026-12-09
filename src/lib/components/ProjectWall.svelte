<script lang="ts">
	import { projects } from '$lib/data/projects';
	import { photos } from '$lib/data/photos';
	import { links } from '$lib/data/site';
	import { reveal, tilt } from '$lib/motion';
	import Photo from './Photo.svelte';

	let { limit = undefined }: { limit?: number } = $props();

	const angles = [-2, 1.5, -1, 2.2, -1.6, 1];

	const shown = $derived(limit ? projects.filter((p) => p.photo !== 'empty').slice(0, limit) : projects);
</script>

<ul class="wall" class:preview={!!limit}>
	{#each shown as p, i (p.name)}
		<li class="item" use:reveal={i % 3} style:--a="{angles[i % angles.length]}deg">
			{#if p.photo === 'empty'}
				<a class="print empty" href={links.join} use:tilt={8}>
					<span class="photo slot"><span>This one's yours.</span></span>
					<span class="builder">{p.builder}</span>
					<span class="name">{p.name}</span>
					<span class="line">{p.line}</span>
				</a>
			{:else}
				<figure class="print" use:tilt={8}>
					<div class="photo">
						<Photo photo={photos[p.photo]} sizes="(max-width: 560px) 90vw, (max-width: 860px) 50vw, 400px" />
					</div>
					<figcaption>
						<span class="builder">{p.builder}</span>
						<span class="name">{p.name}</span>
						<span class="line">{p.line}</span>
					</figcaption>
				</figure>
			{/if}
		</li>
	{/each}
</ul>

<style>
	.wall {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2.5rem 1.75rem;
		perspective: 1200px;
	}

	/* cards swing up into place rather than just fading */
	.item:global([data-reveal]) {
		transform: rotateX(-18deg);
		transform-origin: 50% 100%;
		transition:
			opacity 0.8s var(--ease),
			translate 0.9s var(--ease),
			transform 1s var(--ease);
		transition-delay: calc(var(--i, 0) * 90ms);
	}

	.item:global([data-shown]) {
		transform: none;
	}

	/* prints: white border, a slight angle that straightens on hover */
	.print {
		display: block;
		margin: 0;
		padding: 0.7rem 0.7rem 1.1rem;
		background: #fff;
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(0, 0, 0, 0.05),
			0 14px 28px -16px rgba(0, 0, 0, 0.4);
		transform: perspective(900px) rotate(var(--a)) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.4s var(--ease);
	}

	.print:hover {
		transform: perspective(900px) rotate(0deg) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(1.02);
	}

	.photo {
		display: block;
		aspect-ratio: 4 / 3;
		margin-bottom: 0.9rem;
		border-radius: 2px;
		overflow: hidden;
		background: var(--surface);
	}

	.photo :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	figcaption,
	.empty {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding-inline: 0.2rem;
	}

	.builder {
		font-size: 0.85rem;
		font-weight: 600;
		color: var(--green-ink);
	}

	.name {
		font-size: 1.3rem;
		font-weight: 800;
		letter-spacing: -0.03em;
	}

	.line {
		color: var(--ink-2);
		font-size: 0.95rem;
	}

	.empty {
		text-decoration: none;
	}

	.slot {
		display: grid;
		place-items: center;
		border: 1.5px dashed #bfc5c0;
		color: var(--ink-3);
		font-weight: 600;
	}

	.empty:hover .slot {
		border-color: var(--green);
		color: var(--green-ink);
	}

	@media (max-width: 860px) {
		.wall {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 560px) {
		.wall {
			grid-template-columns: 1fr;
		}
	}
	/* phones: a swipeable row instead of a long stack */
	@media (max-width: 640px) {
		.wall.preview {
			grid-template-columns: none;
			grid-auto-flow: column;
			grid-auto-columns: 78%;
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scroll-snap-type: x mandatory;
			margin-inline: calc(var(--gutter) * -1);
			padding: 0.5rem var(--gutter) 1.25rem;
			scroll-padding-inline: var(--gutter);
			scrollbar-width: none;
		}

		.wall.preview::-webkit-scrollbar {
			display: none;
		}

		.wall.preview > li {
			scroll-snap-align: start;
		}
	}
</style>
