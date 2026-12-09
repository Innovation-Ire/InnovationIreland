<script lang="ts">
	import { partners } from '$lib/data/partners';
	import { reveal } from '$lib/motion';

	let { showKind = false }: { showKind?: boolean } = $props();
</script>

<ul class="logos">
	{#each partners as p, i (p.name)}
		<li use:reveal={i % 4}>
			<svelte:element
				this={p.href ? 'a' : 'div'}
				class="tile"
				href={p.href}
				target={p.href ? '_blank' : undefined}
				rel={p.href ? 'noreferrer' : undefined}
			>
				<span class="frame">
					{#if p.logo}
						<img src={p.logo} alt="{p.name} logo" loading="lazy" />
					{:else}
						<span class="fallback">{p.name}</span>
					{/if}
				</span>
				{#if showKind}
					<span class="text">
						<span class="name">{p.name}</span>
						<span class="kind">{p.kind}</span>
					</span>
				{:else}
					<span class="visually-hidden">{p.name}</span>
				{/if}
			</svelte:element>
		</li>
	{/each}
</ul>

<style>
	.logos {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 170px), 1fr));
		background: #fff;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		overflow: hidden;
	}

	/* inner rules drawn per tile; the outer ones overlap the list border and are clipped */
	li {
		display: flex;
		margin: 0 -1px -1px 0;
		border-right: 1px solid var(--line);
		border-bottom: 1px solid var(--line);
	}

	.tile {
		display: flex;
		flex-direction: column;
		width: 100%;
		text-decoration: none;
	}

	.frame {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		place-items: center;
		height: 120px;
		padding: 1.5rem;
	}

	img {
		max-height: 52px;
		max-width: 100%;
		object-fit: contain;
		filter: grayscale(1);
		opacity: 0.75;
		transition:
			filter 0.3s,
			opacity 0.3s,
			scale 0.4s var(--ease);
	}

	.tile:hover img {
		filter: none;
		opacity: 1;
		scale: 1.06;
	}

	.fallback {
		font-weight: 700;
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		padding: 0 1.25rem 1.25rem;
	}

	.name {
		font-weight: 600;
		font-size: 0.95rem;
	}

	.kind {
		font-size: 0.85rem;
		color: var(--ink-3);
	}
</style>
