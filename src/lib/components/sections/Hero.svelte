<script lang="ts">
	import Button from '../Button.svelte';
	import IrelandMap from '../IrelandMap.svelte';
	import Sticker from '../Sticker.svelte';
	import { links, proof } from '$lib/data/site';
	import { upcomingEvents } from '$lib/data/events';

	const next = upcomingEvents[0];
</script>

<section class="hero green grid-lines">
	<div class="wrap copy">
		<h1>Ireland's community for young people who build.</h1>

		<p class="intro">
			Meet other ambitious young people. Build real things, run projects, go to hackathons, and
			start something of your own. Free, nonprofit, and run by people your age.
		</p>

		<div class="actions">
			<Button href={links.join} size="lg" variant="secondary">Join Innovation Ireland</Button>
			<Button href={links.startCommunity} size="lg" variant="outline">Start a community</Button>
		</div>

		{#if next}
			<p class="next">
				<span class="pip" aria-hidden="true"></span>
				Next event: <a href="/events">{next.name}</a>, {next.when}
			</p>
		{/if}
	</div>

	<div class="stage">
		<IrelandMap />
		<span class="st s1"><Sticker shape="circle" rotate={-12}>Free to join</Sticker></span>
		<span class="st s2"><Sticker color="#fff" rotate={6}>Est. Headford, Co. Galway</Sticker></span>
		<span class="st s3"><Sticker color="#ffd23f" rotate={-5} shape="rect">Run by young people</Sticker></span>
	</div>
</section>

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

<style>
	.hero {
		position: relative;
		display: flex;
		align-items: center;
		min-height: min(100svh, 920px);
		padding-top: 68px;
		overflow: hidden;
	}

	.copy {
		position: relative;
		z-index: 2;
		padding-block: clamp(3rem, 8vw, 6rem);
		pointer-events: none;
	}

	.copy > * {
		max-width: min(36rem, 48%);
		pointer-events: auto;
	}

	h1 {
		font-size: clamp(2.6rem, 1.4rem + 4.2vw, 5.4rem);
		margin-bottom: 1.75rem;
		animation: up 0.9s var(--ease) both;
	}

	.intro {
		font-size: var(--fs-lg);
		color: rgba(255, 255, 255, 0.88);
		max-width: 40ch;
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
		color: rgba(255, 255, 255, 0.85);
		animation: up 0.9s var(--ease) 0.26s both;
	}

	.pip {
		display: inline-block;
		width: 9px;
		height: 9px;
		margin-right: 0.5rem;
		background: #ffd23f;
		animation: blink 1.6s steps(2, jump-none) infinite;
	}

	.next a {
		color: #fff;
		font-weight: 700;
		text-decoration: none;
	}

	.next a:hover {
		text-decoration: underline;
	}

	/* the map takes the right side of the hero and runs off its edge */
	.stage {
		position: absolute;
		top: 68px;
		right: max(-4vw, -60px);
		bottom: 0;
		width: 58%;
		animation: fade 1s var(--ease) both;
	}

	.st {
		position: absolute;
		z-index: 1;
		animation: stick 0.7s cubic-bezier(0.34, 1.6, 0.5, 1) both;
	}

	.s1 {
		top: 40%;
		right: 9%;
		animation-delay: 1.1s;
	}

	.s3 {
		top: 9%;
		left: 10%;
		animation-delay: 1.25s;
	}

	.s2 {
		right: 12%;
		bottom: 7%;
		animation-delay: 1.4s;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1.5rem;
		padding-block: clamp(1.75rem, 4vw, 2.5rem);
		border-bottom: 1px solid var(--line);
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

	@keyframes blink {
		50% {
			opacity: 0.2;
		}
	}

	/* phones and small tablets: copy first, then the map full-width underneath */
	@media (max-width: 900px) {
		.hero {
			flex-direction: column;
			align-items: stretch;
			min-height: 0;
		}

		.copy {
			padding-block: 2.5rem 0;
		}

		.copy > * {
			max-width: none;
		}

		.stage {
			position: relative;
			top: auto;
			right: auto;
			width: 100%;
			height: min(125vw, 620px);
		}

		.s1 {
			top: 34%;
			right: 4%;
		}

		.s3 {
			top: 4%;
			left: 5%;
		}

		.s2 {
			right: 6%;
			bottom: 5%;
		}

		.stats {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 1.25rem 1rem;
		}
	}

	@media (max-width: 520px) {
		.actions {
			flex-direction: column;
			align-items: stretch;
		}

		.stage :global(.sticker) {
			font-size: 0.8rem;
		}

		.stage :global(.sticker.circle) {
			width: 5.25rem;
			height: 5.25rem;
		}
	}
</style>
