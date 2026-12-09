<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		lede = '',
		children,
		aside
	}: {
		title: string;
		lede?: string;
		children?: Snippet;
		aside?: Snippet;
	} = $props();
</script>

<header class="page-hero green grid-lines" class:split={!!aside}>
	<div class="wrap grid">
		<div class="copy">
			<h1>{title}</h1>
			{#if lede}<p class="lede">{lede}</p>{/if}
			{#if children}<div class="extra">{@render children()}</div>{/if}
		</div>
		{#if aside}<div class="aside">{@render aside()}</div>{/if}
	</div>
</header>

<style>
	.page-hero {
		position: relative;
		padding: calc(68px + clamp(2.5rem, 7vw, 5.5rem)) 0 clamp(3rem, 7vw, 5rem);
		overflow: hidden;
	}

	.grid {
		display: grid;
		gap: 2rem 3rem;
		align-items: center;
	}

	.split .grid {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	}

	h1 {
		font-size: clamp(2.5rem, 1.6rem + 4vw, 5rem);
		max-width: 16ch;
		margin-bottom: 1.5rem;
		animation: up 0.9s var(--ease) both;
	}

	.lede {
		max-width: 52ch;
		margin: 0;
		color: rgba(255, 255, 255, 0.88);
		animation: up 0.9s var(--ease) 0.12s both;
	}

	.extra {
		margin-top: 2rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		animation: up 0.9s var(--ease) 0.2s both;
	}

	.aside {
		animation: fade 1.4s var(--ease) 0.15s both;
	}

	@keyframes up {
		from {
			opacity: 0;
			translate: 0 0.6em;
		}
	}

	@keyframes fade {
		from {
			opacity: 0;
		}
	}

	@media (max-width: 900px) {
		.split .grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 520px) {
		.extra {
			flex-direction: column;
			align-items: stretch;
		}
	}
</style>
