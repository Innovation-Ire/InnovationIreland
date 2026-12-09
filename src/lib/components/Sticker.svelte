<script lang="ts">
	import type { Snippet } from 'svelte';
	import { tilt } from '$lib/motion';

	/* A die-cut laptop sticker: thick white border, slight angle, lifts and
	   tilts toward the pointer like it's half peeled off. */
	let {
		color = 'var(--orange)',
		ink = '#111',
		rotate = 0,
		shape = 'pill',
		children
	}: {
		color?: string;
		ink?: string;
		rotate?: number;
		shape?: 'pill' | 'circle' | 'rect';
		children: Snippet;
	} = $props();
</script>

<span class="sticker {shape}" style:--bg={color} style:--fg={ink} style:--r="{rotate}deg" use:tilt={18}>
	{@render children()}
</span>

<style>
	.sticker {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.5rem 0.95rem;
		background: var(--bg);
		color: var(--fg);
		border: 4px solid #fff;
		font-weight: 800;
		font-size: 0.95rem;
		letter-spacing: -0.01em;
		line-height: 1.05;
		text-align: center;
		white-space: nowrap;
		box-shadow:
			0 1px 1px rgba(0, 0, 0, 0.12),
			0 6px 14px -6px rgba(0, 0, 0, 0.35);
		transform: perspective(500px) rotate(var(--r)) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
		transition:
			transform 0.3s var(--ease),
			box-shadow 0.3s var(--ease);
		cursor: default;
		user-select: none;
	}

	.sticker:hover {
		box-shadow:
			0 1px 1px rgba(0, 0, 0, 0.12),
			0 14px 22px -8px rgba(0, 0, 0, 0.4);
		transform: perspective(500px) rotate(calc(var(--r) * 0.4)) rotateX(var(--rx, 0deg))
			rotateY(var(--ry, 0deg)) scale(1.06);
	}

	.pill {
		border-radius: 999px;
	}

	.rect {
		border-radius: 10px;
	}

	.circle {
		width: 6.5rem;
		height: 6.5rem;
		padding: 0.5rem;
		border-radius: 50%;
		white-space: normal;
		font-size: 0.9rem;
	}
</style>
