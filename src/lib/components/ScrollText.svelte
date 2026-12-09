<script lang="ts">
	import { scrollProgress } from '$lib/motion';

	let {
		text,
		tag = 'p'
	}: {
		text: string;
		tag?: 'p' | 'h2';
	} = $props();

	const words = $derived(text.split(' '));
</script>

<!-- Words light up one after another as the block scrolls through the viewport. -->
<svelte:element this={tag} class="scroll-text" use:scrollProgress style:--n={words.length}>
	{#each words as word, i (i)}
		<span style:--i={i}>{word}</span>{' '}
	{/each}
</svelte:element>

<style>
	.scroll-text {
		--p: 1;
		margin: 0;
		font-size: clamp(1.75rem, 1.1rem + 2.6vw, 3.4rem);
		font-weight: 700;
		line-height: 1.1;
		letter-spacing: -0.03em;
		text-wrap: balance;
	}

	span {
		opacity: clamp(0.16, calc((var(--p) - 0.18) * 3 * var(--n) - var(--i)), 1);
		transition: opacity 0.15s linear;
	}
</style>
