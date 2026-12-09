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
	/* Notra UI depth styling (ui.usenotra.com/components/button: gradient face,
	   top highlight, squircle corners) on a thick silicone key. --lift is the
	   visible edge under the face; pressing squashes the key down into it and
	   it springs back on release. */
	.btn {
		--face-top: #fff;
		--face-bottom: #f1f2f0;
		--edge: #c9cec8;
		--ink-on: var(--ink);
		--lift: 4px;
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin-bottom: var(--lift);
		border: 1px solid rgba(0, 0, 0, 0.08);
		border-radius: 1.1rem;
		color: var(--ink-on);
		background: linear-gradient(to bottom, var(--face-top), var(--face-bottom));
		box-shadow:
			inset 0 1.5px 0 rgba(255, 255, 255, 0.55),
			inset 0 -2px 3px rgba(0, 0, 0, 0.08),
			0 var(--lift) 0 var(--edge),
			0 calc(var(--lift) + 3px) 10px -2px rgba(0, 0, 0, 0.22);
		font-family: var(--sans);
		font-weight: 600;
		line-height: 1;
		text-decoration: none;
		white-space: nowrap;
		cursor: pointer;
		user-select: none;
		-webkit-tap-highlight-color: transparent;
		transition:
			transform 0.45s cubic-bezier(0.34, 1.8, 0.5, 1),
			box-shadow 0.45s cubic-bezier(0.34, 1.8, 0.5, 1),
			filter 0.2s;
	}

	.btn:hover {
		filter: brightness(1.04);
		transform: translateY(-1px);
		box-shadow:
			inset 0 1.5px 0 rgba(255, 255, 255, 0.55),
			inset 0 -2px 3px rgba(0, 0, 0, 0.08),
			0 calc(var(--lift) + 1px) 0 var(--edge),
			0 calc(var(--lift) + 5px) 14px -2px rgba(0, 0, 0, 0.24);
	}

	.btn:active {
		transform: translateY(calc(var(--lift) - 1px)) scale(1.015, 0.96);
		box-shadow:
			inset 0 2px 5px rgba(0, 0, 0, 0.18),
			inset 0 -1px 0 rgba(255, 255, 255, 0.2),
			0 1px 0 var(--edge),
			0 2px 4px -1px rgba(0, 0, 0, 0.2);
		transition-duration: 0.08s;
		transition-timing-function: ease-out;
	}

	.sm {
		--lift: 3px;
		height: 2.1rem;
		padding: 0 0.9rem;
		font-size: 0.875rem;
		border-radius: 0.9rem;
	}

	.md {
		height: 2.6rem;
		padding: 0 1.25rem;
		font-size: 0.95rem;
	}

	.lg {
		--lift: 5px;
		height: 3.1rem;
		padding: 0 1.65rem;
		font-size: 1rem;
		border-radius: 1.3rem;
	}

	.primary {
		--face-top: color-mix(in oklab, var(--green), white 6%);
		--face-bottom: color-mix(in oklab, var(--green), black 12%);
		--edge: color-mix(in oklab, var(--green), black 45%);
		--ink-on: #fff;
		border-color: color-mix(in oklab, var(--green), black 25%);
		text-shadow: 0 1px 0 rgba(0, 0, 0, 0.18);
	}

	.secondary {
		--face-top: #3a3e3a;
		--face-bottom: var(--ink);
		--edge: #000;
		--ink-on: #fff;
		border-color: #000;
	}

	/* on dark or green backgrounds */
	:global(:is(.dark, .green)) .secondary {
		--face-top: #fff;
		--face-bottom: #e8ebe7;
		--edge: rgba(0, 0, 0, 0.35);
		--ink-on: var(--ink);
		border-color: rgba(0, 0, 0, 0.1);
	}

	:global(:is(.dark, .green)) .outline {
		--face-top: rgba(255, 255, 255, 0.16);
		--face-bottom: rgba(255, 255, 255, 0.06);
		--edge: rgba(0, 0, 0, 0.28);
		--ink-on: #fff;
		border-color: rgba(255, 255, 255, 0.22);
	}
</style>
