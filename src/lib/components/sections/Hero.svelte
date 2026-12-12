<script lang="ts">
	import Arrow from '../Arrow.svelte';
	import Button from '../Button.svelte';
	import { tilt } from '$lib/motion';
	import Coast from './Coast.svelte';
	import { links, memberCount } from '$lib/data/site';
	import { communities } from '$lib/data/communities';

	let { openAlbum }: { openAlbum: () => void } = $props();
	let night = $state(false);
</script>

<section class="hero" use:tilt={8} class:night-sky={night} aria-labelledby="intro">
	<div class="copy">
		<h1 id="intro">Ireland’s home for<br /><span>young builders.</span></h1>
		<p>
			Build projects, make friends and take part in hackathons
			with our free, youth-led community across Ireland.
		</p>
		<div class="actions">
			<Button href={links.join} size="lg">Join the community <Arrow /></Button>
			<Button href="/events" size="lg" variant="outline">
				<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
					<rect x="3" y="5" width="18" height="16" rx="3" />
					<path d="M7.5 3v4m9-4v4M3 10h18M8 14h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1" />
				</svg>
				Explore events
			</Button>
		</div>
		<a class="members" href="#communities">
			<span class="faces" aria-hidden="true">
				{#each [0, 1, 2, 3] as index}
					<span style:background-position-x="{index * 100 / 3}%"></span>
				{/each}
			</span>
			<span><strong>{memberCount}</strong> members across <strong>{communities.length}</strong> communities</span>
		</a>
	</div>
	<Coast bind:night {openAlbum} />
</section>

<style>
	.hero {
		--sky: #a3ddff;
		--horizon: #e0f9ff;
		--accent: #008548;
		--title: #09271e;
		--copy: #23403b;
		position: relative;
		isolation: isolate;
		text-align: center;
		background: linear-gradient(180deg, var(--sky), var(--horizon) 80%);
		overflow: hidden;
	}

	.night-sky {
		--sky: #061936;
		--horizon: #416291;
		--accent: #73eea4;
		--title: #fff;
		--copy: #edfaff;
	}

	.copy {
		position: relative;
		padding: clamp(8.3rem, 10vw, 11rem) 1rem clamp(10rem, 16vw, 18rem);
		color: var(--copy);
		pointer-events: none;
	}

	h1, p {
		pointer-events: auto;
	}

	h1 {
		width: fit-content;
		margin-inline: auto;
		color: var(--title);
		font-size: clamp(2rem, 7.1vw, 7.35rem);
		font-weight: 850;
		letter-spacing: -0.065em;
		line-height: 0.98;
	}

	h1 span {
		color: var(--accent);
	}

	p {
		margin: 1.75rem auto 1.9rem;
		max-width: 53ch;
		font-size: clamp(1.1rem, 1.44vw, 1.375rem);
		line-height: 1.45;
		font-weight: 500;
		letter-spacing: -0.022em;
		text-wrap: balance;
	}

	.actions,
	.members,
	.faces {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.actions {
		gap: 1rem;
	}

	.actions :global(.btn) {
		pointer-events: auto;
		--lift: 4px;
		gap: 0.7rem;
		font-size: 1.04rem;
		letter-spacing: -0.02em;
		height: 3.35rem;
		border-radius: 13px;
	}

	.actions :global(.primary) {
		--edge: #005533;
	}

	.actions :global(.outline) {
		--ink: #133628;
		--edge: #133628;
	}

	.members {
		pointer-events: auto;
		margin: 1.45rem auto 0;
		width: fit-content;
		gap: 0.75rem;
		font-size: 0.92rem;
		font-weight: 500;
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	.members strong {
		color: var(--title);
		font-weight: 800;
	}

	.faces span {
		width: 2.1rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background: #fff url('/img/members.webp') 0 center / 400% 100%;
		border: 2px solid #fff;
		box-shadow: 0 2px 2px #142e451f;
		transition: transform 0.3s var(--ease);
	}

	.faces span + span {
		margin-left: -0.52rem;
	}

	.members:hover .faces span:nth-child(odd) {
		transform: translateY(-4px);
	}

	@media (max-width: 900px) {
		h1 {
			font-size: 8.25vw;
		}

		p {
			max-width: min(49ch, 74vw);
		}
	}

	@media (max-width: 680px) {
		.copy {
			padding: 8.3rem 0.8rem max(13rem, 61vw);
		}

		h1 {
			font-size: 11.1vw;
			line-height: 1.02;
			letter-spacing: -0.065em;
		}

		p {
			font-size: 1rem;
			margin: 1.25rem auto 1.5rem;
			max-width: min(92%, 37ch);
		}

		.actions {
			gap: 0.6rem;
		}

		.actions :global(.btn) {
			gap: 0.4rem;
			font-size: clamp(0.8rem, 3.6vw, 1rem);
			padding: 0 3vw;
			height: 2.9rem;
			border-radius: 11px;
		}

		.actions :global(svg) {
			width: 1.1rem;
		}

		.members {
			font-size: clamp(0.75rem, 3.15vw, 0.9rem);
			margin-top: 1.4rem;
			gap: 0.55rem;
		}

		.faces span {
			width: 1.8rem;
		}
	}

	@media (max-width: 370px) {
		.faces span {
			width: 1.55rem;
		}

		.members {
			gap: 0.35rem;
		}

		.actions :global(svg) {
			display: none;
		}
	}
</style>
