<script lang="ts">
	import { photos } from '$lib/data/photos';
	import { scrollProgress } from '$lib/motion';

	const all = Object.values(photos);
	const rowA = all.slice(0, Math.ceil(all.length / 2));
	const rowB = all.slice(Math.ceil(all.length / 2));
</script>

<section class="rail" use:scrollProgress aria-label="Photos from Innovation Ireland events">
	<div class="plane">
		<ul class="row a">
			{#each rowA as photo (photo.src)}
				<li><img src={photo.src} alt={photo.alt} loading="lazy" /></li>
			{/each}
		</ul>
		<ul class="row b">
			{#each rowB as photo (photo.src)}
				<li><img src={photo.src} alt={photo.alt} loading="lazy" /></li>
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

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 2px;
	}
</style>
