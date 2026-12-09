<script lang="ts">
	import PageHero from '$lib/components/PageHero.svelte';
	import PartnerLogos from '$lib/components/PartnerLogos.svelte';
	import Button from '$lib/components/Button.svelte';
	import Cta from '$lib/components/sections/Cta.svelte';
	import { partnerAsks } from '$lib/data/partners';
	import { photos } from '$lib/data/photos';
	import { links } from '$lib/data/site';
	import { reveal, tilt } from '$lib/motion';
	import Photo from '$lib/components/Photo.svelte';
</script>

<svelte:head>
	<title>Partners - Innovation Ireland</title>
	<meta
		name="description"
		content="Innovation Ireland works with companies and organisations who want the next generation of Irish builders to exist. Rooms, hardware, mentors, hackathon costs."
	/>
</svelte:head>

<PageHero
	title="Help us build this."
	lede="Innovation Ireland is run by young people and funded by nobody in particular. We work with companies and organisations who want the next generation of Irish engineers, founders and makers to actually exist."
>
	<Button href={links.becomePartner} size="lg" variant="secondary">Become a partner</Button>
	<Button href={links.sponsorship} size="lg" variant="outline" target="_blank" rel="noreferrer">
		Why partner with us (PDF)
	</Button>
</PageHero>

<section class="section tint">
	<div class="wrap grid">
		<div use:reveal>
			<h2>What actually helps</h2>
			<ol class="asks">
				{#each partnerAsks as ask, i (ask)}
					<li><span class="n">{String(i + 1).padStart(2, '0')}</span>{ask}</li>
				{/each}
			</ol>
		</div>
		<figure use:reveal={1}>
			<div class="photo" use:tilt={6}>
				<Photo photo={photos.iseSponsorship} sizes="(max-width: 820px) 100vw, 600px" />
			</div>
			<figcaption>ISE, backing the Galway opening day.</figcaption>
		</figure>
	</div>
</section>

<section class="section">
	<div class="wrap">
		<h2 class="title" use:reveal>Supported by</h2>
		<PartnerLogos showKind />
		<p class="note">Real names, real logos. We don't list anyone who hasn't actually said yes.</p>
	</div>
</section>

<Cta />

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
		align-items: center;
	}

	h2 {
		margin-bottom: 2rem;
	}

	.asks {
		border-top: 1px solid var(--line);
	}

	.asks li {
		display: flex;
		gap: 1.25rem;
		padding-block: 1.1rem;
		border-bottom: 1px solid var(--line);
		font-size: var(--fs-lg);
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.n {
		color: var(--green-ink);
		font-variant-numeric: tabular-nums;
	}

	figure {
		margin: 0;
	}

	.photo {
		border-radius: var(--radius);
		overflow: hidden;
		transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition: transform 0.35s var(--ease);
	}

	.photo :global(img) {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
	}

	figcaption {
		margin-top: 0.75rem;
		font-size: 0.9rem;
		color: var(--ink-3);
	}

	.note {
		margin-top: 1.25rem;
		color: var(--ink-3);
		font-size: 0.9rem;
	}

	@media (max-width: 820px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}
</style>
