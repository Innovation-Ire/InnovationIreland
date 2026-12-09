<script lang="ts">
	import { photos, railPhotos } from '$lib/data/photos';
	import { scrollProgress } from '$lib/motion';
	import Photo from '$lib/components/Photo.svelte';

	const sizes = '(max-width: 846px) 220px, (max-width: 1462px) 26vw, 380px';

	/* alternate between rows so neighbours in the list don't end up side by side */
	const picked = railPhotos.map((key) => photos[key]);
	const rowA = picked.filter((_, i) => i % 2 === 0);
	const rowB = picked.filter((_, i) => i % 2 === 1);
</script>

<section class="rail" use:scrollProgress aria-label="Photos from Innovation Ireland events">
	<div class="plane">
		<ul class="row a">
			{#each rowA as photo, i (i)}
				<li><Photo {photo} {sizes} /></li>
			{/each}
		</ul>
		<ul class="row b">
			{#each rowB as photo, i (i)}
				<li><Photo {photo} {sizes} /></li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.rail {
		--p: 0.5;
		position: relative;
		overflow: hidden;
		padding-block: clamp(3rem, 7vw, 6rem);
		perspective: 1400px;
		background: var(--surface);
	}

	/* the photo wall tips back in 3D and flattens as it crosses the viewport */
	.plane {
		display: grid;
		gap: 1rem;
		transform-origin: 50% 50%;
		transform: rotateX(calc(14deg - var(--p) * 22deg)) rotateZ(-3deg) scale(1.08);
		will-change: transform;
	}

	.row {
		display: flex;
		gap: 1.5rem;
		width: max-content;
		will-change: transform;
	}

	.a {
		transform: translateX(calc(-8% - var(--p) * 22%));
	}

	.b {
		transform: translateX(calc(-32% + var(--p) * 22%));
	}

	li {
		flex: none;
		width: clamp(220px, 26vw, 380px);
		aspect-ratio: 4 / 3;
		padding: 0.55rem;
		background: #fff;
		border-radius: 4px;
		box-shadow: 0 10px 20px -12px rgba(0, 0, 0, 0.35);
	}

	li:nth-child(odd) {
		rotate: -1.2deg;
	}

	li:nth-child(even) {
		rotate: 1deg;
	}

	li :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 2px;
	}
</style>
