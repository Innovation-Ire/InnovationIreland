<script lang="ts">
	import Button from '../Button.svelte';
	import IrelandMap from '../IrelandMap.svelte';
	import Sticker from '../Sticker.svelte';
	import { links, proof } from '$lib/data/site';
	import { upcomingEvents } from '$lib/data/events';

	const next = upcomingEvents[0];
</script>

<section class="hero">
	<div class="wrap grid">
		<div class="copy">
			<h1>Ireland's community for young people who build.</h1>

			<p class="intro">
				Meet other ambitious young people. Build real things, run projects, go to hackathons, and
				start something of your own. Free, nonprofit, and run by people your age.
			</p>

			<div class="actions">
				<Button href={links.join} size="lg">Join Innovation Ireland</Button>
				<Button href={links.startCommunity} size="lg" variant="outline">Start a community</Button>
			</div>

			{#if next}
				<p class="next">
					Next event: <a href="/events">{next.name}</a>, {next.when}
				</p>
			{/if}
		</div>

		<div class="stage">
			<IrelandMap />
			<span class="st s1"><Sticker shape="circle" rotate={-12}>Free to join</Sticker></span>
			<span class="st s2"><Sticker color="var(--green)" ink="#fff" rotate={6}>Est. Headford, Co. Galway</Sticker></span>
			<span class="st s3"><Sticker color="#ffd23f" rotate={-5} shape="rect">Run by young people</Sticker></span>
		</div>
	</div>

	<div class="wrap">
		<ul class="stats">
			{#each proof as item (item.label)}
				<li>
					<strong>{item.figure}</strong>
					<span>{item.label}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.hero {
		padding-top: calc(68px + clamp(2rem, 5vw, 3.5rem));
		overflow-x: clip;
	}

	.grid {
		display: grid;
		grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
		gap: clamp(1rem, 2vw, 2rem);
		align-items: center;
	}

	.copy {
		padding-block: 2rem;
	}

	h1 {
		font-size: clamp(2.6rem, 1.4rem + 4.4vw, 5.4rem);
		margin-bottom: 1.75rem;
		animation: up 0.9s var(--ease) both;
	}

	.intro {
		font-size: var(--fs-lg);
		color: var(--ink-2);
		max-width: 42ch;
		margin-bottom: 2rem;
		animation: up 0.9s var(--ease) 0.1s both;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		animation: up 0.9s var(--ease) 0.18s both;
	}

	.next {
		margin: 2rem 0 0;
		font-size: 0.95rem;
		color: var(--ink-2);
		animation: up 0.9s var(--ease) 0.26s both;
	}

	.next a {
		color: var(--green-ink);
		font-weight: 600;
		text-decoration: none;
	}

	.next a:hover {
		text-decoration: underline;
	}

	/* the map sits straight on the page, bleeding slightly past the column */
	.stage {
		position: relative;
		height: clamp(540px, 60vw, 840px);
		margin-right: calc(var(--gutter) * -1);
		animation: fade 1.2s var(--ease) 0.1s both;
	}

	.st {
		position: absolute;
		z-index: 1;
		animation: stick 0.7s cubic-bezier(0.34, 1.6, 0.5, 1) both;
	}

	.s1 {
		top: 36%;
		right: 0;
		animation-delay: 0.5s;
	}

	.s3 {
		top: 5%;
		left: 2%;
		animation-delay: 0.65s;
	}

	.s2 {
		right: 6%;
		bottom: 6%;
		animation-delay: 0.8s;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem;
		margin-top: clamp(1.5rem, 4vw, 3rem);
		padding-block: 1.75rem;
		border-block: 1px solid var(--line);
	}

	.stats li {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	strong {
		font-size: clamp(1.6rem, 1.1rem + 1.6vw, 2.4rem);
		font-weight: 800;
		letter-spacing: -0.035em;
		line-height: 1.1;
	}

	.stats span {
		color: var(--ink-3);
		font-size: 0.95rem;
	}

	@keyframes up {
		from {
			opacity: 0;
			translate: 0 0.5em;
		}
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}

	@keyframes stick {
		from {
			opacity: 0;
			scale: 1.4;
		}
	}

	@media (max-width: 900px) {
		.grid {
			grid-template-columns: 1fr;
		}

		.stage {
			height: min(560px, 130vw);
			margin: 0 calc(var(--gutter) * -0.5);
		}

		.stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
