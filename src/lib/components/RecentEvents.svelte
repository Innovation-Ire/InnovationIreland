<script lang="ts">
	import { recentEvents } from '$lib/data/events';
	import { photos } from '$lib/data/photos';
	import Button from './Button.svelte';
	import Photo from './Photo.svelte';
	import { reveal } from '$lib/motion';

	let { limit = undefined }: { limit?: number } = $props();

	const shown = $derived(limit ? recentEvents.slice(0, limit) : recentEvents);
</script>

<ol class="recent">
	{#each shown as ev, i (ev.name + ev.date)}
		<li use:reveal={i}>
			{#if ev.photo}
				<div class="event-photo">
					<Photo
						photo={photos[ev.photo]}
						sizes="(max-width: 640px) 90vw, 400px"
						position={ev.photoPosition ?? 'center'}
					/>
				</div>
			{/if}
			<span class="done">Past event</span>
			<p class="when">{ev.when}</p>
			<h3>{ev.name}</h3>
			<p class="meta">{ev.venue}{ev.with ? ` · with ${ev.with}` : ''}</p>
			<p class="summary">{ev.summary}</p>
			{#if ev.writeup}
				<div class="writeup"><Button href={ev.writeup} variant="outline" size="sm">Read the full write-up</Button></div>
			{/if}
			{#if ev.href}
				<a class="more" href={ev.href} target="_blank" rel="noreferrer">Event details</a>
			{/if}
		</li>
	{/each}
</ol>

<style>
	.recent {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
		gap: 1rem;
	}

	li {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 1.4rem 1.4rem 1.3rem;
		background: #fff;
		border: 1px solid var(--line);
		border-radius: 16px;
	}

	/* a stamped "done" mark, like on a used ticket */
	.event-photo {
		margin: 0 0 1rem;
	}

	.event-photo :global(img) {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		border-radius: var(--radius);
	}

	.writeup {
		margin-top: 1.25rem;
	}

	.done {
		position: absolute;
		top: 1.1rem;
		right: 1.1rem;
		padding: 0.15rem 0.5rem;
		border: 2px solid var(--green);
		border-radius: 6px;
		background: #fff;
		color: var(--green-ink);
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		transform: rotate(4deg);
		opacity: 0.85;
	}

	.when {
		margin: 0 0 0.5rem;
		padding-right: 6rem;
		font-size: 0.9rem;
		font-weight: 700;
		color: var(--ink-3);
	}

	h3 {
		font-size: 1.35rem;
		letter-spacing: -0.03em;
		margin-bottom: 0.35rem;
	}

	.meta {
		margin-bottom: 0.9rem;
		font-size: 0.9rem;
		color: var(--ink-3);
	}

	.summary {
		margin: 0;
		color: var(--ink-2);
		font-size: 0.95rem;
	}

	.more {
		margin-top: 1rem;
		font-size: 0.9rem;
		font-weight: 700;
		color: var(--green-ink);
		text-decoration: none;
	}

	.more:hover {
		text-decoration: underline;
	}
</style>
