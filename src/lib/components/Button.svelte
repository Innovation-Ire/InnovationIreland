<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		href = undefined,
		variant = 'primary',
		size = 'md',
		type = 'button',
		onclick = undefined,
		children,
		...rest
	}: {
		href?: string;
		variant?: 'primary' | 'secondary' | 'outline';
		size?: 'sm' | 'md' | 'lg';
		type?: 'button' | 'submit';
		onclick?: (event: MouseEvent) => void;
		children: Snippet;
		[key: string]: unknown;
	} = $props();
</script>

{#if href}
	<a class="btn {variant} {size}" {href} {onclick} {...rest}>{@render children()}</a>
{:else}
	<button class="btn {variant} {size}" {type} {onclick} {...rest}>{@render children()}</button>
{/if}

<style>
	/* Flat key: solid face, solid darker edge underneath (--lift tall). Pressing
	   pushes the face down into the edge. */
	.btn {
		--face: var(--green);
		--edge: var(--green-deep);
		--text: #fff;
		--lift: 4px;
		position: relative;
		top: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin-bottom: var(--lift);
		border: 0;
		border-radius: 12px;
		background: var(--face);
		color: var(--text);
		box-shadow: 0 var(--lift) 0 var(--edge);
		font-family: var(--sans);
		font-weight: 700;
		line-height: 1;
		text-decoration: none;
		white-space: nowrap;
		cursor: pointer;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		transition:
			top 0.12s ease-out,
			box-shadow 0.12s ease-out,
			background-color 0.15s;
	}

	.btn:hover {
		top: -1px;
		box-shadow: 0 calc(var(--lift) + 1px) 0 var(--edge);
	}

	.btn:active {
		top: calc(var(--lift) - 1px);
		box-shadow: 0 1px 0 var(--edge);
	}

	.btn:disabled {
		cursor: progress;
		opacity: 0.7;
		top: calc(var(--lift) - 1px);
		box-shadow: 0 1px 0 var(--edge);
	}

	.sm {
		--lift: 3px;
		height: 2.1rem;
		padding: 0 0.9rem;
		font-size: 0.875rem;
		border-radius: 10px;
	}

	.md {
		height: 2.6rem;
		padding: 0 1.2rem;
		font-size: 0.95rem;
	}

	.lg {
		--lift: 5px;
		height: 3.1rem;
		padding: 0 1.5rem;
		font-size: 1rem;
		border-radius: 14px;
	}

	.secondary {
		--face: var(--ink);
		--edge: #000;
	}

	.outline {
		--face: #fff;
		--edge: var(--ink);
		--text: var(--ink);
		box-shadow:
			inset 0 0 0 2px var(--ink),
			0 var(--lift) 0 var(--edge);
	}

	.outline:hover {
		--face: #f3f4f2;
		box-shadow:
			inset 0 0 0 2px var(--ink),
			0 calc(var(--lift) + 1px) 0 var(--edge);
	}

	.outline:active {
		box-shadow:
			inset 0 0 0 2px var(--ink),
			0 1px 0 var(--edge);
	}

	/* on green or dark backgrounds */
	:global(:is(.dark, .green)) .secondary {
		--face: #fff;
		--edge: rgba(0, 0, 0, 0.35);
		--text: var(--ink);
	}

	:global(:is(.dark, .green)) .outline {
		--face: transparent;
		--edge: rgba(0, 0, 0, 0.3);
		--text: #fff;
		box-shadow:
			inset 0 0 0 2px #fff,
			0 var(--lift) 0 var(--edge);
	}

	:global(:is(.dark, .green)) .outline:hover {
		--face: rgba(255, 255, 255, 0.1);
		box-shadow:
			inset 0 0 0 2px #fff,
			0 calc(var(--lift) + 1px) 0 var(--edge);
	}

	:global(:is(.dark, .green)) .outline:active {
		box-shadow:
			inset 0 0 0 2px #fff,
			0 1px 0 var(--edge);
	}
</style>
